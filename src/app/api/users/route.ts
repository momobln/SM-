import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth, isAdmin } from '@/lib/authz'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function PUT(req: Request, { params }: any) {
  const { id } = params
  const { user } = await requireAuth()
  if (!isAdmin((user as any).role)) throw new Error('Admin only')

  const body = await req.json()
  const updated = await prisma.user.update({
    where: { id },
    data: {
      name: body.name,
      phone: body.phone,
      bewacherId: body.bewacherId,
      role: body.role,
    },
  })
  return NextResponse.json(updated)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function DELETE(_: Request, { params }: any) {
  const { id } = params
  const { user } = await requireAuth()
  if (!isAdmin((user as any).role)) throw new Error('Admin only')
  const deleted = await prisma.user.delete({ where: { id } })
  return NextResponse.json(deleted)
}
