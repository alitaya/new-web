import { z } from 'zod'

export const CategoryQuerySchema = z.object({
  withCount: z.string().optional().transform(v => v === 'true'),
})

export type CategoryQuery = z.infer<typeof CategoryQuerySchema>
