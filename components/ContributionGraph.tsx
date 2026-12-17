"use client";

import { useMemo } from "react";
import { colors, fontStack } from "@/lib/tokens";

const COLORS = ["rgba(238,238,232,0.07)", "#0e4429", "#006d32", "#26a641", "#39d353"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const WEEKS = 52;
const DAY_LABEL_WIDTH = 24;

function monthStartWeek(month: number): number {
  return Math.round((month * WEEKS) / MONTHS.length);
}

function seededLevel(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  const frac = x - Math.floor(x);
  if (frac < 0.32) return 0;
  if (frac < 0.58) return 1;
  if (frac < 0.78) return 2;
  if (frac < 0.92) return 3;
  return 4;
}

export function ContributionGraph() {
  const weeks = useMemo(() => {
    return Array.from({ length: WEEKS }, (_, w) =>
      Array.from({ length: 7 }, (_, d) => ({
        color: COLORS[seededLevel(w * 7 + d + 1)],
      })),
    );
  }, []);

  return (
    <section
      style={{
        width: "100%",
        background: colors.bg.base,
        fontFamily: fontStack.sans,
        boxSizing: "border-box",
        padding: "60px var(--r-gutter)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2
        style={{
          fontWeight: 700,
          fontSize: "var(--font-section-hl)",
          lineHeight: 1.02,
          letterSpacing: "-0.04em",
          color: colors.text.primary,
          margin: "0 0 40px",
          textAlign: "center",
        }}
      >
        A year of shipping.
      </h2>

      <div style={{ width: "100%", maxWidth: 980, overflowX: "auto" }}>
        {/* Month labels — placed on the week column each month starts in */}
        <div
          style={{
            position: "relative",
            height: 14,
            marginBottom: 10,
            fontWeight: 500,
            fontSize: 11,
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            color: colors.text.faint,
          }}
        >
          {MONTHS.map((m, i) => (
            <div
              key={m}
              style={{
                position: "absolute",
                left: `calc(${DAY_LABEL_WIDTH}px + var(--cg-gap) + ${monthStartWeek(i)} * (var(--cg-cell) + var(--cg-gap)))`,
              }}
            >
              {m}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "flex", gap: "var(--cg-gap)" }}>
          {/* Day labels */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--cg-gap)",
              justifyContent: "space-between",
              padding: "2px 0",
              fontWeight: 500,
              fontSize: 11,
              color: colors.text.faint,
              width: DAY_LABEL_WIDTH,
              flex: "none",
            }}
          >
            <div>Mon</div>
            <div>Wed</div>
            <div>Fri</div>
          </div>

          {/* Week columns */}
          {weeks.map((week, w) => (
            <div key={w} style={{ display: "flex", flexDirection: "column", gap: "var(--cg-gap)" }}>
              {week.map((day, d) => (
                <div
                  key={d}
                  style={{
                    width: "var(--cg-cell)",
                    height: "var(--cg-cell)",
                    borderRadius: 3,
                    background: day.color,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginTop: 24,
          fontWeight: 500,
          fontSize: 12,
          color: colors.text.faint,
        }}
      >
        <span>Less</span>
        {COLORS.map((c, i) => (
          <div key={i} style={{ width: 12, height: 12, borderRadius: 3, background: c }} />
        ))}
        <span>More</span>
      </div>
    </section>
  );
}
