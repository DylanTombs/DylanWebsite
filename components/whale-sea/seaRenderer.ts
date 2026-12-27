import { createRandom } from "@/lib/random";
import { RIPPLE_PEAK, SEA_GLSL, type Swell } from "@/lib/sea";

const ROWS = 62;
const COLUMNS = 330;
const MAX_DPR = 2;

const POINT_FRAGMENT = `#version 300 es
precision mediump float;
in vec4 vColor;
out vec4 fragColor;
void main() {
  float alpha = vColor.a * (1.0 - smoothstep(0.3, 0.5, length(gl_PointCoord - 0.5)));
  fragColor = vec4(vColor.rgb * alpha, alpha);
}`;

// Positions are worked out in CSS pixels from the top left, then flipped for WebGL.
const TO_CLIP = `
vec4 toClip(vec2 pixel, vec2 size) {
  return vec4(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0, 0.0, 1.0);
}`;

const SEA_VERTEX = `#version 300 es
in vec3 aPoint;
uniform vec2 uSize;
uniform vec2 uSwell;
uniform float uTime;
uniform float uDpr;
out vec4 vColor;
${SEA_GLSL}
${TO_CLIP}
void main() {
  float depth = aPoint.y;
  float x = aPoint.x * uSize.x;
  float ripple = rippleAt(x, depth, uTime);
  float lift = liftAt(x, uSwell);
  float y = levelAt(depth) * uSize.y + ripple * mix(0.6, 1.5, depth) - lift;
  gl_Position = toClip(vec2(x, y), uSize);
  gl_PointSize = uDpr * mix(1.2, 2.5, depth) * (0.75 + aPoint.z * 0.5);
  float crest = clamp((-ripple / ${RIPPLE_PEAK.toFixed(2)}) * 0.75 + 0.4 + lift * 0.03, 0.0, 1.0);
  vec3 color = mix(vec3(0.07, 0.30, 0.56), vec3(0.62, 0.85, 1.0), crest * crest);
  float fade = smoothstep(0.0, 0.12, depth) * (1.0 - smoothstep(0.55, 1.0, depth));
  vColor = vec4(color, fade * mix(0.3, 1.0, crest));
}`;

const WHALE_VERTEX = `#version 300 es
in vec3 aPoint;
uniform vec2 uSize;
uniform vec2 uWhale;
uniform float uWidth;
uniform float uTilt;
uniform float uTime;
uniform float uDpr;
out vec4 vColor;
${TO_CLIP}
void main() {
  vec2 local = aPoint.xy * uWidth;
  local += 0.5 * vec2(sin(uTime * 1.3 + aPoint.z * 40.0), cos(uTime + aPoint.z * 70.0));
  float c = cos(uTilt), s = sin(uTilt);
  vec2 pixel = uWhale + vec2(c * local.x - s * local.y, s * local.x + c * local.y);
  gl_Position = toClip(pixel, uSize);
  gl_PointSize = uDpr * (1.1 + aPoint.z * 0.7);
  // Under the waterline it sinks into the sea.
  float above = 1.0 - smoothstep(-0.02, 0.2, aPoint.y);
  vec3 color = mix(vec3(0.12, 0.50, 0.90), vec3(0.55, 0.80, 1.0), aPoint.z * aPoint.z);
  vColor = vec4(color, mix(0.12, 0.95, above));
}`;

export interface SeaFrame {
  readonly time: number;
  readonly swell: Swell;
  readonly whale: {
    readonly x: number;
    readonly y: number;
    readonly tilt: number;
    readonly width: number;
  };
}

export interface SeaRenderer {
  readonly setWhale: (points: Float32Array) => void;
  readonly resize: () => void;
  readonly render: (frame: SeaFrame) => void;
  readonly dispose: () => void;
}

/** Three numbers per point: how far across, how near, and a random number. */
function createSeaPoints(): Float32Array {
  const random = createRandom(3);
  const points = new Float32Array(ROWS * COLUMNS * 3);
  for (let i = 0; i < ROWS * COLUMNS; i++) {
    const [row, column] = [Math.floor(i / COLUMNS), i % COLUMNS];
    const across = (column + (row % 2) / 2 + (random() - 0.5) * 0.5) / (COLUMNS - 1);
    points.set([across, (row + (random() - 0.5) * 0.5) / (ROWS - 1), random()], i * 3);
  }
  return points;
}

function createProgram(gl: WebGL2RenderingContext, vertex: string): WebGLProgram {
  const program = gl.createProgram();
  if (!program) throw new Error("Could not create a sea shader program");
  const sources = [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, POINT_FRAGMENT],
  ] as const;
  sources.forEach(([type, source]) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Could not create a sea shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw new Error(`Sea shader failed to compile: ${gl.getShaderInfoLog(shader)}`);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error(`Sea shaders failed to link: ${gl.getProgramInfoLog(program)}`);
  return program;
}

function createCloud(gl: WebGL2RenderingContext, vertex: string) {
  const program = createProgram(gl, vertex);
  const vertexArray = gl.createVertexArray();
  const buffer = gl.createBuffer();
  const location = gl.getAttribLocation(program, "aPoint");
  let count = 0;
  gl.bindVertexArray(vertexArray);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 0, 0);
  return {
    setPoints: (points: Float32Array) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
      count = points.length / 3;
    },
    draw: (uniforms: Readonly<Record<string, readonly number[]>>) => {
      gl.useProgram(program);
      gl.bindVertexArray(vertexArray);
      Object.entries(uniforms).forEach(([name, value]) => {
        const at = gl.getUniformLocation(program, name);
        if (value.length === 2) gl.uniform2f(at, value[0], value[1]);
        else gl.uniform1f(at, value[0]);
      });
      gl.drawArrays(gl.POINTS, 0, count);
    },
    dispose: () => {
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vertexArray);
      gl.deleteProgram(program);
    },
  };
}

export function createSeaRenderer(canvas: HTMLCanvasElement): SeaRenderer {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false });
  if (!gl) throw new Error("WebGL 2 is unavailable, cannot draw the sea");
  const dpr = Math.min(window.devicePixelRatio, MAX_DPR);
  const sea = createCloud(gl, SEA_VERTEX);
  const whaleCloud = createCloud(gl, WHALE_VERTEX);
  sea.setPoints(createSeaPoints());
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const resize = () => {
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const render = ({ time, swell, whale }: SeaFrame) => {
    const shared = {
      uSize: [canvas.clientWidth, canvas.clientHeight],
      uTime: [time],
      uDpr: [dpr],
    };
    gl.clear(gl.COLOR_BUFFER_BIT);
    whaleCloud.draw({
      ...shared,
      uWhale: [whale.x, whale.y],
      uWidth: [whale.width],
      uTilt: [whale.tilt],
    });
    sea.draw({ ...shared, uSwell: [swell.x, swell.height] });
  };
  // Keeps the context: React re-mounts onto the same canvas in dev.
  const dispose = () => {
    sea.dispose();
    whaleCloud.dispose();
  };
  return { setWhale: whaleCloud.setPoints, resize, render, dispose };
}
