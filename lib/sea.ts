interface Ripple {
  readonly height: number;
  readonly length: number;
  /** Radians per second; negative runs right to left. */
  readonly speed: number;
  /** How far the wave shifts, in radians, between the far and near water. */
  readonly slant: number;
}

const RIPPLES: readonly Ripple[] = [
  { height: 8, length: 640, speed: 0.7, slant: 3.2 },
  { height: 5, length: 390, speed: -0.45, slant: -5 },
  { height: 3, length: 210, speed: 1.1, slant: 9 },
];
export const RIPPLE_PEAK = RIPPLES.reduce((sum, { height }) => sum + height, 0);

/** Where the water starts and ends, as shares of the canvas height. */
const FAR_LEVEL = 0.46;
const NEAR_LEVEL = 1.02;
const PERSPECTIVE = 1.5;
const SWELL_WIDTH = 110;
/** How far back the whale swims: 0 is the far edge, 1 the near one. */
const WHALE_DEPTH = 0.32;

/** Water pushed up under the pointer. */
export interface Swell {
  readonly x: number;
  readonly height: number;
}

/** Ripple height at (x, depth), and the water's resting level. The shader below must match. */
function surfaceAt(x: number, time: number, canvasHeight: number, swell: Swell): number {
  const ripple = RIPPLES.reduce(
    (sum, { height, length, speed, slant }) =>
      sum + height * Math.sin((x / length) * Math.PI * 2 - speed * time + WHALE_DEPTH * slant),
    0,
  );
  const lift = swell.height * Math.exp(-(((x - swell.x) / SWELL_WIDTH) ** 2));
  const level = FAR_LEVEL + (NEAR_LEVEL - FAR_LEVEL) * WHALE_DEPTH ** PERSPECTIVE;
  return level * canvasHeight + ripple - lift;
}

const float = (value: number) => value.toFixed(5);

/** The same water as `surfaceAt`, for every depth, generated from the same numbers. */
export const SEA_GLSL = `
float rippleAt(float x, float depth, float time) {
  return ${RIPPLES.map(
    ({ height, length, speed, slant }) =>
      `${float(height)} * sin(x * ${float((Math.PI * 2) / length)} - ${float(speed)} * time + depth * ${float(slant)})`,
  ).join(" + ")};
}
float liftAt(float x, vec2 swell) {
  float across = (x - swell.x) / ${float(SWELL_WIDTH)};
  return swell.y * exp(-across * across);
}
float levelAt(float depth) {
  return mix(${float(FAR_LEVEL)}, ${float(NEAR_LEVEL)}, pow(depth, ${float(PERSPECTIVE)}));
}`;

/** Where something `width` wide floats: the water under its middle, tilted to the slope. */
export function floatOn(
  x: number,
  width: number,
  time: number,
  canvasHeight: number,
  swell: Swell,
) {
  const at = (px: number) => surfaceAt(px, time, canvasHeight, swell);
  const [tail, middle, nose] = [at(x - width / 2), at(x), at(x + width / 2)];
  return { y: (tail + middle + nose) / 3, tilt: Math.atan2(nose - tail, width) };
}
