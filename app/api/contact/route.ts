export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ContactSchema } from '@/lib/validations/contact'
import { contactLimit } from '@/lib/rateLimit'
import { notifyContactSubmission } from '@/lib/services/notification'

function getIP(req: NextRequest) {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    req.headers.get('x-real-ip') ??
    '127.0.0.1'
  )
}

export async function POST(req: NextRequest) {
  const ip = getIP(req)
  const limit = contactLimit(ip)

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

  const parsed = ContactSchema.safeParse(body)
  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors
    return NextResponse.json({ error: 'اطلاعات ناقص است.', fields: errors }, { status: 422 })
  }

  const data = parsed.data

  await prisma.lead.create({
    data: {
      name:      data.name,
      phone:     data.phone,
      email:     data.email || undefined,
      source:    'contact-form',
      message:   `${data.subject}: ${data.message}`,
      ipAddress: ip,
      userAgent: req.headers.get('user-agent') ?? undefined,
    },
  })

  notifyContactSubmission({
    name:    data.name,
    phone:   data.phone,
    subject: data.subject,
    message: data.message,
  }).catch(console.error)

  return NextResponse.json({ success: true }, { status: 201 })
}
