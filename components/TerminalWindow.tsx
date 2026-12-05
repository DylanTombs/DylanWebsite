"use client";

import { useEffect, useRef, useState } from "react";
import { fontStack } from "@/lib/tokens";

const RAW_LINES = [
  { stream: "stdout", text: "Building event-driven core..." },
  { stream: "stdout", text: "Linking TorchScript runtime..." },
  { stream: "stderr", text: "WARN: python runtime dependency removed" },
  { stream: "stdout", text: "Benchmarking inference latency..." },
  { stream: "stdout", text: "30ms avg (↓70%)" },
  { stream: "stdout", text: "Build passed. Deploying to Chrome Web Store." },
];

interface Props {
  monoStyle?: boolean;
}

export function TerminalWindow({ monoStyle = false }: Props) {
  const cursor = useRef({ line: 0, char: 0, done: false });
  const [, forceRender] = useState(0);
  const [started, setStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const id = setInterval(() => {
      const { line, char, done } = cursor.current;
      if (done) return;

      const full = `[${RAW_LINES[line].stream}] ${RAW_LINES[line].text}`;

      if (char < full.length) {
        cursor.current = { line, char: char + 1, done: false };
      } else if (line < RAW_LINES.length - 1) {
        cursor.current = { line: line + 1, char: 0, done: false };
      } else {
        cursor.current = { line, char, done: true };
        clearInterval(id);
      }

      forceRender((n) => n + 1);
    }, 22);

    return () => clearInterval(id);
  }, [started]);

  const { line: curLine, char: curChar } = cursor.current;

  const visibleLines = RAW_LINES.slice(0, curLine + 1).map((l, i) => {
    const full = `[${l.stream}] ${l.text}`;
    return {
      text: i < curLine ? full : full.slice(0, curChar),
      color: l.stream === "stderr" ? "#c99361" : "#e8e6e0",
    };
  });

  const dot1 = monoStyle ? "rgba(255,255,255,0.28)" : "#ff5f56";
  const dot2 = monoStyle ? "rgba(255,255,255,0.28)" : "#ffbd2e";
  const dot3 = monoStyle ? "rgba(255,255,255,0.28)" : "#27c93f";

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        background: "#1c1b19",
        borderRadius: 12,
        boxShadow: "0 30px 60px -24px rgba(20,20,19,0.35)",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "18px 20px" }}>
        <div style={{ width: 13, height: 13, borderRadius: "50%", background: dot1 }} />
        <div style={{ width: 13, height: 13, borderRadius: "50%", background: dot2 }} />
        <div style={{ width: 13, height: 13, borderRadius: "50%", background: dot3 }} />
      </div>
      <div
        style={{
          padding: "4px 20px 18px",
          fontFamily: fontStack.mono,
          fontSize: 17,
          lineHeight: 1.55,
        }}
      >
        {visibleLines.map((line, i) => (
          <div key={i} style={{ color: line.color, minHeight: "1.55em" }}>
            {line.text}
          </div>
        ))}
      </div>
    </div>
  );
}
