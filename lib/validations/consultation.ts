import { z } from 'zod'

export const ConsultationSchema = z.object({
  name: z.string().min(2, 'نام باید حداقل ۲ کاراکتر باشد').max(80),
  phone: z
    .string()
    .regex(/^(\+98|0)?9\d{9}$/, 'شماره تلفن معتبر وارد کنید')
    .transform(v => v.replace(/^(\+98)/, '0')),
  whatsapp: z.string().optional(),
  telegram: z.string().optional(),
  preferredContact: z.enum(['PHONE', 'WHATSAPP', 'TELEGRAM']).default('PHONE'),
  skinType: z.string().min(1, 'نوع پوست را انتخاب کنید'),
  skinConcerns: z.array(z.string()).min(1, 'حداقل یک نگرانی پوستی انتخاب کنید'),
  beautyGoals: z.array(z.string()).default([]),
  budget: z.string().optional(),
  message: z.string().max(1000).optional(),
  productSlug: z.string().optional(),
  source: z.string().default('consultation-page'),
})

export type ConsultationInput = z.infer<typeof ConsultationSchema>
