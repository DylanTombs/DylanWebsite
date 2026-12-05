import type { Config } from "tailwindcss";

import { colors, fonts, radius, shadows, typography } from "./lib/tokens";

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
      boxShadow: shadows,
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
