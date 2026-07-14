import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
        },
        duolingo: {
          green: "#58cc02",
          "green-dark": "#46a302",
          blue: "#1cb0f6",
          "blue-dark": "#1899d6",
          red: "#ff4b4b",
          orange: "#ff9600",
          yellow: "#ffc800",
        },
      },
      fontFamily: {
        sans: ["var(--font-heebo)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
