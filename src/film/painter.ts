import { mix } from './numbers.ts';
import { dice, fbm, noise, type P } from './brush.ts';
import { HERE, mesh, Program, rgb, ribbon, texture, type At, type Mesh, type Picture, type Rgb } from './gl.ts';
import { grain, paintPlate, PLATES, type PlateName } from './plates.ts';
import * as S from './shaders.ts';

type Path = readonly (readonly [number, number, number])[];
/** How the eye falls: how far, how steeply it looks down, how long the stars are drawn out, and how far it has moved aside. */
export interface Fall { fallen: number; tilt: number; streak: number; time: number; aside: number }
/** How one picture becomes the next: her ripples break it up and settle as the other; the eye goes up or down; or a thing at one place opens, and is another thing at another place. She can carry the eye `along` her bank, something near can `pass`, and the `sun` can go round over the same ground. */
export type Becomes = 'ripples' | 'up' | 'down' | 'along' | 'pass' | 'sun' | readonly [number, number, number, number];
const LENS = 520;
const NOFOG: readonly [Rgb, number] = [[0, 0, 0], 0];
const BLACK: Rgb = [0, 0, 0];

/** Eight points, evenly along any path, so that one path can turn into another. */
function eight(path: Path): Path {
  const out: [number, number, number][] = [];
  for (let i = 0; i < 8; i++) {
    const t = (i / 7) * (path.length - 1), k = Math.min(path.length - 2, Math.floor(t)), a = path[k]!, b = path[k + 1]!, f = t - k;
    const z = path[Math.max(0, k - 1)]!, d = path[Math.min(path.length - 1, k + 2)]!;
    const at = (j: 0 | 1 | 2) => 0.5 * (2 * a[j] + (b[j] - z[j]) * f + (2 * z[j] - 5 * a[j] + 4 * b[j] - d[j]) * f * f + (3 * a[j] - z[j] - 3 * b[j] + d[j]) * f * f * f);
    out.push([at(0), at(1), Math.max(0.2, at(2))]);
  }
  return out;
}
export const path = (...points: Path): Path => eight(points);
export const between = (a: Path, b: Path, t: number): Path => a.map((p, i) => [mix(p[0], b[i]![0], t), mix(p[1], b[i]![1], t), mix(p[2], b[i]![2], t)] as const);

/** Draws the parts of the picture with the graphics card. It knows nothing of the story: `shots.ts` tells it what stands where. */
export class Painter {
  readonly gl: WebGLRenderingContext;
  /** Half the width of the picture, in the units of the drawings. */
  wide = 195;
  private sharp = 1;
  private readonly p;
  private readonly m;
  private readonly plates = new Map<PlateName, Picture>();
  private readonly paper: WebGLTexture;
  private paintedFor = 0;
  private sharpest = 1;
  private readonly kept: ({ texture: WebGLTexture; width: number; height: number } | undefined)[] = [];
  triangles = 0;
  /** The camera: how far the whole drawing is moved, and how much larger it is seen around the middle. Skies stay where they are. */
  camera = { x: 0, y: 0, size: 1 };

  constructor(readonly canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('No WebGL');
    this.gl = gl;
    const make = (s: { v: string; f: string; inputs: readonly (readonly [string, number])[] }) => new Program(gl, s.v, s.f, s.inputs);
    this.p = {
      flat: make(S.FLAT), sky: make(S.SKY), plate: make(S.PLATE), glow: make(S.GLOW), stroke: make(S.STROKE), rush: make(S.RUSH), her: make(S.HER),
      hair: make(S.HAIR), coil: make(S.COIL), cave: make(S.CAVE), ice: make(S.ICE), ground: make(S.GROUND), water: make(S.WATER), ripple: make(S.RIPPLE), spray: make(S.SPRAY), paper: make(S.PAPER), afloat: make(S.AFLOAT), becomes: make(S.BECOMES),
    };
    this.m = this.meshes();
    this.paper = texture(gl, grain(), true);
    gl.enable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
  }

