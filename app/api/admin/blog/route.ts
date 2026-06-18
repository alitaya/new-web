import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'
import { sanitizeText, slugify } from '@/lib/sanitize'

export const dynamic = 'force-dynamic'

const EDITOR_ROLES = ['SUPER_ADMIN', 'ADMIN', 'EDITOR']

const postSchema = z.object({
  title:           z.string().min(3).max(300),
  slug:            z.string().min(3).max(300).optional(),
  excerpt:         z.string().min(1).max(500).default(''),
  content:         z.string().min(10),
  metaTitle:       z.string().max(70).optional(),
  metaDescription: z.string().max(160).optional(),
  tags:            z.array(z.string()).default([]),
  isPublished:     z.boolean().default(false),
})

async function requireEditor() {
  const session = await getServerSession(authOptions)
  if (!session || !EDITOR_ROLES.includes(session.user.role)) return null
  return session
}

export async function GET(req: Request) {
  const session = await requireEditor()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const page  = Math.max(1, Number(searchParams.get('page') ?? 1))
  const limit = Math.min(50, Number(searchParams.get('limit') ?? 20))

  const [items, total] = await Promise.all([
    prisma.blogPost.findMany({
      skip:    (page - 1) * limit,
      take:    limit,
      orderBy: { createdAt: 'desc' },
      select:  { id: true, title: true, slug: true, isPublished: true, publishedAt: true, createdAt: true },
    }),
    prisma.blogPost.count(),
  ])

  return NextResponse.json({ items, total, page, limit })
}

export async function POST(req: Request) {
  const session = await requireEditor()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await req.json()
    const data = postSchema.parse(body)

    const title = sanitizeText(data.title)
    const slug  = data.slug ?? slugify(title)

    const existing = await prisma.blogPost.findUnique({ where: { slug } })
    if (existing) return NextResponse.json({ error: 'اسلاگ تکراری است' }, { status: 409 })

    const post = await prisma.blogPost.create({
      data: {
        title,
        slug,
        excerpt:         sanitizeText(data.excerpt),
        content:         data.content,
        metaTitle:       data.metaTitle,
        metaDescription: data.metaDescription,
        tags:            data.tags,
        isPublished:     data.isPublished,
        publishedAt:     new Date(),
      },
    })

    return NextResponse.json(post, { status: 201 })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues[0]?.message }, { status: 422 })
    }
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
