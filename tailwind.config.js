export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172033",
        brand: "#2563eb",
        mint: "#10b981",
        amber: "#f59e0b",
        rose: "#e11d48"
      },
      boxShadow: {
        soft: "0 16px 40px rgba(15, 23, 42, 0.10)"
      }
    }
  },
  plugins: []
};
