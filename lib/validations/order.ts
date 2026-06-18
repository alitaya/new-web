import { z } from 'zod'

export const createOrderSchema = z.object({
  items: z.array(z.object({
    variantId: z.string().cuid(),
    quantity:  z.number().int().min(1).max(99),
  })).min(1),
  shippingAddress: z.object({
    fullName: z.string().min(2).max(100),
    phone:    z.string().regex(/^09\d{9}$/, 'شماره موبایل معتبر نیست'),
    province: z.string().min(2).max(50),
    city:     z.string().min(2).max(50),
    address:  z.string().min(10).max(500),
    postalCode: z.string().regex(/^\d{10}$/, 'کد پستی باید ۱۰ رقم باشد'),
  }),
  notes: z.string().max(500).optional(),
})

export type CreateOrderInput = z.infer<typeof createOrderSchema>
