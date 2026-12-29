import { clamp, cross, mix, unit, type Vec } from './numbers.ts';
import { LAKE, type Land, type Piece } from './heights.ts';
import { width, type Line } from './river.ts';
import { LAND_FRAGMENT, LAND_VERTEX, SKY_FRAGMENT, SKY_VERTEX, WATER_FRAGMENT, WATER_VERTEX } from './shaders.ts';

/** Where the eye is and what it looks at, in km. */
export interface View { eye: Vec; at: Vec; fov: number }

/** The light of one hour. */
export interface Light {
  sun: Vec; sunColour: Vec; skyLow: Vec; skyHigh: Vec;
  /** In metres: sunlight falls only above this, as at dawn on the peaks. */
  sunLine: number;
  /** How far one can see, in km. */
  reach: number;
}

export interface Moment {
  light: Light;
  seconds: number;
  /** 0 on the land as measured, 1 in the painted world of the texts. */
  story: number;
  /** In a story: how far down the bed the water has come, in km. */
  front: number;
  /** Where the stroke of light is that shows the way, in km, or far off. */
  stroke: number;
}

interface Program { readonly program: WebGLProgram; readonly at: Record<string, number>; readonly set: Record<string, WebGLUniformLocation | null> }
interface Water { readonly buffer: WebGLBuffer; readonly count: number; readonly joins: boolean; readonly chunks: { from: number; count: number; x: number; z: number }[] }

const STEPS = [1, 2, 4];

/** Draws the land, the water and the sky with WebGL 1. */
export class Painter {
  private readonly gl: WebGLRenderingContext;
  private programs!: { land: Program; water: Program; sky: Program };
  private buffers!: { grid: WebGLBuffer; pieces: WebGLBuffer; corners: WebGLBuffer; orders: { buffer: WebGLBuffer; count: number }[]; waters: Water[] };
  /** How many triangles the last picture took, for the page that measures smoothness. */
  triangles = 0;

