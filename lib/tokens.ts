// Design tokens — single source of truth for the redesigned site.
// Palette: near-black poster, off-white type, one orange accent.

export const colors = {
  bg: {
    base: "#0e0d12",
    surface: "#17161d",
    elevated: "#201f28",
    subtle: "#2b2a34",
  },
  border: {
    dim: "rgba(238,238,232,0.10)",
    default: "rgba(238,238,232,0.16)",
    bright: "rgba(238,238,232,0.30)",
  },
  text: {
    primary: "#eeeee8",
    secondary: "#c2c1bb",
    muted: "#a5a49f",
    faint: "#8b8a85",
    tags: "#dddcd6",
    hover: "#ffffff",
    inverse: "#0e0d12",
  },
  accent: "#e8681a",
  pill: {
    bg: "#1b1a22",
    border: "rgba(238,238,232,0.14)",
  },
  status: {
    success: "#5fbf8f",
    warning: "#e0a05a",
    error: "#e5737a",
    info: "#7fb0e0",
  },
} as const;

export const fonts = {
  sans: ["var(--font-inter)", "system-ui", "sans-serif"],
  mono: ["var(--font-jetbrains-mono)", "Menlo", "Monaco", "monospace"],
} as const;

/** CSS font-family strings for inline styles. */
export const fontStack = {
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
  card: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
  elevated: "0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)",
  pill: "0 6px 14px -8px rgba(0,0,0,0.12)",
  window: "0 30px 60px -24px rgba(0,0,0,0.28)",
} as const;

export const motion = {
  spring: { type: "spring", stiffness: 300, damping: 28 },
  easeOut: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  stagger: 0.07,
} as const;
