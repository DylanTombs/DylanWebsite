import { colors } from "@/lib/tokens";

const LIGHTS = ["#ff5f56", "#ffbd2e", "#27c93f"];

/** A Mac-style window around whatever is inside it. */
export function WindowFrame({ children }: { readonly children: React.ReactNode }) {
  return (
    <div
      style={{
        background: colors.pill.bg,
        border: `1px solid ${colors.border.default}`,
        borderRadius: 14,
        boxShadow: "0 30px 60px -24px rgba(0,0,0,0.28)",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "12px 14px" }}>
        {LIGHTS.map((background) => (
          <div
            key={background}
            style={{ width: 10, height: 10, borderRadius: "50%", background }}
          />
        ))}
      </div>
      {children}
    </div>
  );
}
