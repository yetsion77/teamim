/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Taamey Frank CLM"', '"Keter YG"', '"Ezra SIL"', '"Noto Serif Hebrew"', '"Frank Ruhl Libre"', 'serif'],
        sans: ['Assistant', 'system-ui', '-apple-system', 'sans-serif'],
        taamey: ['"Taamey Frank CLM"', '"Keter YG"', '"Ezra SIL"', '"Noto Serif Hebrew"', 'serif']
      },
      colors: {
        emperor: '#2563eb', // blue
        king: '#dc2626',    // red
        duke: '#ea580c',    // orange
        count: '#16a34a',   // green
        servant: '#6b7280'  // gray
      }
    },
  },
  plugins: [],
}
