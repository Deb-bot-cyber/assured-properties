import type { Config } from "tailwindcss";

/** Assured Properties brand palette (Brand Guide p.6):
 *  Signature navy #0E1E46 · Signature red #F60000 · White · Soft grey #F4F6F9
 *  Balance: 70% white · 20% navy · 10% red. White button text uses accessible #C90000.
 *  Legacy token names (gold/sand) are kept so existing classes keep working:
 *  gold = accessible red, gold-dark = darker red, gold-light = bright red for dark backgrounds. */
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0e1e46", dark: "#08122b", light: "#1d3468" },
        gold: { DEFAULT: "#c90000", dark: "#a30000", light: "#ff4545" },
        ink: "#16222e",
        sand: "#f7f7f5",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Lato", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Lato", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp .7s cubic-bezier(.22,.61,.36,1) both",
        "menu-in": "menuIn .16s ease-out both",
        kenburns: "kenburns 24s ease-in-out infinite alternate",
        "underline-grow": "underlineGrow .9s cubic-bezier(.22,.61,.36,1) .7s both",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        menuIn: {
          from: { opacity: "0", transform: "scale(.96)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        kenburns: {
          from: { transform: "scale(1)" },
          to: { transform: "scale(1.08)" },
        },
        underlineGrow: {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
