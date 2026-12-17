import type { HeroCard, ImageCard, TextCard, VideoCard } from "@/data/heroCards";

const TEXTURE_HEIGHT = 640;
const CENTRE = { x: 0.5, y: 0.5 } as const;
const PADDING = 48;

/** Canvas can't read CSS variables, so resolve next/font's generated family name. */
export async function loadCardFont(): Promise<string> {
  const inter = getComputedStyle(document.documentElement).getPropertyValue("--font-inter").trim();
  const family = [inter, "system-ui", "sans-serif"].filter(Boolean).join(", ");
  await Promise.all([500, 700].map((weight) => document.fonts.load(`${weight} 40px ${family}`)));
  return family;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Hero card image failed to load: ${src}`));
    image.src = src;
  });
}

/** Returned before it has loaded; the ring shows frames as they arrive. */
function createVideo({ src }: VideoCard): HTMLVideoElement {
  const video = document.createElement("video");
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "auto";
  video.onerror = () => console.error(`Hero card video failed to load: ${src}`);
  video.src = src;
  return video;
}

async function drawImageCard(ctx: CanvasRenderingContext2D, card: ImageCard) {
  const { width, height } = ctx.canvas;
  const image = await loadImage(card.src);
  const scale =
    Math.max(width / image.naturalWidth, height / image.naturalHeight) * (card.zoom ?? 1);
  const focus = card.focus ?? CENTRE;
  const drawn = { width: image.naturalWidth * scale, height: image.naturalHeight * scale };
  ctx.drawImage(
    image,
    (width - drawn.width) * focus.x,
    (height - drawn.height) * focus.y,
    drawn.width,
    drawn.height,
  );
}

/** Largest size at or below `size` that keeps `text` inside the card padding. */
function fitFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  size: number,
  toFont: (px: number) => string,
): string {
  ctx.font = toFont(size);
  const available = ctx.canvas.width - PADDING * 2;
  const scale = Math.min(1, available / ctx.measureText(text).width);
  return toFont(Math.floor(size * scale));
}

function drawTextCard(ctx: CanvasRenderingContext2D, card: TextCard, family: string) {
  const { width, height } = ctx.canvas;
  const body = (px: number) => `500 ${px}px ${family}`;
  const display = (px: number) => `700 ${px}px ${family}`;

  ctx.fillStyle = card.background;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = card.color;

  ctx.textBaseline = "top";
  ctx.font = fitFont(ctx, card.label, 40, body);
  ctx.fillText(card.label, PADDING, PADDING);

  ctx.textBaseline = "alphabetic";
  ctx.font = fitFont(ctx, card.caption, 42, body);
  ctx.fillText(card.caption, PADDING, height - PADDING - 8);
  ctx.font = fitFont(ctx, card.title, 250, display);
  ctx.letterSpacing = "-10px";
  ctx.fillText(card.title, PADDING - 6, height - PADDING - 100);
}

/** What gets wrapped onto a card: a drawn still, or a live video. */
export type CardMedia = HTMLCanvasElement | HTMLVideoElement;

export async function createCardMedia(
  card: HeroCard,
  aspect: number,
  family: string,
): Promise<CardMedia> {
  if (card.kind === "video") return createVideo(card);

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(TEXTURE_HEIGHT * aspect);
  canvas.height = TEXTURE_HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas is unavailable, cannot draw hero cards");

  if (card.kind === "image") await drawImageCard(ctx, card);
  else drawTextCard(ctx, card, family);
  return canvas;
}