  private meshes() {
    const { gl } = this, r = dice(9);
    const threads = (n: number, steps: number) => {
      const out: number[] = [];
      for (let i = 0; i < n; i++) { const a = [r.next() * 2 - 1, r.next(), r.next(), r.next()]; ribbon(out, steps + 1, (k) => [...a, k / steps]); }
      return mesh(gl, out, 6);
    };
    const hair: number[] = [];
    // Broad locks first, fine ones over them, mixed so that a slow phone can leave some out.
    for (const [n, fine] of [[1400, 0], [560, 1]] as const) for (let i = 0; i < n; i++) {
      const a = [r.next(), r.next() * 6.2832, 0.4 + r.next() * 0.6, r.next(), r.next(), fine];
      ribbon(hair, 25, (k) => [...a, k / 24]);
    }
    const stars: number[] = [], stream: number[] = [];
    for (let i = 0; i < 2600; i++) {
      const a = r.next() * 6.2832, far = 3.2 + 60 * r.next() ** 1.7, one = [Math.cos(a) * far, r.next() * 150, Math.sin(a) * far, r.next() ** 2.2];
      ribbon(stars, 2, (k) => [...one, k]);
    }
    for (let i = 0; i < 260; i++) { const one = [r.next(), r.next(), r.next(), r.next()]; ribbon(stream, 41, (k) => [...one, k / 40]); }
    const cave: number[] = [];
    for (let i = 0; i <= 120; i++) cave.push((i / 120) * 6.2832, 0, (i / 120) * 6.2832, 1);
    const ice: number[] = [];
    for (let i = 0; i < 64; i++) {
      const a = -Math.PI * (0.08 + 0.84 * ((i + r.next() * 0.8) / 64)), w = r.in(1.6, 4.6), x = r.in(-3, 3), l = r.in(10, 62) * (0.35 - Math.sin(a) * 0.75), s = r.next();
      ice.push(a, x - w, l, s, 0, a, x + w, l, s, 0, a, x, l, s, 1);
    }
    const marks = (n: number, along: boolean, across: number) => {
      const out: number[] = [];
      for (let i = 0; i < n; i++) { const a = [(r.next() * 2 - 1) * across, r.next(), 0.15 + r.next() * 0.8, r.next()]; ribbon(out, along ? 4 : 3, (k) => [...a, k / (along ? 3 : 2)]); }
      return mesh(gl, out, 6);
    };
    const ripple: number[] = [];
    for (let j = 23; j >= 0; j--) ribbon(ripple, 121, (k) => [k / 60 - 1, j]);
    const water: number[] = [];
    for (let k = 0; k <= 120; k++) water.push(k / 60 - 1, 0, k / 60 - 1, 1);
    const spray: number[] = [];
    for (let i = 0; i < 260; i++) spray.push(r.next() * 2 - 1, r.next(), r.next(), r.next());
    return {
      box: mesh(gl, [0, 0, 1, 0, 0, 1, 1, 1], 2, true),
      full: mesh(gl, [-1, -1, 1, -1, -1, 1, 1, 1], 2, true),
      her: threads(200, 48), coil: threads(90, 190), hair: mesh(gl, hair, 8), stars: mesh(gl, stars, 6), stream: mesh(gl, stream, 6), cave: mesh(gl, cave, 2, true), ice: mesh(gl, ice, 5),
      flow: marks(420, true, 1), cracks: marks(520, false, 1), ripple: mesh(gl, ripple, 3), water: mesh(gl, water, 2, true), spray: mesh(gl, spray, 4),
      slopes: [3, 8, 13].map((seed) => this.slope(seed)),
    };
  }

