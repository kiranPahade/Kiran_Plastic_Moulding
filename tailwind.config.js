/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        industrial: {
          grey: '#2E3138',
          greyLight: '#434752',
          steel: '#D1D5DB',
          steelDark: '#8F96A3',
          steelLight: '#E5E7EB',
          charcoal: '#111317',
          charcoalDark: '#0C0E12',
          charcoalLight: '#1B1E24',
          charcoalPanel: 'rgba(27, 30, 36, 0.88)',
          orange: '#FF6B00',
          orangeHover: '#E05E00',
          orangeGlow: '#FFA04D',
          cyan: '#00E5FF',
          qcGreen: '#10B981',
          qcGreenGlow: '#34D399',
        },
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#627d98',
          500: '#486581',
          600: '#334e68',
          700: '#243b53',
          800: '#102a43',
          900: '#0a1c2e',
          950: '#071524',
        },
        orange: {
          50: '#fff5eb',
          100: '#ffe0c2',
          200: '#fec18a',
          300: '#fd9e4d',
          400: '#f97316',
          500: '#FF6B00',
          600: '#d96d10',
          700: '#b35409',
          800: '#8f4208',
          900: '#733408',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Sora', 'Inter', 'sans-serif'],
        tech: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
