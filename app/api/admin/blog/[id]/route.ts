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
  title:           z.string().min(3).max(300).optional(),
  excerpt:         z.string().max(500).optional(),
  content:         z.string().min(10).optional(),
  metaTitle:       z.string().max(70).optional(),
  metaDescription: z.string().max(160).optional(),
  tags:            z.array(z.string()).optional(),
  isPublished:     z.boolean().optional(),
})

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || !EDITOR_ROLES.includes(session.user.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const post = await prisma.blogPost.findUnique({ where: { id: params.id } })
  if (!post) return NextResponse.json({ error: 'پست یافت نشد' }, { status: 404 })

  return NextResponse.json(post)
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

    const existing = await prisma.blogPost.findUnique({ where: { id: params.id } })
    if (!existing) return NextResponse.json({ error: 'پست یافت نشد' }, { status: 404 })

    const update: Record<string, unknown> = {}
    if (data.title           !== undefined) update.title           = sanitizeText(data.title)
    if (data.excerpt         !== undefined) update.excerpt         = sanitizeText(data.excerpt ?? '')
    if (data.content         !== undefined) update.content         = data.content
    if (data.metaTitle       !== undefined) update.metaTitle       = data.metaTitle
    if (data.metaDescription !== undefined) update.metaDescription = data.metaDescription
    if (data.tags            !== undefined) update.tags            = data.tags
    if (data.isPublished !== undefined) {
      update.isPublished = data.isPublished
    }

    const post = await prisma.blogPost.update({ where: { id: params.id }, data: update })
    return NextResponse.json(post)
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

  await prisma.blogPost.delete({ where: { id: params.id } })
  return NextResponse.json({ success: true })
}
