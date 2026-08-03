import Link from "next/link";
import { meta } from "@/data/cv";
import { BranchGraph } from "./BranchGraph";

const LINKS = [
  { label: "GitHub", href: meta.github },
  { label: "LinkedIn", href: meta.linkedin },
  { label: "Email", href: `mailto:${meta.email}` },
];

export function HeroSection() {
  return (
    <section
      id="top"
      style={{
        position: "relative",
        width: "100%",
        background: "#faf9f5",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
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
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontWeight: 500,
              fontSize: "var(--font-hero)",
              lineHeight: 1.02,
              letterSpacing: "-0.01em",
              color: "#141413",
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
              color: "#83817a",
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
              color: "#a3a199",
            }}
          >
            {LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#a3a199" }}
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
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: 15,
              lineHeight: 1.85,
              color: "#a3a199",
              whiteSpace: "pre",
              background: "transparent",
            }}
          >
            {`dylan-tombs/
├── about.md
├── experience/
│   ├── `}
            <Link href="#work-experience" className="tree-link">
              cognisses.ts
            </Link>
            {`
│   └── `}
            <Link href="#work-experience" className="tree-link">
              deeplearnhs.ts
            </Link>
            {`
├── projects/
│   ├── `}
            <Link href="#projects" className="tree-link">
              backtesting-engine.py
            </Link>
            {`
│   ├── `}
            <Link href="#projects" className="tree-link">
              bath-hack.py
            </Link>
            {`
│   └── `}
            <Link href="#projects" className="tree-link">
              url-shortener.java
            </Link>
            {`
├── `}
            <Link href="#contact" className="tree-link">
              skills.json
            </Link>
            {`
└── `}
            <Link href="#contact" className="tree-link">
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
