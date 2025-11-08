/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B6B',
        secondary: '#FFA500',
      },
      fontFamily: {
        epilogue: ['var(--font-epilogue)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
