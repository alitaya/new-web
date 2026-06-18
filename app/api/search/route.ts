export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const SearchSchema = z.object({
  q:     z.string().min(1).max(100),
  limit: z.coerce.number().int().min(1).max(20).default(8),
})

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl
    const parsed = SearchSchema.safeParse({
      q:     searchParams.get('q') ?? '',
      limit: searchParams.get('limit') ?? '8',
    })
    if (!parsed.success) {
      return NextResponse.json({ error: 'عبارت جستجو معتبر نیست' }, { status: 400 })
    }

    const { q, limit } = parsed.data

    const products = await prisma.product.findMany({
      where: {
        isActive: true,
        OR: [
          { name:        { contains: q, mode: 'insensitive' } },
          { subtitle:    { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
          { tags:        { some: { tag: { contains: q, mode: 'insensitive' } } } },
        ],
      },
      take: limit,
      include: {
        category: { select: { name: true, slug: true } },
        variants: {
          where: { isActive: true, isDefault: true },
          select: { price: true, stock: true, gradient: true },
          take: 1,
        },
      },
    })

    return NextResponse.json({ products, query: q })
  } catch (err) {
    console.error('[GET /api/search]', err)
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
