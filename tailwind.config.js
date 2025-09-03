/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          100: '#fff',
          200: '#1F1F1F',
          300: '#ddedbe',
        },
      },
    },
    plugins: [],
  },
};
