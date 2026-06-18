import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import BlogPostForm from '@/components/admin/BlogPostForm'

export const dynamic = 'force-dynamic'

export default async function EditBlogPostPage({ params }: { params: { id: string } }) {
  const post = await prisma.blogPost.findUnique({ where: { id: params.id } })
  if (!post) notFound()

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-semibold text-white mb-6">ویرایش پست</h1>
      <BlogPostForm post={post} />
    </div>
  )
}
