'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function AddBookmark() {
    const [title, setTitle] = useState('')
    const [url, setUrl] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setIsLoading(true)

        try {
            if (!title.trim() || !url.trim()) {
                throw new Error('Please fill in both fields')
            }

            const { data: { user } } = await supabase.auth.getUser()

            if (!user) {
                throw new Error('You must be logged in to add a bookmark')
            }

            const { error: insertError } = await supabase
                .from('bookmarks')
                .insert({
                    title: title.trim(),
                    url: url.trim(),
                    user_id: user.id,
                })

            if (insertError) throw insertError

            setTitle('')
            setUrl('')
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message)
            } else {
                setError('An unexpected error occurred')
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h2 className="text-xl font-bold">Add New Bookmark</h2>
                    <p className="text-xs text-gray-400">Save a link for later</p>
                </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">
                        Title
                    </label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        placeholder="My Awesome Bookmark"
                        disabled={isLoading}
                    />
                </div>
                <div>
                    <label htmlFor="url" className="block text-sm font-medium text-gray-300 mb-1">
                        URL
                    </label>
                    <input
                        id="url"
                        type="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        placeholder="https://example.com"
                        disabled={isLoading}
                    />
                </div>

                {error && (
                    <p className="text-red-500 text-sm">{error}</p>
                )}

                <div className="flex justify-end mt-4">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-medium px-6 py-2.5 rounded-lg shadow-md transition duration-200 hover:-translate-y-0.5 flex items-center justify-center"
                    >
                        {isLoading ? (
                            <span className="inline-block w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2"></span>
                        ) : null}
                        {isLoading ? 'Saving...' : 'Add Bookmark'}
                    </button>
                </div>
            </form>
        </div>
    )
}
