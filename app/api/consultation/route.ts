export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ConsultationSchema } from '@/lib/validations/consultation'
import { consultationLimit } from '@/lib/rateLimit'
import { notifyConsultationRequest } from '@/lib/services/notification'

function getIP(req: NextRequest) {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    req.headers.get('x-real-ip') ??
    '127.0.0.1'
  )
}

export async function POST(req: NextRequest) {
  const ip = getIP(req)
  const limit = consultationLimit(ip)

  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'تعداد درخواست‌های شما از حد مجاز تجاوز کرده. لطفاً یک ساعت دیگر امتحان کنید.' },
      { status: 429 },
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'داده‌های ارسالی نامعتبر است.' }, { status: 400 })
  }

  const parsed = ConsultationSchema.safeParse(body)
  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors
    return NextResponse.json({ error: 'اطلاعات ناقص است.', fields: errors }, { status: 422 })
  }

  const data = parsed.data

  const record = await prisma.consultationRequest.create({
    data: {
      name:             data.name,
      phone:            data.phone,
      whatsapp:         data.whatsapp,
      telegram:         data.telegram,
      preferredContact: data.preferredContact,
      skinType:         data.skinType,
      skinConcerns:     data.skinConcerns,
      beautyGoals:      data.beautyGoals,
      budget:           data.budget,
      message:          data.message,
      productSlug:      data.productSlug,
      source:           data.source,
      ipAddress:        ip,
      userAgent:        req.headers.get('user-agent') ?? undefined,
    },
  })

  // Fire-and-forget — don't fail the request if notification fails
  notifyConsultationRequest({
    name:            data.name,
    phone:           data.phone,
    skinType:        data.skinType,
    skinConcerns:    data.skinConcerns,
    preferredContact: data.preferredContact,
    productSlug:     data.productSlug,
  }).catch(console.error)

  return NextResponse.json(
    { success: true, id: record.id },
    { status: 201 },
  )
}
