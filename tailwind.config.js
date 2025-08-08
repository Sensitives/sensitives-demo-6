/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        icy: "#081a2b",
        ice1: "#0a2238",
        ice2: "#0e3352",
        ice3: "#1a4f7a",
        iceAccent: "#76d1ff"
      },
      boxShadow: {
        glass: "0 12px 40px rgba(0,0,0,0.35)"
      }
    },
  },
  plugins: [],
}
