import Link from 'next/link'

export default function AuthErrorPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4 font-sans">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-sm text-center space-y-4">
                <h1 className="text-2xl font-bold text-red-600">Authentication Error</h1>
                <p className="text-gray-600">
                    Something went wrong during the authentication process. Please try again later.
                </p>
                <Link
                    href="/"
                    className="inline-block bg-black text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
                >
                    Go Home
                </Link>
            </div>
        </div>
    )
}
