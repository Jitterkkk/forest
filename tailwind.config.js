/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin')

module.exports = {
  content: ["./index.html", "./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "0.5rem",
        sm: "1rem",
      },
    },
    fontFamily: {
      sans: ["DM Sans", "system-ui", "sans-serif"],
      serif: ["DM Serif Text", "Georgia", "serif"],
    },
    extend: {
      keyframes: {
        // Entrada das palavras do título principal
        blurIn: {
          '0%': { opacity: 0, filter: "blur(12px)", transform: "translateY(0.35em)" },
          '100%': { opacity: 1, filter: "blur(0)", transform: "translateY(0)" },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: "translateY(16px)" },
          '100%': { opacity: 1, transform: "translateY(0)" },
        },
        // Faixa de parceiros em loop
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
        // Indicador de "role a página" no hero
        rolar: {
          '0%': { transform: "translateY(0)", opacity: 1 },
          '100%': { transform: "translateY(10px)", opacity: 0 },
        },
        slideIn: {
          '0%': {
            opacity: 0,
            transform: "translateX(-20px)",
          },
          '100%': {
            opacity: 1,
            transform: "translateX(0)",
          },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },
      animation: {
        slideIn: "slideIn .4s ease-in-out forwards",
        fadeIn: "fadeIn .4s ease-in-out forwards",
        fadeInLento: "fadeIn 1.6s ease-out forwards",
        blurIn: "blurIn 1s cubic-bezier(.16,1,.3,1) forwards",
        fadeUp: "fadeUp .9s cubic-bezier(.16,1,.3,1) forwards",
        marquee: "marquee 30s linear infinite",
        rolar: "rolar 1.6s ease-out infinite",
      },
      boxShadow: {
        glow: "0 10px 40px -10px rgb(23 232 128 / 0.6)",
        "glow-soft": "0 0 0 1px rgb(23 232 128 / 0.15), 0 20px 50px -20px rgb(23 232 128 / 0.35)",
      },
      transitionTimingFunction: {
        suave: "cubic-bezier(.16,1,.3,1)",
      },
      colors: {
        verde: {
          200: "#ACEF75",
          300: "#91EE77",
          400: "#17E880",
          700: "#2E482C",
          800: "#16281F",
          900: "#0F1C15",
          950: "#030504",
        },
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities }) {
      addUtilities({
        '.animate-1': { 'animation-delay': '100ms' },
        '.animate-2': { 'animation-delay': '200ms' },
        '.animate-3': { 'animation-delay': '300ms' },
        '.animate-4': { 'animation-delay': '400ms' },
      })
    }),
  ],
}