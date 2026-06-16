/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Noto Sans SC', 'Georgia', 'serif'],
        sans: ['Noto Sans SC', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        wood: {
          50: '#FFF8F0',
          100: '#FFEFD6',
          200: '#FFD9A0',
          300: '#FFC170',
          400: '#D4A574',
          500: '#8B6F47',
          600: '#6B5535',
          700: '#4A3520',
          800: '#2D1F12',
          900: '#1A1209',
        },
      },
    },
  },
  plugins: [],
};
