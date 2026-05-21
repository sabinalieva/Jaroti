/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        albert: ["AlbertSansBold", "sans-serif"],
        albert: ["AlbertSansMedium", "sans-serif"]
      },
    },
  },
  plugins: [],
};