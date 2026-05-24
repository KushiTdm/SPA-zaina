/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdf8ec',
          100: '#f9edcc',
          200: '#f1d890',
          300: '#e8c05a',
          400: '#dea832',
          500: '#c4953a',
          600: '#a87830',
          700: '#8a5e26',
          800: '#6d4820',
          900: '#3d2800',
        },
        deep: {
          50:  '#f3f0f5',
          100: '#e4dfe8',
          200: '#c9bed2',
          300: '#a899b5',
          400: '#887394',
          500: '#6b5577',
          600: '#543f5f',
          700: '#3d2e46',
          800: '#2a1e30',
          900: '#1a1520',
          950: '#0d0b10',
        },
        cream: '#f8f4ee',
        taupe: '#c4a882',
      },
    },
  },
  plugins: [],
};
