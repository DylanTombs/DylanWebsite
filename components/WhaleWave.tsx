"use client";

import { useEffect, useRef } from "react";

import { floatOn, LAYERS, SURFACE, surfaceAt, type Layer, type Swell } from "@/lib/sea";
import styles from "./WhaleWave.module.css";

const WHALE_SRC = "/projects/whale.png";
/** The whale inside its picture, which has wide empty margins. */
const WHALE_CROP = { x: 137, y: 98, width: 301, height: 210 };
/** How far down the whale the water comes, as a share of its height. */
const WATERLINE = 0.7;
const WHALE_WIDTH = { wide: 104, narrow: 78 };
const NARROW_PX = 760;
const SWIM_SPEED = 34;
const START_AT = 0.14;
const SWELL_HEIGHT = 16;
const SWELL_EASE = 5;
const STEP_PX = 8;
const MAX_FRAME_SECONDS = 0.05;

interface Scene {
  readonly time: number;
  readonly whaleX: number;
  readonly swell: Swell;
}

function drawLayer(
  ctx: CanvasRenderingContext2D,
  layer: Layer,
  w: number,
  h: number,
  scene: Scene,
) {
  ctx.beginPath();
  for (let x = 0; x <= w + STEP_PX; x += STEP_PX) {
    ctx.lineTo(x, surfaceAt(layer, x, scene.time, h, scene.swell));
  }
  ctx.strokeStyle = layer.crest;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.lineTo(w + STEP_PX, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fillStyle = layer.water;
  ctx.fill();
}

function drawWhale(
  ctx: CanvasRenderingContext2D,
  whale: HTMLImageElement,
  width: number,
  h: number,
  scene: Scene,
) {
  const { y, tilt } = floatOn(scene.whaleX, width, scene.time, h, scene.swell);
  const height = (width * WHALE_CROP.height) / WHALE_CROP.width;
  ctx.save();
  ctx.translate(scene.whaleX, y);
  ctx.rotate(tilt);
  ctx.drawImage(
    whale,
    WHALE_CROP.x,
    WHALE_CROP.y,
    WHALE_CROP.width,
    WHALE_CROP.height,
    -width / 2,
    -height * WATERLINE,
    width,
    height,
  );
  ctx.restore();
}

/** Runs the sea on a canvas. Returns a cleanup function. */
function runSea(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): () => void {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const listeners = new AbortController();
  const { signal } = listeners;
  const whale = new Image();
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
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    ctx.clearRect(0, 0, w, h);
    LAYERS.filter((layer) => layer !== SURFACE).forEach((l) => drawLayer(ctx, l, w, h, scene));
    if (whale.complete && whale.naturalWidth) drawWhale(ctx, whale, whaleWidth(), h, scene);
    drawLayer(ctx, SURFACE, w, h, scene);
  };
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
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
  whale.addEventListener("load", draw, { signal });
  whale.addEventListener("error", () => console.warn("The whale picture did not load"), { signal });
  whale.src = WHALE_SRC;

  const resizeObserver = new ResizeObserver(resize);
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
  };
}

/** The Docker whale floating on a moving sea. Decorative. */
export function WhaleWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    return runSea(canvas, ctx);
  }, []);

  return <canvas ref={canvasRef} className={styles.sea} aria-hidden="true" />;
}
