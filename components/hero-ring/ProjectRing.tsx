"use client";

import { useEffect, useRef } from "react";

import { heroCards } from "@/data/heroCards";
import { glideTo } from "@/lib/glideTo";
import { createCardMedia, loadCardFont, type CardMedia } from "./cardTexture";
import { createRingScene, type RingLook, type RingScene } from "./ringScene";
import styles from "./ProjectRing.module.css";

const LOOK: RingLook = {
  tilt: 25,
  roll: -9,
  cardAspect: 1,
  fill: 0.96,
  fadeTo: [0.055, 0.051, 0.071],
  fadeAmount: 0.58,
  farOpacity: 0.82,
};
const SECONDS_PER_TURN = 36;
const IDLE_SPEED = -(Math.PI * 2) / SECONDS_PER_TURN;
const ENTRANCE_SPEED = IDLE_SPEED * 14;
/** Seconds for a flick (or the entrance spin) to mostly settle. */
const SETTLE_TIME = 0.7;
const DRAG_RADIANS_PER_WIDTH = 2.6;
const CLICK_TOLERANCE_PX = 6;
const MAX_FRAME_SECONDS = 0.05;

interface Drag {
  readonly startX: number;
  readonly lastX: number;
  readonly lastTime: number;
}

/** Runs the ring and its pointer controls. Returns a cleanup function. */
function runRing(stage: HTMLElement, scene: RingScene, cards: readonly CardMedia[]): () => void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const idleSpeed = () => (reducedMotion.matches ? 0 : IDLE_SPEED);
  const listeners = new AbortController();
  const { signal } = listeners;

  let angle = 0;
  let speed = reducedMotion.matches ? 0 : ENTRANCE_SPEED;
  let drag: Drag | null = null;
  let frame = 0;
  let previous = 0;

  const tick = (now: number) => {
    const elapsed = Math.min((now - previous) / 1000, MAX_FRAME_SECONDS);
    previous = now;
    if (!drag) {
      speed = idleSpeed() + (speed - idleSpeed()) * Math.exp(-elapsed / SETTLE_TIME);
      angle += speed * elapsed;
    }
    scene.render(angle);
    frame = requestAnimationFrame(tick);
  };
  const videos = cards.filter((card) => card instanceof HTMLVideoElement);
  const playVideos = () =>
    videos.forEach((video) => {
      // Refused in some low-power modes; the card then just shows its first frame.
      video.play().catch((error: unknown) => console.warn("Hero card video is paused", error));
    });
  const stop = () => {
    cancelAnimationFrame(frame);
    videos.forEach((video) => video.pause());
  };
  const start = () => {
    stop();
    previous = performance.now();
    frame = requestAnimationFrame(tick);
    if (!reducedMotion.matches) playVideos();
  };

  const linkAt = (x: number, y: number) => {
    const index = scene.pick(x, y);
    return index === null ? undefined : heroCards[index].href;
  };

  const onDown = (event: PointerEvent) => {
    if (event.button !== 0 || (event.target as Element).closest("a, button")) return;
    stage.setPointerCapture(event.pointerId);
    speed = 0;
    drag = { startX: event.clientX, lastX: event.clientX, lastTime: event.timeStamp };
  };
  const onMove = (event: PointerEvent) => {
    if (!drag) {
      stage.style.cursor = linkAt(event.clientX, event.clientY) ? "pointer" : "grab";
      return;
    }
    const delta = ((event.clientX - drag.lastX) / stage.clientWidth) * DRAG_RADIANS_PER_WIDTH;
    const seconds = Math.max((event.timeStamp - drag.lastTime) / 1000, 0.001);
    angle += delta;
    speed = delta / seconds;
    drag = { ...drag, lastX: event.clientX, lastTime: event.timeStamp };
  };
  const onUp = (event: PointerEvent) => {
    if (!drag) return;
    const moved = Math.abs(event.clientX - drag.startX);
    drag = null;
    if (moved > CLICK_TOLERANCE_PX) return;
    const href = linkAt(event.clientX, event.clientY);
    if (href) glideTo(href);
  };
  const onCancel = () => {
    drag = null;
  };

  stage.addEventListener("pointerdown", onDown, { signal });
  stage.addEventListener("pointermove", onMove, { signal });
  stage.addEventListener("pointerup", onUp, { signal });
  stage.addEventListener("pointercancel", onCancel, { signal });

  const resizeObserver = new ResizeObserver(() => {
    scene.resize();
    scene.render(angle);
  });
  resizeObserver.observe(stage);
  // Don't spend battery on a ring that has scrolled out of view.
  const visibility = new IntersectionObserver(([entry]) =>
    entry.isIntersecting ? start() : stop(),
  );
  visibility.observe(stage);

  return () => {
    stop();
    listeners.abort();
    resizeObserver.disconnect();
    visibility.disconnect();
  };
}

export function ProjectRing() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const setUp = async () => {
      const font = await loadCardFont();
      const cards = await Promise.all(
        heroCards.map((card) => createCardMedia(card, LOOK.cardAspect, font)),
      );
      const [stage, canvas] = [stageRef.current, canvasRef.current];
      if (cancelled || !stage || !canvas) return;
      const scene = createRingScene({ canvas, cards, look: LOOK });
      const stopRing = runRing(stage, scene, cards);
      stage.dataset.ready = "true";
      cleanup = () => {
        stopRing();
        scene.dispose();
      };
    };

    // The headline and links are plain HTML, so the hero still works without the ring.
    setUp().catch((error: unknown) => console.error("Hero ring could not start", error));
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={stageRef} className={styles.stage} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
