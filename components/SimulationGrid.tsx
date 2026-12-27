"use client";

import { useRef } from "react";

import { simulations } from "@/data/simulations";
import { usePlayWhileVisible } from "@/lib/usePlayWhileVisible";
import styles from "./SimulationGrid.module.css";

/** Every simulation at once, playing only while the grid is on screen. */
export function SimulationGrid() {
  const gridRef = useRef<HTMLUListElement>(null);
  usePlayWhileVisible(gridRef);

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
