import { Camera, Geometry, Mesh, Program, Raycast, Renderer, Texture, Transform, Vec2 } from "ogl";

import type { CardMedia } from "./cardTexture";

export interface RingLook {
  /** Degrees the ring leans towards the viewer. */
  readonly tilt: number;
  /** Degrees the ring leans sideways. */
  readonly roll: number;
  /** Card width divided by height. */
  readonly cardAspect: number;
  /** Share of the canvas width the ring spans, unless height runs out first. */
  readonly fill: number;
  /** Colour the far side fades towards, RGB 0–1. */
  readonly fadeTo: readonly [number, number, number];
  readonly fadeAmount: number;
  readonly farOpacity: number;
}

interface RingSceneOptions {
  readonly canvas: HTMLCanvasElement;
  readonly cards: readonly CardMedia[];
  readonly look: RingLook;
}

const CAMERA_DISTANCE = 6;
/** Half-width of a radius-1 ring once perspective enlarges the near side. */
const RING_HALF_WIDTH = 1.03;
/** Breathing room above and below the ring, as a multiple of its height. */
const VERTICAL_MARGIN = 1.06;
const CARD_COVERAGE = 0.965;
const SEGMENTS = 24;
const CORNER_RADIUS = 0.09;
const MAX_DPR = 2;
const RADIANS = Math.PI / 180;

const VERTEX = `#version 300 es
in vec3 position;
in vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D tMap;
uniform float uAspect;
uniform float uRadius;
uniform vec3 uFadeTo;
uniform float uFade;
uniform float uFarOpacity;
out vec4 fragColor;
const float RIM_WIDTH = 0.006;
const float RIM_LIGHT = 0.16;
void main() {
  vec2 halfSize = vec2(uAspect, 1.0) * 0.5;
  vec2 q = abs((vUv - 0.5) * vec2(uAspect, 1.0)) - halfSize + uRadius;
  float dist = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float edge = max(fwidth(dist), 0.0001);
  float alpha = 1.0 - smoothstep(-edge, edge * 0.25, dist);
  vec3 color = texture(tMap, vUv).rgb;
  if (!gl_FrontFacing) {
    color = mix(color, uFadeTo, uFade);
    alpha *= uFarOpacity;
  }
  // A hairline keeps black cards visible against the black page.
  float rim = smoothstep(-RIM_WIDTH - edge, -RIM_WIDTH, dist);
  color += rim * RIM_LIGHT;
  fragColor = vec4(color * alpha, alpha);
}`;

type GL = Renderer["gl"];

/** A slice of a radius-1 cylinder, centred on +Z and facing outwards. */
function createCardGeometry(gl: GL, arc: number, height: number): Geometry {
  const columns = Array.from({ length: SEGMENTS + 1 }, (_, i) => i / SEGMENTS);
  const position = columns.flatMap((u) => {
    const angle = (u - 0.5) * arc;
    const [x, z] = [Math.sin(angle), Math.cos(angle)];
    return [x, -height / 2, z, x, height / 2, z];
  });
  const uv = columns.flatMap((u) => [u, 0, u, 1]);
  const index = columns.slice(0, -1).flatMap((_, i) => {
    const a = i * 2;
    return [a, a + 2, a + 1, a + 1, a + 2, a + 3];
  });
  return new Geometry(gl, {
    position: { size: 3, data: new Float32Array(position) },
    uv: { size: 2, data: new Float32Array(uv) },
    index: { data: new Uint16Array(index) },
  });
}

function createCardProgram(gl: GL, image: CardMedia, look: RingLook): Program {
  const isVideo = image instanceof HTMLVideoElement;
  const program = new Program(gl, {
    vertex: VERTEX,
    fragment: FRAGMENT,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tMap: {
        value: new Texture(gl, {
          // A video has no frame to upload yet; streamVideo adds it.
          image: isVideo ? undefined : image,
          // Rebuilding mipmaps for every video frame isn't worth the cost.
          generateMipmaps: !isVideo,
          minFilter: isVideo ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR,
          anisotropy: 8,
        }),
      },
      uAspect: { value: look.cardAspect },
      uRadius: { value: CORNER_RADIUS },
      uFadeTo: { value: [...look.fadeTo] },
      uFade: { value: look.fadeAmount },
      uFarOpacity: { value: look.farOpacity },
    },
  });
  program.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  return program;
}

