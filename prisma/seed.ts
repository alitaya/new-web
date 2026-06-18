import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

// Helper: generate SKU
const sku = (prefix: string, variant: string) =>
  `MLB-${prefix}-${variant}`.toUpperCase().replace(/\s+/g, '-')

// Helper: gradient image url
const grad = (g: string) => `gradient:${g}`

async function main() {
  console.log('🌱 Seeding melifa cosmetics database...')

  // ─── Categories ──────────────────────────────────────────────
  const [makeup, skincare, fragrance, haircare] = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'makeup' },
      update: {},
      create: { slug: 'makeup', name: 'آرایش', nameEn: 'Makeup', icon: '💄', order: 1 },
    }),
    prisma.category.upsert({
      where: { slug: 'skincare' },
      update: {},
      create: { slug: 'skincare', name: 'مراقبت پوست', nameEn: 'Skincare', icon: '✨', order: 2 },
    }),
    prisma.category.upsert({
      where: { slug: 'fragrance' },
      update: {},
      create: { slug: 'fragrance', name: 'عطر', nameEn: 'Fragrance', icon: '🌸', order: 3 },
    }),
    prisma.category.upsert({
      where: { slug: 'haircare' },
      update: {},
      create: { slug: 'haircare', name: 'مراقبت مو', nameEn: 'Haircare', icon: '💫', order: 4 },
    }),
  ])

  // ─── Product factory ─────────────────────────────────────────
  const create = async (data: {
    slug: string
    name: string
    subtitle: string
    description: string
    longDescription: string
    howToUse: string
    warnings?: string
    categoryId: string
    isFeatured?: boolean
    tags: string[]
    benefits: string[]
    ingredients: { name: string; concentration?: string; isKeyActive?: boolean }[]
    variants: {
      name: string
      sku: string
      price: number
      comparePrice?: number
      stock: number
      volume?: string
      colorHex?: string
      gradient: string
      isDefault?: boolean
    }[]
  }) => {
    // Clean up existing
    const existing = await prisma.product.findUnique({ where: { slug: data.slug } })
    if (existing) {
      await prisma.product.delete({ where: { slug: data.slug } })
    }

    return prisma.product.create({
      data: {
        slug:            data.slug,
        name:            data.name,
        subtitle:        data.subtitle,
        description:     data.description,
        longDescription: data.longDescription,
        howToUse:        data.howToUse,
        warnings:        data.warnings,
        categoryId:      data.categoryId,
        isFeatured:      data.isFeatured ?? false,
        isActive:        true,
        tags:        { create: data.tags.map(tag => ({ tag })) },
        benefits:    { create: data.benefits.map((text, order) => ({ text, order })) },
        ingredients: { create: data.ingredients.map((ing, order) => ({ ...ing, order })) },
        variants:    {
          create: data.variants.map((v, idx) => ({
            name:         v.name,
            sku:          v.sku,
            price:        v.price,
            comparePrice: v.comparePrice,
            stock:        v.stock,
            volume:       v.volume,
            colorHex:     v.colorHex,
            gradient:     v.gradient,
            isDefault:    v.isDefault ?? idx === 0,
            isActive:     true,
          })),
        },
        images: {
          create: [{
            url:       grad(data.variants[0].gradient),
            altText:   data.name,
            order:     0,
            isPrimary: true,
          }],
        },
      },
    })
  }

  // ════════════════════════════════════════
  // MAKEUP PRODUCTS (12)
  // ════════════════════════════════════════

  await create({
    slug:        'velvet-lipstick',
    name:        'رژلب مخملی کلاسیک',
    subtitle:    'رژلب مات بلند‌مدت با ۶ رنگ اصیل',
    description: 'رژلب مخملی با فرمول مراقبتی ویتامین E و روغن شی برای لب‌های نرم و رنگین ۸ ساعته',
    longDescription: 'رژلب مخملی کلاسیک melifa با ترکیب رنگدانه‌های اوپک میکرونیزه و روغن‌های طبیعی ویتامینه، پوششی یک‌دست و بادوام با احساس راحتی کامل روی لب‌ها ایجاد می‌کند. فرمول نوآورانه این محصول باعث می‌شود لب‌ها در تمام طول روز نرم و هیدراته بمانند.',
    howToUse:    'مستقیم روی لب بزنید. برای دوام بیشتر، لایه اول را با دستمال بگیرید و لایه دوم را بزنید.',
    warnings:    'از تماس با چشم پرهیز کنید. در صورت تحریک پوستی مصرف را قطع کنید.',
    categoryId:  makeup.id,
    isFeatured:  true,
    tags:        ['رژلب', 'آرایش لب', 'مات', 'بلند مدت'],
    benefits:    ['ماندگاری ۸ ساعته', 'لب‌های نرم و هیدراته', 'رنگ یک‌دست', 'بدون خشکی', 'SPF 15', 'ویتامین E'],
    ingredients: [
      { name: 'ویتامین E', isKeyActive: true },
      { name: 'روغن شی بیوتی', isKeyActive: true },
      { name: 'رنگدانه مات اوپک' },
      { name: 'موم کندوی زنبور' },
      { name: 'SPF 15' },
    ],
    variants: [
      { name: 'قرمز مخملی', sku: sku('LIP', 'RED-VLV'), price: 890000, stock: 45, colorHex: '#8B1A1A', gradient: '135deg, #7f1d1d, #9a1c1c', isDefault: true },
      { name: 'نود رُز',    sku: sku('LIP', 'NUD-ROS'), price: 890000, stock: 38, colorHex: '#C4848A', gradient: '135deg, #be8a8a, #c4848a' },
      { name: 'صورتی بژ',  sku: sku('LIP', 'PNK-BEG'), price: 890000, stock: 52, colorHex: '#D4A09A', gradient: '135deg, #c9a99a, #d4a09a' },
      { name: 'توت‌فرنگی', sku: sku('LIP', 'BRY'),     price: 890000, stock: 30, colorHex: '#7D2140', gradient: '135deg, #6b1d36, #7d2140' },
      { name: 'بِیج کرم',   sku: sku('LIP', 'CRM-BEG'), price: 890000, stock: 41, colorHex: '#C8A882', gradient: '135deg, #bfa07a, #c8a882' },
      { name: 'مرجانی',    sku: sku('LIP', 'COR'),     price: 890000, stock: 27, colorHex: '#CC5B45', gradient: '135deg, #b8503d, #cc5b45' },
    ],
  })

  await create({
    slug:        'lumiere-foundation',
    name:        'فوندیشن لومییر',
    subtitle:    'کرم پودر درخشان با پوشش بلند‌مدت ۱۶ ساعته',
    description: 'پوشش کامل با تکنولوژی فوتون‌لایت برای درخشش طبیعی ۱۶ ساعته بدون خشکی و ماسک شدن',
    longDescription: 'فوندیشن لومییر با فناوری فوتون‌لایت اختصاصی، ترکیبی از رنگدانه‌های میکرونیزه با ذرات کلاژن و هیالورونیک اسید است که نه‌تنها پوشش کامل می‌دهد، بلکه در طول روز به پوست‌تان مراقبت می‌کند. موجود در ۶ شید برای همه تن‌های پوست ایرانی.',
    howToUse:    'مقدار کمی روی پشت دست بگذارید و با برس، اسفنج یا انگشت روی پوست بزنید. از مرکز صورت به سمت بیرون بکشید.',
    categoryId:  makeup.id,
    isFeatured:  true,
    tags:        ['فوندیشن', 'کرم پودر', 'پوشش کامل', 'بلند مدت', 'SPF'],
    benefits:    ['پوشش کامل بدون ماسک', 'مقاوم در برابر تعریق', 'هیالورونیک اسید', 'محافظت UV', 'ماندگاری ۱۶ ساعته'],
    ingredients: [
      { name: 'SPF 30', isKeyActive: true },
      { name: 'هیالورونیک اسید', isKeyActive: true },
      { name: 'ویتامین E' },
      { name: 'رنگدانه میکرونیزه' },
      { name: 'عصاره آلوئه‌ورا' },
    ],
    variants: [
      { name: 'فِر',    sku: sku('FDN', 'FAIR'),   price: 1680000, stock: 25, gradient: '135deg, #f5e6d3, #eedfc9' },
      { name: 'روشن',   sku: sku('FDN', 'LIGHT'),  price: 1680000, stock: 32, gradient: '135deg, #e8d5bc, #dbc9ae', isDefault: true },
      { name: 'متوسط',  sku: sku('FDN', 'MEDIUM'), price: 1680000, stock: 40, gradient: '135deg, #d4b896, #c9ac8a' },
      { name: 'برنزه',  sku: sku('FDN', 'TAN'),    price: 1680000, stock: 28, gradient: '135deg, #b8936a, #ad8860' },
      { name: 'تیره',   sku: sku('FDN', 'DARK'),   price: 1680000, stock: 18, gradient: '135deg, #8b6347, #7d5840' },
      { name: 'عمیق',   sku: sku('FDN', 'DEEP'),   price: 1680000, stock: 12, gradient: '135deg, #5c3d28, #4e3220' },
    ],
  })

  await create({
    slug:        'full-coverage-concealer',
    name:        'کانسیلر پوشش کامل',
    subtitle:    'کانسیلر ضد قرمزی و دور چشم با پوشش فوق‌العاده',
    description: 'کانسیلر بلندمدت با پوشش کامل لک، هاله تیره و ناهمواری‌های پوستی بدون جمع شدن روی خطوط ظریف',
    longDescription: 'کانسیلر پوشش کامل melifa با ترکیب فرمول سبک و براق، پوشش فوق‌العاده‌ای ارائه می‌دهد که در تمام طول روز ماندگار است. این محصول برای پوشش هاله‌های تیره زیر چشم، لک، جوش و ناهمواری‌های پوستی ایده‌آل است.',
    howToUse:    'با نوک انگشت یا برس مخصوص کانسیلر به آرامی روی ناحیه موردنظر بزنید و بلند کنید.',
    categoryId:  makeup.id,
    tags:        ['کانسیلر', 'پوشش کامل', 'دور چشم'],
    benefits:    ['پوشش هاله تیره', 'پوشش لک', 'بدون جمع شدن', 'ماندگاری ۱۲ ساعته'],
    ingredients: [
      { name: 'هیالورونیک اسید', isKeyActive: true },
      { name: 'ویتامین C', isKeyActive: true },
      { name: 'رنگدانه میکرونیزه' },
      { name: 'عصاره خیار' },
    ],
    variants: [
      { name: 'فِر',   sku: sku('CON', 'FAIR'),   price: 1100000, stock: 22, gradient: '135deg, #f5e8d8, #eeded0', isDefault: true },
      { name: 'روشن',  sku: sku('CON', 'LIGHT'),  price: 1100000, stock: 30, gradient: '135deg, #e8d4ba, #ddc9ae' },
      { name: 'متوسط', sku: sku('CON', 'MEDIUM'), price: 1100000, stock: 35, gradient: '135deg, #d3b590, #c9aa86' },
      { name: 'برنزه', sku: sku('CON', 'TAN'),    price: 1100000, stock: 20, gradient: '135deg, #b28a66, #a88060' },
      { name: 'تیره',  sku: sku('CON', 'DARK'),   price: 1100000, stock: 14, gradient: '135deg, #7a5540, #6e4c38' },
    ],
  })

  await create({
    slug:        'volumizing-mascara',
    name:        'ریمل حجم‌دهنده',
    subtitle:    'ریمل بلند‌کننده و حجم‌دهنده بدون پخش شدن',
    description: 'ریمل با فرمول waterproof برای مژه‌های خمیده، پُر و بلند که در برابر آب، عرق و رطوبت مقاوم است',
    longDescription: 'ریمل حجم‌دهنده melifa با برس منحصربه‌فرد فن‌شکل، هر مژه را از ریشه تا نوک پوشش می‌دهد. فرمول خاص آن مژه‌ها را بدون چسبندگی جدا می‌کند و حجم طبیعی ایجاد می‌کند.',
    howToUse:    'از پایه مژه‌ها شروع کنید و با حرکت زیگزاگ به سمت بالا بکشید. برای حجم بیشتر لایه دوم بزنید.',
    warnings:    'از مصرف در صورت تحریک چشم خودداری کنید.',
    categoryId:  makeup.id,
    tags:        ['ریمل', 'ضدآب', 'حجم‌دهنده'],
    benefits:    ['حجم‌دهنده', 'بلند‌کننده', 'ضدآب', 'بدون گلوله', 'ماندگاری ۱۲ ساعته'],
    ingredients: [
      { name: 'موم کارنوبا', isKeyActive: true },
      { name: 'اسید استئاریک' },
      { name: 'اکسید آهن مشکی' },
    ],
    variants: [
      { name: 'مشکی کلاسیک', sku: sku('MSC', 'BLK'), price: 980000, stock: 55, colorHex: '#0a0a0a', gradient: '135deg, #0a0a0a, #1a1a1a', isDefault: true },
      { name: 'قهوه‌ای',     sku: sku('MSC', 'BRN'), price: 980000, stock: 30, colorHex: '#3B1F0A', gradient: '135deg, #3b1f0a, #4a2810' },
    ],
  })

  await create({
    slug:        'rose-garden-eyeshadow',
    name:        'پالت سایه چشم رُز گاردن',
    subtitle:    'پالت ۱۲ رنگ الهام‌گرفته از باغ‌های رُز ایران',
    description: 'پالت سایه چشم حرفه‌ای با ۱۲ رنگ هماهنگ از تن‌های مات، شیمری و گلیتری',
    longDescription: 'پالت رُز گاردن melifa با ۱۲ سایه منتخب الهام‌گرفته از باغ‌های رُز ایران، ترکیبی از رنگ‌های مات خاکی، شیمری گرم و گلیتری طلایی ارائه می‌دهد که برای هر مناسبتی مناسب است.',
    howToUse:    'با قلم مو یا اپلیکاتور سایه را روی پلک بزنید. رنگ‌های روشن‌تر را در گوشه داخلی و تیره‌تر را در گوشه بیرونی استفاده کنید.',
    categoryId:  makeup.id,
    isFeatured:  true,
    tags:        ['سایه چشم', 'پالت', 'رُز گاردن'],
    benefits:    ['۱۲ رنگ هماهنگ', 'مات، شیمری، گلیتری', 'پیگمنتاسیون بالا', 'ماندگاری ۱۰ ساعته'],
    ingredients: [
      { name: 'میکا', isKeyActive: true },
      { name: 'اکسید تیتانیوم' },
      { name: 'ذرات طلا' },
    ],
    variants: [
      { name: 'گرم رُزی',  sku: sku('EYP', 'WARM-RSE'), price: 2200000, stock: 20, gradient: '135deg, #c4848a, #e8b4b8', isDefault: true },
      { name: 'دودی سرد',  sku: sku('EYP', 'COOL-SMK'), price: 2200000, stock: 18, gradient: '135deg, #4a4a6a, #6a6a8a' },
    ],
  })

  await create({
    slug:        'long-lasting-eyeliner',
    name:        'خط چشم ماندگار',
    subtitle:    'خط چشم ژلی ضدآب با ماندگاری ۲۴ ساعته',
    description: 'خط چشم قلمی با فرمول ژلی فشرده برای خط دقیق، تیز و ماندگار در برابر آب و رطوبت',
    longDescription: 'خط چشم ماندگار melifa با نوک قلمی دقیق و فرمول ژلی، امکان کشیدن خط نازک تا ضخیم را فراهم می‌کند. فرمول waterproof آن در برابر آب، عرق و رطوبت مقاوم است.',
    howToUse:    'با حرکت آرام از گوشه داخلی به خارجی چشم بکشید. برای خط بیرونی (wing) نوک آپلیکاتور را به صورت مورب بگیرید.',
    categoryId:  makeup.id,
    tags:        ['خط چشم', 'ضدآب', 'قلمی'],
    benefits:    ['ماندگاری ۲۴ ساعته', 'ضدآب', 'نوک دقیق', 'رنگ عمیق'],
    ingredients: [
      { name: 'اکسید آهن', isKeyActive: true },
      { name: 'سیلیکون' },
      { name: 'پلیمر مقاوم به آب' },
    ],
    variants: [
      { name: 'مشکی تیره', sku: sku('EYL', 'JET-BLK'),  price: 750000, stock: 60, colorHex: '#050505', gradient: '135deg, #050505, #1a1a1a', isDefault: true },
      { name: 'قهوه‌ای گرم', sku: sku('EYL', 'WARM-BRN'), price: 750000, stock: 35, colorHex: '#4A2C0A', gradient: '135deg, #4a2c0a, #5c3810' },
      { name: 'آبی تیره',  sku: sku('EYL', 'NAV-BLU'),  price: 750000, stock: 25, colorHex: '#0A1A3A', gradient: '135deg, #0a1a3a, #1a2a4a' },
    ],
  })

  await create({
    slug:        'rose-gold-blush',
    name:        'براشر رُز گلد',
    subtitle:    'براشر مایع سبک با درخشش طبیعی',
    description: 'براشر مایع با فرمول سبک و قابل ترکیب برای درخشش طبیعی گونه‌های برافروخته و شاداب',
    longDescription: 'براشر رُز گلد melifa با فرمول مایع نوآورانه، به راحتی با پوست ترکیب می‌شود و درخشش طبیعی ایجاد می‌کند. این محصول هیچ احساس سنگینی یا پودری ایجاد نمی‌کند.',
    howToUse:    'چند قطره روی بالای گونه‌ها بزنید و با انگشت یا اسفنج به آرامی بلند کنید.',
    categoryId:  makeup.id,
    tags:        ['براشر', 'رُز گلد', 'درخشش'],
    benefits:    ['درخشش طبیعی', 'ماندگاری ۸ ساعته', 'بدون احساس سنگینی', 'مناسب همه تن‌ها'],
    ingredients: [
      { name: 'میکا رُز گلد', isKeyActive: true },
      { name: 'روغن جوجوبا' },
      { name: 'ویتامین E' },
    ],
    variants: [
      { name: 'رُز گلد',  sku: sku('BLS', 'RSG'), price: 920000, stock: 35, colorHex: '#E8B4B8', gradient: '135deg, #e8b4b8, #f0c8cb', isDefault: true },
      { name: 'هلویی',   sku: sku('BLS', 'PCH'), price: 920000, stock: 28, colorHex: '#F4A07A', gradient: '135deg, #f4a07a, #f8b898' },
      { name: 'برنز',    sku: sku('BLS', 'BRZ'), price: 920000, stock: 22, colorHex: '#C87941', gradient: '135deg, #c87941, #d48c58' },
    ],
  })

  await create({
    slug:        'golden-highlighter',
    name:        'هایلایتر طلایی',
    subtitle:    'هایلایتر پودری با ذرات طلا و درخشش ماندگار',
    description: 'هایلایتر پودری فشرده با ذرات ریز طلا برای درخشش استثنایی در نقاط برجسته صورت',
    longDescription: 'هایلایتر طلایی melifa با ذرات میکا و طلای کلوئیدی، درخششی عمیق و ماندگار ایجاد می‌کند. این محصول می‌تواند به صورت خشک یا مرطوب استفاده شود.',
    howToUse:    'با برس فن، روی برجستگی‌های چک‌بون، بالای ابرو، نوک بینی و تیغه چانه بزنید.',
    categoryId:  makeup.id,
    tags:        ['هایلایتر', 'درخشش', 'طلایی'],
    benefits:    ['ذرات طلا', 'درخشش عمیق', 'مناسب خشک و مرطوب', 'ماندگاری ۱۰ ساعته'],
    ingredients: [
      { name: 'طلای کلوئیدی', isKeyActive: true },
      { name: 'میکا' },
      { name: 'اکسید تیتانیوم' },
    ],
    variants: [
      { name: 'طلایی',   sku: sku('HLT', 'GLD'), price: 1150000, stock: 30, colorHex: '#C9A84C', gradient: '135deg, #c9a84c, #e0c070', isDefault: true },
      { name: 'نقره‌ای', sku: sku('HLT', 'SLV'), price: 1150000, stock: 20, colorHex: '#B8C0CC', gradient: '135deg, #b8c0cc, #ccd4e0' },
      { name: 'رُز گلد', sku: sku('HLT', 'RGD'), price: 1150000, stock: 25, colorHex: '#E8B4B8', gradient: '135deg, #e8b4b8, #f0c8cb' },
    ],
  })

  await create({
    slug:        'makeup-primer',
    name:        'پرایمر آرایشی صاف‌کننده',
    subtitle:    'پرایمر منافذ و چربی برای آرایش ماندگار‌تر',
    description: 'پرایمر سبک بدون رنگ که منافذ را می‌بندد، چربی را کنترل می‌کند و پایه‌ای صاف برای آرایش ایجاد می‌کند',
    longDescription: 'پرایمر آرایشی melifa با ترکیب سیلیکون سبک و عصاره گیاهی، پوستی صاف و یک‌دست ایجاد می‌کند که آرایش را تا ۱۴ ساعت ماندگار نگه می‌دارد.',
    howToUse:    'پس از مرطوب‌کننده و قبل از فوندیشن روی کل صورت بزنید.',
    categoryId:  makeup.id,
    tags:        ['پرایمر', 'کنترل چربی', 'منافذ'],
    benefits:    ['بستن منافذ', 'کنترل چربی', 'پایه صاف', 'آرایش ماندگار‌تر'],
    ingredients: [
      { name: 'دی‌متیکون', isKeyActive: true },
      { name: 'عصاره چای سبز', isKeyActive: true },
      { name: 'نیاسینامید' },
    ],
    variants: [
      { name: 'بی‌رنگ', sku: sku('PRM', 'CLR'), price: 1350000, stock: 28, gradient: '135deg, #f5f5f5, #eeeeee', isDefault: true },
    ],
  })

  await create({
    slug:        'lip-gloss-shine',
    name:        'براق‌کننده لب شاین',
    subtitle:    'گلاس لب درخشان با رنگ‌های پفکی و جذاب',
    description: 'براق‌کننده لب با درخشش شیشه‌ای، رنگ‌های جذاب و حالت لب‌پُرکننده فوری',
    longDescription: 'گلاس لب شاین melifa با ترکیب روغن آرگان و ویتامین E، لب‌ها را درخشان و مراقبت می‌کند. اثر optically-plumping آن توهم لب‌های پرتر ایجاد می‌کند.',
    howToUse:    'مستقیم از اپلیکاتور روی لب بزنید. روی رژلب یا به تنهایی قابل استفاده است.',
    categoryId:  makeup.id,
    tags:        ['گلاس لب', 'درخشش', 'براق'],
    benefits:    ['درخشش شیشه‌ای', 'آبرسانی لب', 'لب‌پُرکننده', 'بدون خشکی'],
    ingredients: [
      { name: 'روغن آرگان', isKeyActive: true },
      { name: 'ویتامین E', isKeyActive: true },
      { name: 'پپرمینت' },
    ],
    variants: [
      { name: 'صورتی شفاف', sku: sku('GLO', 'PNK'),  price: 680000, stock: 40, colorHex: '#F4A0B0', gradient: '135deg, #f4a0b0, #f8c0cb', isDefault: true },
      { name: 'شفاف',       sku: sku('GLO', 'CLR'),  price: 680000, stock: 35, colorHex: '#F5F0E8', gradient: '135deg, #f5f0e8, #faf8f4' },
      { name: 'توت مات',   sku: sku('GLO', 'BRY'),  price: 680000, stock: 25, colorHex: '#8B3A52', gradient: '135deg, #8b3a52, #a04a62' },
      { name: 'هلویی گرم', sku: sku('GLO', 'PCH'),  price: 680000, stock: 32, colorHex: '#F0A87A', gradient: '135deg, #f0a87a, #f4bc98' },
    ],
  })

  await create({
    slug:        'liquid-blush',
    name:        'رژگونه مایع',
    subtitle:    'رژگونه مایع با بافت سبک و ترکیب طبیعی',
    description: 'رژگونه مایع که مثل پوست دوم روی صورت می‌نشیند و گونه‌هایی طبیعی و شاداب ایجاد می‌کند',
    longDescription: 'رژگونه مایع melifa با فرمول آب‌پایه‌ای، تمام روز روی پوست باقی می‌ماند بدون اینکه احساس سنگینی ایجاد کند. مناسب برای پوست‌های حساس و مستعد آکنه.',
    howToUse:    'یک تا دو قطره روی انگشت بریزید و روی گونه‌ها با حرکات دایره‌ای بلند کنید.',
    categoryId:  makeup.id,
    tags:        ['رژگونه', 'مایع', 'طبیعی'],
    benefits:    ['طبیعی مثل پوست', 'سبک و راحت', 'مناسب پوست حساس', 'ماندگاری ۱۰ ساعته'],
    ingredients: [
      { name: 'آکوا', isKeyActive: true },
      { name: 'گلیسیرین' },
      { name: 'رنگدانه آب‌پایه' },
    ],
    variants: [
      { name: 'مرجانی',  sku: sku('LBL', 'COR'), price: 820000, stock: 32, colorHex: '#E8705A', gradient: '135deg, #e8705a, #f08878', isDefault: true },
      { name: 'رُز',    sku: sku('LBL', 'ROS'), price: 820000, stock: 28, colorHex: '#D4788A', gradient: '135deg, #d4788a, #e090a0' },
      { name: 'برنز',   sku: sku('LBL', 'BRZ'), price: 820000, stock: 20, colorHex: '#C87A4A', gradient: '135deg, #c87a4a, #d89060' },
    ],
  })

  await create({
    slug:        'setting-spray',
    name:        'اسپری فیکساتیو ماندگار',
    subtitle:    'تثبیت‌کننده آرایش با محافظت ۱۶ ساعته',
    description: 'اسپری فیکساتیو با مولکول‌های ریز برای تثبیت آرایش و جلوگیری از خرابی در طول روز',
    longDescription: 'اسپری فیکساتیو melifa با تکنولوژی micro-mist، آرایش را در جای خود قفل می‌کند. موجود در نسخه مات برای پوست‌های چرب و نسخه درخشان برای پوست‌های خشک.',
    howToUse:    'پس از تمام شدن آرایش، از فاصله ۳۰ سانتی‌متری روی کل صورت اسپری کنید.',
    categoryId:  makeup.id,
    tags:        ['اسپری', 'فیکساتیو', 'تثبیت آرایش'],
    benefits:    ['ماندگاری ۱۶ ساعته', 'بدون پخش شدن', 'آبرسان', 'سبک'],
    ingredients: [
      { name: 'آکوا', isKeyActive: true },
      { name: 'گلیسیرین' },
      { name: 'پروپیلن گلیکول' },
    ],
    variants: [
      { name: 'مات',     sku: sku('SET', 'MAT'), price: 890000, stock: 38, gradient: '135deg, #f0f0f0, #e8e8e8', isDefault: true },
      { name: 'درخشان', sku: sku('SET', 'GLW'), price: 890000, stock: 30, gradient: '135deg, #f8f4e8, #f4ecd8' },
    ],
  })

  // ════════════════════════════════════════
  // SKINCARE PRODUCTS (10)
  // ════════════════════════════════════════

  await create({
    slug:        'elixir-rose-serum',
    name:        'سرم الیکسیر رُز',
    subtitle:    'سرم ضد پیری با عصاره رُز دمشقی و ریتینول',
    description: 'فرمول طلایی از عصاره رُز دمشقی، روغن آرگان مراکشی و ریتینول خالص برای جوانسازی عمیق پوست',
    longDescription: 'سرم الیکسیر رُز با ترکیب منحصربه‌فردی از عصاره رُز دمشقی ۲۰۰۰ ساله، روغن آرگان سرد فشرده‌شده مراکشی، و ریتینول خالص ۰.۵٪ آفریده شده است. این فرمول پیشرفته در عمق‌ترین لایه‌های پوست نفوذ می‌کند و فرآیند تجدیدسلولی را تسریع می‌بخشد.',
    howToUse:    'هر شب پس از پاک‌سازی پوست، چند قطره روی پوست خشک بزنید و با حرکات آرام به سمت بالا ماساژ دهید.',
    warnings:    'در طول روز حتماً ضدآفتاب بزنید. برای خانم‌های باردار مشورت پزشکی لازم است.',
    categoryId:  skincare.id,
    isFeatured:  true,
    tags:        ['سرم', 'ضد پیری', 'رُز', 'ریتینول', 'آرگان'],
    benefits:    ['کاهش چین‌وچروک', 'روشن‌سازی پوست', 'آبرسانی عمیق', 'یکنواخت کردن رنگ پوست', 'تحریک کلاژن'],
    ingredients: [
      { name: 'عصاره رُز دمشقی ۱۵٪', isKeyActive: true },
      { name: 'روغن آرگان', isKeyActive: true },
      { name: 'ریتینول ۰.۵٪', isKeyActive: true },
      { name: 'هیالورونیک اسید' },
      { name: 'ویتامین C پایدار' },
      { name: 'پپتاید سه‌گانه' },
    ],
    variants: [
      { name: '۳۰ میلی‌لیتر', sku: sku('SRM-RZ', '30ML'), price: 2850000, comparePrice: 3200000, stock: 35, volume: '۳۰ میلی‌لیتر', gradient: '135deg, #8b1c35, #b02848', isDefault: true },
      { name: '۵۰ میلی‌لیتر', sku: sku('SRM-RZ', '50ML'), price: 4200000, comparePrice: 4800000, stock: 20, volume: '۵۰ میلی‌لیتر', gradient: '135deg, #8b1c35, #b02848' },
    ],
  })

  await create({
    slug:        'moisturizer-24h',
    name:        'کرم مرطوب‌کننده ۲۴ ساعته',
    subtitle:    'آبرسانی عمیق برای انواع پوست',
    description: 'کرم مرطوب‌کننده فوق‌العاده سبک با هیالورونیک اسید و سرامید برای آبرسانی ۲۴ ساعته',
    longDescription: 'کرم مرطوب‌کننده ۲۴ ساعته melifa با ماتریکس هیالورونیک اسید چندلایه، رطوبت را در عمیق‌ترین لایه‌های پوست حفظ می‌کند. سرامیدها سد دفاعی پوست را تقویت می‌کنند.',
    howToUse:    'صبح و شب پس از تونر و سرم، مقدار کمی روی صورت و گردن بمالید.',
    categoryId:  skincare.id,
    isFeatured:  true,
    tags:        ['مرطوب‌کننده', 'آبرسانی', 'هیالورونیک اسید', 'سرامید'],
    benefits:    ['آبرسانی ۲۴ ساعته', 'تقویت سد پوستی', 'بدون احساس چربی', 'مناسب زیر آرایش'],
    ingredients: [
      { name: 'هیالورونیک اسید ۱.۵٪', isKeyActive: true },
      { name: 'سرامید ۱-۳-۶-II', isKeyActive: true },
      { name: 'نیاسینامید ۵٪' },
      { name: 'پانتنول' },
      { name: 'آلانتوئین' },
    ],
    variants: [
      { name: 'پوست خشک',    sku: sku('MOI', 'DRY'),  price: 1650000, stock: 42, gradient: '135deg, #d4e8f4, #c0dce8', isDefault: true },
      { name: 'پوست چرب/مختلط', sku: sku('MOI', 'OIL'), price: 1650000, stock: 38, gradient: '135deg, #d4f4e8, #c0e8dc' },
      { name: 'پوست حساس',   sku: sku('MOI', 'SEN'),  price: 1750000, stock: 25, gradient: '135deg, #f4d4d4, #e8c0c0' },
    ],
  })

  await create({
    slug:        'caviar-eye-cream',
    name:        'کرم دور چشم خاویار',
    subtitle:    'کرم ضد پف و سیاهی با عصاره خاویار دریای خزر',
    description: 'فرمول انحصاری خاویار دریای خزر با کافئین طبیعی برای از بین بردن پف و سیاهی زیر چشم',
    longDescription: 'کرم دور چشم خاویار با بهره‌گیری از پروتئین‌های نادر خاویار دریای خزر، کلاژن‌سازی طبیعی پوست را تحریک می‌کند. کافئین طبیعی گردش خون موضعی را بهبود می‌دهد.',
    howToUse:    'صبح و شب، مقدار کمی با نوک انگشت اشاره به آرامی در ناحیه دور چشم ضربه بزنید.',
    categoryId:  skincare.id,
    isFeatured:  true,
    tags:        ['کرم دور چشم', 'خاویار', 'ضد پف', 'سیاهی'],
    benefits:    ['کاهش پف صبحگاهی', 'روشن‌سازی سیاهی', 'ضد چین‌وچروک', 'تقویت پوست ظریف'],
    ingredients: [
      { name: 'عصاره خاویار خزر', isKeyActive: true },
      { name: 'کافئین طبیعی ۳٪', isKeyActive: true },
      { name: 'ریتینول ۰.۳٪', isKeyActive: true },
      { name: 'پپتاید هگزا' },
      { name: 'سرامید ۱-۳-۶' },
    ],
    variants: [
      { name: '۱۵ میلی‌لیتر', sku: sku('EYC', '15ML'), price: 2100000, comparePrice: 2400000, stock: 30, volume: '۱۵ میلی‌لیتر', gradient: '135deg, #1a2040, #252c50', isDefault: true },
    ],
  })

  await create({
    slug:        'foaming-cleanser',
    name:        'پاک‌کننده فومی ملایم',
    subtitle:    'فوم شستشو با pH متعادل برای تمیزکاری عمیق',
    description: 'پاک‌کننده فومی با pH ۵.۵ که آلودگی، آرایش و چربی اضافه را بدون از بین بردن رطوبت طبیعی پاک می‌کند',
    longDescription: 'پاک‌کننده فومی ملایم melifa با pH متعادل ۵.۵، بدون از بین بردن لیپیدهای طبیعی پوست، پاکسازی عمیق انجام می‌دهد. مناسب برای استفاده صبح و شب.',
    howToUse:    'پوست مرطوب را با مقدار کمی فوم بمالید، ۶۰ ثانیه ماساژ دهید و با آب بشویید.',
    categoryId:  skincare.id,
    tags:        ['پاک‌کننده', 'فوم', 'ملایم', 'pH متعادل'],
    benefits:    ['پاکسازی عمیق', 'حفظ رطوبت طبیعی', 'pH متعادل', 'مناسب روزانه'],
    ingredients: [
      { name: 'کوکامیدوپروپیل بتائین', isKeyActive: true },
      { name: 'گلیسیرین' },
      { name: 'آلانتوئین' },
      { name: 'عصاره آلوئه‌ورا' },
    ],
    variants: [
      { name: '۱۵۰ میلی‌لیتر', sku: sku('CLN', '150ML'), price: 780000, stock: 55, volume: '۱۵۰ میلی‌لیتر', gradient: '135deg, #e8f4f8, #d8eef4', isDefault: true },
    ],
  })

  await create({
    slug:        'crystal-hydrating-toner',
    name:        'تونر آب‌رسان بلوری',
    subtitle:    'تونر سبک با عصاره آب‌گل‌رز برای هیدراتاسیون لحظه‌ای',
    description: 'تونر فاقد الکل با عصاره گلاب اصیل ایرانی و هیالورونیک اسید برای آبرسانی فوری و آماده‌سازی پوست',
    longDescription: 'تونر بلوری melifa با عصاره گلاب اصیل کاشان و هیالورونیک اسید ۱٪، پوست را برای جذب بهتر سرم و مرطوب‌کننده آماده می‌کند. بدون الکل، مناسب پوست‌های حساس.',
    howToUse:    'پس از پاک‌سازی، با پنبه یا مستقیم با دست روی صورت بزنید.',
    categoryId:  skincare.id,
    tags:        ['تونر', 'گلاب', 'آبرسانی', 'بدون الکل'],
    benefits:    ['آبرسانی فوری', 'بدون الکل', 'تعادل pH', 'آماده‌سازی پوست'],
    ingredients: [
      { name: 'گلاب کاشان', isKeyActive: true },
      { name: 'هیالورونیک اسید ۱٪', isKeyActive: true },
      { name: 'پانتنول' },
      { name: 'بتائین' },
    ],
    variants: [
      { name: '۲۰۰ میلی‌لیتر', sku: sku('TNR', '200ML'), price: 920000, stock: 48, volume: '۲۰۰ میلی‌لیتر', gradient: '135deg, #f0e8f8, #e8d8f0', isDefault: true },
    ],
  })

  await create({
    slug:        'overnight-repair-mask',
    name:        'ماسک شبانه ترمیمی',
    subtitle:    'ماسک خواب با عملکرد ضد پیری در طول شب',
    description: 'ماسک شبانه با ترکیب ریتینوئید، پپتاید و روغن رزهیپ برای ترمیم و جوانسازی پوست در طول خواب',
    longDescription: 'ماسک شبانه ترمیمی melifa از ساعت ۱۱ شب تا ۳ صبح — زمان اوج ترمیم سلولی — با بیشترین کارایی عمل می‌کند. ترکیب ریتینوئید و پپتاید خطوط ریز را کاهش می‌دهد.',
    howToUse:    'پس از کامل کردن روتین شبانه، لایه نازکی از ماسک روی صورت بزنید و صبح بشویید.',
    categoryId:  skincare.id,
    tags:        ['ماسک شبانه', 'ترمیم', 'ریتینوئید'],
    benefits:    ['ترمیم شبانه', 'کاهش خطوط ریز', 'نرم‌کنندگی', 'درخشندگی صبحگاهی'],
    ingredients: [
      { name: 'ریتینوئید ۰.۲٪', isKeyActive: true },
      { name: 'روغن رزهیپ', isKeyActive: true },
      { name: 'پپتاید پنج‌گانه' },
      { name: 'اسید هیالورونیک' },
      { name: 'سکوالان' },
    ],
    variants: [
      { name: '۷۵ میلی‌لیتر', sku: sku('MSK-NT', '75ML'), price: 1850000, stock: 28, volume: '۷۵ میلی‌لیتر', gradient: '135deg, #1a0820, #280c30', isDefault: true },
    ],
  })

  await create({
    slug:        'sunscreen-spf50',
    name:        'کرم ضدآفتاب SPF50',
    subtitle:    'محافظت کامل UVA/UVB با فرمول سبک و بدون سفیدی',
    description: 'ضدآفتاب فیزیکی-شیمیایی SPF50/PA++++ فاقد رنگ سفید با بافت سبک مناسب زیر آرایش',
    longDescription: 'کرم ضدآفتاب melifa با فرمول ترکیبی فیزیکی-شیمیایی، محافظت کامل در برابر UVA/UVB ارائه می‌دهد بدون اینکه سفیدی روی پوست باقی بگذارد. مناسب برای استفاده روزانه زیر آرایش.',
    howToUse:    '۱۵ دقیقه قبل از قرار گرفتن در معرض آفتاب بزنید. هر ۲ ساعت تجدید کنید.',
    categoryId:  skincare.id,
    isFeatured:  true,
    tags:        ['ضدآفتاب', 'SPF50', 'محافظت UV'],
    benefits:    ['SPF50 PA++++', 'بدون سفیدی', 'سبک زیر آرایش', 'آبرسان'],
    ingredients: [
      { name: 'زینک اکساید ۱۰٪', isKeyActive: true },
      { name: 'تیتانیوم دی‌اکساید', isKeyActive: true },
      { name: 'نیاسینامید' },
      { name: 'هیالورونیک اسید' },
    ],
    variants: [
      { name: 'بی‌رنگ',    sku: sku('SUN', 'CLR'),    price: 1250000, stock: 45, gradient: '135deg, #f8f4e8, #f4eed8', isDefault: true },
      { name: 'بژ روشن',  sku: sku('SUN', 'LGT-BEG'), price: 1350000, stock: 35, gradient: '135deg, #e8dac8, #dfd0bc' },
    ],
  })

  await create({
    slug:        'enzymatic-scrub',
    name:        'اسکراب آنزیمی ملایم',
    subtitle:    'لایه‌بردار آنزیمی بدون ذرات فیزیکی',
    description: 'اسکراب آنزیمی با پاپائین آناناس و بروملائین برای لایه‌برداری ملایم بدون آسیب به پوست',
    longDescription: 'اسکراب آنزیمی melifa با آنزیم‌های طبیعی پاپائین و بروملائین، سلول‌های مرده را بدون ذرات فیزیکی آسیب‌رسان حذف می‌کند. مناسب برای پوست‌های حساس.',
    howToUse:    'یک بار در هفته روی پوست مرطوب بمالید، ۵ دقیقه بگذارید و بشویید.',
    categoryId:  skincare.id,
    tags:        ['اسکراب', 'آنزیمی', 'لایه‌بردار', 'ملایم'],
    benefits:    ['لایه‌برداری بدون ذرات', 'پوست روشن‌تر', 'مناسب پوست حساس', 'بدون التهاب'],
    ingredients: [
      { name: 'پاپائین ۳٪', isKeyActive: true },
      { name: 'بروملائین ۲٪', isKeyActive: true },
      { name: 'لاکتیک اسید ملایم' },
      { name: 'آلوئه‌ورا' },
    ],
    variants: [
      { name: '۱۰۰ میلی‌لیتر', sku: sku('SCR', '100ML'), price: 1050000, stock: 30, volume: '۱۰۰ میلی‌لیتر', gradient: '135deg, #f4e8d8, #e8d8c0', isDefault: true },
    ],
  })

  await create({
    slug:        'vitamin-c-serum',
    name:        'سرم ویتامین C درخشان',
    subtitle:    'روشن‌کننده قوی با ویتامین C پایدار ۱۵٪',
    description: 'سرم با ویتامین C پایدار ۱۵٪، فروله اسید و عصاره توت برای روشن‌سازی و یکنواخت کردن رنگ پوست',
    longDescription: 'سرم ویتامین C melifa از فرم پایدار L-اسکوربیک اسید ۱۵٪ استفاده می‌کند که در برابر نور و هوا مقاوم است. فروله اسید اثربخشی ویتامین C را تا ۸ برابر افزایش می‌دهد.',
    howToUse:    'صبح پس از تونر و قبل از مرطوب‌کننده چند قطره بزنید. حتماً ضدآفتاب استفاده کنید.',
    warnings:    'استفاده همزمان با ریتینول توصیه نمی‌شود.',
    categoryId:  skincare.id,
    tags:        ['سرم', 'ویتامین C', 'روشن‌سازی'],
    benefits:    ['روشن‌سازی قوی', 'یکنواختی رنگ', 'ضد اکسیداسیون', 'محرک کلاژن'],
    ingredients: [
      { name: 'L-اسکوربیک اسید ۱۵٪', isKeyActive: true },
      { name: 'فروله اسید ۰.۵٪', isKeyActive: true },
      { name: 'ویتامین E' },
      { name: 'عصاره توت سفید' },
    ],
    variants: [
      { name: '۳۰ میلی‌لیتر', sku: sku('SRM-VC', '30ML'), price: 2200000, comparePrice: 2600000, stock: 32, volume: '۳۰ میلی‌لیتر', gradient: '135deg, #f8e040, #fce860', isDefault: true },
    ],
  })

  await create({
    slug:        'calming-clay-mask',
    name:        'ماسک خاک رس آرامبخش',
    subtitle:    'ماسک عمیق‌پاکسازی با خاک رس کائولین و آزولن',
    description: 'ماسک خاک رس با کائولین، بنتونیت و آزولن برای پاکسازی منافذ، کنترل چربی و کاهش التهاب',
    longDescription: 'ماسک خاک رس آرامبخش melifa ترکیبی از کائولین و بنتونیت برای جذب چربی اضافه و پاکسازی منافذ، با آزولن برای آرام کردن پوست ملتهب ارائه می‌دهد.',
    howToUse:    'یک بار در هفته روی پوست تمیز و خشک بمالید. ۱۵-۲۰ دقیقه بگذارید و با آب بشویید.',
    categoryId:  skincare.id,
    tags:        ['ماسک', 'خاک رس', 'آرامبخش', 'کنترل چربی'],
    benefits:    ['پاکسازی منافذ', 'کنترل چربی', 'ضد التهاب', 'پوست صاف‌تر'],
    ingredients: [
      { name: 'کائولین', isKeyActive: true },
      { name: 'بنتونیت', isKeyActive: true },
      { name: 'آزولن', isKeyActive: true },
      { name: 'اسید سالیسیلیک ۱٪' },
    ],
    variants: [
      { name: '۱۰۰ میلی‌لیتر', sku: sku('MSK-CL', '100ML'), price: 980000, stock: 35, volume: '۱۰۰ میلی‌لیتر', gradient: '135deg, #5a7a6a, #6a8a78', isDefault: true },
    ],
  })

  // ════════════════════════════════════════
  // FRAGRANCE PRODUCTS (5)
  // ════════════════════════════════════════

  await create({
    slug:        'oud-noir-parfum',
    name:        'عطر عود نویر',
    subtitle:    'اودوپارفوم شرقی با اود سیاه بورنئو',
    description: 'ترکیب شاهانه اود سیاه بورنئو، مشک سفید عربی و عنبر خاکستری در یک عطر ماندگار ۱۲ ساعته',
    longDescription: 'عطر عود نویر از قلب جنگل‌های کهنسال بورنئو الهام گرفته. نت‌های اولیه: پرتقال تلخ سیسیلی و زعفران ایرانی. نت‌های قلب: گل رز تازه و بهار نارنج. نت‌های پایه: اود سیاه بورنئو، مشک سفید و عنبر خاکستری.',
    howToUse:    'روی نقاط نبض (مچ، گردن، پشت گوش) اسپری کنید. بگذارید بوی اولیه تبخیر شود.',
    categoryId:  fragrance.id,
    isFeatured:  true,
    tags:        ['عطر', 'اود', 'شرقی', 'اودوپارفوم'],
    benefits:    ['ماندگاری ۱۲ ساعته', 'پروجکشن قوی', 'بوی منحصربه‌فرد', 'مناسب تمام فصول'],
    ingredients: [
      { name: 'اود سیاه بورنئو', isKeyActive: true },
      { name: 'زعفران ایرانی', isKeyActive: true },
      { name: 'مشک سفید عربی' },
      { name: 'عنبر خاکستری' },
      { name: 'رز دمشقی' },
    ],
    variants: [
      { name: '۵۰ میلی‌لیتر',  sku: sku('FRG-ON', '50ML'),  price: 4200000, comparePrice: 5000000, stock: 18, volume: '۵۰ میلی‌لیتر',  gradient: '135deg, #1a1208, #2c1e0c', isDefault: true },
      { name: '۱۰۰ میلی‌لیتر', sku: sku('FRG-ON', '100ML'), price: 7500000, comparePrice: 8800000, stock: 10, volume: '۱۰۰ میلی‌لیتر', gradient: '135deg, #1a1208, #2c1e0c' },
    ],
  })

  await create({
    slug:        'jasmine-body-mist',
    name:        'بادی میست یاسمین',
    subtitle:    'اسپری بدن سبک با گل یاسمین مصری و وانیل',
    description: 'ترکیب لطیف گل یاسمین مصری، وانیل مادگاسکار و مشک نرم برای بوی تازه تمام روز',
    longDescription: 'بادی میست یاسمین با الهام از باغ‌های معطر یاسمین مصر خلق شده. وانیل مادگاسکار پایه‌ای گرم و شیرین ایجاد می‌کند که با مشک سفید به نرم‌ترین شکل تمام می‌شود.',
    howToUse:    'روی پوست تمیز اسپری کنید. برای ماندگاری بیشتر روی نقاط نبض استفاده کنید.',
    categoryId:  fragrance.id,
    isFeatured:  true,
    tags:        ['بادی میست', 'یاسمین', 'سبک', 'وانیل'],
    benefits:    ['بوی ماندگار ۶ ساعته', 'مرطوب‌کننده پوست', 'سبک و دلپذیر', 'بدون پارابن'],
    ingredients: [
      { name: 'عصاره گل یاسمین مصری', isKeyActive: true },
      { name: 'وانیل مادگاسکار', isKeyActive: true },
      { name: 'مشک سفید' },
      { name: 'آلوئه‌ورا' },
    ],
    variants: [
      { name: '۱۵۰ میلی‌لیتر', sku: sku('BMT-JS', '150ML'), price: 480000, stock: 60, volume: '۱۵۰ میلی‌لیتر', gradient: '135deg, #4a1c70, #601c8a', isDefault: true },
      { name: '۲۵۰ میلی‌لیتر', sku: sku('BMT-JS', '250ML'), price: 620000, stock: 45, volume: '۲۵۰ میلی‌لیتر', gradient: '135deg, #4a1c70, #601c8a' },
    ],
  })

  await create({
    slug:        'classic-rose-edp',
    name:        'عطر گلاب کلاسیک',
    subtitle:    'اودوپارفوم گلی با قلب رز دمشقی ایرانی',
    description: 'عطر گلی رمانتیک با قلب رز دمشقی ایرانی، پیونی تازه و پایه مشک و صندل',
    longDescription: 'عطر گلاب کلاسیک melifa با رز دمشقی کشت‌شده در دشت‌های ایران، عطری اصیل و ماندگار ایجاد می‌کند. این عطر برای خانم‌هایی است که به زیبایی کلاسیک و خاص ایرانی علاقه دارند.',
    howToUse:    'روی نقاط گرم بدن (مچ، گردن) اسپری کنید.',
    categoryId:  fragrance.id,
    tags:        ['عطر', 'گل رز', 'گلی', 'رمانتیک'],
    benefits:    ['ماندگاری ۸ ساعته', 'عطر اصیل ایرانی', 'گلی و رمانتیک'],
    ingredients: [
      { name: 'رز دمشقی ایرانی', isKeyActive: true },
      { name: 'پیونی' },
      { name: 'مشک سفید' },
      { name: 'چوب صندل' },
    ],
    variants: [
      { name: '۳۰ میلی‌لیتر', sku: sku('FRG-RZ', '30ML'), price: 2800000, stock: 22, volume: '۳۰ میلی‌لیتر', gradient: '135deg, #c4185c, #e02878', isDefault: true },
      { name: '۵۰ میلی‌لیتر', sku: sku('FRG-RZ', '50ML'), price: 4100000, stock: 15, volume: '۵۰ میلی‌لیتر', gradient: '135deg, #c4185c, #e02878' },
    ],
  })

  await create({
    slug:        'white-musk-arabic',
    name:        'عطر مشک سفید عربی',
    subtitle:    'ادوتوالت مشکی نرم و اغواگر',
    description: 'عطر مشک سفید سبک با نت‌های کنسون، عود آبی و وانیل برای عطری تمیز و مدرن',
    longDescription: 'عطر مشک سفید عربی melifa با الهام از عطریات سنتی خلیج فارس، ترکیبی از مشک سفید خالص، کنسون تازه و وانیل ملایم ارائه می‌دهد.',
    howToUse:    'روی پوست تمیز اسپری کنید. مناسب برای استفاده روزانه.',
    categoryId:  fragrance.id,
    tags:        ['مشک', 'سفید', 'عربی', 'سبک'],
    benefits:    ['عطر تمیز', 'مناسب روزانه', 'ماندگاری ۷ ساعته', 'یونیسکس'],
    ingredients: [
      { name: 'مشک سفید', isKeyActive: true },
      { name: 'کنسون' },
      { name: 'وانیل' },
    ],
    variants: [
      { name: '۵۰ میلی‌لیتر',  sku: sku('FRG-WM', '50ML'),  price: 2100000, stock: 30, volume: '۵۰ میلی‌لیتر',  gradient: '135deg, #d8d4cc, #e8e4dc', isDefault: true },
      { name: '۱۰۰ میلی‌لیتر', sku: sku('FRG-WM', '100ML'), price: 3500000, stock: 20, volume: '۱۰۰ میلی‌لیتر', gradient: '135deg, #d8d4cc, #e8e4dc' },
    ],
  })

  await create({
    slug:        'oud-rose-elixir',
    name:        'الیکسیر اود رز',
    subtitle:    'پرفیوم اکستریت با ترکیب نادر اود و رز',
    description: 'پرفیوم اکستریت با غلظت بالا برای ماندگاری ۲۴ ساعته، ترکیب اود کنبودی و رز طائف',
    longDescription: 'الیکسیر اود رز melifa یک اثر هنری عطرسازی است. اود کنبودی نادر با رز طائف عربستان در ترکیبی بی‌نظیر قرار گرفته‌اند که از قدیم‌الایام نشانه ثروت و اصالت بوده است.',
    howToUse:    'فقط یک تا دو لمس کافی است. روی نقاط نبض استفاده کنید.',
    categoryId:  fragrance.id,
    tags:        ['پرفیوم', 'اود', 'رز', 'لوکس', 'اکستریت'],
    benefits:    ['ماندگاری ۲۴ ساعته', 'پروجکشن استثنایی', 'ترکیب نادر', 'لوکس'],
    ingredients: [
      { name: 'اود کنبودی', isKeyActive: true },
      { name: 'رز طائف عربستان', isKeyActive: true },
      { name: 'زعفران ایرانی' },
      { name: 'عنبر خاکستری' },
    ],
    variants: [
      { name: '۱۵ میلی‌لیتر', sku: sku('FRG-OE', '15ML'), price: 8500000, stock: 8, volume: '۱۵ میلی‌لیتر', gradient: '135deg, #4a1c05, #6a2c0a', isDefault: true },
      { name: '۳۰ میلی‌لیتر', sku: sku('FRG-OE', '30ML'), price: 15000000, stock: 5, volume: '۳۰ میلی‌لیتر', gradient: '135deg, #4a1c05, #6a2c0a' },
    ],
  })

  // ════════════════════════════════════════
  // HAIRCARE PRODUCTS (6)
  // ════════════════════════════════════════

  await create({
    slug:        'golden-argan-oil',
    name:        'روغن آرگان طلایی',
    subtitle:    'روغن درمانی خالص با کراتین هیدرولیز',
    description: 'روغن آرگان فشرده‌شده سرد با کراتین هیدرولیز برای ترمیم موهای آسیب‌دیده و درخشش فوری',
    longDescription: 'روغن آرگان طلایی melifa از خالص‌ترین هسته‌های درخت آرگان مراکش با روش سرد‌فشاری استخراج شده است. ترکیب با کراتین هیدرولیز، سیستم ترمیمی کاملی برای موهای آسیب‌دیده ایجاد می‌کند.',
    howToUse:    'چند قطره روی کف دست بریزید. روی موهای خشک یا نیمه‌خشک از نوک مو به سمت بالا بمالید.',
    categoryId:  haircare.id,
    isFeatured:  true,
    tags:        ['روغن مو', 'آرگان', 'ترمیم', 'درخشش'],
    benefits:    ['درخشش فوری', 'ضد وزش', 'تقویت موهای شکننده', 'محافظت از حرارت'],
    ingredients: [
      { name: 'روغن آرگان ۹۵٪', isKeyActive: true },
      { name: 'کراتین هیدرولیز', isKeyActive: true },
      { name: 'پروتئین ابریشم' },
      { name: 'ویتامین E' },
    ],
    variants: [
      { name: '۵۰ میلی‌لیتر',  sku: sku('OIL-AG', '50ML'),  price: 850000,  stock: 40, volume: '۵۰ میلی‌لیتر',  gradient: '135deg, #78400a, #9a5218', isDefault: true },
      { name: '۱۰۰ میلی‌لیتر', sku: sku('OIL-AG', '100ML'), price: 1250000, stock: 32, volume: '۱۰۰ میلی‌لیتر', gradient: '135deg, #78400a, #9a5218' },
    ],
  })

  await create({
    slug:        'keratin-shampoo',
    name:        'شامپو تقویتی کراتین',
    subtitle:    'شامپو ترمیمی با کراتین و پروتئین ابریشم',
    description: 'شامپو سولفات‌فری با کراتین هیدرولیز برای ترمیم موهای آسیب‌دیده، رنگ‌شده و ضعیف',
    longDescription: 'شامپو تقویتی کراتین melifa با فرمول سولفات‌فری، رنگ موهای تیمار‌شده را حفظ می‌کند و با کراتین هیدرولیز موها را از داخل ترمیم می‌کند.',
    howToUse:    'موها را مرطوب کنید، شامپو را روی موها بمالید و ۳-۵ دقیقه ماساژ دهید و بشویید.',
    categoryId:  haircare.id,
    tags:        ['شامپو', 'کراتین', 'ترمیم', 'سولفات‌فری'],
    benefits:    ['بازسازی موهای آسیب‌دیده', 'بدون سولفات', 'حفظ رنگ', 'موهای نرم‌تر'],
    ingredients: [
      { name: 'کراتین هیدرولیز', isKeyActive: true },
      { name: 'پروتئین ابریشم', isKeyActive: true },
      { name: 'پانتنول' },
      { name: 'روغن آرگان' },
    ],
    variants: [
      { name: 'موهای خشک/آسیب‌دیده', sku: sku('SHP-KR', 'DRY'), price: 980000, stock: 38, gradient: '135deg, #1a3050, #2040608', isDefault: true },
      { name: 'موهای چرب',           sku: sku('SHP-KR', 'OIL'), price: 980000, stock: 30, gradient: '135deg, #103848, #185060' },
    ],
  })

  await create({
    slug:        'marble-silk-hair-mask',
    name:        'ماسک مو مرمر و ابریشم',
    subtitle:    'ماسک عمیق با پروتئین ابریشم و کلاژن',
    description: 'ماسک موی عمیق با پروتئین ابریشم، کلاژن هیدرولیز و روغن آوکادو برای ترمیم کامل',
    longDescription: 'ماسک مو مرمر و ابریشم melifa با پروتئین ابریشم طبیعی و کلاژن هیدرولیز، موهای آسیب‌دیده را از ریشه تا نوک ترمیم می‌کند. بافت خامه‌ای آن به راحتی روی مو می‌نشیند.',
    howToUse:    'پس از شامپو روی موهای مرطوب بمالید، ۵-۱۰ دقیقه بگذارید و بشویید.',
    categoryId:  haircare.id,
    tags:        ['ماسک مو', 'ترمیم', 'ابریشم', 'کلاژن'],
    benefits:    ['ترمیم عمیق', 'موهای براق‌تر', 'کاهش شکستگی', 'نرمی پایدار'],
    ingredients: [
      { name: 'پروتئین ابریشم', isKeyActive: true },
      { name: 'کلاژن هیدرولیز', isKeyActive: true },
      { name: 'روغن آوکادو', isKeyActive: true },
      { name: 'کراتین' },
    ],
    variants: [
      { name: '۲۰۰ میلی‌لیتر', sku: sku('MSK-HR', '200ML'), price: 1050000, stock: 35, volume: '۲۰۰ میلی‌لیتر', gradient: '135deg, #e8e4f0, #dcd8e8', isDefault: true },
      { name: '۴۰۰ میلی‌لیتر', sku: sku('MSK-HR', '400ML'), price: 1750000, stock: 25, volume: '۴۰۰ میلی‌لیتر', gradient: '135deg, #e8e4f0, #dcd8e8' },
    ],
  })

  await create({
    slug:        'heat-protection-spray',
    name:        'اسپری محافظ حرارت',
    subtitle:    'محافظت تا ۲۳۰ درجه با فرمول سبک و بدون وزن',
    description: 'اسپری محافظ حرارتی سبک برای محافظت موها در برابر سشوار، اتو و فر مو تا دمای ۲۳۰ درجه',
    longDescription: 'اسپری محافظ حرارت melifa با پلیمرهای دمای بالا، لایه‌ای نامرئی از محافظت روی هر تار مو ایجاد می‌کند. پانتنول و کراتین موها را در همان لحظه تقویت می‌کنند.',
    howToUse:    'قبل از استفاده از وسایل حرارتی، از فاصله ۲۰ سانتی روی موهای خشک یا نیمه‌خشک اسپری کنید.',
    categoryId:  haircare.id,
    tags:        ['محافظ حرارت', 'اسپری', 'سشوار', 'اتو'],
    benefits:    ['محافظت تا ۲۳۰°', 'سبک بدون وزن', 'ضد وزش', 'تقویت موها'],
    ingredients: [
      { name: 'پلیمر پلی‌کواترنیوم', isKeyActive: true },
      { name: 'پانتنول' },
      { name: 'کراتین' },
      { name: 'سیلیکون سبک' },
    ],
    variants: [
      { name: '۲۰۰ میلی‌لیتر', sku: sku('SPR-HT', '200ML'), price: 780000, stock: 45, volume: '۲۰۰ میلی‌لیتر', gradient: '135deg, #e0d8c8, #d8d0c0', isDefault: true },
    ],
  })

  await create({
    slug:        'hair-gloss-serum',
    name:        'سرم براق‌کننده مو',
    subtitle:    'سرم سبک برای درخشش فوری و آنتی‌فریز',
    description: 'سرم لایتویت با سیلیکون سبک و روغن کاملیا برای درخشش فوری و مقابله با وزش مو',
    longDescription: 'سرم براق‌کننده melifa با فرمول سبک‌وزن، درخشش شیشه‌ای فوری به موها می‌دهد بدون اینکه آن‌ها را سنگین کند. روغن کاملیا رطوبت را حفظ می‌کند.',
    howToUse:    'چند قطره روی کف دست بریزید و روی موهای خشک از وسط به پایین بزنید.',
    categoryId:  haircare.id,
    tags:        ['سرم مو', 'درخشش', 'آنتی‌فریز'],
    benefits:    ['درخشش فوری', 'آنتی‌فریز', 'بدون وزن', 'محافظت UV'],
    ingredients: [
      { name: 'سیکلوپنتاسیلوکسان', isKeyActive: true },
      { name: 'روغن کاملیا', isKeyActive: true },
      { name: 'ویتامین E' },
    ],
    variants: [
      { name: '۱۰۰ میلی‌لیتر', sku: sku('SRM-HR', '100ML'), price: 920000, stock: 42, volume: '۱۰۰ میلی‌لیتر', gradient: '135deg, #f0ead8, #e8e0c8', isDefault: true },
    ],
  })

  await create({
    slug:        'curl-defining-cream',
    name:        'کرم حالت‌دهنده فِر',
    subtitle:    'کرم تعریف‌کننده برای موهای فِر طبیعی',
    description: 'کرم سبک برای تعریف، نرم کردن و کنترل موهای فِر و موج‌دار بدون وزن اضافه',
    longDescription: 'کرم حالت‌دهنده فِر melifa با فرمول ملایم و آب‌پایه، موهای فِر را تعریف می‌کند و از وزش جلوگیری می‌کند. آلوئه‌ورا و روغن کوکونات هیدراتاسیون موردنیاز موهای فِر را تأمین می‌کنند.',
    howToUse:    'روی موهای مرطوب از میانه به پایین بمالید. بدون شستشو بگذارید خشک شود.',
    categoryId:  haircare.id,
    tags:        ['کرم مو', 'فِر', 'موج', 'حالت‌دهنده'],
    benefits:    ['تعریف فِرها', 'کاهش وزش', 'هیدراتاسیون', 'بدون وزن اضافه'],
    ingredients: [
      { name: 'آلوئه‌ورا', isKeyActive: true },
      { name: 'روغن کوکونات' },
      { name: 'گلیسیرین' },
      { name: 'پانتنول' },
    ],
    variants: [
      { name: '۲۰۰ میلی‌لیتر', sku: sku('CRM-CR', '200ML'), price: 880000, stock: 30, volume: '۲۰۰ میلی‌لیتر', gradient: '135deg, #d0e8d8, #c0dcc8', isDefault: true },
    ],
  })

  console.log('✅ Seeding complete! Products created:')
  const counts = await prisma.product.groupBy({ by: ['categoryId'], _count: true })
  const categories2 = await prisma.category.findMany()
  counts.forEach(c => {
    const cat = categories2.find(x => x.id === c.categoryId)
    console.log(`  ${cat?.name}: ${c._count} محصول`)
  })
  const total = await prisma.product.count()
  const variantTotal = await prisma.productVariant.count()
  console.log(`  ─────────────────`)
  console.log(`  جمع کل: ${total} محصول، ${variantTotal} ویژگی`)
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
