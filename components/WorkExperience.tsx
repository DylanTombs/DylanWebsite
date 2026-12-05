"use client";

import { useState, useEffect, useRef } from "react";

interface Stat {
  value: string;
  label: string;
}
interface Slide {
  headline: string;
  role: string;
  description: string;
  stats: Stat[];
  tools: string[];
}

const SLIDES: Slide[] = [
  {
    headline: "Cognisses.",
    role: "Software Engineer",
    description:
      "Led the React migration of a production report-generation system and built an MCP server grounding AI-assisted data discovery in live company data.",
    stats: [
      { value: "680,000+", label: "Users" },
      { value: "30%", label: "Execution time cut" },
      { value: "20", label: "Engineers using MCP server" },
    ],
    tools: ["C++", "Azure", "Docker", "React"],
  },
  {
    headline: "DeepLearnHS.",
    role: "Software Engineer",
    description:
      "Built an internal AI tooling pipeline improving agent suggestion consistency across a dozen repos, and migrated infrastructure to Terraform.",
    stats: [
      { value: "24%", label: "Acceptance rate increase" },
      { value: "158", label: "PRs improved" },
      { value: "15", label: "Azure services migrated" },
    ],
    tools: ["Python", "Terraform", "CI/CD Production", "Git"],
  },
];

const TAG_POSITIONS = [
  { top: "-56px", left: "-30px" },
  { top: "-20px", right: "-100px" },
  { top: "90px", left: "-130px" },
  { top: "130px", right: "-70px" },
];

const WAVE_XS = [-20, 162.9, 345.7, 528.6, 711.4, 894.3, 1077.1, 1260];
const WAVE_YS = [23, 38, 30, 33, 30, 36, 31, 33];

