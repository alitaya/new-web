export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { CategoryQuerySchema } from '@/lib/validations/category'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl
    const parsed = CategoryQuerySchema.safeParse({
      withCount: searchParams.get('withCount') ?? undefined,
    })
    if (!parsed.success) {
      return NextResponse.json({ error: 'پارامترهای نامعتبر' }, { status: 400 })
    }

    const { withCount } = parsed.data

    const categories = await prisma.category.findMany({
      orderBy: { order: 'asc' },
      include: withCount
        ? { _count: { select: { products: { where: { isActive: true } } } } }
        : undefined,
    })

    return NextResponse.json({ categories })
  } catch (err) {
    console.error('[GET /api/categories]', err)
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
