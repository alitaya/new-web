import { z } from 'zod'

export const ProductQuerySchema = z.object({
  category: z.string().optional(),
  search:   z.string().optional(),
  page:     z.coerce.number().int().min(1).default(1),
  limit:    z.coerce.number().int().min(1).max(50).default(12),
  sort:     z.enum(['newest', 'price_asc', 'price_desc', 'popular']).default('newest'),
  featured: z.string().optional().transform(v => v === 'true'),
})

export type ProductQuery = z.infer<typeof ProductQuerySchema>