function buildWavePath(xs: number[], ys: number[]): string {
  const pts = xs.map((x, i) => ({ x, y: ys[i] }));
  const n = pts.length;
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, n - 1)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x} ${p2.y}`;
  }
  return d;
}

const wavePath = buildWavePath(WAVE_XS, WAVE_YS);

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

export function WorkExperience() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const inViewRef = useRef(false);

  const slide = SLIDES[index];
  const hasPrev = index > 0;
  const hasNext = index < SLIDES.length - 1;

  const slideWidth = `${100 / SLIDES.length}%`;
  const trackWidth = `${SLIDES.length * 100}%`;
  const trackTransform = `translateX(-${index * (100 / SLIDES.length)}%)`;

  // Track whether the section is on screen so arrow keys only work here.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!inViewRef.current || isTypingTarget(e.target)) return;
      if (e.key === "ArrowLeft" && hasPrev) setIndex((i) => i - 1);
      if (e.key === "ArrowRight" && hasNext) setIndex((i) => i + 1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [hasPrev, hasNext]);

  return (
    <section
      ref={sectionRef}
      id="work-experience"
      style={{
        position: "relative",
        width: "100%",
        minHeight: 620,
        background: "#faf9f5",
        overflow: "hidden",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
        display: "flex",
        alignItems: "center",
        padding: "24px 0",
      }}
    >
      <style>{`
        @keyframes we-swim-x {
          from { transform: translateX(-100px); }
          to   { transform: translateX(calc(100vw + 60px)); }
        }
        @keyframes we-wave {
            0% { transform: translateY(-13px) rotate(15deg); }
            8% { transform: translateY(-3px)  rotate(5deg); }
           20% { transform: translateY(2px)   rotate(-2deg); }
           33% { transform: translateY(7px)   rotate(-2deg); }
           45% { transform: translateY(3px)   rotate(-8deg); }
           50% { transform: translateY(-3px)  rotate(-5deg); }
           58% { transform: translateY(0px)   rotate(7deg); }
           70% { transform: translateY(8px)   rotate(5deg); }
           83% { transform: translateY(6px)   rotate(-7deg); }
           92% { transform: translateY(12px)  rotate(-7deg); }
          100% { transform: translateY(16px)  rotate(-6deg); }
        }
      `}</style>

      {/* Slide track */}
      <div style={{ width: "100%", overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            width: trackWidth,
            transform: trackTransform,
            transition: "transform 0.5s cubic-bezier(0.65,0,0.35,1)",
          }}
        >
          {SLIDES.map((s, si) => (
            <div
              key={s.headline}
              style={{
                flex: "none",
                width: slideWidth,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
                padding: "48px var(--r-gutter)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 620,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                {/* Floating tool tags */}
                {s.tools.map((tool, ti) => (
                  <div
                    key={tool}
                    className="we-float-tag"
                    style={{
                      position: "absolute",
                      ...TAG_POSITIONS[ti % TAG_POSITIONS.length],
                      background: "#ffffff",
                      border: "1px solid rgba(20,20,19,0.1)",
                      borderRadius: 100,
                      padding: "9px 18px",
                      fontWeight: 500,
                      fontSize: 13,
                      color: "#57564f",
                      boxShadow: "0 8px 20px -10px rgba(20,20,19,0.12)",
                      whiteSpace: "nowrap",
                      zIndex: 1,
                    }}
                  >
                    {tool}
                  </div>
                ))}

                <h2
                  style={{
                    fontFamily: "var(--font-fraunces), Georgia, serif",
                    fontWeight: 500,
                    fontSize: "var(--font-we-hl)",
                    lineHeight: 1.03,
                    letterSpacing: "-0.01em",
                    color: "#141413",
                    margin: "0 0 10px",
                  }}
                >
                  {s.headline}
                </h2>

                <div
                  style={{
                    fontWeight: 500,
                    fontSize: 14,
                    letterSpacing: "0.02em",
                    color: "#a3a199",
                    margin: "0 0 22px",
                  }}
                >
                  {s.role}
                </div>

                <p
                  style={{
                    fontWeight: 400,
                    fontSize: 17,
                    lineHeight: 1.55,
                    color: "#83817a",
                    maxWidth: 480,
                    margin: "0 0 32px",
                  }}
                >
                  {s.description}
                </p>

                <div
                  style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 56 }}
                >
                  {s.stats.map((stat) => (
                    <div
                      key={stat.label}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "var(--font-jetbrains-mono), monospace",
                          fontWeight: 500,
                          fontSize: 30,
                          color: "#141413",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {stat.value}
                      </div>
                      <div
                        style={{
                          fontWeight: 500,
                          fontSize: 12,
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                          color: "#a3a199",
                        }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Wave + swimming whale */}
      <div
        className="we-whale-wave"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: "var(--we-wave-bottom)",
          height: 40,
          pointerEvents: "none",
        }}
      >
        <svg
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          width="100%"
          height="40"
          style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}
        >
          <path d={wavePath} stroke="rgba(20,20,19,0.18)" strokeWidth="1.4" fill="none" />
        </svg>

        <div
          style={{
            position: "absolute",
            top: "var(--whale-top)",
            left: 0,
            width: "var(--whale-size)",
            height: "var(--whale-size)",
            animation: "we-swim-x 22s linear infinite",
            pointerEvents: "auto",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/projects/whale.png"
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
              animation: "we-wave 22s linear infinite",
              transformOrigin: "center center",
            }}
          />
        </div>
      </div>

      {/* Prev button */}
      {hasPrev && (
        <button
          onClick={() => setIndex((i) => i - 1)}
          aria-label="Previous"
          style={{
            position: "absolute",
            left: 32,
            top: "50%",
            transform: "translateY(-50%)",
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: "1px solid rgba(20,20,19,0.15)",
            background: "#ffffff",
            color: "#141413",
            fontSize: 18,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ←
        </button>
      )}

      {/* Next button */}
      {hasNext && (
        <button
          onClick={() => setIndex((i) => i + 1)}
          aria-label="Next"
          style={{
            position: "absolute",
            right: 32,
            top: "50%",
            transform: "translateY(-50%)",
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: "1px solid rgba(20,20,19,0.15)",
            background: "#ffffff",
            color: "#141413",
            fontSize: 18,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          →
        </button>
      )}

      {/* Dots */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 10,
        }}
      >
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: i === index ? "#141413" : "rgba(20,20,19,0.2)",
              cursor: "pointer",
              border: "none",
              padding: 0,
            }}
          />
        ))}
      </div>
    </section>
  );
}
