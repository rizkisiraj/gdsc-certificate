/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gdsc: {
          blue: "#4082fa",
          red: "#f64435",
          yelow: "#fed245",
          green: "#119f59",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/line-clamp")],
};

module.exports = config;
