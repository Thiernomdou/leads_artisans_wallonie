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
        navy: {
          950: '#060D1F',
          900: '#0A1628',
          800: '#0F1F3D',
          700: '#162952',
          600: '#1E3A8A',
        },
        primary: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
        },
        amber: {
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
        surface: '#FAFAF9',
      },
      fontFamily: {
        sans:    ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft':  '0 2px 15px -3px rgba(0,0,0,.07), 0 10px 20px -2px rgba(0,0,0,.04)',
        'card':  '0 1px 3px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.06)',
        'hover': '0 4px 24px rgba(0,0,0,.12)',
        'glow':  '0 0 40px rgba(37,99,235,.3)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #060D1F 0%, #0F1F3D 45%, #162952 100%)',
        'blue-gradient': 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)',
        'amber-gradient':'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
      },
    },
  },
  plugins: [],
}
export default config
