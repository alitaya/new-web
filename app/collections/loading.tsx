export default function CollectionsLoading() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <section className="bg-[#0F0E0D] pt-36 pb-20 text-center px-6">
        <div className="w-20 h-2 bg-white/10 mx-auto mb-6 animate-pulse" />
        <div className="w-48 h-10 bg-white/10 mx-auto animate-pulse" />
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-14 pb-24">
        <div className="flex gap-2 mb-10">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-20 h-9 bg-[#C9A84C]/10 animate-pulse" />
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
          {[...Array(12)].map((_, i) => (
            <div key={i}>
              <div className="aspect-[3/4] bg-[#0F0E0D]/5 animate-pulse mb-5" />
              <div className="w-16 h-2 bg-[#C9A84C]/20 animate-pulse mb-2" />
              <div className="w-full h-3 bg-[#0F0E0D]/10 animate-pulse mb-2" />
              <div className="w-2/3 h-3 bg-[#0F0E0D]/5 animate-pulse mb-3" />
              <div className="w-24 h-3 bg-[#0F0E0D]/10 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
