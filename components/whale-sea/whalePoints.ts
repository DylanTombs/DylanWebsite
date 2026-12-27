import { createRandom } from "@/lib/random";

const WHALE_SRC = "/projects/whale.png";
/** The whale inside its picture, which has wide empty margins. */
const CROP = { x: 137, y: 98, width: 301, height: 210 };
/** How far down the whale the water comes, as a share of its height. */
const WATERLINE = 0.7;
const SOLID = 128;

function loadWhale(): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("The whale picture did not load"));
    image.src = WHALE_SRC;
  });
}

/**
 * Points filling the whale, three numbers each: x and y from its waterline, in
 * whale widths with y down, then a random number.
 */
export async function createWhalePoints(count: number): Promise<Float32Array> {
  const image = await loadWhale();
  const canvas = document.createElement("canvas");
  canvas.width = CROP.width;
  canvas.height = CROP.height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas is unavailable, cannot read the whale");
  ctx.drawImage(image, -CROP.x, -CROP.y);
  const { data } = ctx.getImageData(0, 0, CROP.width, CROP.height);
  // The picture may be cut out or sit on white, so check for blue as well as opacity.
  const solid = Array.from({ length: data.length / 4 }, (_, i) => i).filter(
    (i) => data[i * 4 + 3] > SOLID && data[i * 4] < SOLID,
  );
  if (solid.length === 0) throw new Error("The whale picture is empty");

  const random = createRandom(5);
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const pixel = solid[Math.floor(random() * solid.length)];
    const x = (pixel % CROP.width) + random();
    const y = Math.floor(pixel / CROP.width) + random();
    points.set([x / CROP.width - 0.5, (y - CROP.height * WATERLINE) / CROP.width, random()], i * 3);
  }
  return points;
}
