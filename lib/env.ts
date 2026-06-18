import { z } from 'zod'

const envSchema = z.object({
  DATABASE_URL:      z.string().min(1),
  NEXTAUTH_SECRET:   z.string().min(16).optional().default('dev-secret-change-in-production'),
  NEXTAUTH_URL:      z.string().url().optional().default('http://localhost:3000'),
  NODE_ENV:          z.enum(['development', 'production', 'test']).default('development'),

  // Payment providers (optional in dev)
  ZARINPAL_MERCHANT: z.string().optional(),
  IDPAY_API_KEY:     z.string().optional(),
  NEXTPAY_API_KEY:   z.string().optional(),
  PAYMENT_CALLBACK_BASE: z.string().url().optional().default('http://localhost:3000'),
  ACTIVE_PAYMENT_PROVIDER: z.enum(['ZARINPAL', 'IDPAY', 'NEXTPAY']).optional().default('ZARINPAL'),

  // Notifications
  ADMIN_EMAIL:   z.string().email().optional(),
  ADMIN_PHONE:   z.string().optional(),
  TELEGRAM_ADMIN_CHAT_ID: z.string().optional(),

  // Social
  NEXT_PUBLIC_WHATSAPP: z.string().optional(),
  NEXT_PUBLIC_TELEGRAM: z.string().optional(),
})

// Validate once at startup (server-side only)
let _env: z.infer<typeof envSchema> | undefined

export function getEnv() {
  if (typeof window !== 'undefined') {
    throw new Error('getEnv() must not be called on the client')
  }
  if (!_env) {
    const parsed = envSchema.safeParse(process.env)
    if (!parsed.success) {
      console.error('❌ Invalid environment variables:')
      console.error(parsed.error.flatten().fieldErrors)
      // In production, crash. In dev, warn and continue.
      if (process.env.NODE_ENV === 'production') {
        throw new Error('Invalid environment configuration')
      }
    }
    _env = parsed.success ? parsed.data : (process.env as unknown as z.infer<typeof envSchema>)
  }
  return _env
}
