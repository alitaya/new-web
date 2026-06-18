import { prisma } from '@/lib/prisma'
import ProductForm from '@/components/admin/ProductForm'

export const dynamic = 'force-dynamic'

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } })

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-semibold text-white mb-6">محصول جدید</h1>
      <ProductForm categories={categories} />
    </div>
  )
}
