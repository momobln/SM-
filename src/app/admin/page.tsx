import { auth } from '@/src/auth'          
import { prisma } from '@/src/lib/prisma'
import { redirect } from 'next/navigation'


export default async function AdminPage() {
const session = await auth()
const role = (session?.user as any)?.role
if (!session?.user || role !== 'ADMIN') redirect('/')


const users = await prisma.user.findMany({ orderBy: { name: 'asc' } })


return (
<div className="card">
<h2 className="text-xl font-semibold mb-3">Users</h2>
<table className="w-full text-sm">
<thead>
<tr className="text-left border-b">
<th className="py-2">Name</th>
<th>Email</th>
<th>Phone</th>
<th>Bewacher-ID</th>
<th>Role</th>
</tr>
</thead>
<tbody>
{users.map(u => (
<tr key={u.id} className="border-b last:border-0">
<td className="py-2">{u.name}</td>
<td>{u.email}</td>
<td>{u.phone || '-'}</td>
<td>{u.bewacherId || '-'}</td>
<td>{u.role}</td>
</tr>
))}
</tbody>
</table>
</div>
)
}