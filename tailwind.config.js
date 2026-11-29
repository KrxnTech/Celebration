/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fdf4f5',
          100: '#fce7ea',
          200: '#fad2d8',
          300: '#f5b0bc',
          400: '#ee8397',
          500: '#e35874',
        },
        rose: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
          950: '#4c0519',
        },
        champagne: {
          50: '#fdfbf7',
          100: '#fdf9f0',
          200: '#f8eed6',
          300: '#efdbae',
          400: '#e2c282',
          500: '#d4aa5c',
          600: '#ba8c44',
          700: '#956b34',
        },
        ivory: {
          50: '#fffdfa',
          100: '#fefbf4',
          200: '#faf3e7',
          300: '#f3e6cf',
          400: '#ebd3af',
        },
        burgundy: {
          700: '#58101a',
          800: '#460b13',
          900: '#35070e',
          950: '#200307',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        marcellus: ['"Marcellus"', '"Cormorant Garamond"', 'serif'],
        script: ['"Dancing Script"', '"Alex Brush"', 'cursive'],
        handwriting: ['"Caveat"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
};