  /** Throws if WebGL is not available. */
  constructor(private readonly canvas: HTMLCanvasElement, private readonly land: Land, private readonly waters: { main: Line; alakananda: Line; canals: Line[]; meets: number }, onBack: () => void) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: true, stencil: false, powerPreference: 'low-power' });
    if (!gl) throw new Error('WebGL is not available');
    this.gl = gl;
    this.start();
    // The system may take the graphics away, for example from a tab in the background. Ask for them back, and start afresh.
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); });
    canvas.addEventListener('webglcontextrestored', () => { this.start(); onBack(); });
  }

  resize(wide: number, high: number): void {
    this.canvas.width = Math.max(1, Math.round(wide));
    this.canvas.height = Math.max(1, Math.round(high));
  }

  private start(): void {
    const { gl } = this;
    this.programs = {
      land: this.program(LAND_VERTEX, LAND_FRAGMENT),
      water: this.program(WATER_VERTEX, WATER_FRAGMENT),
      sky: this.program(SKY_VERTEX, SKY_FRAGMENT),
    };
    const store = (target: number, data: AllowSharedBufferSource) => {
      const buffer = gl.createBuffer();
      gl.bindBuffer(target, buffer);
      gl.bufferData(target, data, gl.STATIC_DRAW);
      return buffer;
    };
    const { grid, orders } = shapeOf(this.land.side);
    this.buffers = {
      grid: store(gl.ARRAY_BUFFER, grid),
      corners: store(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3])),
      orders: orders.map((o) => ({ buffer: store(gl.ELEMENT_ARRAY_BUFFER, o), count: o.length })),
      pieces: store(gl.ARRAY_BUFFER, cornersOf(this.land)),
      waters: [
        ...this.waters.canals.map((line) => ribbon(line, () => 0.035, () => [0.16, 0.36, 0.34], 3)),
        ribbon(this.waters.alakananda, () => width(this.waters.meets) * 0.92, () => [0.36, 0.33, 0.22], 4),
        ribbon(this.waters.main, width, colourOf, 4),
      ].map(({ data, chunks }, i, all) => ({ buffer: store(gl.ARRAY_BUFFER, data), count: data.length / 10, chunks, joins: i === all.length - 1 })),
    };
  }

  private program(vertex: string, fragment: string): Program {
    const { gl } = this;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('No shader');
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(shader) ?? 'A shader failed');
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(program) ?? 'The land could not be drawn');
    const all = (kind: number, read: (i: number) => WebGLActiveInfo | null) => Array.from({ length: Number(gl.getProgramParameter(program, kind) ?? 0) }, (_, i) => read(i)?.name ?? '');
    return {
      program,
      at: Object.fromEntries(all(gl.ACTIVE_ATTRIBUTES, (i) => gl.getActiveAttrib(program, i)).map((n) => [n, gl.getAttribLocation(program, n)])),
      set: Object.fromEntries(all(gl.ACTIVE_UNIFORMS, (i) => gl.getActiveUniform(program, i)).map((n) => [n, gl.getUniformLocation(program, n)])),
    };
  }

  private use({ program, set }: Program, view: View, moment: Moment): void {
    const { gl } = this;
    const { light } = moment;
    gl.useProgram(program);
    for (const [name, v] of [['eye', view.eye], ['sun', light.sun], ['sunColour', light.sunColour], ['skyLow', light.skyLow], ['skyHigh', light.skyHigh]] as const) gl.uniform3f(set[name] ?? null, ...v);
    for (const [name, v] of [['reach', light.reach], ['story', moment.story], ['sunLine', light.sunLine], ['time', moment.seconds % 4000], ['front', moment.front], ['stroke', moment.stroke]] as const) gl.uniform1f(set[name] ?? null, v);
  }

  paint(view: View, moment: Moment): void {
    const { gl } = this;
    if (gl.isContextLost()) return;
    const [wide, high] = [this.canvas.width, this.canvas.height];
    gl.viewport(0, 0, wide, high);
    gl.disable(gl.BLEND);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    this.triangles = 0;

    const eyes = looking(view, wide / high);
    this.pieces(view, moment, eyes);
    this.sky(view, moment, eyes);
    this.water(view, moment, eyes);
  }

  private pieces(view: View, moment: Moment, eyes: Eyes): void {
    const { gl } = this;
    const { land } = this.programs;
    this.use(land, view, moment);
    gl.uniformMatrix4fv(land.set['view'] ?? null, false, eyes.matrix);
    const { grid, rise, slope } = land.at as { grid: number; rise: number; slope: number };
    for (const a of [grid, rise, slope]) gl.enableVertexAttribArray(a);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffers.grid);
    gl.vertexAttribPointer(grid, 2, gl.UNSIGNED_BYTE, false, 2, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffers.pieces);
    const each = perPiece(this.land.side);

    const seen: { piece: Piece; n: number; far: number }[] = [];
    this.land.pieces.forEach((piece, n) => {
      const size = (this.land.side - 1) * piece.space;
      const [x, z] = [piece.x + size / 2, piece.z + size / 2];
      const y = (piece.low + piece.high) / 2000;
      const round = Math.hypot(size * 0.71, (piece.high - piece.low) / 2000 + 0.2);
      const way: Vec = [x - view.eye[0], y - view.eye[1], z - view.eye[2]];
      const far = Math.hypot(...way);
      if (far - round > moment.light.reach) return;
      if (eyes.sides.some((s) => s[0] * way[0] + s[1] * way[1] + s[2] * way[2] < -round)) return;
      seen.push({ piece, n, far: Math.max(0, far - round) });
    });
    // The nearest first, so that what they hide is not worked out in vain.
    seen.sort((a, b) => a.far - b.far);
    let bound = -1;
    for (const { piece, n, far } of seen) {
      const coarse = piece.near ? (far < 7 ? 0 : far < 15 ? 1 : 2) : (far < 18 ? 0 : 1);
      if (coarse !== bound) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.buffers.orders[coarse]!.buffer);
      bound = coarse;
      gl.uniform4f(land.set['piece'] ?? null, piece.x, piece.z, piece.space, 0);
      gl.vertexAttribPointer(rise, 2, gl.SHORT, false, 8, n * each * 8);
      gl.vertexAttribPointer(slope, 4, gl.BYTE, true, 8, n * each * 8 + 4);
      gl.drawElements(gl.TRIANGLES, this.buffers.orders[coarse]!.count, gl.UNSIGNED_SHORT, 0);
      this.triangles += this.buffers.orders[coarse]!.count / 3;
    }
    for (const a of [grid, rise, slope]) gl.disableVertexAttribArray(a);
  }

  private sky(view: View, moment: Moment, eyes: Eyes): void {
    const { gl } = this;
    const { sky } = this.programs;
    this.use(sky, view, moment);
    gl.uniform3f(sky.set['right'] ?? null, ...eyes.right);
    gl.uniform3f(sky.set['up'] ?? null, ...eyes.up);
    gl.uniform3f(sky.set['ahead'] ?? null, ...eyes.ahead);
    gl.depthFunc(gl.LEQUAL);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffers.corners);
    const corner = sky.at['corner']!;
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disableVertexAttribArray(corner);
  }

  private water(view: View, moment: Moment, eyes: Eyes): void {
    const { gl } = this;
    const { water } = this.programs;
    this.use(water, view, moment);
    gl.uniformMatrix4fv(water.set['view'] ?? null, false, eyes.matrix);
    gl.uniform3f(water.set['other'] ?? null, 0.36, 0.33, 0.22);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    const { spot, run, tint } = water.at as { spot: number; run: number; tint: number };
    for (const a of [spot, run, tint]) gl.enableVertexAttribArray(a);
    for (const line of this.buffers.waters) {
      gl.uniform1f(water.set['meets'] ?? null, line.joins ? this.waters.meets : 0);
      // The Alakananda comes in on her left.
      gl.uniform1f(water.set['side'] ?? null, -1);
      gl.bindBuffer(gl.ARRAY_BUFFER, line.buffer);
      gl.vertexAttribPointer(spot, 3, gl.FLOAT, false, 40, 0);
      gl.vertexAttribPointer(run, 4, gl.FLOAT, false, 40, 12);
      gl.vertexAttribPointer(tint, 3, gl.FLOAT, false, 40, 28);
      for (const c of line.chunks) {
        if (Math.hypot(c.x - view.eye[0], c.z - view.eye[2]) > moment.light.reach + 4) continue;
        gl.drawArrays(gl.TRIANGLE_STRIP, c.from, c.count);
        this.triangles += c.count - 2;
      }
    }
    for (const a of [spot, run, tint]) gl.disableVertexAttribArray(a);
    gl.depthMask(true);
  }
}

