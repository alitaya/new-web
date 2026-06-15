interface SectionTitleProps {
  title: string
  subtitle?: string
  light?: boolean
  centered?: boolean
}

export default function SectionTitle({
  title,
  subtitle,
  light = false,
  centered = true,
}: SectionTitleProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-right'}`}>
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-black mb-3 leading-tight ${
          light ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
      </h2>
      <div
        className={`w-16 h-1 bg-gradient-to-l from-pistachio to-pistachio-light rounded-full mb-4 ${
          centered ? 'mx-auto' : 'mr-0'
        }`}
      />
      {subtitle && (
        <p
          className={`text-base md:text-lg leading-relaxed max-w-2xl ${
            centered ? 'mx-auto' : ''
          } ${light ? 'text-gray-300' : 'text-gray-600'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
