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
        background: "#F9F9F7",
        foreground: "#111111",
        border: "#111111",
        muted: {
          DEFAULT: "#E5E5E0",
          foreground: "#737373",
        },
        accent: {
          DEFAULT: "#CC0000",
          foreground: "#F9F9F7",
        },
        primary: {
          DEFAULT: "#111111",
          foreground: "#F9F9F7",
        },
        card: {
          DEFAULT: "#F9F9F7",
        },
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        serif: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["Plus Jakarta Sans", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          "0%, 50%, 100%": { opacity: "0" },
          "25%, 75%": { opacity: "1" },
        }
      },
      animation: {
        marquee: "marquee 160s linear infinite",
        blink: "blink 1s infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;

