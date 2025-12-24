/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2C6AA5',
        accent: '#008AFF',
        'text-primary': '#4D4D4D',
        'text-light': '#666666',
        'bg-light': '#F8FAFC',
        'bg-dark': '#1A1A2E',
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', '"Microsoft JhengHei"', 'Arial', 'Helvetica', 'sans-serif'],
      },
      borderRadius: {
        'none': '0px',
      },
    },
  },
  plugins: [],
}
