export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {

    extend: {
  keyframes: {
    ink: {
      "0%": { transform: "scaleX(0)", transformOrigin: "left" },
      "100%": { transform: "scaleX(1)", transformOrigin: "left" },
    },
  },
  animation: {
    ink: "ink 0.4s ease-out forwards",
  },
},

    extend: {
      animation: {
        "spin-slow": "spin 14s linear infinite",
        fadeUp: "fadeUp 1.4s ease-out forwards",
        reveal: "reveal 1.2s ease-out forwards",
        scrollLine: "scrollLine 1.6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        reveal: {
          "0%": { opacity: 0, transform: "translateY(32px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        scrollLine: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
      },
    },
  },
  plugins: [],
};
