import { z } from 'zod'

export const ContactSchema = z.object({
  name: z.string().min(2, 'نام باید حداقل ۲ کاراکتر باشد').max(80),
  phone: z
    .string()
    .regex(/^(\+98|0)?9\d{9}$/, 'شماره تلفن معتبر وارد کنید')
    .transform(v => v.replace(/^(\+98)/, '0')),
  email: z.email('ایمیل معتبر وارد کنید').optional().or(z.literal('')),
  subject: z.string().min(1, 'موضوع را انتخاب کنید'),
  message: z.string().min(10, 'پیام باید حداقل ۱۰ کاراکتر باشد').max(2000),
})

export type ContactInput = z.infer<typeof ContactSchema>
