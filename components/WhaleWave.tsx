"use client";

import { useEffect, useRef } from "react";

import { floatOn, type Swell } from "@/lib/sea";
import { createSeaRenderer, type SeaRenderer } from "./whale-sea/seaRenderer";
import { createWhalePoints } from "./whale-sea/whalePoints";
import styles from "./WhaleWave.module.css";

const WHALE_WIDTH = { wide: 190, narrow: 120 };
const WHALE_POINTS = 9000;
const NARROW_PX = 760;
const SWIM_SPEED = 34;
const START_AT = 0.2;
const SWELL_HEIGHT = 20;
const SWELL_EASE = 5;
const MAX_FRAME_SECONDS = 0.05;

interface Scene {
  readonly time: number;
  readonly whaleX: number;
  readonly swell: Swell;
}

/** Runs the sea on a canvas. Returns a cleanup function. */
function runSea(canvas: HTMLCanvasElement, renderer: SeaRenderer): () => void {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const listeners = new AbortController();
  const { signal } = listeners;
  let scene: Scene = {
    time: 0,
    whaleX: canvas.clientWidth * START_AT,
    swell: { x: 0, height: 0 },
  };
  let pointerX: number | null = null;
  let frame = 0;
  let previous = 0;

  const whaleWidth = () => (canvas.clientWidth < NARROW_PX ? WHALE_WIDTH.narrow : WHALE_WIDTH.wide);
  const draw = () => {
    const { time, swell, whaleX } = scene;
    const width = whaleWidth();
    const { y, tilt } = floatOn(whaleX, width, time, canvas.clientHeight, swell);
    renderer.render({ time, swell, whale: { x: whaleX, y, tilt, width } });
  };
  const tick = (now: number) => {
    const elapsed = Math.min((now - previous) / 1000, MAX_FRAME_SECONDS);
    previous = now;
    const ease = 1 - Math.exp(-elapsed * SWELL_EASE);
    const { swell, whaleX } = scene;
    const edge = whaleWidth();
    const next = whaleX + SWIM_SPEED * elapsed;
    scene = {
      time: scene.time + elapsed,
      whaleX: next > canvas.clientWidth + edge ? -edge : next,
      swell: {
        x: pointerX === null ? swell.x : swell.x + (pointerX - swell.x) * ease,
        height: swell.height + ((pointerX === null ? 0 : SWELL_HEIGHT) - swell.height) * ease,
      },
    };
    draw();
    frame = requestAnimationFrame(tick);
  };

  canvas.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      // Start the swell where the pointer came in, not where it last left.
      if (pointerX === null) scene = { ...scene, swell: { ...scene.swell, x: event.offsetX } };
      pointerX = event.offsetX;
    },
    { signal },
  );
  canvas.addEventListener("pointerleave", () => (pointerX = null), { signal });
  createWhalePoints(WHALE_POINTS)
    .then((points) => {
      if (signal.aborted) return;
      renderer.setWhale(points);
      draw();
    })
    .catch((error: unknown) => console.warn("The sea has no whale", error));

  const resizeObserver = new ResizeObserver(() => {
    renderer.resize();
    draw();
  });
  resizeObserver.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (!entry.isIntersecting || still) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  });
  visibility.observe(canvas);

  return () => {
    cancelAnimationFrame(frame);
    listeners.abort();
    resizeObserver.disconnect();
    visibility.disconnect();
    renderer.dispose();
  };
}

/** The Docker whale floating on a moving sea, all made of points. Decorative. */
export function WhaleWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    try {
      return runSea(canvasRef.current, createSeaRenderer(canvasRef.current));
    } catch (error) {
      console.warn("The sea could not be drawn", error);
    }
  }, []);

  return <canvas ref={canvasRef} className={styles.sea} aria-hidden="true" />;
}
