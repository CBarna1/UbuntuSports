/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ubuntu-dark': '#222',
        'ubuntu-gold': '#ffb300',
      }
    },
  },
  plugins: [],
}
