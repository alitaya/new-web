export interface Product {
  id: number
  name: string
  category: 'مجلسی' | 'شب' | 'فانتزی' | 'سفارشی‌دوزی'
  description: string
  gradient: string // kept as fallback if image is missing
  image: string    // real photo path under /public
}

// TODO: Update image filenames if you rename photos inside /public/images/
export const products: Product[] = [
  {
    id: 1,
    name: 'شب‌تاب پریسا',
    category: 'شب',
    description: 'لباس شب بلند با دنباله ظریف، مناسب برای مهمانی‌های شب و مراسم رسمی',
    gradient: 'bg-gradient-to-br from-gray-900 via-purple-900 to-gray-800',
    image: '/images/IMG_7348.jpg',
  },
  {
    id: 2,
    name: 'رؤیای بهاری',
    category: 'مجلسی',
    description: 'لباس مجلسی با گل‌دوزی ظریف و پارچه ابریشمی، ایده‌آل برای عروسی و نامزدی',
    gradient: 'bg-gradient-to-br from-rose-900 via-pink-800 to-rose-700',
    image: '/images/IMG_7349.jpg',
  },
  {
    id: 3,
    name: 'طلوع زمرد',
    category: 'مجلسی',
    description: 'لباس با رنگ عمیق زمردی و کار دستی ظریف، انتخابی شاهانه برای مجالس',
    gradient: 'bg-gradient-to-br from-emerald-900 via-green-800 to-teal-900',
    image: '/images/IMG_7350.jpg',
  },
  {
    id: 4,
    name: 'نور ماهتاب',
    category: 'فانتزی',
    description: 'لباس فانتزی با جزئیات درخشان، ترکیب مدرن و رمانتیک برای شخصیت‌های جسور',
    gradient: 'bg-gradient-to-br from-slate-800 via-blue-900 to-indigo-900',
    image: '/images/IMG_7351.jpg',
  },
  {
    id: 5,
    name: 'گل سرخ شیراز',
    category: 'سفارشی‌دوزی',
    description: 'طراحی کاملاً اختصاصی بر اساس سلیقه شما با پارچه و رنگ دلخواه',
    gradient: 'bg-gradient-to-br from-red-900 via-rose-800 to-pink-900',
    image: '/images/IMG_7352.jpg',
  },
  {
    id: 6,
    name: 'برف و آتش',
    category: 'شب',
    description: 'لباس شب مدرن با ترکیب رنگ‌های جسورانه، مناسب گالری‌ها و ایونت‌های هنری',
    gradient: 'bg-gradient-to-br from-gray-900 via-red-900 to-gray-800',
    image: '/images/IMG_7353.jpg',
  },
  {
    id: 7,
    name: 'پرنسس طلایی',
    category: 'مجلسی',
    description: 'لباس مجلسی با ظرافت کار دست و طلاکوبی هنری، برای شب‌های فراموش‌نشدنی',
    gradient: 'bg-gradient-to-br from-yellow-900 via-amber-800 to-orange-900',
    image: '/images/IMG_7354.jpg',
  },
  {
    id: 8,
    name: 'باد صحرا',
    category: 'فانتزی',
    description: 'لباس فانتزی بلند با لایه‌های حریر سبک، احساس آزادی و زنانگی در هر حرکت',
    gradient: 'bg-gradient-to-br from-amber-900 via-yellow-800 to-lime-900',
    image: '/images/IMG_7355.jpg',
  },
  {
    id: 9,
    name: 'سپیده‌دم',
    category: 'مجلسی',
    description: 'لباس مجلسی روشن با تزئینات ظریف نقره‌ای، مناسب برای جشن‌های روزانه',
    gradient: 'bg-gradient-to-br from-sky-900 via-blue-800 to-indigo-800',
    image: '/images/IMG_7356.jpg',
  },
  {
    id: 10,
    name: 'یاقوت شرقی',
    category: 'شب',
    description: 'لباس شب مخمل با یقه ظریف و آستین‌های طراحی‌شده، الهام از شرق دور',
    gradient: 'bg-gradient-to-br from-red-950 via-rose-900 to-rose-950',
    image: '/images/IMG_7357.jpg',
  },
  {
    id: 11,
    name: 'نسترن بهشت',
    category: 'سفارشی‌دوزی',
    description: 'دوخت کاملاً شخصی با انتخاب هر جزئیات از رنگ تا خرج‌کار و نوع پارچه',
    gradient: 'bg-gradient-to-br from-fuchsia-900 via-purple-800 to-violet-900',
    image: '/images/IMG_7358.jpg',
  },
  {
    id: 12,
    name: 'کهربای شب',
    category: 'فانتزی',
    description: 'لباس فانتزی با جواهرکاری شیشه‌ای و تزئینات خاص، ایده‌آل برای کنسرت‌ها',
    gradient: 'bg-gradient-to-br from-orange-900 via-amber-700 to-yellow-900',
    image: '/images/IMG_7359.jpg',
  },
  {
    id: 13,
    name: 'سیمرغ',
    category: 'مجلسی',
    description: 'لباس مجلسی با برودری پر جزئیات الهام‌گرفته از هنر ایرانی، یک اثر هنری',
    gradient: 'bg-gradient-to-br from-teal-900 via-cyan-800 to-green-900',
    image: '/images/IMG_7361.jpg',
  },
  {
    id: 14,
    name: 'شقایق وحشی',
    category: 'شب',
    description: 'لباس شب کوتاه با دنباله‌ای بلند، ترکیب جرأت و ظرافت در یک طراحی',
    gradient: 'bg-gradient-to-br from-red-800 via-pink-900 to-rose-800',
    image: '/images/IMG_7362.jpg',
  },
  {
    id: 15,
    name: 'درخت آرزو',
    category: 'سفارشی‌دوزی',
    description: 'لباس اختصاصی سفارشی با الهام از طبیعت ایران، هر لباس یک داستان منحصربه‌فرد',
    gradient: 'bg-gradient-to-br from-green-900 via-emerald-800 to-teal-800',
    image: '/images/IMG_7363.jpg',
  },
]