  /** One spur of the valley's side: a dark shape, and the brushed lines on it. Drawn to the right; the left is its mirror. */
  private slope(seed: number): { shape: Mesh; lines: Mesh } {
    const { gl } = this, r = dice(seed), top: P[] = [], shape: number[] = [], lines: number[] = [];
    const low = rgb('#7a463c'), high = rgb('#3a2036');
    const height = (x: number) => -(980 * (1 - Math.exp(-x / 1250)) + fbm(x * 0.006, seed) * 190 * Math.min(1, x / 160) + noise(x * 0.03, seed) * 22 * Math.min(1, x / 60));
    for (let i = 0; i <= 170; i++) { const x = 9000 * (i / 170) ** 2; top.push([x, height(x)]); }
    // Its foot runs out softly into the ground.
    for (const [x, y] of top) shape.push(x, y, ...high, 1, x, 0, ...low, 1);
    shape.push(9000, 0, ...low, 1, 0, 0, ...low, 1);
    for (const [x] of top) shape.push(x, 0, ...low, 1, x + 20, 46, ...low, 0);
    const line = (p: readonly P[], colour: Rgb, w: number, a: number) => {
      ribbon(lines, p.length, (i) => { const b = p[Math.min(i + 1, p.length - 1)]!, z = p[Math.max(0, i - 1)]!; return [...p[i]!, b[0] - z[0], b[1] - z[1], w * Math.sin(((i + 0.4) / p.length) * Math.PI), ...colour, a]; });
    };
    const lit = rgb('#dc9468'), dark = rgb('#2a1428');
    for (let i = 0; i < 260; i++) {
      const x = r.next() ** 1.2 * 1500, y = height(x);
      let a = x, b = y + 2 + r.next() ** 1.5 * Math.max(0, -y) * 0.8;
      const q: P[] = [[a, b]];
      for (let j = 0; j < 5 && b < 4; j++) { a -= r.in(2, 15); b += r.in(8, 24); q.push([Math.max(a, 0), Math.min(b, 8)]); }
      if (q.length > 2) line(q, r.next() < 0.42 ? lit : dark, r.in(1, 3.6), r.in(0.2, 0.6));
    }
    line(top.slice(0, 120), rgb('#f0b080'), 2.4, 0.7);
    return { shape: mesh(gl, shape, 6, true), lines: mesh(gl, lines, 10) };
  }

  resize(width: number, height: number, sharpest: number): void {
    const { gl, canvas } = this;
    canvas.width = Math.max(1, Math.round(width));
    canvas.height = Math.max(1, Math.round(height));
    gl.viewport(0, 0, canvas.width, canvas.height);
    // A tall picture shows at least what the drawings show, 390 units across.
    const tall = Math.max(844, (390 * canvas.height) / canvas.width);
    this.high = tall / 2;
    this.wide = (this.high * canvas.width) / canvas.height;
    this.sharp = canvas.height / tall;
    this.sharpest = Math.max(0.5, sharpest / tall);
    if (Math.abs(this.wide - this.paintedFor) > 2) {
      for (const [name, picture] of this.plates) if (PLATES[name]!.box.length > 0 || this.sharpest > 2.2) { gl.deleteTexture(picture.texture); this.plates.delete(name); }
      this.paintedFor = this.wide;
    }
  }
  private high = 422;

  /** Paints one plate that is not painted yet. Says whether there was one. */
  ready(names: readonly PlateName[]): boolean {
    const name = names.find((n) => PLATES[n] && !this.plates.has(n));
    if (!name) return false;
    this.plate_(name);
    this.late--;
    return true;
  }
  /** How many drawings had to be painted in the middle of a picture, and how much room all of them take now, in megabytes. */
  late = 0;
  get room(): number { let n = 0; for (const x of this.plates.values()) n += x.room; return n / 1e6; }
  /** Lets go of every drawing but these. */
  letGo(names: readonly PlateName[]): void {
    const near = new Set(names);
    for (const [name, x] of this.plates) if (!near.has(name)) { this.gl.deleteTexture(x.texture); this.plates.delete(name); }
  }
  private plate_(name: PlateName): Picture {
    let found = this.plates.get(name);
    if (!found) {
      const { canvas, box } = paintPlate(name, this.wide, this.sharpest);
      found = { texture: texture(this.gl, canvas), x: box[0], y: box[1], w: box[2], h: box[3], room: canvas.width * canvas.height * 4 };
      this.late++;
      this.plates.set(name, found);
    }
    return found;
  }

  private start(program: Program, m: Mesh, at: At = HERE): Program {
    this.triangles += m.strip ? m.count - 2 : m.count / 3;
    return program.use(m)
      .set('uView', this.wide, this.high, this.sharp).set('uCamera', this.camera.x, this.camera.y, this.camera.size).place(at);
  }

