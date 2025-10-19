import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/authz'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function GET(_: Request, { params }: any) {
  const { id } = params
  const { user } = await requireAuth()
  const shift = await prisma.shift.findUnique({ where: { id } })
  if (!shift || shift.userId !== (user as any).id) throw new Error('Not allowed')
  return NextResponse.json(shift)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function PUT(req: Request, { params }: any) {
  const { id } = params
  const { user } = await requireAuth()
  const body = await req.json()
  const existing = await prisma.shift.findUnique({ where: { id } })
  if (!existing || existing.userId !== (user as any).id) throw new Error('Not allowed')

  const updated = await prisma.shift.update({
    where: { id },
    data: {
      title: body.title ?? existing.title,
      start: body.start ? new Date(body.start) : existing.start,
      end: body.end ? new Date(body.end) : existing.end,
      notes: body.notes ?? existing.notes,
    },
  })

  return NextResponse.json(updated)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function DELETE(_: Request, { params }: any) {
  const { id } = params
  const { user } = await requireAuth()
  const existing = await prisma.shift.findUnique({ where: { id } })
  if (!existing || existing.userId !== (user as any).id) throw new Error('Not allowed')
  const deleted = await prisma.shift.delete({ where: { id } })
  return NextResponse.json(deleted)
}
