"use client";

import { colors, fontStack } from "@/lib/tokens";

export function BranchGraph() {
  return (
    <div
      style={{
        width: "100%",
        background: "transparent",
        boxSizing: "border-box",
        padding: "0 24px 24px",
      }}
    >
      <style>{`
        .bg-line-master { stroke-dasharray: 1450; stroke-dashoffset: 1450; animation: bg-draw-master 1.4s ease-out forwards; }
        .bg-line-dev    { stroke-dasharray: 820;  stroke-dashoffset: 820;  animation: bg-draw-dev 1.1s ease-out 0.45s forwards; }
        .bg-line-feat   { stroke-dasharray: 280;  stroke-dashoffset: 280;  animation: bg-draw-feat 0.7s ease-out 1.1s forwards; }
        .bg-dot  { opacity: 0; animation: bg-dot-in  0.35s ease-out forwards; }
        .bg-tag  { opacity: 0; animation: bg-tag-in  0.4s ease-out forwards; }
        @keyframes bg-draw-master { to { stroke-dashoffset: 0; } }
        @keyframes bg-draw-dev    { to { stroke-dashoffset: 0; } }
        @keyframes bg-draw-feat   { to { stroke-dashoffset: 0; } }
        @keyframes bg-dot-in { to { opacity: 1; } }
        @keyframes bg-tag-in { to { opacity: 1; } }
      `}</style>

      <div style={{ position: "relative", width: "100%", aspectRatio: "1400 / 160" }}>
        <svg
          viewBox="0 0 1400 160"
          width="100%"
          height="100%"
          style={{ position: "absolute", top: 0, left: 0, display: "block" }}
        >
          {/* master */}
          <line
            className="bg-line-master"
            x1="0"
            y1="30"
            x2="1400"
            y2="30"
            stroke={colors.branch.master}
            strokeWidth="5"
          />
          {[60, 220, 380, 540, 1060, 1220, 1380].map((cx, i) => (
            <circle
              key={i}
              className="bg-dot"
              style={{ animationDelay: `${[0.05, 0.25, 0.42, 0.6, 1.1, 1.25, 1.4][i]}s` }}
              cx={cx}
              cy="30"
              r="8"
              fill={colors.branch.master}
            />
          ))}

          {/* dev branch */}
          <path
            className="bg-line-dev"
            d="M 220 30 C 250 30, 250 75, 280 75"
            stroke={colors.branch.dev}
            strokeWidth="5"
            fill="none"
          />
          <line
            className="bg-line-dev"
            x1="280"
            y1="75"
            x2="960"
            y2="75"
            stroke={colors.branch.dev}
            strokeWidth="5"
          />
          <path
            className="bg-line-dev"
            d="M 960 75 C 1000 75, 1000 30, 1060 30"
            stroke={colors.branch.dev}
            strokeWidth="5"
            fill="none"
          />
          {[280, 460, 640, 840].map((cx, i) => (
            <circle
              key={i}
              className="bg-dot"
              style={{ animationDelay: `${[0.55, 0.75, 0.95, 1.15][i]}s` }}
              cx={cx}
              cy="75"
              r="7"
              fill={colors.branch.dev}
            />
          ))}

          {/* feature branch */}
          <path
            className="bg-line-feat"
            d="M 460 75 C 490 75, 490 118, 520 118"
            stroke={colors.branch.feat}
            strokeWidth="5"
            fill="none"
          />
          <line
            className="bg-line-feat"
            x1="520"
            y1="118"
            x2="660"
            y2="118"
            stroke={colors.branch.feat}
            strokeWidth="5"
          />
          <path
            className="bg-line-feat"
            d="M 660 118 C 700 118, 700 75, 740 75"
            stroke={colors.branch.feat}
            strokeWidth="5"
            fill="none"
          />
          <circle
            className="bg-dot"
            style={{ animationDelay: "1.3s" }}
            cx="590"
            cy="118"
            r="7"
            fill={colors.branch.feat}
          />
        </svg>

        <div
          className="bg-tag"
          style={{
            position: "absolute",
            left: "76%",
            top: "26%",
            transform: "translateX(-50%)",
            background: "#f3d9cf",
            animationDelay: "1.4s",
            fontFamily: fontStack.sans,
            fontWeight: 500,
            fontSize: 11,
            letterSpacing: "0.03em",
            padding: "5px 10px",
            borderRadius: 5,
            whiteSpace: "nowrap",
            color: colors.text.tags,
          }}
        >
          master
        </div>
        <div
          className="bg-tag"
          style={{
            position: "absolute",
            left: "60%",
            top: "56%",
            transform: "translateX(-50%)",
            background: "#dbe8ef",
            animationDelay: "1.55s",
            fontFamily: fontStack.sans,
            fontWeight: 500,
            fontSize: 11,
            letterSpacing: "0.03em",
            padding: "5px 10px",
            borderRadius: 5,
            whiteSpace: "nowrap",
            color: colors.text.tags,
          }}
        >
          development
        </div>
        <div
          className="bg-tag"
          style={{
            position: "absolute",
            left: "42.1%",
            top: "84%",
            transform: "translateX(-50%)",
            background: "#e2ecdc",
            animationDelay: "1.8s",
            fontFamily: fontStack.sans,
            fontWeight: 500,
            fontSize: 11,
            letterSpacing: "0.03em",
            padding: "5px 10px",
            borderRadius: 5,
            whiteSpace: "nowrap",
            color: colors.text.tags,
          }}
        >
          feature
        </div>
      </div>
    </div>
  );
}
