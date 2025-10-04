/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#111827',
        'slate': {
          DEFAULT: '#1f2937',
          light: '#374151',
        },
        'primary': '#22d3ee',
        'secondary': '#a78bfa',
        'light': '#f3f4f6',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}