  begin(): void {
    const { gl } = this;
    this.camera = { x: 0, y: 0, size: 1 };
    this.triangles = 0;
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  sky(colours: readonly Rgb[], stops: readonly [number, number, number]): void {
    const all = new Float32Array(15);
    colours.forEach((c, i) => { all.set(c, i * 3); });
    this.p.sky.use(this.m.full).set('uStops', ...stops).setAll('uColour[0]', all).draw(this.m.full);
  }
  plate(name: PlateName, at: At, o: { alpha?: number; add?: boolean; fog?: readonly [Rgb, number]; show?: readonly [number, number, number]; part?: readonly [number, number]; size?: number; slice?: readonly [number, number, number?] } = {}): void {
    const alpha = o.alpha ?? 1;
    if (alpha <= 0.003 || this.cast?.(name, at, o)) return;
    const t = this.plate_(name), { gl } = this, [fog, much] = o.fog ?? NOFOG;
    gl.bindTexture(gl.TEXTURE_2D, t.texture);
    const program = this.start(this.p.plate, this.m.box, at);
    // One figure of several on the same plate stands on its feet, in the middle of its own place.
    if (o.part) { const [i, n] = o.part, tall = o.size ?? 100; const broad = (tall * t.w) / n / t.h; program.set('uBox', -broad / 2, -tall * 0.975, broad, tall).set('uCut', i / n + 0.002, 0, 1 / n - 0.004, 1); }
    else if (o.slice) { const [i, n, over = 0.6] = o.slice, more = i < n - 1 ? over : 0; program.set('uBox', t.x + (i * t.w) / n, t.y, t.w / n + more, t.h).set('uCut', i / n, 0, 1 / n + more / t.w, 1); }
    else program.set('uBox', t.x, t.y, t.w, t.h).set('uCut', 0, 0, 1, 1);
    program.set('uFog', ...fog, much).set('uAlpha', alpha, o.add ? 0 : 1).set('uShow', ...(o.show ?? [0.5, 0.5, 99])).draw(this.m.box);
  }
  glow(x: number, y: number, size: number, colour: string, alpha: number, tall = 1, at: At = HERE, core = 1): void {
    if (alpha <= 0.003) return;
    this.start(this.p.glow, this.m.box, at).set('uBox', x, y, size, size * tall).set('uColour', ...rgb(colour), alpha).set('uCore', core).draw(this.m.box);
  }
  /** The sky she falls through, seen in depth, and she herself in it. */
  rush(which: 'stars' | 'stream', o: Fall & { alpha: number; axis?: readonly [number, number, number]; part?: number }): void {
    if (o.alpha <= 0.003) return;
    const m = this.m[which], [x, z, wide] = o.axis ?? [0, 0, 0];
    this.start(this.p.rush, m).set('uFall', o.fallen, o.tilt, o.streak, o.time).set('uAxis', x, z, wide, which === 'stream' ? 1 : 0).set('uEye', o.aside, LENS, o.alpha, this.middle).draw(m, o.part ?? 1);
  }
  get middle(): number { return this.high * 0.94; }
  /** Where a point of that depth stands in the picture: its place, how large one unit is there, and how far off. Not seen when `far` is small. */
  point(o: Fall, x: number, y: number, z: number): { x: number; y: number; size: number; far: number } {
    const c = Math.cos(o.tilt), s = Math.sin(o.tilt), far = z * c - y * s, size = LENS / Math.max(far, 0.05);
    return { x: 195 + (x - o.aside) * size, y: this.middle - (y * c + z * s) * size, size, far };
  }
  /** A ring of light. */
  ring(x: number, y: number, r: number, w: number, colour: string, alpha: number): void {
    if (alpha <= 0.003) return;
    const c = rgb(colour), out: number[] = [];
    for (let i = 0; i <= 40; i++) { const a = (i / 40) * 6.2832, [u, v] = [Math.cos(a), Math.sin(a)]; out.push(x + u * (r - w), y + v * (r - w), ...c, 0, x + u * r, y + v * r, ...c, alpha); }
    this.light(out);
  }
  /** Like `strip`, but it adds light instead of laying on paint. */
  light(points: readonly number[], alpha = 1): void {
    const { gl } = this;
    gl.blendFunc(gl.ONE, gl.ONE);
    this.strip('light', points, alpha);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  her(way: Path, o: { time: number; alpha: number; curl?: number; part?: number; come?: number; whole?: boolean; width?: number; at?: At }): void {
    if (o.alpha <= 0.003 || (o.come ?? 1) <= 0) return;
    const all = new Float32Array(24);
    way.forEach((p, i) => { all.set(p, i * 3); });
    this.start(this.p.her, this.m.her, o.at).setAll('uPath[0]', all).set('uHow', o.time, o.curl ?? 14, o.alpha, o.width ?? 0.8).set('uShow', o.come ?? 1, o.whole ? 1 : 0).draw(this.m.her, o.part ?? 1);
  }

  /** `size` is how wide the way through stands open: 0 is shut. */
  cave(x: number, y: number, size: number, ice: number, colour: Rgb, alpha: number): void {
    if (alpha <= 0.003) return;
    this.start(this.p.cave, this.m.cave).set('uMouth', x, y, size, ice).set('uColour', ...colour, alpha).draw(this.m.cave);
  }
  hair(x: number, y: number, size: number, o: { ice: number; going: number; twist: number; turn: number; straight: number; alpha: number; floor: number; part: number; warm?: readonly [Rgb, number] }): void {
    if (o.alpha <= 0.003) return;
    const [warm, much] = o.warm ?? NOFOG;
    this.start(this.p.hair, this.m.hair).set('uWarm', ...warm, much).set('uMouth', x, y, size, o.straight).set('uField', o.going, o.twist, o.turn, o.straight).set('uLook', o.ice, o.alpha, o.floor).draw(this.m.hair, o.part);
  }
  coil(x: number, y: number, o: { twist: number; turn: number; spread: number; straight: number; from: number; to: number; alpha: number; time: number }): void {
    if (o.alpha <= 0.003) return;
    this.start(this.p.coil, this.m.coil).set('uMiddle', x, y).set('uCoil', o.twist, o.turn, o.spread, o.straight).set('uLook', o.from, o.to, o.alpha, o.time).draw(this.m.coil);
  }
  icicles(x: number, y: number, size: number, alpha: number): void {
    if (alpha <= 0.003) return;
    this.start(this.p.ice, this.m.ice).set('uMouth', x, y, size, 1).set('uAlpha', alpha).draw(this.m.ice);
  }

  /** Any simple shape in plain colours, given as a strip of points: x, y, red, green, blue, strength. */
  strip(name: string, points: readonly number[], alpha = 1): void {
    const { gl } = this;
    let m = this.changing.get(name);
    if (!m) { m = { buffer: gl.createBuffer(), count: 0, strip: true }; this.changing.set(name, m); }
    gl.bindBuffer(gl.ARRAY_BUFFER, m.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.DYNAMIC_DRAW);
    m.count = points.length / 6;
    this.start(this.p.flat, m).set('uFog', ...BLACK, 0).set('uAlpha', alpha).draw(m);
  }
  /** The same, from numbers that are ready, and set in its place: a figure that is made anew for each picture. With `keep` it is kept under that name, to be shown again. */
  shape(points: Float32Array, at: At, alpha = 1, keep = ''): void {
    const { gl } = this;
    let m = keep ? undefined : this.changing.get('shape');
    if (!m) { m = { buffer: gl.createBuffer(), count: 0, strip: true }; if (keep) this.extras.set(keep, m); else this.changing.set('shape', m); }
    gl.bindBuffer(gl.ARRAY_BUFFER, m.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, points, keep ? gl.STATIC_DRAW : gl.DYNAMIC_DRAW);
    m.count = points.length / 6;
    if (!keep) this.start(this.p.flat, m, at).set('uFog', ...BLACK, 0).set('uAlpha', alpha).draw(m);
  }
  /** Shows a figure that was kept, with all its parts. Says whether there is one. */
  again(name: string, at: At, alpha: number, fog: readonly [Rgb, number] = NOFOG): boolean {
    if (!this.extras.has(`${name} 0`)) { if (this.extras.size > 700) { for (const m of this.extras.values()) this.gl.deleteBuffer(m.buffer); this.extras.clear(); } return false; }
    for (let i = 0, m; (m = this.extras.get(`${name} ${i}`)); i++) this.start(this.p.flat, m, at).set('uFog', ...fog[0], fog[1]).set('uAlpha', alpha).draw(m);
    return true;
  }
  private readonly extras = new Map<string, Mesh>();
  /** The light that falls on people in this scene, and the time by which they breathe. */
  lit = { x: 195, y: 150, colour: '#ffe0b0', much: 0.9 };
  time = 0;
  /** Those drawings that are people who can bend: shown by whoever plays them. */
  cast: ((name: string, at: At, o: { alpha?: number; fog?: readonly [Rgb, number]; part?: readonly [number, number]; size?: number }) => boolean) | null = null;
  private readonly changing = new Map<string, Mesh>();

  marks(kind: 'flow' | 'cracks', o: { x: number; y: number; eye: number; half: number; gone: number; far: number; near: number; dark: Rgb; light: Rgb; alpha: number; add?: boolean }): void {
    if (o.alpha <= 0.003) return;
    const m = this.m[kind];
    this.start(this.p.ground, m).set('uEye', o.x, o.y, o.eye, o.half).set('uRun', o.gone % (o.far - o.near), o.far, o.near, kind === 'flow' ? 1 : 0).set('uDark', ...o.dark).set('uLight', ...o.light).set('uAlpha', o.alpha, o.add ? 0 : 1).draw(m);
  }
  spur(which: number, at: At, fog: Rgb, much: number, alpha: number): void {
    const s = this.m.slopes[which % this.m.slopes.length]!;
    this.start(this.p.flat, s.shape, at).set('uFog', ...fog, much).set('uAlpha', alpha).draw(s.shape);
    this.start(this.p.stroke, s.lines, at).set('uFog', ...fog, much).set('uAlpha', alpha * (1 - much * 0.5), 1).draw(s.lines);
  }
  wave(time: number, high: number, crest: number, going: number): void {
    const { gl } = this, set = (p: Program) => p.set('uWave', time, high, crest, going);
    set(this.start(this.p.water, this.m.water)).draw(this.m.water);
    set(this.start(this.p.ripple, this.m.ripple)).draw(this.m.ripple);
    set(this.start(this.p.spray, this.m.spray));
    gl.drawArrays(gl.POINTS, 0, this.m.spray.count);
  }
  /** From here on only what lies between these two upright lines is drawn, until `clip()` frees it again. */
  clip(from?: number, to?: number): void {
    const { gl, canvas } = this;
    if (from === undefined || to === undefined) { gl.disable(gl.SCISSOR_TEST); return; }
    const pixel = (x: number) => Math.round(Math.min(1, Math.max(0, (x - 195 + this.wide) / (2 * this.wide))) * canvas.width);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(pixel(from), 0, Math.max(0, pixel(to) - pixel(from)), canvas.height);
  }
  /** From here on nothing is drawn above this level, until `clip()` frees it again. */
  under(y: number): void {
    const { gl, canvas } = this;
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, 0, canvas.width, Math.round(Math.min(1, Math.max(0, 1 - y / (2 * this.high))) * canvas.height));
  }
  /** From here on nothing is drawn below this level of the drawing, as seen by the camera, until `clip()` frees it again: whoever stands in water. */
  over(y: number): void {
    const { gl, canvas, camera } = this, down = (y - 422) * camera.size + 422 + camera.y, from = Math.round(Math.min(1, Math.max(0, 1 - down / (2 * this.high))) * canvas.height);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, from, canvas.width, canvas.height - from);
  }
  /** The other half of `over`: nothing is drawn above this level of the drawing. */
  below(y: number): void { this.under((y - 422) * this.camera.size + 422 + this.camera.y); }
  /** Goes near to one point of the drawing, until it stands in the middle of the picture. */
  near(x: number, y: number, size: number, much = 1): void { this.camera = { x: (195 - x) * size * much, y: (422 - y) * size * much, size }; }
  /** A line through some points, as wide as asked. */
  line(points: readonly (readonly [number, number])[], width: number, colour: string, alpha = 1, add = false): void {
    if (alpha <= 0.003) return;
    const c = rgb(colour), out: number[] = [];
    points.forEach(([x, y], i) => {
      const a = points[Math.max(0, i - 1)]!, b = points[Math.min(points.length - 1, i + 1)]!, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = width / 2 / l;
      const [ox, oy] = [-(b[1] - a[1]) * n, (b[0] - a[0]) * n];
      out.push(x + ox, y + oy, ...c, 1, x - ox, y - oy, ...c, 1);
    });
    if (add) this.light(out, alpha); else this.strip('line', out, alpha);
  }
  /** A filled oval. */
  oval(x: number, y: number, rx: number, ry: number, colour: Rgb, alpha = 1): void {
    const out: number[] = [];
    for (let i = 0; i <= 24; i++) { const u = -Math.cos((i / 24) * Math.PI), h = Math.sqrt(1 - u * u) * ry; out.push(x + u * rx, y - h, ...colour, 1, x + u * rx, y + h, ...colour, 1); }
    this.strip('oval', out, alpha);
  }
  veil(colour: Rgb, alpha: number): void {
    if (alpha <= 0.003) return;
    const w = this.wide + 5, c = [...colour, 1];
    this.strip('veil', [195 - w, -900, ...c, 195 + w, -900, ...c, 195 - w, 1900, ...c, 195 + w, 1900, ...c], alpha);
  }
  /** Keeps the picture as it is now, in one of two places, so that it can be drawn again: mirrored in her, or as it becomes another. */
  keep(place: 0 | 1 = 0): void {
    const { gl, canvas: { width, height } } = this, old = this.kept[place], same = old?.width === width && old.height === height;
    const made = same ? old.texture : gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, made);
    if (same) { gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, 0, width, height); return; }
    if (old) gl.deleteTexture(old.texture);
    gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGB, 0, 0, width, height, 0);
    for (const [what, how] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, what, how);
    this.kept[place] = { texture: made, width, height };
  }
  /** The eye lies in her: what has been drawn stands over her surface at `level` and is mirrored in her. `heaves` while she rises or falls, `under` when she is over the eye, `rides`: how much the eye moves with her. */
  afloat(level: number, time: number, heaves = 0, under = 0, rides = 1): void {
    this.keep();
    this.p.afloat.use(this.m.full).set('uView', this.wide, this.high, this.sharp).set('uHer', level, time, heaves, under).set('uRides', rides).draw(this.m.full);
  }
  /** What is drawn from here on is another picture, and `becomes` then shows how the one turns into the other. */
  next(): void { this.keep(1); }
  becomes(how: Becomes, t: number, time: number): void {
    const { gl } = this, thing = typeof how === 'object' ? how : [0, 0, 0, 0] as const;
    this.keep();
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.kept[0]!.texture);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.kept[1]!.texture);
    this.p.becomes.use(this.m.full).whole('uNext', 1).set('uView', this.wide, this.high, this.sharp).set('uHow', typeof how === 'object' ? 1 : { ripples: 0, up: 2, down: 2, along: 3, pass: 4, sun: 5 }[how], t, time, how === 'down' ? -1 : 1).set('uFrom', ...thing).draw(this.m.full);
  }
  /** Lays the kept picture over this one, as thickly as asked. */
  lay(alpha: number): void {
    const { gl } = this;
    if (!this.kept[0] || alpha <= 0.003) return;
    gl.bindTexture(gl.TEXTURE_2D, this.kept[0].texture);
    this.camera = { x: 0, y: 0, size: 1 };
    this.start(this.p.plate, this.m.box, HERE).set('uBox', 195 - this.wide, 0, 2 * this.wide, 2 * this.high).set('uCut', 0, 1, 1, -1)
      .set('uFog', ...BLACK, 0).set('uAlpha', alpha, 1).set('uShow', 0.5, 0.5, 99).draw(this.m.box);
  }
  finish(rim: number, much: number): void {
    const { gl } = this;
    gl.blendFunc(gl.DST_COLOR, gl.SRC_COLOR);
    gl.bindTexture(gl.TEXTURE_2D, this.paper);
    this.p.paper.use(this.m.full).set('uView', this.wide, this.high, this.sharp).set('uPaper', much * 1.9, rim, 256 * Math.max(0.6, this.sharp * 0.6)).draw(this.m.full);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
}
