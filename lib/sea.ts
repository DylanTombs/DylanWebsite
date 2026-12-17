interface Ripple {
  readonly height: number;
  readonly length: number;
  /** Radians per second; negative runs right to left. */
  readonly speed: number;
}

export interface Layer {
  /** Resting water level, as a share of the canvas height. */
  readonly level: number;
  readonly ripples: readonly Ripple[];
  readonly crest: string;
  readonly water: string;
}

/** Far to near. The whale floats between the last two. */
export const LAYERS: readonly Layer[] = [
  {
    level: 0.42,
    ripples: [
      { height: 5, length: 420, speed: 0.35 },
      { height: 2.5, length: 170, speed: -0.5 },
    ],
    crest: "rgba(74, 144, 206, 0.22)",
    water: "rgba(16, 44, 72, 0.4)",
  },
  {
    level: 0.5,
    ripples: [
      { height: 7, length: 560, speed: -0.5 },
      { height: 3, length: 210, speed: 0.75 },
    ],
    crest: "rgba(74, 144, 206, 0.4)",
    water: "rgba(15, 50, 84, 0.5)",
  },
  {
    level: 0.58,
    ripples: [
      { height: 8, length: 640, speed: 0.7 },
      { height: 3.5, length: 260, speed: 1.1 },
    ],
    crest: "rgba(110, 176, 232, 0.75)",
    water: "rgba(14, 46, 78, 0.82)",
  },
];
export const SURFACE = LAYERS[LAYERS.length - 1];

/** Water pushed up under the pointer. */
export interface Swell {
  readonly x: number;
  readonly height: number;
}
const SWELL_WIDTH = 110;

/** Height of a layer's surface at x, in pixels from the top of the canvas. */
export function surfaceAt(
  layer: Layer,
  x: number,
  time: number,
  canvasHeight: number,
  swell: Swell,
) {
  const ripple = layer.ripples.reduce(
    (sum, { height, length, speed }) =>
      sum + height * Math.sin((x / length) * Math.PI * 2 - speed * time),
    0,
  );
  const lift = swell.height * Math.exp(-(((x - swell.x) / SWELL_WIDTH) ** 2));
  return layer.level * canvasHeight + ripple - lift;
}

/** Where something `width` wide floats: the water under its middle, tilted to the slope. */
export function floatOn(
  x: number,
  width: number,
  time: number,
  canvasHeight: number,
  swell: Swell,
) {
  const at = (px: number) => surfaceAt(SURFACE, px, time, canvasHeight, swell);
  const [tail, middle, nose] = [at(x - width / 2), at(x), at(x + width / 2)];
  return { y: (tail + middle + nose) / 3, tilt: Math.atan2(nose - tail, width) };
}
