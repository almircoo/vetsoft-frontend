/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'sans-serif'],
      },
      colors: {
        cream: '#FFF5F0',
        orange: {
          primary: '#FF6B00',
          50: '#FFF5F0',
          100: '#FFE8DC',
          200: '#FFD1B8',
          300: '#FFB994',
          400: '#FFA271',
          500: '#FF8B4D',
          600: '#FF6B00',
          700: '#E55A00',
          800: '#CC4D00',
          900: '#994E00',
        },
        accent: '#FFCC81',
        muted: '#979797',
        dark: {
          50: '#F5F7FA',
          100: '#E8ECEE',
          200: '#D1D7DD',
          300: '#B8BFCC',
          400: '#979797',
          500: '#6E7782',
          600: '#3C424C',
          700: '#2D3139',
          800: '#1F2329',
          900: '#0D1118',
        },
      },
      backgroundColor: {
        'cream': '#FFF5F0',
        'orange-primary': '#FF6B00',
        'accent': '#FFCC81',
      },
      borderColor: {
        'orange-primary': '#FF6B00',
        'accent': '#FFCC81',
        'muted': '#979797',
      },
      textColor: {
        'muted': '#979797',
        'dark': '#3C424C',
        'orange-primary': '#FF6B00',
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
        'sm': '0 2px 4px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}
