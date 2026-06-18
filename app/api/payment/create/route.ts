import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getPaymentProvider } from '@/lib/payment/factory'
import { getEnv } from '@/lib/env'

export const dynamic = 'force-dynamic'

const schema = z.object({
  orderId: z.string().cuid(),
  mobile:  z.string().optional(),
  email:   z.string().email().optional(),
})

export async function POST(req: Request) {
  try {
    const env = getEnv()
    const body = await req.json()
    const { orderId, mobile, email } = schema.parse(body)

    const order = await prisma.order.findUnique({ where: { id: orderId } })
    if (!order) {
      return NextResponse.json({ error: 'سفارش یافت نشد' }, { status: 404 })
    }
    if (order.status !== 'PENDING') {
      return NextResponse.json({ error: 'این سفارش قبلاً پرداخت شده است' }, { status: 400 })
    }

    const provider = getPaymentProvider()
    const callbackUrl = `${env.PAYMENT_CALLBACK_BASE}/api/payment/callback?orderId=${orderId}`

    const result = await provider.createPayment({
      amount:      order.total,
      orderId,
      description: `پرداخت سفارش ${order.orderNumber}`,
      callbackUrl,
      mobile,
      email,
    })

    if (!result.success || !result.authority || !result.paymentUrl) {
      await prisma.transaction.create({
        data: {
          orderId,
          provider:      provider.name as 'ZARINPAL' | 'IDPAY' | 'NEXTPAY',
          amount:        order.total,
          status:        'FAILED',
          failureReason: result.error,
        },
      })
      return NextResponse.json({ error: result.error ?? 'خطا در ایجاد پرداخت' }, { status: 502 })
    }

    await prisma.transaction.create({
      data: {
        orderId,
        provider:  provider.name as 'ZARINPAL' | 'IDPAY' | 'NEXTPAY',
        amount:    order.total,
        authority: result.authority,
        status:    'PENDING',
      },
    })

    return NextResponse.json({ success: true, paymentUrl: result.paymentUrl })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues[0]?.message ?? 'خطای اعتبارسنجی' }, { status: 422 })
    }
    console.error('[POST /api/payment/create]', err)
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
