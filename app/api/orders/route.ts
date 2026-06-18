import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { createOrderSchema } from '@/lib/validations/order'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const data = createOrderSchema.parse(body)

    const variantIds = data.items.map(i => i.variantId)
    const variants = await prisma.productVariant.findMany({
      where: { id: { in: variantIds } },
      include: { product: { select: { name: true, isActive: true } } },
    })

    if (variants.length !== variantIds.length) {
      return NextResponse.json({ error: 'یک یا چند محصول یافت نشد' }, { status: 400 })
    }

    for (const v of variants) {
      if (!v.product.isActive) {
        return NextResponse.json({ error: `محصول "${v.product.name}" فعال نیست` }, { status: 400 })
      }
      const item = data.items.find(i => i.variantId === v.id)!
      if (v.stock < item.quantity) {
        return NextResponse.json({ error: `موجودی "${v.product.name}" کافی نیست` }, { status: 400 })
      }
    }

    const orderItems = data.items.map(item => {
      const variant   = variants.find(v => v.id === item.variantId)!
      const unitPrice = variant.comparePrice ?? variant.price
      return {
        variantId: item.variantId,
        quantity:  item.quantity,
        unitPrice,
      }
    })

    const total    = orderItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0)
    const shipping = data.shippingAddress
    const orderNumber = `MEL-${Date.now()}`

    const order = await prisma.order.create({
      data: {
        orderNumber,
        total,
        notes:       data.notes,
        guestName:   shipping.fullName,
        guestPhone:  shipping.phone,
        addressLine: `${shipping.province}، ${shipping.city}، ${shipping.address}`,
        postalCode:  shipping.postalCode,
        items: {
          create: orderItems,
        },
      },
    })

    return NextResponse.json({ success: true, orderId: order.id, total })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues[0]?.message ?? 'خطای اعتبارسنجی' }, { status: 422 })
    }
    console.error('[POST /api/orders]', err)
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
