import Link from "next/link";
import { CONNECT_LINKS, NAV_LINKS } from "@/data/site";
import { colors, fontStack } from "@/lib/tokens";

const colStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 10,
};

const colHeadStyle: React.CSSProperties = {
  fontWeight: 500,
  color: colors.text.secondary,
  textTransform: "uppercase",
  fontSize: 11,
  letterSpacing: "0.04em",
  marginBottom: 4,
};

export function Footer() {
  return (
    <footer
      style={{
        width: "100%",
        background: colors.bg.base,
        borderTop: "1px solid rgba(20,20,19,0.08)",
        boxSizing: "border-box",
        padding: "56px var(--r-gutter) 32px",
        fontFamily: fontStack.sans,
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
                fontFamily: fontStack.serif,
                fontWeight: 500,
                fontSize: 20,
                letterSpacing: "-0.01em",
                color: colors.text.primary,
                marginBottom: 10,
              }}
            >
              Dylan Tombs.
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.5, color: colors.text.muted, margin: 0 }}>
              Software Engineer · CS &amp; Mathematics, University of Bath.
            </p>
          </div>

          <div className="footer-nav" style={{ display: "flex", gap: 56, fontSize: 13 }}>
            <div style={colStyle}>
              <div style={colHeadStyle}>Site</div>
              {NAV_LINKS.map(({ label, href }) => (
                <Link key={label} href={href} className="link-muted">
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
                  className="link-muted"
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
            color: colors.text.faint,
          }}
        >
          &copy; 2026 Dylan Tombs. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
