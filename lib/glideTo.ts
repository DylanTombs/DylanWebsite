const MIN_SECONDS = 0.7;
const MAX_SECONDS = 1.6;
const PIXELS_PER_SECOND = 2600;
/** Any of these means the reader has taken over, so the glide lets go. */
const INTERRUPTIONS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/** Opens an in-page link such as "#simulations" and scrolls to it in one smooth movement. */
export function glideTo(hash: string): void {
  const target = document.getElementById(hash.slice(1));
  if (!target) {
    window.location.assign(hash);
    return;
  }
  const oldURL = window.location.href;
  window.history.pushState(null, "", hash);
  // pushState is silent, and the tabbed sections listen for this to open the right entry.
  window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL: window.location.href }));

  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  // Measured again on every frame, because opening an entry can change the page height.
  const destination = () => window.scrollY + target.getBoundingClientRect().top - margin;
  const scrollTo = (top: number) => window.scrollTo({ top, behavior: "instant" });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    requestAnimationFrame(() => scrollTo(destination()));
    return;
  }

  const from = window.scrollY;
  const seconds = Math.min(
    MAX_SECONDS,
    Math.max(MIN_SECONDS, Math.abs(destination() - from) / PIXELS_PER_SECOND),
  );
  const interrupted = new AbortController();
  INTERRUPTIONS.forEach((type) =>
    window.addEventListener(type, () => interrupted.abort(), {
      passive: true,
      signal: interrupted.signal,
    }),
  );
  let start: number | undefined;
  const step = (now: number) => {
    if (interrupted.signal.aborted) return;
    start ??= now;
    const progress = Math.min((now - start) / 1000 / seconds, 1);
    scrollTo(from + (destination() - from) * easeInOut(progress));
    if (progress < 1) requestAnimationFrame(step);
    else interrupted.abort();
  };
  requestAnimationFrame(step);
}
