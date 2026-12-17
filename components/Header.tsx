import Link from "next/link";
import { NAV_LINKS } from "@/data/site";
import { colors, fontStack } from "@/lib/tokens";

export function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 50,
        background: "rgba(14,13,18,0.82)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: `1px solid ${colors.border.dim}`,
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
          gap: 16,
          fontFamily: fontStack.sans,
        }}
      >
        <Link
          href="#top"
          className="link-primary"
          style={{
            fontWeight: 700,
            fontSize: "var(--nav-logo-size)",
            letterSpacing: "-0.04em",
            whiteSpace: "nowrap",
          }}
        >
          Dylan Tombs.
        </Link>

        <nav style={{ display: "flex", gap: "var(--nav-gap)", fontSize: 13, fontWeight: 500 }}>
          {NAV_LINKS.map(({ label, href, wideOnly }) => (
            <Link
              key={label}
              href={href}
              className={wideOnly ? "link-secondary wide-only" : "link-secondary"}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
