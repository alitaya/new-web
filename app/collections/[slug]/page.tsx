import { notFound } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import VariantSelector from '@/components/VariantSelector'
import ProductCard from '@/components/ProductCard'
import ProductConsultationCTA from '@/components/ProductConsultationCTA'

interface Props {
  params: { slug: string }
}

async function getProduct(slug: string) {
  return prisma.product.findUnique({
    where: { slug, isActive: true },
    include: {
      category: true,
      variants: {
        where: { isActive: true },
        orderBy: [{ isDefault: 'desc' }, { price: 'asc' }],
        include: { images: { orderBy: { order: 'asc' } } },
      },
      images: { orderBy: { order: 'asc' } },
      benefits: { orderBy: { order: 'asc' } },
      ingredients: { orderBy: { order: 'asc' } },
      videos: { orderBy: { order: 'asc' } },
    },
  })
}

async function getRelated(categoryId: string, excludeSlug: string) {
  return prisma.product.findMany({
    where: { categoryId, isActive: true, NOT: { slug: excludeSlug } },
    take: 3,
    include: {
      category: { select: { name: true } },
      variants: {
        where: { isDefault: true },
        take: 1,
        select: { price: true, comparePrice: true, gradient: true },
      },
    },
  })
}

export const dynamic = 'force-dynamic'

export default async function ProductDetailPage({ params }: Props) {
  const product = await getProduct(params.slug)
  if (!product) notFound()

  const related = await getRelated(product.categoryId, product.slug)
  const defaultVariant = product.variants.find(v => v.isDefault) ?? product.variants[0]
  const primaryGradient = defaultVariant?.gradient ?? '135deg, #c9a84c, #8b6914'

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-[#FAF7F2] pt-24 pb-4 px-6 md:px-10 border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[10px] tracking-wide text-[#0F0E0D]/40">
          <Link href="/" className="hover:text-[#C9A84C] transition-colors">خانه</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-[#C9A84C] transition-colors">کالکشن</Link>
          <span>/</span>
          <Link href={`/collections?category=${product.category.slug}`} className="hover:text-[#C9A84C] transition-colors">
            {product.category.name}
          </Link>
          <span>/</span>
          <span className="text-[#0F0E0D]/70">{product.name}</span>
        </div>
      </div>

      {/* Main product */}
      <section className="bg-[#FAF7F2] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">

            {/* Image */}
            <div className="sticky top-24">
              <div
                className="aspect-square relative overflow-hidden"
                style={{ background: `linear-gradient(${primaryGradient})` }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/10 serif" style={{ fontSize: '12rem', fontWeight: 200, lineHeight: 1 }}>M</span>
                </div>
                <div className="absolute bottom-6 inset-x-6 text-center">
                  <p className="text-white/30 text-[9px] tracking-[0.4em] uppercase">melifa cosmetics</p>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-[#C9A84C] text-[9px] tracking-[0.5em] uppercase block mb-3">
                  {product.category.name}
                </span>
                <h1 className="text-[#0F0E0D] mb-2" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 300 }}>
                  {product.name}
                </h1>
                {product.subtitle && (
                  <p className="text-[#0F0E0D]/50 text-sm">{product.subtitle}</p>
                )}
              </div>

              <p className="text-[#0F0E0D]/60 text-sm leading-loose">{product.description}</p>

              {/* Benefits */}
              {product.benefits.length > 0 && (
                <div>
                  <h3 className="text-[#0F0E0D] text-[10px] tracking-[0.3em] uppercase mb-4">مزایا</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {product.benefits.map(b => (
                      <div key={b.id} className="flex items-center gap-2">
                        <span className="text-[#C9A84C] text-xs flex-shrink-0">◆</span>
                        <span className="text-[#0F0E0D]/60 text-xs">{b.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Variant selector */}
              {product.variants.length > 0 && (
                <VariantSelector variants={product.variants} />
              )}

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/consultation" className="btn-gold text-center flex-1">
                  سفارش و مشاوره
                </Link>
                <a href="#telegram" className="btn-outline-gold text-center flex-1">
                  سفارش در تلگرام
                </a>
              </div>

              {/* Consultation CTA */}
              <ProductConsultationCTA productSlug={product.slug} productName={product.name} />

              {/* Trust */}
              <div className="flex gap-6 pt-2 border-t border-[#C9A84C]/10">
                {['ارسال رایگان بالای ۲م', 'مجوز بهداشت', 'بدون آزمایش حیوانی'].map((b, i) => (
                  <p key={i} className="text-[#0F0E0D]/30 text-[9px] tracking-wide">{b}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-3 gap-10">
            <div>
              <h2 className="text-[#C9A84C] text-[9px] tracking-[0.45em] uppercase mb-5">توضیحات</h2>
              <p className="text-[#0F0E0D]/60 text-sm leading-loose">{product.longDescription}</p>
            </div>

            {product.ingredients.length > 0 && (
              <div>
                <h2 className="text-[#C9A84C] text-[9px] tracking-[0.45em] uppercase mb-5">ترکیبات کلیدی</h2>
                <ul className="space-y-2">
                  {product.ingredients.map(ing => (
                    <li key={ing.id} className="flex items-start gap-2 text-xs">
                      <span className={`flex-shrink-0 mt-0.5 ${ing.isKeyActive ? 'text-[#C9A84C]' : 'text-[#0F0E0D]/20'}`}>—</span>
                      <span className="text-[#0F0E0D]/60">
                        {ing.name}
                        {ing.isKeyActive && <span className="text-[#C9A84C] mr-1 text-[9px]">★</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-[#C9A84C] text-[9px] tracking-[0.45em] uppercase mb-5">طریقه استفاده</h2>
              <p className="text-[#0F0E0D]/60 text-sm leading-loose">{product.howToUse}</p>
              {product.warnings && (
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200/50">
                  <p className="text-amber-700/70 text-[10px] leading-loose">{product.warnings}</p>
                </div>
              )}
              <div className="mt-6 p-4 bg-[#FBF5E9] border border-[#C9A84C]/20">
                <p className="text-[#0F0E0D]/50 text-[10px] leading-loose">
                  برای روتین شخصی‌سازی‌شده، از مشاوره رایگان ما استفاده کنید.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-[#FAF7F2] py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <h2 className="text-[#0F0E0D] mb-10" style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)', fontWeight: 300 }}>
              محصولات مشابه
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {related.map(p => {
                const variant = p.variants[0]
                return (
                  <ProductCard
                    key={p.id}
                    slug={p.slug}
                    name={p.name}
                    subtitle={''}
                    price={variant?.price ?? 0}
                    comparePrice={variant?.comparePrice}
                    gradient={variant?.gradient ?? '135deg, #c9a84c, #8b6914'}
                    category={p.category.name}
                  />
                )
              })}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
