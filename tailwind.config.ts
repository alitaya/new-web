import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E8D5A3',
          dark: '#8B6914',
          pale: '#FBF5E9',
        },
        rose: {
          luxury: '#C4848A',
          light: '#F0DBDC',
          pale: '#FDF6F6',
        },
        ivory: {
          DEFAULT: '#FAF7F2',
          dark: '#F0EBE1',
        },
        obsidian: {
          DEFAULT: '#0F0E0D',
          soft: '#1A1917',
        },
      },
      fontFamily: {
        persian: ['Vazirmatn', 'Noto Sans Arabic', 'sans-serif'],
        serif: ['Georgia', '"Times New Roman"', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'shimmer': 'shimmer 2.5s linear infinite',
        'ken-burns': 'kenBurns 20s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1) translateX(0)' },
          '100%': { transform: 'scale(1.08) translateX(-2%)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #E8D5A3 50%, #C9A84C 100%)',
        'luxury-gradient': 'linear-gradient(160deg, #0F0E0D 0%, #1A1917 40%, #2C2416 100%)',
      },
    },
  },
  plugins: [],
}
export default config
