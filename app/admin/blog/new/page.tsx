import BlogPostForm from '@/components/admin/BlogPostForm'

export default function NewBlogPostPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-semibold text-white mb-6">پست جدید</h1>
      <BlogPostForm />
    </div>
  )
}
