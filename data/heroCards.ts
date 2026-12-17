/** Cover-crop focal point, 0–1 on each axis. */
export interface FocalPoint {
  readonly x: number;
  readonly y: number;
}

interface CardBase {
  readonly id: string;
  /** Where a click on the card goes. Leave out for a card that isn't a link. */
  readonly href?: string;
}

/** A card showing a picture. Drop the file in public/hero/ and point `src` at it. */
export interface ImageCard extends CardBase {
  readonly kind: "image";
  readonly src: string;
  readonly focus?: FocalPoint;
  /** 1 = cover the card exactly, 2 = zoomed in to double. */
  readonly zoom?: number;
}

/** A silent looping clip. Crop it to the card's shape (square) before adding it. */
export interface VideoCard extends CardBase {
  readonly kind: "video";
  readonly src: string;
}

/** A card drawn from text, for projects with no picture yet. */
export interface TextCard extends CardBase {
  readonly kind: "text";
  readonly label: string;
  readonly title: string;
  readonly caption: string;
  readonly background: string;
  readonly color: string;
}

export type HeroCard = ImageCard | VideoCard | TextCard;

/** Order here is order around the ring. */
export const heroCards: readonly HeroCard[] = [
  {
    id: "photo-circle",
    kind: "image",
    src: "/hero/photo-4716.jpg",
    focus: { x: 0.42, y: 0.4 },
    zoom: 1.3,
  },
  { id: "candles", kind: "video", src: "/hero/candles.mp4", href: "#projects" },
  { id: "photo-chess", kind: "image", src: "/hero/photo-2107.jpg", focus: { x: 0.5, y: 0.45 } },
  { id: "lorenz", kind: "video", src: "/hero/lorenz.mp4", href: "#simulations" },
  { id: "photo-ring", kind: "image", src: "/hero/photo-4720.jpg", focus: { x: 0.5, y: 0.55 } },
  { id: "julia-set", kind: "image", src: "/hero/julia-set.jpg", href: "#simulations" },
  { id: "self-mcp", kind: "image", src: "/hero/self-mcp.jpg", href: "#self-mcp" },
  { id: "double-pendulum", kind: "video", src: "/hero/double-pendulum.mp4", href: "#simulations" },
  { id: "mandelbrot", kind: "video", src: "/hero/mandelbrot.mp4", href: "#simulations" },
  { id: "epicycles", kind: "video", src: "/hero/epicycles.mp4", href: "#simulations" },
  { id: "pattern", kind: "video", src: "/hero/pattern.mp4", href: "#simulations" },
  { id: "surface", kind: "video", src: "/hero/surface.mp4", href: "#simulations" },
  { id: "deeplearnhs", kind: "image", src: "/hero/deeplearnhs.jpg", href: "#deeplearnhs" },
  { id: "galaxies", kind: "video", src: "/hero/galaxies.mp4", href: "#simulations" },
  { id: "particles", kind: "video", src: "/hero/particles.mp4", href: "#simulations" },
];