interface Eyes { matrix: Float32Array; right: Vec; up: Vec; ahead: Vec; sides: Vec[] }

/** From the land, seen from the eye, to the screen. Also the four sides of what is seen. */
function looking({ eye, at, fov }: View, shape: number): Eyes {
  const ahead = unit([at[0] - eye[0], at[1] - eye[1], at[2] - eye[2]]);
  const right = unit(cross(ahead, [0, 1, 0]));
  const up = cross(right, ahead);
  const f = 1 / Math.tan(fov / 2);
  const [near, far] = [0.06, 90];
  const [a, b] = [(far + near) / (near - far), (2 * far * near) / (near - far)];
  const [sx, sy] = [f / shape, f];
  const matrix = new Float32Array([
    right[0] * sx, up[0] * sy, -ahead[0] * a, ahead[0],
    right[1] * sx, up[1] * sy, -ahead[1] * a, ahead[1],
    right[2] * sx, up[2] * sy, -ahead[2] * a, ahead[2],
    0, 0, b, 0,
  ]);
  const side = (v: Vec, by: number): Vec => unit([ahead[0] + v[0] * by, ahead[1] + v[1] * by, ahead[2] + v[2] * by]);
  return {
    matrix, ahead,
    right: right.map((v) => v / sx) as Vec,
    up: up.map((v) => v / sy) as Vec,
    sides: [side(right, sx), side(right, -sx), side(up, sy), side(up, -sy)],
  };
}

/** Where a point of the land comes on the screen, from 0 to 1 across and down, and how much one km there takes of the picture's height. */
export function onScreen(view: View, shape: number, [x, y, z]: Vec): { x: number; y: number; each: number } | null {
  const m = looking(view, shape).matrix;
  const [dx, dy, dz] = [x - view.eye[0], y - view.eye[1], z - view.eye[2]];
  const w = m[3]! * dx + m[7]! * dy + m[11]! * dz;
  if (w < 0.1) return null;
  return {
    x: 0.5 + (m[0]! * dx + m[4]! * dy + m[8]! * dz) / w / 2,
    y: 0.5 - (m[1]! * dx + m[5]! * dy + m[9]! * dz) / w / 2,
    each: 1 / Math.tan(view.fov / 2) / w / 2,
  };
}

/** Points in one piece: its grid, and a skirt that hangs from its four edges and hides the cracks. */
const perPiece = (side: number) => side * side + side * 4;

function shapeOf(side: number): { grid: Uint8Array; orders: Uint16Array[] } {
  const grid: number[] = [];
  for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) grid.push(i, j);
  const edges = edgesOf(side);
  for (const edge of edges) for (const n of edge) grid.push(n % side, Math.floor(n / side));
  const orders = STEPS.map((by) => {
    const o: number[] = [];
    for (let j = 0; j + by < side; j += by) for (let i = 0; i + by < side; i += by) {
      const [a, b, c, d] = [j * side + i, j * side + i + by, (j + by) * side + i, (j + by) * side + i + by];
      o.push(a, c, b, b, c, d);
    }
    edges.forEach((edge, e) => {
      for (let k = 0; k + by < side; k += by) {
        const [a, b] = [edge[k]!, edge[k + by]!];
        const [c, d] = [side * side + e * side + k, side * side + e * side + k + by];
        o.push(a, c, b, b, c, d);
      }
    });
    return Uint16Array.from(o);
  });
  return { grid: Uint8Array.from(grid), orders };
}

