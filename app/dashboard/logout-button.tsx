'use client'

import { supabase } from '@/lib/supabaseClient'

export default function LogoutButton() {
    const handleLogout = async () => {
        await supabase.auth.signOut()
        window.location.href = '/'
    }

    return (
        <button
            onClick={handleLogout}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg border border-white/10 transition"
        >
            Sign Out
        </button>
    )
}
