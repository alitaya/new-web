import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const ConsultationSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  skinType: z.string().optional(),
  concern: z.string().optional(),
  message: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = ConsultationSchema.parse(body)
    // In a real deployment, send an email or save to a CMS here
    console.log('Consultation request:', data)
    return NextResponse.json({ success: true, message: 'درخواست مشاوره شما ثبت شد. به زودی با شما تماس می‌گیریم.' })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues[0]?.message ?? 'خطای اعتبارسنجی' }, { status: 400 })
    }
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
