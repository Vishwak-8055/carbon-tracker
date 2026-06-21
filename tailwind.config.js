/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#f1faf4",
          100: "#dcf2e3",
          200: "#b9e6c9",
          300: "#8fd5a8",
          400: "#5fbd83",
          500: "#3aa463",
          600: "#28854e",
          700: "#216a40",
          800: "#1d5536",
          900: "#19462e",
        },
      },
    },
  },
  plugins: [],
};
