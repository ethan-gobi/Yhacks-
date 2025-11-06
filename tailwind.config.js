/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#C4F1BE',
          DEFAULT: '#38A169',
          dark: '#22543D'
        },
        ocean: {
          light: '#BEE3F8',
          DEFAULT: '#2B6CB0',
          dark: '#1A365D'
        }
      }
    }
  },
  plugins: []
};
