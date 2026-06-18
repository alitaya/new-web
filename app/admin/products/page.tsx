import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: { page?: string; search?: string }
}) {
  const page   = Math.max(1, Number(searchParams.page ?? 1))
  const search = searchParams.search ?? ''
  const limit  = 20

  const where = search
    ? { OR: [{ name: { contains: search } }, { slug: { contains: search } }] }
    : {}

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { category: true, _count: { select: { variants: true } } },
    }),
    prisma.product.count({ where }),
  ])

  const totalPages = Math.ceil(total / limit)

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-white">محصولات</h1>
        <Link
          href="/admin/products/new"
          className="bg-[#C9A96E] hover:bg-[#b8955a] text-black font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
        >
          + محصول جدید
        </Link>
      </div>

      <form className="mb-4">
        <input
          name="search"
          defaultValue={search}
          placeholder="جستجو..."
          className="bg-[#1a1a1a] border border-[#333] text-white rounded-lg px-4 py-2 text-sm w-64 focus:outline-none focus:border-[#C9A96E]"
        />
      </form>

      <div className="bg-[#111] border border-[#1f1f1f] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[500px]">
          <thead>
            <tr className="border-b border-[#1f1f1f] text-gray-400">
              <th className="text-right px-4 py-3 font-medium">نام</th>
              <th className="text-right px-4 py-3 font-medium">دسته‌بندی</th>
              <th className="text-right px-4 py-3 font-medium">واریانت‌ها</th>
              <th className="text-right px-4 py-3 font-medium">وضعیت</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-[#1a1a1a] hover:bg-[#151515] transition-colors">
                <td className="px-4 py-3 text-white">{p.name}</td>
                <td className="px-4 py-3 text-gray-400">{p.category?.name ?? '—'}</td>
                <td className="px-4 py-3 text-gray-400">{p._count.variants}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${p.isActive ? 'bg-green-900/40 text-green-400' : 'bg-red-900/40 text-red-400'}`}>
                    {p.isActive ? 'فعال' : 'غیرفعال'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/products/${p.id}/edit`}
                    className="text-[#C9A96E] hover:text-[#b8955a] text-xs"
                  >
                    ویرایش
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <p className="text-center text-gray-500 py-10">محصولی یافت نشد</p>
        )}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex gap-2 mt-4 justify-center">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <Link
              key={p}
              href={`/admin/products?page=${p}${search ? `&search=${search}` : ''}`}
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
