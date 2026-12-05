import Link from "next/link";
import { CONNECT_LINKS } from "@/data/site";
import { BranchGraph } from "./BranchGraph";
import { colors, fontStack } from "@/lib/tokens";

export function HeroSection() {
  return (
    <section
      id="top"
      style={{
        position: "relative",
        width: "100%",
        background: colors.bg.base,
        fontFamily: fontStack.sans,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "100px 0 40px",
        boxSizing: "border-box",
      }}
    >
      {/* Two-column content */}
      <div
        style={{
          width: "100%",
          maxWidth: 1120,
          margin: "0 auto",
          padding: "0 var(--r-gutter)",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 48,
        }}
      >
        {/* Left: heading + subtitle + links */}
        <div style={{ flex: "1 1 280px", maxWidth: 480, minWidth: 0 }}>
          <h1
            style={{
              fontFamily: fontStack.serif,
              fontWeight: 500,
              fontSize: "var(--font-hero)",
              lineHeight: 1.02,
              letterSpacing: "-0.01em",
              color: colors.text.primary,
              margin: "0 0 20px",
            }}
          >
            Dylan Tombs.
          </h1>
          <p
            style={{
              fontWeight: 400,
              fontSize: 18,
              lineHeight: 1.5,
              color: colors.text.muted,
              margin: "0 0 28px",
            }}
          >
            Software Engineer · CS &amp; Mathematics, University of Bath
          </p>
          <div
            style={{
              display: "flex",
              gap: 20,
              fontWeight: 500,
              fontSize: 13,
              letterSpacing: "0.02em",
              color: colors.text.faint,
            }}
          >
            {CONNECT_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-faint"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Right: file tree */}
        <div className="hero-tree" style={{ flex: "1 1 260px", maxWidth: 340 }}>
          <pre
            style={{
              margin: 0,
              fontFamily: fontStack.mono,
              fontSize: 15,
              lineHeight: 1.85,
              color: colors.text.faint,
              whiteSpace: "pre",
              background: "transparent",
            }}
          >
            {`dylan-tombs/
├── about.md
├── experience/
│   ├── `}
            <Link href="#work-experience" className="link-faint">
              cognisses.ts
            </Link>
            {`
│   └── `}
            <Link href="#work-experience" className="link-faint">
              deeplearnhs.ts
            </Link>
            {`
├── projects/
│   ├── `}
            <Link href="#projects" className="link-faint">
              backtesting-engine.py
            </Link>
            {`
│   ├── `}
            <Link href="#projects" className="link-faint">
              bath-hack.py
            </Link>
            {`
│   └── `}
            <Link href="#projects" className="link-faint">
              url-shortener.java
            </Link>
            {`
├── `}
            <Link href="#skills" className="link-faint">
              skills.json
            </Link>
            {`
└── `}
            <Link href="#contact" className="link-faint">
              contact.txt
            </Link>
          </pre>
        </div>
      </div>

      {/* Full-width branch graph */}
      <div
        style={{
          width: "100%",
          marginTop: 90,
        }}
      >
        <BranchGraph />
      </div>
    </section>
  );
}
