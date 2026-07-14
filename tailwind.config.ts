import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        background: "var(--bg-color)",
        foreground: "var(--text-main)",
        border: "var(--border-color)",
        primary: {
          DEFAULT: "#111111",
          foreground: "#f4f4f0",
        },
        card: {
          DEFAULT: "var(--bg-color)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        serif: ["var(--font-newsreader)"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        rotateGradient: {
          "0%": { transform: "translateX(-50%) rotate(0deg)" },
          "100%": { transform: "translateX(-50%) rotate(360deg)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.6", transform: "translateX(-50%) scale(1)" },
          "50%": { opacity: "0.8", transform: "translateX(-50%) scale(1.05)" },
        },
        blink: {
          "0%, 50%, 100%": { opacity: "0" },
          "25%, 75%": { opacity: "1" },
        }
      },
      animation: {
        marquee: "marquee 25s linear infinite",
        "bg-rotate": "rotateGradient 20s linear infinite",
        "bg-breathe": "breathe 10s ease-in-out infinite",
        blink: "blink 1s infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
