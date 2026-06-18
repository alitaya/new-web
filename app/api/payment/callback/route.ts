import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getPaymentProvider } from '@/lib/payment/factory'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const orderId   = searchParams.get('orderId') ?? ''
  const authority = searchParams.get('Authority') ?? searchParams.get('id') ?? searchParams.get('trans_id') ?? ''
  const status    = searchParams.get('Status')    ?? searchParams.get('status') ?? ''

  const baseUrl = process.env.NEXTAUTH_URL ?? 'http://localhost:3000'

  if (!orderId || !authority) {
    return NextResponse.redirect(`${baseUrl}/payment/failed?reason=invalid_callback`)
  }

  const transaction = await prisma.transaction.findFirst({
    where: { orderId, authority },
  })

  if (!transaction) {
    return NextResponse.redirect(`${baseUrl}/payment/failed?reason=transaction_not_found`)
  }

  if (transaction.status === 'SUCCESS') {
    return NextResponse.redirect(`${baseUrl}/payment/success?orderId=${orderId}&refId=${transaction.providerRefId}`)
  }

  const order = await prisma.order.findUnique({ where: { id: orderId } })
  if (!order) {
    return NextResponse.redirect(`${baseUrl}/payment/failed?reason=order_not_found`)
  }

  const provider = getPaymentProvider()
  const result = await provider.verifyPayment({
    authority,
    amount: order.total,
    orderId,
    status,
  })

  if (result.success && result.refId) {
    await prisma.$transaction([
      prisma.transaction.update({
        where: { id: transaction.id },
        data: {
          status:        'SUCCESS',
          providerRefId: result.refId,
          callbackData:  { cardPan: result.cardPan ?? null },
        },
      }),
      prisma.order.update({
        where: { id: orderId },
        data:  { status: 'CONFIRMED' },
      }),
    ])

    return NextResponse.redirect(`${baseUrl}/payment/success?orderId=${orderId}&refId=${result.refId}`)
  }

  await prisma.transaction.update({
    where: { id: transaction.id },
    data: { status: 'FAILED', failureReason: result.error },
  })

  return NextResponse.redirect(`${baseUrl}/payment/failed?orderId=${orderId}&reason=verification_failed`)
}
