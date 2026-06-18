export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  _req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: params.slug, isActive: true },
      include: {
        category: true,
        variants: {
          where: { isActive: true },
          orderBy: [{ isDefault: 'desc' }, { price: 'asc' }],
          include: {
            images: { orderBy: { order: 'asc' } },
          },
        },
        images:      { orderBy: { order: 'asc' } },
        videos:      { orderBy: { order: 'asc' } },
        benefits:    { orderBy: { order: 'asc' } },
        ingredients: { orderBy: { order: 'asc' } },
        tags:        true,
      },
    })

    if (!product) {
      return NextResponse.json({ error: 'محصول یافت نشد' }, { status: 404 })
    }

    // Related products (same category, excluding this one)
    const related = await prisma.product.findMany({
      where: { categoryId: product.categoryId, isActive: true, id: { not: product.id } },
      take: 4,
      include: {
        category: true,
        variants: {
          where: { isActive: true, isDefault: true },
          include: { images: { orderBy: { order: 'asc' }, take: 1 } },
          take: 1,
        },
        images: { where: { isPrimary: true }, take: 1 },
      },
    })

    return NextResponse.json({ product, related })
  } catch (err) {
    console.error('[GET /api/products/[slug]]', err)
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
