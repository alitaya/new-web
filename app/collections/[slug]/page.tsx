import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import ProductCard from '@/components/ProductCard'
import ProductConsultationCTA from '@/components/ProductConsultationCTA'
import { products, getProductBySlug, getRelatedProducts } from '@/data/products'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug)
  if (!product) return {}
  return {
    title: `${product.name} | melifa`,
    description: product.description,
  }
}

export default function ProductDetailPage({ params }: Props) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const related = getRelatedProducts(product)

  return (
    <>
      <div className="bg-[#FAF7F2] pt-24 pb-4 px-6 md:px-10 border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[10px] tracking-wide text-[#0F0E0D]/40">
          <Link href="/" className="hover:text-[#C9A84C] transition-colors">خانه</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-[#C9A84C] transition-colors">کالکشن</Link>
          <span>/</span>
          <span className="text-[#0F0E0D]/70">{product.name}</span>
        </div>
      </div>

      <section className="bg-[#FAF7F2] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="sticky top-24">
              <div className={`aspect-square relative overflow-hidden bg-gradient-to-br ${product.gradient}`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/10 serif" style={{ fontSize: '12rem', fontWeight: 200, lineHeight: 1 }}>M</span>
                </div>
                <div className="absolute bottom-6 inset-x-6 text-center">
                  <p className="text-white/30 text-[9px] tracking-[0.4em] uppercase">melifa cosmetics</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div>
                <span className="text-[#C9A84C] text-[9px] tracking-[0.5em] uppercase block mb-3">
                  {product.category}
                </span>
                <h1 className="text-[#0F0E0D] mb-2" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 300 }}>
                  {product.name}
                </h1>
                <p className="text-[#0F0E0D]/50 text-sm">{product.subtitle}</p>
              </div>

              <p className="text-[#0F0E0D]/60 text-sm leading-loose">{product.description}</p>

              {product.benefits.length > 0 && (
                <div>
                  <h3 className="text-[#0F0E0D] text-[10px] tracking-[0.3em] uppercase mb-4">مزایا</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {product.benefits.map((b, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-[#C9A84C] text-xs flex-shrink-0">◆</span>
                        <span className="text-[#0F0E0D]/60 text-xs">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-baseline gap-3">
                <span className="text-[#0F0E0D] text-2xl font-light">
                  {product.price.toLocaleString('fa-IR')} تومان
                </span>
                <span className="text-[#0F0E0D]/30 text-xs">{product.volume}</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/consultation" className="btn-gold text-center flex-1">
                  سفارش و مشاوره
                </Link>
                <a href="https://t.me/melifa_cosmetics" target="_blank" rel="noopener noreferrer" className="btn-outline-gold text-center flex-1">
                  سفارش در تلگرام
                </a>
              </div>

              <ProductConsultationCTA productSlug={product.slug} productName={product.name} />

              <div className="flex gap-6 pt-2 border-t border-[#C9A84C]/10">
                {['ارسال رایگان بالای ۲م', 'مجوز بهداشت', 'بدون آزمایش حیوانی'].map((b, i) => (
                  <p key={i} className="text-[#0F0E0D]/30 text-[9px] tracking-wide">{b}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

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
                  {product.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs">
                      <span className="text-[#C9A84C] flex-shrink-0 mt-0.5">—</span>
                      <span className="text-[#0F0E0D]/60">{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-[#C9A84C] text-[9px] tracking-[0.45em] uppercase mb-5">طریقه استفاده</h2>
              <p className="text-[#0F0E0D]/60 text-sm leading-loose">{product.howToUse}</p>
              <div className="mt-6 p-4 bg-[#FBF5E9] border border-[#C9A84C]/20">
                <p className="text-[#0F0E0D]/50 text-[10px] leading-loose">
                  برای روتین شخصی‌سازی‌شده، از مشاوره رایگان ما استفاده کنید.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-[#FAF7F2] py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <h2 className="text-[#0F0E0D] mb-10" style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)', fontWeight: 300 }}>
              محصولات مشابه
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {related.map(p => (
                <ProductCard
                  key={p.id}
                  slug={p.slug}
                  name={p.name}
                  subtitle={p.subtitle}
                  price={p.price}
                  comparePrice={undefined}
                  gradient={p.gradient}
                  category={p.category}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
