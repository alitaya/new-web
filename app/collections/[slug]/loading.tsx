export default function ProductLoading() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <div className="aspect-square bg-[#0F0E0D]/5 animate-pulse" />
          <div className="space-y-5">
            <div className="w-24 h-2 bg-[#C9A84C]/20 animate-pulse" />
            <div className="w-3/4 h-10 bg-[#0F0E0D]/10 animate-pulse" />
            <div className="w-full h-3 bg-[#0F0E0D]/5 animate-pulse" />
            <div className="w-full h-3 bg-[#0F0E0D]/5 animate-pulse" />
            <div className="w-1/2 h-3 bg-[#0F0E0D]/5 animate-pulse" />
            <div className="grid grid-cols-4 gap-2 pt-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-8 h-8 bg-[#0F0E0D]/10 animate-pulse" />
              ))}
            </div>
            <div className="w-32 h-8 bg-[#0F0E0D]/10 animate-pulse" />
            <div className="flex gap-3 pt-4">
              <div className="flex-1 h-12 bg-[#C9A84C]/20 animate-pulse" />
              <div className="flex-1 h-12 bg-[#0F0E0D]/5 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
