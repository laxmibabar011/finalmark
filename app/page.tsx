import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'
import LoginCard from './login-card'

export default async function Home() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#1e1b4b,_#0a0a0a)] flex items-center justify-center px-6">
      <LoginCard />
    </div>
  )
}
