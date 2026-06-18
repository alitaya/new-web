import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: { page?: string }
}) {
  const page  = Math.max(1, Number(searchParams.page ?? 1))
  const limit = 20

  const [posts, total] = await Promise.all([
    prisma.blogPost.findMany({
      skip:    (page - 1) * limit,
      take:    limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.blogPost.count(),
  ])

  const totalPages = Math.ceil(total / limit)

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-white">بلاگ</h1>
        <Link
          href="/admin/blog/new"
          className="bg-[#C9A96E] hover:bg-[#b8955a] text-black font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
        >
          + پست جدید
        </Link>
      </div>

      <div className="bg-[#111] border border-[#1f1f1f] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[500px]">
          <thead>
            <tr className="border-b border-[#1f1f1f] text-gray-400">
              <th className="text-right px-4 py-3 font-medium">عنوان</th>
              <th className="text-right px-4 py-3 font-medium">اسلاگ</th>
              <th className="text-right px-4 py-3 font-medium">وضعیت</th>
              <th className="text-right px-4 py-3 font-medium">تاریخ</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {posts.map(p => (
              <tr key={p.id} className="border-b border-[#1a1a1a] hover:bg-[#151515] transition-colors">
                <td className="px-4 py-3 text-white max-w-xs truncate">{p.title}</td>
                <td className="px-4 py-3 text-gray-400 text-xs" dir="ltr">{p.slug}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${p.isPublished ? 'bg-green-900/40 text-green-400' : 'bg-yellow-900/40 text-yellow-400'}`}>
                    {p.isPublished ? 'منتشر' : 'پیش‌نویس'}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400 text-xs">
                  {new Date(p.createdAt).toLocaleDateString('fa-IR')}
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/blog/${p.id}/edit`}
                    className="text-[#C9A96E] hover:text-[#b8955a] text-xs"
                  >
                    ویرایش
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {posts.length === 0 && (
          <p className="text-center text-gray-500 py-10">پستی یافت نشد</p>
        )}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex gap-2 mt-4 justify-center">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <Link
              key={p}
              href={`/admin/blog?page=${p}`}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm ${
                p === page ? 'bg-[#C9A96E] text-black' : 'bg-[#1a1a1a] text-gray-400 hover:text-white'
              }`}
            >
              {p}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
