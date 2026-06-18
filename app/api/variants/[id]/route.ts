export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const variant = await prisma.productVariant.findUnique({
      where: { id: params.id, isActive: true },
      include: { images: { orderBy: { order: 'asc' } } },
    })

    if (!variant) {
      return NextResponse.json({ error: 'ویژگی یافت نشد' }, { status: 404 })
    }

    return NextResponse.json({ variant })
  } catch (err) {
    console.error('[GET /api/variants/[id]]', err)
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
