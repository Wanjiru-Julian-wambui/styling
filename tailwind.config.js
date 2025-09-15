/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontSize: {
      xs: ['12px', '16px'],
      sm: ['14px', '20px'],
      base: ['16px', '19.5px'],
      lg: ['18px', '21.94px'],
      xl: ['20px', '24.38px'],
      '2xl': ['24px', '29.26px'],
      '3xl': ['28px', '50px'],
      '4xl': ['48px', '58px'],
      '8xl': ['96px', '106px']
    },
    extend: {
      fontFamily: {
        palanquin: ['Palanquin', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      colors: {
        'primary': "#ECEEFF",
        "coral-red": "#FF6452",
        "slate-gray": "#6D6D6D",
        "pale-blue": "#F5F6FF",
        "white-400": "rgba(255, 255, 255, 0.80)"
      },
      boxShadow: {
        '3xl': '0 10px 40px rgba(0, 0, 0, 0.1)'
      },
      backgroundImage: {
        'hero': "url('assets/images/collection-background.svg')",
        'card': "url('assets/images/thumbnail-background.svg')",
      },
      screens: {
        "wide": "1440px"
      }
    },
  },
  plugins: [
    function({ addUtilities }) {
      addUtilities({
        '.padding': {
          'padding': '80px 160px',
        },
        '.padding-x': {
          'padding-left': '160px',
          'padding-right': '160px',
        },
        '.padding-y': {
          'padding-top': '80px',
          'padding-bottom': '80px',
        },
        '.padding-l': {
          'padding-left': '160px',
        },
        '.padding-r': {
          'padding-right': '160px',
        },
        '.padding-t': {
          'padding-top': '80px',
        },
        '.padding-b': {
          'padding-bottom': '80px',
        },
        // Responsive variants
        '@media (max-width: 768px)': {
          '.padding': {
            'padding': '40px 20px',
          },
          '.padding-x': {
            'padding-left': '20px',
            'padding-right': '20px',
          },
        }
      })
    }
  ],
}