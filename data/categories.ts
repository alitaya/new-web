export interface Category {
  slug: string
  name: string
}

export const categories: Category[] = [
  { slug: 'skin-care', name: 'مراقبت پوست' },
  { slug: 'makeup', name: 'آرایش' },
  { slug: 'perfume', name: 'عطر' },
  { slug: 'hair-care', name: 'مراقبت مو' },
  { slug: 'sets', name: 'مجموعه ویژه' },
]

const categoryMap: Record<string, string> = {
  'مراقبت پوست': 'skin-care',
  'آرایش': 'makeup',
  'عطر': 'perfume',
  'مراقبت مو': 'hair-care',
  'مجموعه ویژه': 'sets',
}

export function getCategorySlug(name: string): string {
  return categoryMap[name] ?? 'all'
}
