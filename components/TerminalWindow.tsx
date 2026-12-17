"use client";

import { useEffect, useRef, useState } from "react";
import { colors, fontStack } from "@/lib/tokens";
import { WindowFrame } from "./WindowFrame";

const RAW_LINES = [
  { stream: "stdout", text: "Building event-driven core..." },
  { stream: "stdout", text: "Linking TorchScript runtime..." },
  { stream: "stderr", text: "WARN: python runtime dependency removed" },
  { stream: "stdout", text: "Benchmarking inference latency..." },
  { stream: "stdout", text: "30ms avg (↓70%)" },
  { stream: "stdout", text: "Build passed. Deploying to Chrome Web Store." },
];

export function TerminalWindow() {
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

  // Every line is laid out from the start, so typing never moves the page below.
  const lines = RAW_LINES.map((l, i) => {
    const full = `[${l.stream}] ${l.text}`;
    const typed = i < curLine ? full.length : i === curLine ? curChar : 0;
    return {
      typed: full.slice(0, typed),
      rest: full.slice(typed),
      color: l.stream === "stderr" ? "#c99361" : "#e8e6e0",
    };
  });

  return (
    <div ref={containerRef}>
      <WindowFrame>
        <div
          style={{
            padding: "4px 16px 16px",
            background: colors.bg.surface,
            fontFamily: fontStack.mono,
            fontSize: 12.5,
            lineHeight: 1.6,
          }}
        >
          {lines.map((line, i) => (
            <div key={i} style={{ color: line.color, minHeight: "1.6em" }}>
              {line.typed}
              <span style={{ visibility: "hidden" }}>{line.rest}</span>
            </div>
          ))}
        </div>
      </WindowFrame>
    </div>
  );
}
