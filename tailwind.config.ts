import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "diplomatic-navy": "#081A34",
        "royal-gold": "#EBC16A",
        "heritage-ivory": "#F5F2EA",
        "midnight-blue": "#142D4E",
        "antique-gold": "#B38B40",
        "hibiscus-maroon": "#862C3B",
      },
      fontFamily: {
        display: ["var(--font-optima)", "Marcellus", "Georgia", "serif"],
        body: ["var(--font-avenir)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-montserrat)", "Helvetica Neue", "Arial", "sans-serif"],
        ceremonial: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
      },
      letterSpacing: {
        "ceremonial-sm": "0.18em",
        "ceremonial": "0.22em",
        "ceremonial-wide": "0.32em",
      },
      animation: {
        "fade-in": "fadeIn 900ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "rise-in": "riseIn 1100ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "songket-breath": "songketBreath 14s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        riseIn: {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        songketBreath: {
          "0%, 100%": { opacity: "0.18" },
          "50%": { opacity: "0.26" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
