"use client";

import { useState } from "react";

const INITIAL_FRAMES = [
  { pct: 0, y: 0, rot: 15 },
  { pct: 8, y: 14, rot: -5 },
  { pct: 20, y: -13, rot: 20 },
  { pct: 33, y: 12, rot: -12 },
  { pct: 45, y: -12, rot: 18 },
  { pct: 50, y: 0, rot: -15 },
  { pct: 58, y: 14, rot: -18 },
  { pct: 70, y: -13, rot: 12 },
  { pct: 83, y: 12, rot: -8 },
  { pct: 92, y: -11, rot: 18 },
  { pct: 100, y: 0, rot: 15 },
];

const WAVE_XS = [-20, 162.9, 345.7, 528.6, 711.4, 894.3, 1077.1, 1260];
const WAVE_YS = [23, 38, 30, 33, 30, 36, 31, 33];

function buildWavePath() {
  const pts = WAVE_XS.map((x, i) => ({ x, y: WAVE_YS[i] }));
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

const wavePath = buildWavePath();

export default function WhaleTest() {
  const [frames, setFrames] = useState(INITIAL_FRAMES);
  const [speed, setSpeed] = useState(22);

  const updateFrame = (i: number, key: "y" | "rot", val: number) => {
    setFrames((prev) => prev.map((f, idx) => (idx === i ? { ...f, [key]: val } : f)));
  };

  const keyframes = `
    @keyframes wt-swim {
      from { transform: translateX(-120px); }
      to   { transform: translateX(calc(100vw + 120px)); }
    }
    @keyframes wt-wave {
      ${frames.map((f) => `${f.pct}% { transform: translateY(${f.y}px) rotate(${f.rot}deg); }`).join("\n      ")}
    }
  `;

  const copyText = frames
    .map(
      (f) =>
        `  ${String(f.pct).padStart(3)}%  { transform: translateY(${f.y}px) rotate(${f.rot}deg); }`,
    )
    .join("\n");

  return (
    <div
      style={{
        background: "#faf9f5",
        minHeight: "100vh",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
        color: "#141413",
      }}
    >
      <style>{keyframes}</style>

      {/* Header */}
      <div
        style={{
          padding: "20px 40px",
          borderBottom: "1px solid rgba(20,20,19,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontSize: 13, fontFamily: "monospace", color: "#83817a" }}>
          whale animation tuner
        </span>
        <a href="/" style={{ fontSize: 12, color: "#a3a199", textDecoration: "none" }}>
          ← back to site
        </a>
      </div>

      {/* Preview */}
      <div
        style={{
          position: "relative",
          height: 180,
          overflow: "hidden",
          background: "#faf9f5",
          borderBottom: "1px solid rgba(20,20,19,0.1)",
        }}
      >
        <svg
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          width="100%"
          height="40"
          style={{ position: "absolute", bottom: 56, left: 0, overflow: "visible" }}
        >
          <path d={wavePath} stroke="rgba(20,20,19,0.18)" strokeWidth="1.4" fill="none" />
        </svg>
        <div
          style={{
            position: "absolute",
            bottom: 38,
            left: 0,
            width: 80,
            height: 80,
            animation: `wt-swim ${speed}s linear infinite`,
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
              animation: `wt-wave ${speed}s linear infinite`,
              transformOrigin: "center center",
            }}
          />
        </div>
      </div>

      <div style={{ display: "flex", gap: 0 }}>
        {/* Keyframe controls */}
        <div
          style={{
            flex: 1,
            padding: "32px 40px",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            borderRight: "1px solid rgba(20,20,19,0.08)",
          }}
        >
          {/* Speed */}
          <div>
            <div
              style={{
                fontSize: 11,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#a3a199",
                marginBottom: 16,
              }}
            >
              Swim speed
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <input
                type="range"
                min={6}
                max={40}
                step={1}
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                style={{ flex: 1, accentColor: "#141413" }}
              />
              <span
                style={{ fontFamily: "monospace", fontSize: 13, minWidth: 40, textAlign: "right" }}
              >
                {speed}s
              </span>
            </div>
          </div>

          <div style={{ height: 1, background: "rgba(20,20,19,0.08)" }} />

          {/* Per-keyframe rows */}
          <div
            style={{
              fontSize: 11,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#a3a199",
            }}
          >
            Keyframes
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "36px 1fr 1fr",
              gap: "16px 24px",
              alignItems: "center",
            }}
          >
            <div />
            <div style={{ fontSize: 11, color: "#a3a199", textAlign: "center" }}>
              translateY (px)
            </div>
            <div style={{ fontSize: 11, color: "#a3a199", textAlign: "center" }}>rotate (deg)</div>

            {frames.map((f, i) => (
              <>
                <div
                  key={`pct-${i}`}
                  style={{ fontFamily: "monospace", fontSize: 12, color: "#83817a" }}
                >
                  {f.pct}%
                </div>

                <div key={`y-${i}`} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <input
                    type="range"
                    min={-40}
                    max={40}
                    step={1}
                    value={f.y}
                    onChange={(e) => updateFrame(i, "y", Number(e.target.value))}
                    style={{ flex: 1, accentColor: "#141413" }}
                  />
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: 12,
                      minWidth: 32,
                      textAlign: "right",
                      color: f.y === 0 ? "#a3a199" : "#141413",
                    }}
                  >
                    {f.y}
                  </span>
                </div>

                <div key={`rot-${i}`} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <input
                    type="range"
                    min={-45}
                    max={45}
                    step={1}
                    value={f.rot}
                    onChange={(e) => updateFrame(i, "rot", Number(e.target.value))}
                    style={{ flex: 1, accentColor: "#141413" }}
                  />
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: 12,
                      minWidth: 32,
                      textAlign: "right",
                      color: f.rot === 0 ? "#a3a199" : "#141413",
                    }}
                  >
                    {f.rot}
                  </span>
                </div>
              </>
            ))}
          </div>

          <button
            onClick={() => setFrames(INITIAL_FRAMES)}
            style={{
              alignSelf: "flex-start",
              marginTop: 8,
              padding: "8px 16px",
              fontSize: 12,
              fontFamily: "monospace",
              background: "transparent",
              border: "1px solid rgba(20,20,19,0.2)",
              borderRadius: 6,
              cursor: "pointer",
              color: "#83817a",
            }}
          >
            reset to defaults
          </button>
        </div>

        {/* Output */}
        <div
          style={{
            width: 420,
            padding: "32px 40px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div
            style={{
              fontSize: 11,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#a3a199",
              marginBottom: 4,
            }}
          >
            Copy to WorkExperience.tsx
          </div>
          <pre
            style={{
              margin: 0,
              padding: "20px",
              background: "#f3f1eb",
              borderRadius: 8,
              fontSize: 11.5,
              fontFamily: "monospace",
              color: "#57564f",
              lineHeight: 1.8,
              overflowX: "auto",
              whiteSpace: "pre",
            }}
          >
            {`@keyframes we-wave {\n${copyText}\n}`}
          </pre>
        </div>
      </div>
    </div>
  );
}
