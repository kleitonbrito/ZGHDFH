/**  @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f9f7e8',
          100: '#f3efd1',
          200: '#e7dfa3',
          300: '#dccf76',
          400: '#d2bf48',
          500: '#c8af1b',
          600: '#bb9b17',
          700: '#9c8014',
          800: '#7d6611',
          900: '#5e4c0d',
          950: '#3f330a',
        },
        gold: {
          100: '#fbf6d9',
          200: '#f7edb3',
          300: '#f2e38d',
          400: '#eeda67',
          500: '#e9d041',
          600: '#d9be25',
          700: '#b4971f',
          800: '#8f7519',
          900: '#6a5313',
        },
        secondary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
};
 