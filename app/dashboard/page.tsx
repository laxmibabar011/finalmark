import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'
import LogoutButton from './logout-button'
import AddBookmark from './AddBookmark'
import BookmarkList from './BookmarkList'

export default async function Dashboard() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/')
    }

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#1e1b4b,_#0a0a0a)] text-white">
            <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
                {/* Header */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight text-white">
                            FinalMark
                        </h1>
                        <p className="text-xs text-gray-500">
                            The last bookmark app you'll need
                        </p>
                        <p className="text-sm text-gray-400 mt-2">
                            Welcome back, {user.email}
                        </p>
                    </div>
                    <LogoutButton />
                </div>

                {/* Add Bookmark Section */}
                <section>
                    <AddBookmark />
                </section>

                {/* Bookmark List Section */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-semibold tracking-tight text-balance">Your Bookmarks</h2>
                    </div>
                    <BookmarkList />
                </section>
            </div>
        </div>
    )
}
