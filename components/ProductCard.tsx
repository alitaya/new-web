import Link from 'next/link'

interface ProductCardProps {
  slug: string
  name: string
  subtitle: string
  price: number
  comparePrice?: number | null
  gradient: string
  badge?: string
  category?: string
}

export default function ProductCard({ slug, name, subtitle, price, comparePrice, gradient, badge, category }: ProductCardProps) {
  return (
    <Link href={`/collections/${slug}`} className="group block">
      <div className="relative overflow-hidden aspect-[3/4] mb-5">
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{ background: `linear-gradient(${gradient})` }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-30">
          <span className="text-white/60 text-5xl font-serif tracking-widest">M</span>
          <span className="text-white/40 text-[8px] tracking-[0.4em] uppercase">Melifa Cosmetics</span>
        </div>
        {badge && (
          <div className="absolute top-3 right-3 bg-[#C9A84C] text-white text-[8px] tracking-[0.2em] uppercase px-2.5 py-1">
            {badge}
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
          <span className="text-white text-[10px] tracking-[0.3em] uppercase border border-white/50 px-5 py-2">
            مشاهده محصول
          </span>
        </div>
      </div>
      {category && (
        <p className="text-[#C9A84C] text-[9px] tracking-[0.3em] uppercase mb-1">{category}</p>
      )}
      <h3 className="text-[#0F0E0D] text-sm font-medium mb-1 group-hover:text-[#C9A84C] transition-colors">
        {name}
      </h3>
      <p className="text-[#0F0E0D]/50 text-xs mb-3 leading-relaxed line-clamp-2">{subtitle}</p>
      <div className="flex items-center gap-3">
        <span className="text-[#0F0E0D] text-sm font-medium">
          {price.toLocaleString('fa-IR')} تومان
        </span>
        {comparePrice && comparePrice > price && (
          <span className="text-[#0F0E0D]/30 text-xs line-through">
            {comparePrice.toLocaleString('fa-IR')}
          </span>
        )}
      </div>
    </Link>
  )
}
