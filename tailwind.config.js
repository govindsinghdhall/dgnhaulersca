/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0B3D91',
        secondary: '#F97316',
        accent: '#111827',
        lightbg: '#F9FAFB',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 20px 60px rgba(11, 61, 145, 0.16)',
      },
    },
  },
  plugins: [],
};
