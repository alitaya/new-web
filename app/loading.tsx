export default function Loading() {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#0a0a0a] flex items-center justify-center"
      style={{ fontFamily: 'Vazirmatn, sans-serif' }}
    >
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-[#C9A96E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-500 text-sm">در حال بارگذاری...</p>
      </div>
    </div>
  )
}
