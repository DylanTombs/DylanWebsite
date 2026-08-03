"use client";

import { useMemo } from "react";
import Link from "next/link";
import { meta, skills } from "@/data/cv";

const SKILL_ITEMS = [
  "Python",
  "React",
  "Docker",
  "AWS",
  "TypeScript",
  "PyTorch",
  "Terraform",
  "MCP",
];

function seeded(i: number): number {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export function Contact() {
  const skillNodes = useMemo(() => {
    const cx = 210;
    const cy = 194;
    const n = SKILL_ITEMS.length;
    const radius = 138;

    return SKILL_ITEMS.map((label, i) => {
      const baseAngle = i * (360 / n);
      const angle = ((baseAngle + (seeded(i) - 0.5) * 6 - 90) * Math.PI) / 180;
      const r = radius + seeded(i + 50) * 10;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      return {
        label,
        x: +x.toFixed(1),
        y: +y.toFixed(1),
        xPct: +(x / 4.2).toFixed(2),
        yPct: +(y / 3.88).toFixed(2),
      };
    });
  }, []);

  return (
    <section
      id="contact"
      style={{
        width: "100%",
        minHeight: 0,
        background: "#faf9f5",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
        display: "flex",
        alignItems: "center",
        boxSizing: "border-box",
        padding: "60px 0",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1160,
          margin: "0 auto",
          padding: "0 var(--r-gutter)",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        {/* Radial skills diagram */}
        <div
          style={{
            flex: "none",
            position: "relative",
            width: "min(420px, 100%)",
            aspectRatio: "420 / 388",
          }}
        >
          <svg viewBox="0 0 420 388" width="100%" height="100%">
            <defs>
              <radialGradient
                id="skills-grad"
                gradientUnits="userSpaceOnUse"
                cx="210"
                cy="194"
                r={138 * 1.4}
              >
                <stop offset="0%" stopColor="#000000" />
                <stop offset="24%" stopColor="#000000" />
                <stop offset="100%" stopColor="#ffffff" />
              </radialGradient>
              <mask id="skills-mask">
                <rect x="0" y="0" width="420" height="388" fill="url(#skills-grad)" />
              </mask>
            </defs>
            <g mask="url(#skills-mask)">
              {skillNodes.map((s) => (
                <line
                  key={s.label}
                  x1="210"
                  y1="194"
                  x2={s.x}
                  y2={s.y}
                  stroke="rgba(20,20,19,0.45)"
                  strokeWidth="1.2"
                />
              ))}
            </g>
          </svg>

          {/* Center label */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontWeight: 500,
              fontSize: 20,
              letterSpacing: "-0.01em",
              color: "#141413",
              whiteSpace: "nowrap",
              pointerEvents: "none",
            }}
          >
            Skills.
          </div>

          {/* Skill pill labels */}
          {skillNodes.map((s) => (
            <div
              key={s.label}
              style={{
                position: "absolute",
                left: `${s.xPct}%`,
                top: `${s.yPct}%`,
                transform: "translate(-50%, -50%)",
                fontWeight: 500,
                fontSize: 13,
                letterSpacing: "0.01em",
                color: "#33322e",
                background: "#ffffff",
                border: "1px solid rgba(20,20,19,0.1)",
                borderRadius: 100,
                padding: "8px 16px",
                whiteSpace: "nowrap",
                boxShadow: "0 6px 14px -8px rgba(20,20,19,0.12)",
              }}
            >
              {s.label}
            </div>
          ))}
        </div>

        {/* Contact text */}
        <div style={{ flex: "none", maxWidth: 340, width: "100%" }}>
          <h2
            style={{
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontWeight: 500,
              fontSize: 56,
              lineHeight: 1.03,
              letterSpacing: "-0.01em",
              color: "#141413",
              margin: "0 0 20px",
            }}
          >
            Let&apos;s talk.
          </h2>
          <p
            style={{
              fontWeight: 400,
              fontSize: 17,
              lineHeight: 1.5,
              color: "#83817a",
              margin: "0 0 36px",
            }}
          >
            Open to new roles and interesting problems — reach out.
          </p>
          <div
            style={{
              display: "flex",
              gap: 32,
              fontWeight: 500,
              fontSize: 15,
              letterSpacing: "0.01em",
              color: "#141413",
            }}
          >
            {[
              { label: "Email", href: `mailto:${meta.email}` },
              { label: "GitHub", href: meta.github },
              { label: "LinkedIn", href: meta.linkedin },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#141413",
                  borderBottom: "1px solid rgba(20,20,19,0.25)",
                  paddingBottom: 3,
                }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
