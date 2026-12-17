"use client";

import { useEffect, useRef } from "react";

import { simulations } from "@/data/simulations";
import styles from "./SimulationGrid.module.css";

/** Every simulation at once, playing only while the grid is on screen. */
export function SimulationGrid() {
  const gridRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const videos = [...grid.querySelectorAll("video")];
    const play = (video: HTMLVideoElement) =>
      video.play().catch((error: unknown) => {
        // Scrolling away before playback starts also lands here, and is harmless.
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.warn("Simulation clip is paused", error);
      });
    const observer = new IntersectionObserver(([entry]) =>
      videos.forEach((video) => (entry.isIntersecting ? void play(video) : video.pause())),
    );
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={gridRef} className={styles.grid}>
      {simulations.map(({ name, still, clip }) => (
        <li key={name} title={name}>
          {clip ? (
            <video
              src={clip}
              poster={still}
              aria-label={name}
              muted
              loop
              playsInline
              preload="none"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={still} alt={name} />
          )}
        </li>
      ))}
    </ul>
  );
}
