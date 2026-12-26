/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#193D2C",
        natural: "#6F964E",
        ivory: "#F8F7F0",
        beige: "#D9D0BE",
        charcoal: "#252B27",
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 36px -14px rgba(25, 61, 44, 0.16)",
        card: "0 24px 56px -20px rgba(37, 43, 39, 0.22)",
      },
    },
  },
  plugins: [],
};