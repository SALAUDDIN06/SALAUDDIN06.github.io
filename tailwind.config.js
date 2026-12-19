/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        accent: {
          DEFAULT: '#315b46',
          hover: '#244634',
        },
      },
      maxWidth: {
        content: '1100px',
      },
    },
  },
  plugins: [],
}
