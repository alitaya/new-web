import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'
import { sanitizeText } from '@/lib/sanitize'

export const dynamic = 'force-dynamic'

const EDITOR_ROLES = ['SUPER_ADMIN', 'ADMIN', 'EDITOR']
const ADMIN_ROLES  = ['SUPER_ADMIN', 'ADMIN']

const updateSchema = z.object({
  name:            z.string().min(2).max(200).optional(),
  description:     z.string().max(5000).optional(),
  longDescription: z.string().max(10000).optional(),
  howToUse:        z.string().max(3000).optional(),
  categoryId:      z.string().cuid().optional(),
  isActive:        z.boolean().optional(),
  isFeatured:      z.boolean().optional(),
})

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || !EDITOR_ROLES.includes(session.user.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const product = await prisma.product.findUnique({
    where:   { id: params.id },
    include: { variants: true, category: true },
  })
  if (!product) return NextResponse.json({ error: 'محصول یافت نشد' }, { status: 404 })

  return NextResponse.json(product)
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || !EDITOR_ROLES.includes(session.user.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await req.json()
    const data = updateSchema.parse(body)

    const update: Record<string, unknown> = {}
    if (data.name            !== undefined) update.name            = sanitizeText(data.name)
    if (data.description     !== undefined) update.description     = sanitizeText(data.description)
    if (data.longDescription !== undefined) update.longDescription = sanitizeText(data.longDescription)
    if (data.howToUse        !== undefined) update.howToUse        = data.howToUse
    if (data.categoryId      !== undefined) update.categoryId      = data.categoryId
    if (data.isActive        !== undefined) update.isActive        = data.isActive
    if (data.isFeatured      !== undefined) update.isFeatured      = data.isFeatured

    const product = await prisma.product.update({
      where: { id: params.id },
      data:  update,
    })

    return NextResponse.json(product)
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues[0]?.message }, { status: 422 })
    }
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || !ADMIN_ROLES.includes(session.user.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  await prisma.product.delete({ where: { id: params.id } })
  return NextResponse.json({ success: true })
}
