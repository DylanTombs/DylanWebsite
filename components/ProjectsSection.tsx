import { ProjectShowcase } from "./ProjectShowcase";
import { TerminalWindow } from "./TerminalWindow";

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

const STAT_ITEMS = [
  { value: "70%", label: "Latency reduction" },
  { value: "93%", label: "Test coverage" },
  { value: "150+", label: "Active users" },
];

export function ProjectsSection() {
  return (
    <div id="projects" style={{ width: "100%", background: "#faf9f5" }}>
      {/* Bath Hack */}
      <ProjectShowcase
        headline="Bath Hack."
        description="Won 1st place engineering a multi-agent hospital simulation, where doctors and patients were distinct LLM-powered agents making decisions under configurable stress conditions. Every agent ran in the simulation loop over WebSockets, keeping a single source of truth for hospital state independent of AI response time."
        stats={[
          { value: "500ms", label: "Fixed tick rate" },
          { value: "5+", label: "Agent types" },
          { value: "1st", label: "Bath Hack 2026" },
        ]}
        tools={["Python", "Terraform"]}
        mode="image"
        images={[
          "/projects/bath-hack-1.png",
          "/projects/bath-hack-2.png",
          "/projects/bath-hack-3.jpg",
        ]}
      />

      {/* Backtesting Engine — custom layout matching design */}
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          boxSizing: "border-box",
          padding: "60px 0",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1120,
            margin: "0 auto",
            padding: "0 var(--r-gutter)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Claude icon + heading */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              marginBottom: 36,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/projects/claude-icon.png"
              alt="Claude Code"
              width={56}
              height={56}
              style={{ borderRadius: 12, flexShrink: 0, objectFit: "contain" }}
            />
            <h2
              style={{
                fontFamily: "var(--font-fraunces), Georgia, serif",
                fontWeight: 500,
                fontSize: "var(--font-section-hl)",
                lineHeight: 1.05,
                letterSpacing: "-0.01em",
                color: "#141413",
                margin: 0,
                textAlign: "center",
              }}
            >
              Workflow /init Claude.
            </h2>
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            {/* Left: description + stats + pills */}
            <div style={{ flex: "none", maxWidth: 420, minWidth: 0, width: "100%" }}>
              <p
                style={{
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                  fontWeight: 400,
                  fontSize: 18,
                  lineHeight: 1.55,
                  color: "#83817a",
                  margin: "0 0 40px",
                }}
              >
                Built a distributed backtesting engine in Python and C++, shipped as a Chrome
                extension for backtesting trading strategies against real price history. I developed
                in close collaboration with Claude. My workflow now involves proposing my own
                architecture first, then using it to stress-test decisions, scaffold solutions, and
                catch what I&apos;d missed. Every line was read, tested, and questioned before
                shipping, to avoid bloated or fragile code that AI does fail at.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 56, marginBottom: 32 }}>
                {STAT_ITEMS.map((s) => (
                  <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div
                      style={{
                        fontFamily: "var(--font-jetbrains-mono), monospace",
                        fontWeight: 500,
                        fontSize: 34,
                        color: "#141413",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {s.value}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-inter), system-ui, sans-serif",
                        fontWeight: 500,
                        fontSize: 12,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        color: "#a3a199",
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {["Python", "C++", "Claude"].map((t) => (
                  <div key={t} style={PILL}>
                    {t}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: terminal */}
            <div style={{ flex: "none", width: "min(480px, 100%)" }}>
              <TerminalWindow />
            </div>
          </div>
        </div>
      </div>

      {/* URL Shortener */}
      <ProjectShowcase
        headline="URL Shortener."
        description="A system design sandbox, built for me to understand how data-intensive systems stay reliable at scale and produce it. Redis caching, two-tier rate limiting which bridged the system design theory I've studied to life into something testable and monitorable."
        stats={[
          { value: "35%", label: "Latency reduction" },
          { value: "2", label: "Rate limit tiers" },
          { value: "AWS", label: "Deployment" },
        ]}
        tools={["Redis", "AWS"]}
        mode="diagram"
      />
    </div>
  );
}
