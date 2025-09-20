/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2f9ff',
          100: '#d8edff',
          200: '#addaff',
          300: '#7bc0ff',
          400: '#4fa4ff',
          500: '#1f85ff',
          600: '#0068e5',
          700: '#0051b2',
          800: '#003b80',
          900: '#00224d'
        }
      }
    }
  },
  plugins: []
}
