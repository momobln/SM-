import './globals.css'
import Link from 'next/link'
import { auth, signIn, signOut } from "@/auth"


export const metadata = { title: 'SMA | Shift Manager' }


export default async function RootLayout({ children }: { children: React.ReactNode }) {
const session = await auth()
const user = session?.user as any


return (
<html lang="en">
<body>
<nav className="border-b bg-white">
<div className="container h-14 flex items-center justify-between">
<div className="flex items-center gap-4">
<Link href="/" className="font-semibold">SMA</Link>
<Link href="/dashboard" className="text-sm">Dashboard</Link>
{user?.role === 'ADMIN' && (
<Link href="/admin" className="text-sm">Admin</Link>
)}
</div>
<div className="flex items-center gap-3 text-sm">
{user?.bewacherId && <span>Bewacher-ID: {user.bewacherId}</span>}
{session ? (
<form action={async () => { 'use server'; await signOut() }}>
<button className="btn">Sign out</button>
</form>
) : (
<form action={async () => { 'use server'; await signIn('google') }}>
<button className="btn">Sign in with Google</button>
</form>
)}
</div>
</div>
</nav>
<main className="container py-6">{children}</main>
</body>
</html>
)
}