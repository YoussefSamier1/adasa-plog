/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { cairo: ["Tajawal", "sans-serif"] },
      colors: { brand: "#f97316", dark: "#0b0b0b", card: "#171717" }
    }
  },
  plugins: []
};