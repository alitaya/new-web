import { notFound } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import type { Metadata } from 'next'

interface Props {
  params: { slug: string }
}

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await prisma.blogPost.findUnique({ where: { slug: params.slug } })
  if (!post) return {}
  return {
    title: post.metaTitle ?? post.title + ' | melifa',
    description: post.metaDescription ?? post.excerpt,
  }
}

function renderContent(content: string) {
  return content
    .split('\n')
    .map((line, i) => {
      if (line.startsWith('## '))  return <h2 key={i} className="text-xl font-light text-[#0F0E0D] mt-10 mb-4">{line.slice(3)}</h2>
      if (line.startsWith('### ')) return <h3 key={i} className="text-base font-medium text-[#0F0E0D] mt-6 mb-3">{line.slice(4)}</h3>
      if (line.startsWith('> '))   return <blockquote key={i} className="border-r-2 border-[#C9A84C] pr-4 my-4 text-[#0F0E0D]/60 text-sm italic">{line.slice(2)}</blockquote>
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={i} className="font-semibold text-[#0F0E0D] my-2">{line.slice(2, -2)}</p>
      }
      if (line.startsWith('- ') || line.startsWith('✓ ')) {
        return <li key={i} className="text-[#0F0E0D]/70 text-sm leading-relaxed mr-4 my-1 list-none flex gap-2"><span className="text-[#C9A84C] flex-shrink-0">{line.startsWith('✓') ? '✓' : '—'}</span>{line.slice(2)}</li>
      }
      if (line.match(/^\d+\. /)) {
        const [num, ...rest] = line.split('. ')
        return (
          <div key={i} className="flex gap-3 my-2">
            <span className="w-5 h-5 bg-[#C9A84C]/10 text-[#C9A84C] text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">{num}</span>
            <p className="text-[#0F0E0D]/70 text-sm leading-relaxed">{rest.join('. ')}</p>
          </div>
        )
      }
      if (line.trim() === '') return <div key={i} className="h-3" />
      return <p key={i} className="text-[#0F0E0D]/70 text-sm leading-loose my-2">{line}</p>
    })
}

export default async function BlogPostPage({ params }: Props) {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug, isPublished: true },
  })
  if (!post) notFound()

  const related = await prisma.blogPost.findMany({
    where: { isPublished: true, category: post.category, NOT: { slug: post.slug } },
    take: 3,
    orderBy: { publishedAt: 'desc' },
  })

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-[#FAF7F2] pt-24 pb-4 px-6 border-b border-[#C9A84C]/10">
        <div className="max-w-3xl mx-auto flex items-center gap-2 text-[10px] text-[#0F0E0D]/40">
          <Link href="/" className="hover:text-[#C9A84C] transition-colors">خانه</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[#C9A84C] transition-colors">مجله</Link>
          <span>/</span>
          <span className="text-[#0F0E0D]/70 truncate">{post.title}</span>
        </div>
      </div>

      {/* Hero */}
      <div
        className="w-full h-64 md:h-80 relative"
        style={{ background: `linear-gradient(${post.coverGradient})` }}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <span className="text-white serif font-light" style={{ fontSize: '14rem', lineHeight: 1 }}>M</span>
        </div>
      </div>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-6 py-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#C9A84C] text-[9px] tracking-[0.4em] uppercase">{post.category}</span>
          <span className="text-[#0F0E0D]/20">·</span>
          <span className="text-[#0F0E0D]/40 text-xs">{post.readingMinutes} دقیقه مطالعه</span>
          <span className="text-[#0F0E0D]/20">·</span>
          <span className="text-[#0F0E0D]/30 text-xs">
            {new Date(post.publishedAt).toLocaleDateString('fa-IR')}
          </span>
        </div>

        <h1 className="text-[#0F0E0D] mb-4" style={{ fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 300, lineHeight: 1.4 }}>
          {post.title}
        </h1>

        <p className="text-[#0F0E0D]/50 text-base leading-loose mb-10 border-b border-[#C9A84C]/10 pb-10">
          {post.excerpt}
        </p>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map(tag => (
              <span key={tag} className="border border-[#C9A84C]/20 text-[#C9A84C] text-[9px] tracking-[0.2em] uppercase px-3 py-1">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="prose-custom">
          {renderContent(post.content)}
        </div>
      </article>

      {/* CTA */}
      <section className="bg-[#FBF5E9] border-y border-[#C9A84C]/15 py-12 px-6 text-center">
        <p className="text-[#0F0E0D] text-sm mb-2">سوالی درباره پوست‌تان دارید؟</p>
        <p className="text-[#0F0E0D]/50 text-xs mb-6">کارشناسان melifa آماده مشاوره رایگان هستند</p>
        <Link href="/consultation" className="btn-gold">
          مشاوره رایگان پوست
        </Link>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <p className="text-[#C9A84C] text-[10px] tracking-[0.4em] uppercase mb-8">مقالات مرتبط</p>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map(p => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="group block">
                <div
                  className="aspect-video mb-4 relative overflow-hidden"
                  style={{ background: `linear-gradient(${p.coverGradient})` }}
                >
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
                <span className="text-[#C9A84C] text-[9px] tracking-[0.25em] uppercase block mb-1">{p.category}</span>
                <h3 className="text-[#0F0E0D] text-sm font-medium group-hover:text-[#C9A84C] transition-colors leading-snug">
                  {p.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
