import { prisma } from '@/lib/prisma'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    orderBy: [{ isFeatured: 'desc' }, { publishedAt: 'desc' }],
  })

  const featured = posts.filter(p => p.isFeatured)
  const rest = posts.filter(p => !p.isFeatured)

  const categories = Array.from(new Set(posts.map(p => p.category)))

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Hero */}
      <section className="bg-[#0F0E0D] pt-36 pb-20 text-center px-6">
        <span className="text-[#C9A84C] text-[9px] tracking-[0.7em] uppercase serif block mb-6">
          melifa · مجله زیبایی
        </span>
        <h1 className="text-white mb-4" style={{ fontSize: 'clamp(2.5rem,8vw,5rem)', fontWeight: 200 }}>
          مجله melifa
        </h1>
        <p className="text-white/40 text-sm max-w-md mx-auto leading-loose">
          راهنمای تخصصی مراقبت از پوست، مو و انتخاب محصولات زیبایی
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">

        {/* Featured */}
        {featured.length > 0 && (
          <section className="mb-20">
            <p className="text-[#C9A84C] text-[10px] tracking-[0.4em] uppercase mb-8">مقالات ویژه</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map(post => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                  <div
                    className="aspect-video relative overflow-hidden mb-5"
                    style={{ background: `linear-gradient(${post.coverGradient})` }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                      <span className="text-white text-6xl serif font-light">M</span>
                    </div>
                    <div className="absolute top-3 right-3 bg-[#C9A84C] text-white text-[8px] tracking-[0.2em] uppercase px-2 py-1">
                      ویژه
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[#C9A84C] text-[9px] tracking-[0.3em] uppercase">{post.category}</span>
                      <span className="text-[#0F0E0D]/20 text-xs">·</span>
                      <span className="text-[#0F0E0D]/30 text-xs">{post.readingMinutes} دقیقه</span>
                    </div>
                    <h2 className="text-[#0F0E0D] font-medium mb-2 group-hover:text-[#C9A84C] transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-[#0F0E0D]/50 text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* All posts */}
        {rest.length > 0 && (
          <section>
            <p className="text-[#C9A84C] text-[10px] tracking-[0.4em] uppercase mb-8">همه مقالات</p>
            <div className="grid md:grid-cols-2 gap-8">
              {rest.map(post => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group flex gap-5 items-start">
                  <div
                    className="w-28 h-20 flex-shrink-0 relative overflow-hidden"
                    style={{ background: `linear-gradient(${post.coverGradient})` }}
                  >
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[#C9A84C] text-[9px] tracking-[0.25em] uppercase">{post.category}</span>
                      <span className="text-[#0F0E0D]/20">·</span>
                      <span className="text-[#0F0E0D]/30 text-[10px]">{post.readingMinutes} دقیقه</span>
                    </div>
                    <h3 className="text-[#0F0E0D] text-sm font-medium mb-1 group-hover:text-[#C9A84C] transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-[#0F0E0D]/40 text-xs leading-relaxed line-clamp-2">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {posts.length === 0 && (
          <div className="text-center py-32">
            <p className="text-[#0F0E0D]/30 text-sm">مقاله‌ای موجود نیست</p>
          </div>
        )}
      </div>

      {/* CTA */}
      <section className="bg-[#0F0E0D] py-20 text-center px-6">
        <p className="text-white/40 text-sm mb-6 max-w-md mx-auto leading-loose">
          سوالی درباره مراقبت از پوست دارید؟ با کارشناسان ما مشورت کنید
        </p>
        <Link href="/consultation" className="btn-gold">
          مشاوره رایگان
        </Link>
      </section>
    </div>
  )
}
