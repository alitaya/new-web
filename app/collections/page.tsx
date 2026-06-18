import { Suspense } from 'react'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import ProductSearch from '@/components/ProductSearch'
import ProductPagination from '@/components/ProductPagination'
import { products } from '@/data/products'
import { categories, getCategorySlug } from '@/data/categories'

interface PageProps {
  searchParams: { [key: string]: string | string[] | undefined }
}

const LIMIT = 12

export default function CollectionsPage({ searchParams }: PageProps) {
  const activeCategory = (searchParams.category as string) ?? ''
  const search = ((searchParams.search as string) ?? '').toLowerCase()
  const page = Math.max(1, Number(searchParams.page ?? 1))

  let filtered = products.filter(p => {
    const matchCategory = !activeCategory || getCategorySlug(p.category) === activeCategory
    const matchSearch = !search ||
      p.name.toLowerCase().includes(search) ||
      p.subtitle.toLowerCase().includes(search) ||
      p.description.toLowerCase().includes(search)
    return matchCategory && matchSearch
  })

  const total = filtered.length
  const totalPages = Math.ceil(total / LIMIT)
  const paginated = filtered.slice((page - 1) * LIMIT, page * LIMIT)

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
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

        {paginated.length === 0 ? (
          <div className="text-center py-32">
            <p className="text-[#0F0E0D]/30 text-sm mb-4">محصولی یافت نشد</p>
            <Link href="/collections" className="text-[#C9A84C] text-xs tracking-[0.2em] underline underline-offset-4">
              نمایش همه محصولات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
            {paginated.map(product => (
              <ProductCard
                key={product.id}
                slug={product.slug}
                name={product.name}
                subtitle={product.subtitle}
                price={product.price}
                comparePrice={undefined}
                gradient={product.gradient}
                category={product.category}
              />
            ))}
          </div>
        )}

        <Suspense>
          <ProductPagination page={page} totalPages={totalPages} />
        </Suspense>
      </div>
    </div>
  )
}
