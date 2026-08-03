import type { Config } from "tailwindcss";

import { colors, fonts, radius, typography } from "./lib/tokens";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./sections/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: colors.bg,
        border: {
          dim: colors.border.dim,
          default: colors.border.default,
          bright: colors.border.bright,
        },
        text: colors.text,
        pill: colors.pill,
        branch: colors.branch,
        status: colors.status,
      },
      fontFamily: {
        serif: [...fonts.serif],
        sans: [...fonts.sans],
        mono: [...fonts.mono],
      },
      fontSize: { ...typography },
      borderRadius: radius,
      maxWidth: {
        container: "1120px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(20,20,19,0.06), 0 4px 16px rgba(20,20,19,0.04)",
        elevated: "0 8px 32px rgba(20,20,19,0.12), 0 2px 8px rgba(20,20,19,0.06)",
        pill: "0 6px 14px -8px rgba(20,20,19,0.12)",
        window: "0 30px 60px -24px rgba(20,20,19,0.28)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out forwards",
        "slide-up": "slideUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
