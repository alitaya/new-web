import Link from 'next/link'

interface CTASectionProps {
  title: string
  subtitle?: string
  primaryBtn: { label: string; href: string }
  secondaryBtn?: { label: string; href: string }
}

export default function CTASection({
  title,
  subtitle,
  primaryBtn,
  secondaryBtn,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-gray-950 py-24 px-4">
      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(143,186,106,0.12),transparent_70%)]" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-pistachio/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-pistachio/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-5 leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-gray-400 text-lg mb-10 leading-relaxed">{subtitle}</p>
        )}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={primaryBtn.href}
            className="bg-pistachio hover:bg-pistachio-dark text-white font-bold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(143,186,106,0.4)] hover:scale-105 text-lg"
          >
            {primaryBtn.label}
          </Link>
          {secondaryBtn && (
            <Link
              href={secondaryBtn.href}
              className="border-2 border-white/20 hover:border-pistachio text-white hover:text-pistachio font-bold px-8 py-4 rounded-full transition-all duration-300 hover:bg-pistachio/10 text-lg"
            >
              {secondaryBtn.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
