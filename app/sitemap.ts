import type { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXTAUTH_URL ?? 'https://melifa.ir'

  const [products, posts] = await Promise.all([
    prisma.product.findMany({ where: { isActive: true }, select: { slug: true, updatedAt: true } }),
    prisma.blogPost.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
  ])

  const static_routes: MetadataRoute.Sitemap = [
    { url: base,                   lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${base}/collections`,  lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${base}/blog`,         lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${base}/consultation`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/about`,        lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/contact`,      lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/gallery`,      lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  ]

  const product_routes: MetadataRoute.Sitemap = products.map(p => ({
    url:             `${base}/products/${p.slug}`,
    lastModified:    p.updatedAt,
    changeFrequency: 'weekly',
    priority:        0.8,
  }))

  const blog_routes: MetadataRoute.Sitemap = posts.map(p => ({
    url:             `${base}/blog/${p.slug}`,
    lastModified:    p.updatedAt,
    changeFrequency: 'monthly',
    priority:        0.7,
  }))

  return [...static_routes, ...product_routes, ...blog_routes]
}
