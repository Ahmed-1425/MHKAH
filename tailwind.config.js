
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./App.tsx",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mhkah: {
          dark: '#2C4A24',
          secondary: '#4F6E43',
          deep: '#344E41',
          sand: '#D1A980',
          offwhite: '#F5EEE0',
        }
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    }
  },
  plugins: [],
}
