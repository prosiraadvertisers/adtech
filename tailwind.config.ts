import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#E5E7E9",
          soft: "#ECEEEF",
          deep: "#DCDEE1",
          dark: "#141517",
          charcoal: "#1C1E22",
        },
        amberx: {
          DEFAULT: "#F59B14",
          bright: "#FFA928",
          glow: "#FFC057",
          deep: "#D47F04",
        },
        ink: {
          DEFAULT: "#141517",
          muted: "#545860",
          subtle: "#7A7F88",
          line: "rgba(20, 21, 23, 0.12)",
          lineStrong: "rgba(20, 21, 23, 0.24)",
        },
      },
      fontFamily: {
        display: ["var(--font-saira)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        glass: "0 20px 60px -24px rgba(20, 21, 23, 0.18)",
        container: "0 42px 80px -24px rgba(20, 21, 23, 0.32)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0px, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" },
        },
        amberPulse: {
          "0%, 100%": { opacity: "0.62", transform: "scale(1)" },
          "50%": { opacity: "0.95", transform: "scale(1.06)" },
        },
        slowSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        floatSlow: "floatSlow 7s ease-in-out infinite",
        amberPulse: "amberPulse 4.5s ease-in-out infinite",
        slowSpin: "slowSpin 48s linear infinite",
      },
      opacity: {
        12: "0.12",
        82: "0.82",
      },
    },
  },
  plugins: [],
};

export default config;
