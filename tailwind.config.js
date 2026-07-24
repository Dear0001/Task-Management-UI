/** @type {import('tailwindcss').Config} */
const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    'node_modules/preline/dist/*.js',
  ],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1289px",
      '2xl': "1464px",
    },
    extend: {
      keyframes: {
        fadeOut: {
          '0%': { opacity: 1 },
          '100%': { opacity: 0, height: 0 },
        }
      },
      animation: {
        'fade-out': 'fadeOut 0.5s forwards',
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        'primary': "#3D7EDF",
        'secondary': "#EAF6FF",
        'assent': "#000080",
        'borderInput': "#3D7EDF",
        'placeholder_color': '#797474',
        'gray_slate': '#858080',
        'label_color': '#170F49',
        'not-yet-text-color': '#E9612C',
        'progress-bg-color': '#E3CEFF',
        'not-yet-bg-color': '#FBDFDC',
        'progress-text-color': '#9747FF',
        'complete-text-color': '#2EB26D',
        'complete-bg-color': '#DEFFEE',
        'status_recruitment': '#E79E68',
        'status_bug_hunting': '#C34A8C',
        'cancel_button': '#7E869E',
        

      },
      fontSize: {
        'sub_header_regular': ['24px', '20px'],
        'paragraph16_regular': ['16px', '20px'],
        'paragraph14_regular': ['14px', '20px'],
        'paragraph_small_regular': ['10px', '20px'],
        'paragraph18_regular': ['18px', '20px'],
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        'radius': '10px',
      },
      boxShadow: {
        'around': '0 1px 1px rgba(0, 0, 0, 0.1), 0 -1px 1px rgba(0, 0, 0, 0.1), 1px 0 2px rgba(0, 0, 0, 0.1), -1px 0 1px rgba(0, 0, 0, 0.1)',
        'circle_login_bottom': '6px 4px 4px 0px rgba(0, 0, 0, 0.25)',
        'circle_login_top': '-6px 4px 4px 0px rgba(0, 0, 0, 0.25)',
        'login_border': '-1px 3px 4.9px 0px rgba(0, 0, 0, 0.25)',
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        '.text-header': {
          fontSize: '32px',
          lineHeight: '20px',
          fontWeight: '600', // semi-bold
        },
        '.text-sub_header_medium': {
          fontSize: '24px',
          lineHeight: '20px',
          fontWeight: '600',
        },
        '.text-paragraph16_medium': {
          fontSize: '16px',
          lineHeight: '20px',
          fontWeight: '600',
        },
        '.text-paragraph14_medium': {
          fontSize: '14px',
          lineHeight: '20px',
          fontWeight: '600',
        },
        '.text-paragraph_small_medium': {
          fontSize: '10px',
          lineHeight: '20px',
          fontWeight: '600',
        },
        '.paragaph18_semi-bold': {
          fontSize: '18px',
          lineHeight: '20px',
          fontWeight: '600',
        },
      };

      addUtilities(newUtilities, ['responsive', 'hover']);
    },
    require('daisyui'),
    require("flowbite/plugin"),
    require('preline/plugin'),
  ],
  daisyui: {
    themes: true, // false: only light + dark | true: all themes | array: specific themes like this ["light", "dark", "cupcake"]
    darkTheme: "light",
  },
});
