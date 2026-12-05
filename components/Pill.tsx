import { colors, fontStack } from "@/lib/tokens";

interface PillProps {
  readonly children: React.ReactNode;
}

export function Pill({ children }: PillProps) {
  return (
    <div
      style={{
        fontFamily: fontStack.sans,
        fontWeight: 500,
        fontSize: 12,
        letterSpacing: "0.02em",
        color: colors.text.secondary,
        background: colors.pill.bg,
        border: `1px solid ${colors.pill.border}`,
        borderRadius: 100,
        padding: "7px 14px",
      }}
    >
      {children}
    </div>
  );
}

interface PillListProps {
  readonly items: readonly string[];
}

export function PillList({ items }: PillListProps) {
  if (items.length === 0) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {items.map((item) => (
        <Pill key={item}>{item}</Pill>
      ))}
    </div>
  );
}