/** Uploads each new video frame to the card's texture. Returns a stop function. */
function streamVideo(video: HTMLVideoElement, texture: Texture): () => void {
  let handle = 0;
  const onFrame = () => {
    texture.image = video;
    texture.needsUpdate = true;
    handle = video.requestVideoFrameCallback(onFrame);
  };
  handle = video.requestVideoFrameCallback(onFrame);
  return () => video.cancelVideoFrameCallback(handle);
}

export interface RingScene {
  readonly render: (angle: number) => void;
  readonly resize: () => void;
  /** Index of the near-side card under a point in client coordinates. */
  readonly pick: (clientX: number, clientY: number) => number | null;
  readonly dispose: () => void;
}

// The scene graph below is ogl's, which is updated in place by design.
export function createRingScene({ canvas, cards, look }: RingSceneOptions): RingScene {
  const renderer = new Renderer({
    canvas,
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    dpr: Math.min(window.devicePixelRatio, MAX_DPR),
  });
  const { gl } = renderer;

  const camera = new Camera(gl, { near: 0.1, far: 20 });
  camera.position.z = CAMERA_DISTANCE;
  const scene = new Transform();
  const lean = new Transform();
  lean.rotation.order = "ZXY";
  lean.rotation.x = look.tilt * RADIANS;
  lean.rotation.z = look.roll * RADIANS;
  lean.setParent(scene);
  const ring = new Transform();
  ring.setParent(lean);

  const step = (Math.PI * 2) / cards.length;
  const arc = step * CARD_COVERAGE;
  const geometry = createCardGeometry(gl, arc, arc / look.cardAspect);
  const meshes = cards.map((image, i) => {
    const mesh = new Mesh(gl, { geometry, program: createCardProgram(gl, image, look) });
    mesh.rotation.y = i * step;
    mesh.frustumCulled = false;
    mesh.setParent(ring);
    return mesh;
  });

  // How far the near edge of the ring drops below centre, after tilt and perspective.
  const tilt = look.tilt * RADIANS;
  const cardHalfHeight = arc / look.cardAspect / 2;
  const nearDrop = Math.sin(tilt) + cardHalfHeight * Math.cos(tilt);
  const nearScale = CAMERA_DISTANCE / (CAMERA_DISTANCE - Math.cos(tilt));
  const ringHalfHeight = nearDrop * nearScale * VERTICAL_MARGIN;

  const setCulledFace = (face: number) =>
    meshes.forEach(({ program }) => {
      program.cullFace = face as typeof program.cullFace;
    });

  const stopStreams = cards.flatMap((media, i) =>
    media instanceof HTMLVideoElement
      ? [streamVideo(media, meshes[i].program.uniforms.tMap.value)]
      : [],
  );

  const render = (angle: number) => {
    ring.rotation.y = angle;
    setCulledFace(gl.FRONT);
    renderer.render({ scene, camera, clear: true });
    setCulledFace(gl.BACK);
    renderer.render({ scene, camera, clear: false });
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas.parentElement ?? canvas;
    if (!width || !height) return;
    renderer.setSize(width, height);
    const aspect = width / height;
    const halfHeight = Math.max(RING_HALF_WIDTH / (look.fill * aspect), ringHalfHeight);
    const fov = (2 * Math.atan(halfHeight / CAMERA_DISTANCE)) / RADIANS;
    camera.perspective({ fov, aspect });
  };

  const raycast = new Raycast();
  const pick = (clientX: number, clientY: number) => {
    const box = canvas.getBoundingClientRect();
    const x = ((clientX - box.left) / box.width) * 2 - 1;
    const y = 1 - ((clientY - box.top) / box.height) * 2;
    raycast.castMouse(camera, new Vec2(x, y));
    const [hit] = raycast.intersectMeshes(meshes, { cullFace: true });
    return hit ? meshes.indexOf(hit) : null;
  };

  // Frees GPU memory but keeps the context: React re-mounts onto the same canvas in dev.
  const dispose = () => {
    stopStreams.forEach((stop) => stop());
    meshes.forEach(({ program }) => {
      gl.deleteTexture(program.uniforms.tMap.value.texture);
      program.remove();
    });
    geometry.remove();
  };

  resize();
  return { render, resize, pick, dispose };
}
