/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FFF9F0',
          50: '#FFFDF8',
          100: '#FFF9F0',
          200: '#FDF3E5',
          300: '#F5E8D0',
        },
        gold: {
          DEFAULT: '#C6A36B',
          50: '#F7F0E4',
          100: '#EDDCC0',
          200: '#DCC39A',
          300: '#C6A36B',
          400: '#B08E57',
          500: '#9A7A48',
          600: '#7E6239',
          700: '#5F4A2B',
        },
        rose: {
          DEFAULT: '#DDA6A5',
          50: '#F7EAEA',
          100: '#F0DCDC',
          200: '#E6C9C8',
          300: '#DDA6A5',
          400: '#C98A89',
          500: '#B0706F',
        },
        sage: {
          DEFAULT: '#A6AE91',
          50: '#F0F2EB',
          100: '#E0E4D6',
          200: '#C6CDB4',
          300: '#A6AE91',
          400: '#8B9477',
          500: '#6F785F',
        },
        burgundy: {
          DEFAULT: '#672F3B',
          50: '#F2E9EB',
          100: '#DDB9C0',
          200: '#A85F6F',
          300: '#834150',
          400: '#672F3B',
          500: '#4E2230',
          600: '#3A1A25',
        },
        beige: {
          DEFAULT: '#EDE2D2',
          50: '#F8F2E8',
          100: '#EDE2D2',
          200: '#E2D2BC',
          300: '#D4C0A2',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Tangerine"', '"Great Vibes"', 'cursive'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-mid': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 1.5s ease forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
};
