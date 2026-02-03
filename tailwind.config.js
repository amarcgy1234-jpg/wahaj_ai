/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0a5747",
        secondary: "#4d8659",
        accent: "#3c622d",
        warning: "#9a6534",
        ink: "#1b2b2a",
        mist: "#f5f7f6"
      },
      fontFamily: {
        sans: ["IBM Plex Sans", "Noto Sans", "sans-serif"],
        display: ["Sora", "IBM Plex Sans", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 40px -30px rgba(10, 87, 71, 0.35)",
        edge: "0 0 0 1px rgba(10, 87, 71, 0.08)"
      }
    }
  },
  plugins: []
};
