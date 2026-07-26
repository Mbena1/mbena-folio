/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        base: "#0B0B0F",
        surface: "#111111",
        surface100: "#161616",
      },

      maxWidth: {
        content: "1280px",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Inter", "sans-serif"],
      },

      letterSpacing: {
        tighter2: "-0.03em",
        tightest: "-0.05em",
      },
    },
  },

  plugins: [],
};