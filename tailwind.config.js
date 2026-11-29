/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cherry: {
          50: '#fff7f9',
          100: '#ffedf1',
          200: '#ffd8e1',
          300: '#fdb5c7',
          400: '#fb84a4',
          500: '#f45281',
          600: '#e12b64',
          700: '#be194f',
          800: '#9e1744',
          900: '#85183d',
        },
        blush: {
          50: '#fff5f7',
          100: '#ffe4e9',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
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
      },
      fontFamily: {
        sans: ['"Poppins"', 'sans-serif'],
        poppins: ['"Poppins"', 'sans-serif'],
        serif: ['"Poppins"', 'sans-serif'],
        cinzel: ['"Poppins"', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
        handwriting: ['"Caveat"', 'cursive'],
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'heartbeat': 'heartbeat 1.5s ease-in-out infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '15%': { transform: 'scale(1.15)' },
          '30%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.15)' },
        }
      }
    },
  },
  plugins: [],
};
