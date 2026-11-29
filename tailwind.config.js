/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cocoa: {
          900: '#1e110c',
          800: '#2b1a13',
          700: '#38231C', // Brand Cocoa
          600: '#4e3228',
          500: '#694537',
        },
        caramel: {
          100: '#fbf7f2',
          200: '#f3eade',
          300: '#e5d3bc',
          400: '#D7C2A4', // Brand Caramel
          500: '#c2a882',
          600: '#a78a63',
        },
        ivory: {
          50: '#fdfcf9',
          100: '#faf7f2',
          200: '#F5EFE5', // Brand Ivory
          300: '#ebe1d2',
        },
        gold: {
          300: '#e9d298',
          400: '#d9b972',
          500: '#C4A15A', // Brand Gold
          600: '#a8833e',
          700: '#8c6827',
        },
        ruby: {
          500: '#9e2a47',
          600: '#831e36',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Poppins', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
