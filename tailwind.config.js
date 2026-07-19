/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
        "./src/app/**/*.{js,jsx}",
    
  ],
  theme: {
    extend: {
      fontFamily: {
        impact: [
          "Impact",
          "Arial Narrow",
          "sans-serif"
        ],
      },
    },
  },
  plugins: [],
};