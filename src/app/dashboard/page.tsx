import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'


async function createShift(formData: FormData) {
'use server'
const session = await auth()
if (!session?.user) throw new Error('Unauthorized')
const title = String(formData.get('title') || '')
const start = new Date(String(formData.get('start') || ''))
const end = new Date(String(formData.get('end') || ''))
const notes = String(formData.get('notes') || '')
await prisma.shift.create({
data: { title, start, end, notes, userId: (session.user as any).id },
})
revalidatePath('/dashboard')
}


async function deleteShift(id: string) {
'use server'
const session = await auth()
if (!session?.user) throw new Error('Unauthorized')
const shift = await prisma.shift.findUnique({ where: { id } })
if (!shift || shift.userId !== (session.user as any).id) throw new Error('Not allowed')
await prisma.shift.delete({ where: { id } })
revalidatePath('/dashboard')
}


export default async function Dashboard() {
const session = await auth()
if (!session?.user) redirect('/')


const shifts = await prisma.shift.findMany({
where: { userId: (session.user as any).id },
orderBy: { start: 'desc' },
})


return (
<div className="space-y-6">
<div className="card">
<h2 className="text-xl font-semibold mb-3">Add Shift</h2>
<form action={createShift} className="grid grid-cols-1 md:grid-cols-2 gap-3">
<input name="title" placeholder="Title" className="border p-2 rounded" required />
<input name="start" type="datetime-local" className="border p-2 rounded" required />
<input name="end" type="datetime-local" className="border p-2 rounded" required />
<input name="notes" placeholder="Notes (optional)" className="border p-2 rounded md:col-span-2" />
<button className="btn md:col-span-2">Create</button>
</form>
</div>


<div className="card">
<h2 className="text-xl font-semibold mb-3">My Shifts</h2>
<ul className="space-y-2">
{shifts.map(s => (
<li key={s.id} className="flex items-center justify-between border rounded p-2">
<div>
<div className="font-medium">{s.title}</div>
<div className="text-xs opacity-70">{s.start.toISOString()} → {s.end.toISOString()}</div>
{s.notes && <div className="text-xs">{s.notes}</div>}
</div>
<form action={deleteShift.bind(null, s.id)}>
<button className="btn">Delete</button>
</form>
}