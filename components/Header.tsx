"use client";

import Link from "next/link";

const NAV = [
  { label: "Work", href: "#work-experience" },
  { label: "Skills", href: "#contact" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 50,
        background: "rgba(250,249,245,0.86)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: "1px solid rgba(20,20,19,0.08)",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "18px var(--r-gutter)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "var(--font-inter), system-ui, sans-serif",
        }}
      >
        <Link
          href="#top"
          style={{
            fontFamily: "var(--font-fraunces), Georgia, serif",
            fontWeight: 500,
            fontSize: 18,
            letterSpacing: "-0.01em",
            color: "#141413",
          }}
        >
          Dylan Tombs.
        </Link>

        <nav style={{ display: "flex", gap: 28, fontSize: 13, fontWeight: 500, color: "#57564f" }}>
          {NAV.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              style={{ color: "#57564f" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#141413")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#57564f")}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
