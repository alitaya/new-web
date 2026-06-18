export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ProductQuerySchema } from '@/lib/validations/product'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl
    const raw = {
      category: searchParams.get('category') ?? undefined,
      search:   searchParams.get('search')   ?? undefined,
      page:     searchParams.get('page')     ?? '1',
      limit:    searchParams.get('limit')    ?? '12',
      sort:     searchParams.get('sort')     ?? 'newest',
      featured: searchParams.get('featured') ?? undefined,
    }

    const parsed = ProductQuerySchema.safeParse(raw)
    if (!parsed.success) {
      return NextResponse.json({ error: 'پارامترهای نامعتبر', details: parsed.error.flatten() }, { status: 400 })
    }

    const { category, search, page, limit, sort, featured } = parsed.data
    const skip = (page - 1) * limit

    const where = {
      isActive: true,
      ...(featured && { isFeatured: true }),
      ...(category && { category: { slug: category } }),
      ...(search && {
        OR: [
          { name:        { contains: search, mode: 'insensitive' as const } },
          { description: { contains: search, mode: 'insensitive' as const } },
          { subtitle:    { contains: search, mode: 'insensitive' as const } },
          { tags:        { some: { tag: { contains: search, mode: 'insensitive' as const } } } },
        ],
      }),
    }

    const orderBy = sort === 'price_asc'
      ? { variants: { _count: 'asc' as const } }
      : sort === 'price_desc'
      ? { variants: { _count: 'desc' as const } }
      : sort === 'popular'
      ? { isFeatured: 'desc' as const }
      : { createdAt: 'desc' as const }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          category: true,
          variants: {
            where: { isActive: true },
            orderBy: [{ isDefault: 'desc' }, { price: 'asc' }],
            take: 1,
            include: { images: { orderBy: { order: 'asc' }, take: 1 } },
          },
          images: { where: { isPrimary: true }, orderBy: { order: 'asc' }, take: 1 },
        },
      }),
      prisma.product.count({ where }),
    ])

    return NextResponse.json({
      products,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    })
  } catch (err) {
    console.error('[GET /api/products]', err)
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
