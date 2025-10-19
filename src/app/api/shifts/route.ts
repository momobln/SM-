import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/authz'

export async function GET() {
  const { user } = await requireAuth()
  const shifts = await prisma.shift.findMany({
    where: { userId: (user as any).id },
    orderBy: { start: 'desc' },
  })
  return NextResponse.json(shifts)
}

export async function POST(req: Request) {
  const { user } = await requireAuth()
  const body = await req.json()
  const { title, start, end, notes } = body

  const created = await prisma.shift.create({
    data: {
      title,
      start: new Date(start),
      end: new Date(end),
      notes,
      userId: (user as any).id,
    },
  })

  return NextResponse.json(created)
}
