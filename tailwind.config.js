/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#10243A",
        royal: "#2563EB",
        mist: "#F4F6F9",
        ink: "#172033",
      },
      fontFamily: {
        sans: ["'Inter Variable'", "system-ui", "sans-serif"],
        serif: ["'Playfair Display Variable'", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,36,58,0.05), 0 8px 24px rgba(16,36,58,0.06)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: { fadeUp: "fadeUp 0.7s ease-out both" },
    },
  },
  plugins: [],
};
