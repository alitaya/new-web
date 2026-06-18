type NotificationPayload = Record<string, unknown>

interface NotificationResult {
  success: boolean
  channel: string
  error?: string
}

// ── Console logger (dev) ──────────────────────────────────────
function consoleLog(channel: string, payload: NotificationPayload) {
  if (process.env.NODE_ENV === 'development') {
    console.log(`\n📬 [melifa notification] channel=${channel}`)
    console.log(JSON.stringify(payload, null, 2))
    console.log('─'.repeat(50))
  }
}

// ── Placeholder: real email (future) ─────────────────────────
async function sendEmail(payload: NotificationPayload): Promise<NotificationResult> {
  consoleLog('email', payload)
  // TODO: wire up Resend / Nodemailer / SendGrid
  return { success: true, channel: 'email' }
}

// ── Placeholder: real SMS (future) ───────────────────────────
async function sendSMS(payload: NotificationPayload): Promise<NotificationResult> {
  consoleLog('sms', payload)
  // TODO: wire up Melipayam / Kavenegar
  return { success: true, channel: 'sms' }
}

// ── Placeholder: Telegram bot (future) ───────────────────────
async function sendTelegram(payload: NotificationPayload): Promise<NotificationResult> {
  consoleLog('telegram', payload)
  // TODO: wire up Telegram Bot API
  return { success: true, channel: 'telegram' }
}

// ── Public API ────────────────────────────────────────────────

export async function notifyConsultationRequest(data: {
  name: string
  phone: string
  skinType: string
  skinConcerns: string[]
  preferredContact: string
  productSlug?: string
}) {
  const payload = {
    type: 'consultation_request',
    ...data,
    receivedAt: new Date().toISOString(),
  }

  const results = await Promise.allSettled([
    sendEmail({ ...payload, to: process.env.ADMIN_EMAIL ?? 'admin@melifa.ir' }),
    sendTelegram({ ...payload, chatId: process.env.TELEGRAM_ADMIN_CHAT_ID }),
  ])

  return results
}

export async function notifyContactSubmission(data: {
  name: string
  phone: string
  subject: string
  message: string
}) {
  const payload = {
    type: 'contact_form',
    ...data,
    receivedAt: new Date().toISOString(),
  }

  const results = await Promise.allSettled([
    sendEmail({ ...payload, to: process.env.ADMIN_EMAIL ?? 'admin@melifa.ir' }),
    sendSMS({ to: process.env.ADMIN_PHONE ?? '', body: `پیام جدید از ${data.name}: ${data.subject}` }),
  ])

  return results
}

export async function notifyLeadCaptured(data: {
  name: string
  phone: string
  source: string
}) {
  consoleLog('lead', { type: 'new_lead', ...data })
}
