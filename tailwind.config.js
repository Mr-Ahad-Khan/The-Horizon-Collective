/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#F9F4EB',
          200: '#F2E9D8',
          300: '#E9DCC2',
          400: '#DCC9A4',
          500: '#C9B282',
        },
        charcoal: {
          DEFAULT: '#2D312E',
          light: '#4A514C',
          muted: '#6B736E',
        },
        sage: {
          50: '#EFF3F0',
          100: '#D8E0DA',
          200: '#B0C0B5',
          300: '#8AA08F',
          400: '#6B8270',
          500: '#3F5E4D',
          600: '#355041',
          700: '#2B4135',
          800: '#223329',
          900: '#1A2620',
        },
        terracotta: {
          50: '#FBEEE8',
          100: '#F5D6C8',
          200: '#EBAD95',
          300: '#E08E6E',
          400: '#D27854',
          500: '#C86B45',
          600: '#B05A3A',
          700: '#8E4830',
          800: '#6D3825',
          900: '#4D2819',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        organic: '40% 60% 55% 45% / 50% 45% 55% 50%',
        'organic-lg': '45% 55% 60% 40% / 55% 40% 60% 45%',
        blob: '30% 70% 70% 30% / 30% 30% 70% 70%',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'morph': 'morph 12s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(2deg)' },
        },
        morph: {
          '0%, 100%': { borderRadius: '40% 60% 55% 45% / 50% 45% 55% 50%' },
          '33%': { borderRadius: '60% 40% 45% 55% / 45% 55% 45% 55%' },
          '66%': { borderRadius: '50% 50% 60% 40% / 55% 40% 60% 50%' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}
