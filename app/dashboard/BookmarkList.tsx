'use client'

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

type Bookmark = {
    id: string
    title: string
    url: string
    created_at: string
    user_id: string
}

export default function BookmarkList() {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
    const [isLoading, setIsLoading] = useState(true)

    const [userId, setUserId] = useState<string | null>(null)

    useEffect(() => {
        const init = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (user) {
                setUserId(user.id)
            }
        }
        init()
    }, [])

    useEffect(() => {
        if (!userId) return

        const loadBookmarks = async () => {
            const { data, error } = await supabase
                .from('bookmarks')
                .select('*')
                .eq('user_id', userId)
                .order('created_at', { ascending: false })

            if (!error) {
                setBookmarks(data || [])
                setIsLoading(false)
            }
        }

        loadBookmarks()

        const channel = supabase
            .channel('realtime-bookmarks')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'bookmarks',
                    filter: `user_id=eq.${userId}`,
                },
                (payload) => {
                    setBookmarks((prev) => [payload.new as Bookmark, ...prev])
                }
            )
            .on(
                'postgres_changes',
                {
                    event: 'DELETE',
                    schema: 'public',
                    table: 'bookmarks',
                },
                (payload) => {
                    setBookmarks((prev) =>
                        prev.filter((b) => b.id !== payload.old.id)
                    )
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [userId])

    const handleDelete = async (id: string) => {
        const { error } = await supabase.from('bookmarks').delete().eq('id', id)

        if (error) {
            console.error('Error deleting bookmark:', error)
        }
        // UI will update via realtime refetch
    }

    if (isLoading) {
        return <div className="text-center py-8 text-gray-400">Loading your bookmarks...</div>
    }

    if (bookmarks.length === 0) {
        return (
            <div className="text-center py-16 text-gray-400">
                <p>Your space is empty. Add your first bookmark.</p>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            {bookmarks.map((bookmark) => (
                <div
                    key={bookmark.id}
                    className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex justify-between items-center hover:bg-white/10 transition duration-200"
                >
                    <div className="overflow-hidden">
                        <h3 className="font-semibold text-white truncate pr-4">
                            {bookmark.title}
                        </h3>
                        <a
                            href={bookmark.url.startsWith('http') ? bookmark.url : `https://${bookmark.url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-indigo-400 hover:text-indigo-300 hover:underline truncate block"
                        >
                            {bookmark.url}
                        </a>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition duration-200">
                        <button
                            onClick={() => handleDelete(bookmark.id)}
                            className="text-red-500 hover:text-white hover:bg-red-500 p-2 rounded-full transition duration-200"
                            aria-label="Delete bookmark"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-5 h-5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}
