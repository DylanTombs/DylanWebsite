"use client";

import { useRef, useState, useCallback } from "react";
import { SystemDesignDiagram } from "./SystemDesignDiagram";
import { TerminalWindow } from "./TerminalWindow";

interface Stat {
  value: string;
  label: string;
}

type Mode = "image" | "diagram" | "terminal";

interface ProjectShowcaseProps {
  headline: string;
  description: string;
  stats: Stat[];
  tools?: string[];
  mode?: Mode;
  flip?: boolean;
  images?: string[];
}

const PILL: React.CSSProperties = {
  fontFamily: "var(--font-inter), system-ui, sans-serif",
  fontWeight: 500,
  fontSize: 12,
  letterSpacing: "0.02em",
  color: "#57564f",
  background: "#ffffff",
  border: "1px solid rgba(20,20,19,0.1)",
  borderRadius: 100,
  padding: "7px 14px",
};

export function ProjectShowcase({
  headline,
  description,
  stats,
  tools = [],
  mode = "image",
  flip = false,
  images = [],
}: ProjectShowcaseProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const photoCount = images.length || 1;

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!rootRef.current || !gridRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    gridRef.current.style.opacity = "1";
    gridRef.current.style.maskImage = `radial-gradient(circle 300px at ${x}px ${y}px, black 0%, transparent 100%)`;
    gridRef.current.style.webkitMaskImage = `radial-gradient(circle 300px at ${x}px ${y}px, black 0%, transparent 100%)`;
  }, []);

  const onMouseLeave = useCallback(() => {
    if (gridRef.current) gridRef.current.style.opacity = "0";
  }, []);

  const textMaxWidth = mode !== "image" ? 380 : 420;

  return (
    <div
      ref={rootRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        position: "relative",
        width: "100%",
        background: "#faf9f5",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
        boxSizing: "border-box",
        padding: "60px 0",
      }}
    >
      {/* Mouse-tracking dot grid */}
      <div
        ref={gridRef}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(20,20,19,0.55) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          opacity: 0,
          WebkitMaskImage: "radial-gradient(circle 300px at 50% 50%, black 0%, transparent 100%)",
          maskImage: "radial-gradient(circle 300px at 50% 50%, black 0%, transparent 100%)",
          transition: "opacity 0.25s ease",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 1120,
          padding: "0 var(--r-gutter)",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 40,
          flexDirection: flip ? "row-reverse" : "row",
        }}
      >
        {/* Text column */}
        <div style={{ flex: "1 1 280px", maxWidth: textMaxWidth, minWidth: 0 }}>
          <h2
            style={{
              fontFamily: "var(--font-fraunces), Georgia, serif",
              fontWeight: 500,
              fontSize: "var(--font-proj-hl)",
              lineHeight: 1.02,
              letterSpacing: "-0.01em",
              color: "#141413",
              margin: "0 0 28px",
            }}
          >
            {headline}
          </h2>

          <p
            style={{
              fontWeight: 400,
              fontSize: 18,
              lineHeight: 1.55,
              color: "#83817a",
              margin: "0 0 36px",
            }}
          >
            {description}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 56, marginBottom: 32 }}>
            {stats.map((stat) => (
              <div key={stat.label} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div
                  style={{
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                    fontWeight: 500,
                    fontSize: 34,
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

          {tools.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {tools.map((t) => (
                <div key={t} style={PILL}>
                  {t}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right column */}
        {mode === "image" && (
          <div style={{ flex: "none", width: "min(440px, 100%)" }}>
            <div
              style={{
                background: "#ffffff",
                border: "1px solid rgba(20,20,19,0.12)",
                borderRadius: 14,
                boxShadow: "0 30px 60px -24px rgba(20,20,19,0.28)",
                overflow: "hidden",
              }}
            >
              {/* Mac window chrome */}
              <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "12px 14px" }}>
                <div
                  style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f56" }}
                />
                <div
                  style={{ width: 10, height: 10, borderRadius: "50%", background: "#ffbd2e" }}
                />
                <div
                  style={{ width: 10, height: 10, borderRadius: "50%", background: "#27c93f" }}
                />
              </div>
              {/* Image area */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "440 / 290",
                  background: "#f3f1eb",
                  overflow: "hidden",
                }}
              >
                {images.length > 0 ? (
                  images.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={src}
                      src={src}
                      alt={`Screenshot ${i + 1}`}
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        opacity: i === photoIndex ? 1 : 0,
                        transition: "opacity 0.35s ease",
                      }}
                    />
                  ))
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#a3a199",
                      fontSize: 13,
                      fontWeight: 500,
                    }}
                  >
                    Project screenshot
                  </div>
                )}
              </div>
            </div>

            {/* Photo dots nav */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                marginTop: 14,
              }}
            >
              <button
                onClick={() => setPhotoIndex((i) => (i - 1 + photoCount) % photoCount)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  border: "1px solid rgba(20,20,19,0.15)",
                  background: "#ffffff",
                  color: "#141413",
                  fontSize: 14,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                aria-label="Previous photo"
              >
                ←
              </button>
              <div style={{ display: "flex", gap: 7 }}>
                {Array.from({ length: photoCount }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setPhotoIndex(i)}
                    aria-label={`Photo ${i + 1}`}
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: i === photoIndex ? "#141413" : "rgba(20,20,19,0.2)",
                      cursor: "pointer",
                      border: "none",
                      padding: 0,
                    }}
                  />
                ))}
              </div>
              <button
                onClick={() => setPhotoIndex((i) => (i + 1) % photoCount)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  border: "1px solid rgba(20,20,19,0.15)",
                  background: "#ffffff",
                  color: "#141413",
                  fontSize: 14,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                aria-label="Next photo"
              >
                →
              </button>
            </div>
          </div>
        )}

        {mode === "terminal" && (
          <div style={{ flex: "none", width: "min(340px, 100%)" }}>
            <TerminalWindow />
          </div>
        )}

        {mode === "diagram" && (
          <div style={{ flex: "1 1 300px", minWidth: 0 }}>
            <div style={{ position: "relative" }}>
              <div
                style={{
                  overflowX: "auto",
                  width: "100%",
                  WebkitOverflowScrolling: "touch",
                  cursor: "grab",
                  scrollbarWidth: "none",
                }}
              >
                <div
                  style={{
                    width: 980,
                    height: 610,
                    transform: "scale(0.85)",
                    transformOrigin: "top left",
                    marginBottom: -92,
                  }}
                >
                  <SystemDesignDiagram />
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  bottom: 0,
                  width: 40,
                  background: "linear-gradient(to right, rgba(250,249,245,0), #faf9f5)",
                  pointerEvents: "none",
                }}
              />
            </div>
            <p
              style={{
                fontWeight: 500,
                fontSize: 12,
                letterSpacing: "0.02em",
                color: "#a3a199",
                margin: "14px 0 0",
              }}
            >
              Scroll to explore the full request flow →
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
