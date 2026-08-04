/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Identidade visual Trajado de Grife
        preto: {
          DEFAULT: '#111111',
          light: '#242424',
          dark: '#000000',
        },
        dourado: {
          DEFAULT: '#c9a227',
          light: '#dbba4e',
          dark: '#96771a',
        },
        branco: '#f7f7f5',
        cinza: '#e7e7e3',
      },
      fontFamily: {
        display: ['Oswald', 'Arial Narrow', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
