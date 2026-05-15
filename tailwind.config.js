/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        medical: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#baddfd',
          300: '#7db8fb',
          400: '#3a8ff8',
          500: '#0c6fe6',
          600: '#0058c4',
          700: '#0048a0',
          800: '#003c82',
          900: '#00336c',
        },
        surface: {
          light: '#ffffff',
          dark: '#1a1d23',
        },
        bg: {
          light: '#f0f4f8',
          dark: '#0f1117',
        },
      },
      borderRadius: {
        card: '14px',
      },
    },
  },
  plugins: [],
};