const edgesOf = (side: number) => [
  (k: number) => k, (k: number) => (side - 1) * side + k, (k: number) => k * side, (k: number) => k * side + side - 1,
].map((of) => Array.from({ length: side }, (_, k) => of(k)));

/** Height in quarter metres, kind, and slope of every point of every piece, 8 bytes each. */
function cornersOf(land: Land): ArrayBuffer {
  const { side } = land;
  const each = perPiece(side);
  const data = new DataView(new ArrayBuffer(land.pieces.length * each * 8));
  const edges = edgesOf(side);
  land.pieces.forEach((p, k) => {
    const put = (n: number, from: number, drop: number) => {
      const [i, j] = [from % side, Math.floor(from / side)];
      const h = (a: number, b: number) => (a >= 0 && b >= 0 && a < side && b < side ? p.heights[b * side + a]! : land.at(p.x + a * p.space, p.z + b * p.space) || p.heights[from]!);
      const by = p.space * 2000;
      const v = unit([(h(i - 1, j) - h(i + 1, j)) / by, 1, (h(i, j - 1) - h(i, j + 1)) / by]);
      const o = (k * each + n) * 8;
      data.setInt16(o, Math.round((p.heights[from]! - drop) * 4), true);
      data.setInt16(o + 2, p.kinds[from] === 2 ? 1 : 0, true);
      data.setInt8(o + 7, p.kinds[from] === 1 ? 127 : 0);
      v.forEach((c, m) => { data.setInt8(o + 4 + m, Math.round(c * 127)); });
    };
    for (let n = 0; n < side * side; n++) put(n, n, 0);
    edges.forEach((edge, e) => { edge.forEach((from, m) => { put(side * side + e * side + m, from, p.near ? 90 : 300); }); });
  });
  return data.buffer;
}

/** Her colour on the way: grey-white from the ice, green in the gorges, a little earth below. The colours are ours. */
const WAY: readonly [number, Vec][] = [[0, [0.62, 0.66, 0.66]], [30, [0.42, 0.56, 0.54]], [120, [0.20, 0.44, 0.40]], [209, [0.17, 0.42, 0.36]], [213, [0.24, 0.38, 0.30]], [311, [0.25, 0.39, 0.33]]];
function colourOf(km: number): Vec {
  const after = Math.max(1, WAY.findIndex(([k]) => k >= km));
  const [[a, from], [b, to]] = [WAY[after - 1]!, WAY[after]!];
  const t = clamp((km - a) / (b - a));
  return [mix(from[0], to[0], t), mix(from[1], to[1], t), mix(from[2], to[2], t)];
}

/** A band of water along a line: x, y, z, along, across, quickness, width, and a colour for each corner. */
function ribbon(river: Line, wide: (km: number) => number, colour: (km: number) => Vec, lift: number) {
  // Eased a little, so that her banks are bends and not corners.
  const line = river.eased(0.04, 0.07);
  const out: number[] = [];
  const chunks: Water['chunks'] = [];
  const step = 0.08;
  const steps = Math.ceil(river.length / step);
  const PER = 60;
  for (let i = 0; i <= steps; i++) {
    const km = Math.min(i * step, river.length);
    const p = line.at(km);
    const w = wide(km);
    // Turn the band by the bend around it, not by the last little piece of line, or it would fold at sharp corners.
    const [a, b] = [line.at(km - w * 0.9 - 0.05), line.at(km + w * 0.9 + 0.05)];
    const n = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    const [px, pz] = [-(b.z - a.z) / n, (b.x - a.x) / n];
    const fall = Math.abs(p.h - LAKE) < 0.5 ? -1 : clamp((line.at(km - 0.6).h - line.at(km + 0.6).h) / 1.2 / 45);
    const c = colour(km);
    // Across is -1 on her right bank and 1 on her left.
    for (const s of [-1, 1]) out.push(p.x - px * s * w * 0.75, (p.h + lift) / 1000, p.z - pz * s * w * 0.75, km, s, fall, w, ...c);
    if (i % PER === 0 && i < steps) chunks.push({ from: i * 2, count: 0, x: p.x, z: p.z });
  }
  chunks.forEach((c) => { c.count = Math.min(PER * 2 + 2, out.length / 10 - c.from); });
  return { data: Float32Array.from(out), chunks };
}
