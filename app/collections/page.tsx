import { Suspense } from 'react'
import { prisma } from '@/lib/prisma'
import { ProductQuerySchema } from '@/lib/validations/product'
import ProductCard from '@/components/ProductCard'
import ProductSearch from '@/components/ProductSearch'
import ProductPagination from '@/components/ProductPagination'
import Link from 'next/link'

interface PageProps {
  searchParams: { [key: string]: string | string[] | undefined }
}

async function getProducts(searchParams: PageProps['searchParams']) {
  const parsed = ProductQuerySchema.safeParse(searchParams)
  const query = parsed.success ? parsed.data : { page: 1, limit: 12, sort: 'newest' as const, category: undefined, search: undefined, featured: false }
  const { category, search, page, limit } = query

  const where = {
    isActive: true,
    ...(category ? { category: { slug: category } } : {}),
    ...(search ? {
      OR: [
        { name: { contains: search, mode: 'insensitive' as const } },
        { subtitle: { contains: search, mode: 'insensitive' as const } },
        { description: { contains: search, mode: 'insensitive' as const } },
        { tags: { some: { tag: { contains: search, mode: 'insensitive' as const } } } },
      ],
    } : {}),
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        category: { select: { name: true, slug: true } },
        variants: {
          where: { isDefault: true },
          take: 1,
          select: { price: true, comparePrice: true, gradient: true, stock: true },
        },
      },
    }),
    prisma.product.count({ where }),
  ])

  return { products, total, page, limit, totalPages: Math.ceil(total / limit) }
}

async function getCategories() {
  return prisma.category.findMany({ orderBy: { order: 'asc' } })
}

export const dynamic = 'force-dynamic'

export default async function CollectionsPage({ searchParams }: PageProps) {
  const [{ products, total, page, totalPages }, categories] = await Promise.all([
    getProducts(searchParams),
    getCategories(),
  ])

  const activeCategory = (searchParams.category as string) ?? ''

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Header */}
      <section className="bg-[#0F0E0D] pt-36 pb-20 text-center px-6">
        <span className="text-[#C9A84C] text-[9px] tracking-[0.7em] uppercase serif block mb-6">
          melifa · کالکشن
        </span>
        <h1 className="text-white" style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', fontWeight: 200 }}>
          محصولات ما
        </h1>
        <p className="text-white/30 text-xs tracking-widest mt-4">
          انتخاب‌شده با دقت، ساخته‌شده با عشق
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-14 pb-24">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/collections"
              className={`text-[10px] tracking-[0.25em] uppercase px-4 py-2.5 border transition-colors ${
                !activeCategory
                  ? 'bg-[#C9A84C] text-white border-[#C9A84C]'
                  : 'border-[#C9A84C]/20 text-[#0F0E0D]/50 hover:border-[#C9A84C] hover:text-[#C9A84C]'
              }`}
            >
              همه
            </Link>
            {categories.map(cat => (
              <Link
                key={cat.slug}
                href={`/collections?category=${cat.slug}`}
                className={`text-[10px] tracking-[0.25em] uppercase px-4 py-2.5 border transition-colors ${
                  activeCategory === cat.slug
                    ? 'bg-[#C9A84C] text-white border-[#C9A84C]'
                    : 'border-[#C9A84C]/20 text-[#0F0E0D]/50 hover:border-[#C9A84C] hover:text-[#C9A84C]'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="md:mr-auto w-full md:w-72">
            <Suspense>
              <ProductSearch />
            </Suspense>
          </div>
        </div>

        <p className="text-[#0F0E0D]/30 text-xs mb-10">
          {total.toLocaleString('fa-IR')} محصول یافت شد
        </p>

        {products.length === 0 ? (
          <div className="text-center py-32">
            <p className="text-[#0F0E0D]/30 text-sm mb-4">محصولی یافت نشد</p>
            <Link href="/collections" className="text-[#C9A84C] text-xs tracking-[0.2em] underline underline-offset-4">
              نمایش همه محصولات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
            {products.map(product => {
              const variant = product.variants[0]
              return (
                <ProductCard
                  key={product.id}
                  slug={product.slug}
                  name={product.name}
                  subtitle={product.subtitle ?? ''}
                  price={variant?.price ?? 0}
                  comparePrice={variant?.comparePrice}
                  gradient={variant?.gradient ?? '135deg, #c9a84c, #8b6914'}
                  category={product.category.name}
                />
              )
            })}
          </div>
        )}

        <Suspense>
          <ProductPagination page={page} totalPages={totalPages} />
        </Suspense>
      </div>
    </div>
  )
}
