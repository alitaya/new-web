import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const ContactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = ContactSchema.parse(body)
    // In a real deployment, send an email here
    console.log('Contact form:', data)
    return NextResponse.json({ success: true, message: 'پیام شما دریافت شد. به زودی پاسخ می‌دهیم.' })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues[0]?.message ?? 'خطای اعتبارسنجی' }, { status: 400 })
    }
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
