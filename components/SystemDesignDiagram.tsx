import { colors, fontStack } from "@/lib/tokens";

export function SystemDesignDiagram() {
  const cardStyle: React.CSSProperties = {
    position: "absolute",
    background: colors.pill.bg,
    border: "1px solid rgba(20,20,19,0.12)",
    borderRadius: 10,
    boxShadow: "0 10px 24px -14px rgba(20,20,19,0.18)",
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "0 14px",
    boxSizing: "border-box",
    fontFamily: fontStack.sans,
    fontWeight: 500,
    fontSize: 12.5,
    color: colors.text.tags,
    lineHeight: 1.25,
    whiteSpace: "nowrap",
  };

  const labelStyle: React.CSSProperties = {
    position: "absolute",
    fontFamily: fontStack.sans,
    fontWeight: 500,
    fontSize: 11,
    color: colors.text.muted,
    whiteSpace: "nowrap",
  };

  const iconProps = {
    viewBox: "0 0 24 24",
    width: 20,
    height: 20,
    fill: "none",
    stroke: colors.text.primary,
    strokeWidth: 1.5,
    style: { flexShrink: 0 },
  };

  return (
    <div style={{ position: "relative", width: 980, height: 610, fontFamily: "var(--font-inter)" }}>
      <svg
        viewBox="0 0 980 610"
        width="980"
        height="610"
        style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}
      >
        <defs>
          <marker
            id="sddc-arrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="5"
            orient="auto"
          >
            <polygon
              points="0,0 9,5 0,10 2.5,5"
              fill="none"
              stroke={colors.text.primary}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </marker>
        </defs>
        <path
          d="M 170 55 Q 215 36 260 55"
          stroke={colors.text.primary}
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#sddc-arrow)"
        />
        <path
          d="M 410 55 Q 455 36 500 55"
          stroke={colors.text.primary}
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#sddc-arrow)"
        />
        <path
          d="M 650 55 Q 695 36 740 55"
          stroke={colors.text.primary}
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#sddc-arrow)"
        />
        <path
          d="M 740 85 Q 695 100 650 85"
          stroke={colors.text.primary}
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#sddc-arrow)"
        />
        <path
          d="M 500 85 Q 455 100 410 85"
          stroke={colors.text.primary}
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#sddc-arrow)"
        />
        <path
          d="M 260 85 Q 215 100 170 85"
          stroke={colors.text.primary}
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#sddc-arrow)"
        />
        <path
          d="M 545 96 Q 555 145 545 190"
          stroke={colors.text.primary}
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#sddc-arrow)"
        />
        <path
          d="M 170 375 Q 215 356 260 375"
          stroke={colors.text.primary}
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#sddc-arrow)"
        />
        <path
          d="M 410 375 Q 455 356 500 375"
          stroke={colors.text.primary}
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#sddc-arrow)"
        />
        <path
          d="M 545 416 Q 555 465 545 510"
          stroke={colors.text.primary}
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#sddc-arrow)"
        />
        <path
          d="M 575 360 C 575 300, 130 300, 100 360"
          stroke={colors.text.primary}
          strokeWidth="1.4"
          fill="none"
          markerEnd="url(#sddc-arrow)"
        />
      </svg>

      {/* Labels */}
      <div style={{ ...labelStyle, left: 172, top: 10 }}>1. Long URL</div>
      <div style={{ ...labelStyle, left: 415, top: 10 }}>2. Distribute request</div>
      <div style={{ ...labelStyle, left: 655, top: 10 }}>3. Generate short URL</div>
      <div style={{ ...labelStyle, left: 655, top: 116 }}>4. Return short code</div>
      <div style={{ ...labelStyle, left: 578, top: 155 }}>5. Store mapping</div>
      <div style={{ ...labelStyle, left: 415, top: 116 }}>6. Return short URL</div>
      <div style={{ ...labelStyle, left: 175, top: 116 }}>7. Short URL</div>
      <div style={{ ...labelStyle, left: 172, top: 330 }}>8. Access short URL</div>
      <div style={{ ...labelStyle, left: 415, top: 330 }}>9. Distribute request</div>
      <div style={{ ...labelStyle, left: 578, top: 460 }}>10. Lookup long URL</div>
      <div style={{ ...labelStyle, left: 200, top: 283 }}>11. Redirect</div>

      {/* Cards row 1 */}
      <div style={{ ...cardStyle, left: 20, top: 40, width: 150, height: 56 }}>
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="8" />
        </svg>{" "}
        Client
      </div>
      <div style={{ ...cardStyle, left: 260, top: 40, width: 150, height: 56 }}>
        <svg {...iconProps}>
          <line x1="5" y1="8" x2="19" y2="8" />
          <line x1="5" y1="12" x2="19" y2="12" />
          <line x1="5" y1="16" x2="19" y2="16" />
        </svg>{" "}
        Load Balancer
      </div>
      <div style={{ ...cardStyle, left: 500, top: 40, width: 150, height: 56 }}>
        <svg {...iconProps}>
          <rect x="4" y="4" width="7" height="7" />
          <rect x="13" y="4" width="7" height="7" />
          <rect x="4" y="13" width="7" height="7" />
          <rect x="13" y="13" width="7" height="7" />
        </svg>{" "}
        Web Server
      </div>
      <div style={{ ...cardStyle, left: 740, top: 40, width: 220, height: 56 }}>
        <svg {...iconProps}>
          <circle cx="8" cy="12" r="4" />
          <line x1="12" y1="12" x2="20" y2="12" />
          <line x1="16" y1="12" x2="16" y2="16" />
        </svg>{" "}
        URL Generator Service
      </div>
      <div style={{ ...cardStyle, left: 500, top: 190, width: 150, height: 56 }}>
        <svg {...iconProps}>
          <ellipse cx="12" cy="6" rx="8" ry="3" />
          <line x1="4" y1="6" x2="4" y2="18" />
          <line x1="20" y1="6" x2="20" y2="18" />
          <ellipse cx="12" cy="18" rx="8" ry="3" />
        </svg>{" "}
        Database
      </div>

      {/* Cards row 2 */}
      <div style={{ ...cardStyle, left: 20, top: 360, width: 150, height: 56 }}>
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="8" />
        </svg>{" "}
        User
      </div>
      <div style={{ ...cardStyle, left: 260, top: 360, width: 150, height: 56 }}>
        <svg {...iconProps}>
          <line x1="5" y1="8" x2="19" y2="8" />
          <line x1="5" y1="12" x2="19" y2="12" />
          <line x1="5" y1="16" x2="19" y2="16" />
        </svg>{" "}
        Load Balancer
      </div>
      <div style={{ ...cardStyle, left: 500, top: 360, width: 150, height: 56 }}>
        <svg {...iconProps}>
          <rect x="4" y="4" width="7" height="7" />
          <rect x="13" y="4" width="7" height="7" />
          <rect x="4" y="13" width="7" height="7" />
          <rect x="13" y="13" width="7" height="7" />
        </svg>{" "}
        Web Server
      </div>
      <div style={{ ...cardStyle, left: 500, top: 510, width: 150, height: 56 }}>
        <svg {...iconProps}>
          <ellipse cx="12" cy="6" rx="8" ry="3" />
          <line x1="4" y1="6" x2="4" y2="18" />
          <line x1="20" y1="6" x2="20" y2="18" />
          <ellipse cx="12" cy="18" rx="8" ry="3" />
        </svg>{" "}
        Database
      </div>
    </div>
  );
}
