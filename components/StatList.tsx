import { colors, fontStack } from "@/lib/tokens";

export interface Stat {
  readonly value: string;
  readonly label: string;
}

interface StatListProps {
  readonly stats: readonly Stat[];
  /** "center" for the work slides, "start" for project text columns. */
  readonly align?: "center" | "start";
  readonly valueSize?: number;
  readonly marginBottom?: number;
}

export function StatList({
  stats,
  align = "start",
  valueSize = 34,
  marginBottom = 0,
}: StatListProps) {
  const alignItems = align === "center" ? "center" : "flex-start";
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: alignItems,
        gap: 56,
        marginBottom,
      }}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          style={{ display: "flex", flexDirection: "column", alignItems, gap: 10 }}
        >
          <div
            style={{
              fontFamily: fontStack.mono,
              fontWeight: 500,
              fontSize: valueSize,
              color: colors.text.primary,
              letterSpacing: "-0.02em",
            }}
          >
            {stat.value}
          </div>
          <div
            style={{
              fontFamily: fontStack.sans,
              fontWeight: 500,
              fontSize: 12,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: colors.text.faint,
            }}
          >
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
