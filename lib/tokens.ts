// Design tokens — single source of truth for the redesigned site.
// Palette: warm ivory editorial, Anthropic-inspired.

export const colors = {
  bg: {
    base: "#faf9f5",
    surface: "#f3f1eb",
    elevated: "#edeae0",
    subtle: "#e4e1d6",
  },
  border: {
    dim: "rgba(20,20,19,0.08)",
    default: "rgba(20,20,19,0.12)",
    bright: "rgba(20,20,19,0.25)",
  },
  text: {
    primary: "#141413",
    secondary: "#57564f",
    muted: "#83817a",
    faint: "#a3a199",
    tags: "#33322e",
    hover: "#6b6a64",
    inverse: "#faf9f5",
  },
  pill: {
    bg: "#ffffff",
    border: "rgba(20,20,19,0.10)",
  },
  branch: {
    master: "#d99a86",
    dev: "#8fb3c9",
    feat: "#9dbf8f",
  },
  status: {
    success: "#2d6a4f",
    warning: "#b5651d",
    error: "#9b2226",
    info: "#1d4e89",
  },
} as const;

export const fonts = {
  serif: ["var(--font-fraunces)", "Georgia", "serif"],
  sans: ["var(--font-inter)", "system-ui", "sans-serif"],
  mono: ["var(--font-jetbrains-mono)", "Menlo", "Monaco", "monospace"],
} as const;

/** CSS font-family strings for inline styles. */
export const fontStack = {
  serif: fonts.serif.join(", "),
  sans: fonts.sans.join(", "),
  mono: fonts.mono.join(", "),
} as const;

export const spacing = {
  section: "120px",
  container: "1120px",
  gutter: "24px",
  gutterLg: "64px",
} as const;

export const typography = {
  xs: "0.75rem",
  sm: "0.875rem",
  base: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
  "5xl": "3rem",
  "6xl": "3.75rem",
  "7xl": "4.5rem",
  "8xl": "5.5rem",
} as const;

export const radius = {
  sm: "2px",
  DEFAULT: "4px",
  md: "6px",
  lg: "10px",
  xl: "14px",
  "2xl": "20px",
  full: "9999px",
} as const;

export const shadows = {
  card: "0 1px 3px rgba(20,20,19,0.06), 0 4px 16px rgba(20,20,19,0.04)",
  elevated: "0 8px 32px rgba(20,20,19,0.12), 0 2px 8px rgba(20,20,19,0.06)",
  pill: "0 6px 14px -8px rgba(20,20,19,0.12)",
  window: "0 30px 60px -24px rgba(20,20,19,0.28)",
} as const;

export const motion = {
  spring: { type: "spring", stiffness: 300, damping: 28 },
  easeOut: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  stagger: 0.07,
} as const;
