const { fontFamily } = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'brand-blue': '#0065BD',      // brand blue
        'brand-secondary': '#3070B3', 
        'brand-accent': '#00A0E3',    
        'brand-gray': '#808080',      
        'brand-dark': '#1A1A1A',      
      },
      fontFamily: {
        sans: ['var(--font-geist)', ...fontFamily.sans],
        montserrat: ['var(--font-montserrat)', ...fontFamily.sans],
      },
    },
  },
  plugins: [],
} 