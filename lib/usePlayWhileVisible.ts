import { useEffect, type RefObject } from "react";

function play(video: HTMLVideoElement): void {
  video.play().catch((error: unknown) => {
    // Scrolling away before playback starts also lands here, and is harmless.
    if (error instanceof DOMException && error.name === "AbortError") return;
    // Refused in some low-power modes; the poster stays up instead.
    console.warn("Clip is paused", error);
  });
}

/** Plays every video inside `ref` while it is on screen, unless motion is reduced. */
export function usePlayWhileVisible(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const container = ref.current;
    if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const videos = [...container.querySelectorAll("video")];
    const observer = new IntersectionObserver(([entry]) =>
      videos.forEach((video) => (entry.isIntersecting ? play(video) : video.pause())),
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [ref]);
}
