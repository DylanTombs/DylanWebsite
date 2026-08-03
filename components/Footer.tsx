import Link from "next/link";
import { meta } from "@/data/cv";

const SITE_LINKS = [
  { label: "Work", href: "#work-experience" },
  { label: "Skills", href: "#contact" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const CONNECT_LINKS = [
  { label: "GitHub", href: meta.github },
  { label: "LinkedIn", href: meta.linkedin },
  { label: "Email", href: `mailto:${meta.email}` },
];

const colStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 10,
};

const colHeadStyle: React.CSSProperties = {
  fontWeight: 500,
  color: "#57564f",
  textTransform: "uppercase",
  fontSize: 11,
  letterSpacing: "0.04em",
  marginBottom: 4,
};

const linkStyle: React.CSSProperties = { color: "#83817a" };

export function Footer() {
  return (
    <footer
      style={{
        width: "100%",
        background: "#faf9f5",
        borderTop: "1px solid rgba(20,20,19,0.08)",
        boxSizing: "border-box",
        padding: "56px var(--r-gutter) 32px",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 40,
            marginBottom: 40,
          }}
        >
          <div style={{ maxWidth: 320 }}>
            <div
              style={{
                fontFamily: "var(--font-fraunces), Georgia, serif",
                fontWeight: 500,
                fontSize: 20,
                letterSpacing: "-0.01em",
                color: "#141413",
                marginBottom: 10,
              }}
            >
              Dylan Tombs.
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.5, color: "#83817a", margin: 0 }}>
              Software Engineer · CS &amp; Mathematics, University of Bath.
            </p>
          </div>

          <div className="footer-nav" style={{ display: "flex", gap: 56, fontSize: 13 }}>
            <div style={colStyle}>
              <div style={colHeadStyle}>Site</div>
              {SITE_LINKS.map(({ label, href }) => (
                <Link key={label} href={href} style={linkStyle}>
                  {label}
                </Link>
              ))}
            </div>
            <div style={colStyle}>
              <div style={colHeadStyle}>Connect</div>
              {CONNECT_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(20,20,19,0.08)",
            paddingTop: 20,
            fontSize: 12,
            color: "#a3a199",
          }}
        >
          &copy; 2026 Dylan Tombs. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
