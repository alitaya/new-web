import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'
import { sanitizeText, slugify } from '@/lib/sanitize'

export const dynamic = 'force-dynamic'

const EDITOR_ROLES = ['SUPER_ADMIN', 'ADMIN', 'EDITOR']

const productSchema = z.object({
  name:            z.string().min(2).max(200),
  slug:            z.string().min(2).max(200).optional(),
  description:     z.string().max(5000).optional(),
  longDescription: z.string().max(10000).optional(),
  howToUse:        z.string().max(3000).optional(),
  categoryId:      z.string().cuid(),
  isActive:        z.boolean().default(true),
  isFeatured:      z.boolean().default(false),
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
  const page   = Math.max(1, Number(searchParams.get('page') ?? 1))
  const limit  = Math.min(50, Number(searchParams.get('limit') ?? 20))
  const search = searchParams.get('search') ?? ''

  const where = search
    ? { OR: [{ name: { contains: search } }, { slug: { contains: search } }] }
    : {}

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { category: true, _count: { select: { variants: true } } },
    }),
    prisma.product.count({ where }),
  ])

  return NextResponse.json({ items, total, page, limit })
}

export async function POST(req: Request) {
  const session = await requireEditor()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await req.json()
    const data = productSchema.parse(body)

    const name = sanitizeText(data.name)
    const slug = data.slug ?? slugify(name)

    const existing = await prisma.product.findUnique({ where: { slug } })
    if (existing) return NextResponse.json({ error: 'اسلاگ تکراری است' }, { status: 409 })

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description:     data.description ? sanitizeText(data.description) : '',
        longDescription: data.longDescription ? sanitizeText(data.longDescription) : '',
        howToUse:        data.howToUse ?? '',
        categoryId:      data.categoryId,
        isActive:        data.isActive,
        isFeatured:      data.isFeatured,
      },
    })

    return NextResponse.json(product, { status: 201 })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues[0]?.message }, { status: 422 })
    }
    console.error('[POST /api/admin/products]', err)
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
