import { ease } from './brush.ts';
import { blend, rgb, type At, type Rgb } from './gl.ts';
import { mix } from './numbers.ts';
import type { Painter } from './painter.ts';

/**
 * People who can bend. One jointed figure, seen from the side: hips, knees, back, neck, shoulders, elbows, hands.
 * It is not a drawing that is kept, but a shape that is made anew for each picture from a pose, so the film's second moves it, forwards and back.
 * It faces right, its feet at 0,0, a grown person about 200 units tall. It is dark, and where its outline is turned to the light it has a bright edge.
 */
type Q = readonly [number, number];
export interface Pose {
  /** The hips, how the lower back leans forward (in radians), and how much further the upper back is bent. */
  hip?: Q; lean?: number; curl?: number;
  /** The head: forward and down is more than 0. */
  head?: number;
  /** The hands, the near one and the far one. Left out, they hang. */
  near?: Q; far?: Q;
  /** The ankles, and the knees where they do not simply follow. */
  foot?: Q; foot2?: Q; knee?: Q; knee2?: Q;
  /** How open the hands are: 0 is a fist, 1 is spread. */
  open?: number;
  /** The brows: -1 in pain, 1 raised. */
  brow?: number;
}
export interface Look {
  skin?: string; hair?: string; cloth?: string; hem?: string; /** What lies over the shoulder or covers the upper body. */ over?: string;
  dress?: 'dhoti' | 'sari' | 'robe'; /** The upper body: bare with a band of cloth, or covered. */ top?: 'bare' | 'band' | 'covered';
  style?: 'short' | 'long' | 'loose' | 'bun' | 'knot' | 'veil' | 'shaven' | 'turban' | 'crown' | 'tuft' | 'locks' | 'curls';
  beard?: 'short' | 'long'; grey?: boolean; gold?: boolean; child?: boolean; /** Broader or thinner than most. */ girth?: number; mark?: string; /** A demon's horns, and the club in his near hand. */ horns?: boolean; club?: boolean; /** The outer cloth of a monk, from one shoulder down over the body. */ drape?: boolean;
}
export interface Lit { x: number; y: number; colour: string; much?: number }
/** What a pose comes to: every joint in its place, and where that is in the picture. */
export interface Joints { hip: Q; waist: Q; chest: Q; neck: Q; head: Q; top: Q; near: Q; far: Q; elbow: Q; elbow2: Q; shoulder: Q; shoulder2: Q; knee: Q; knee2: Q; foot: Q; foot2: Q; tilt: number; lean: number }

const THIGH = 50, SHIN = 48, UPPER = 35, FORE = 33;
const go = (a: Q, angle: number, far: number): Q => [a[0] + Math.sin(angle) * far, a[1] - Math.cos(angle) * far];
const half = (a: Q, b: Q, t: number): Q => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
/** The joint between two bones, when both ends are known. `side` says to which side it bends. */
function bend(a: Q, b: Q, l1: number, l2: number, side: number): Q {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(l1 + l2 - 0.1, Math.max(Math.abs(l1 - l2) + 0.1, Math.hypot(dx, dy))), u = Math.hypot(dx, dy) || 1, along = (l1 * l1 - l2 * l2 + d * d) / (2 * d), off = Math.sqrt(Math.max(0, l1 * l1 - along * along)) * side;
  return [a[0] + (dx / u) * along + (dy / u) * off, a[1] + (dy / u) * along - (dx / u) * off];
}
const reach = (a: Q, b: Q, most: number): Q => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return d <= most ? b : [a[0] + ((b[0] - a[0]) * most) / d, a[1] + ((b[1] - a[1]) * most) / d]; };

type Whole = Required<Omit<Pose, 'near' | 'far'>> & { near: Q; far: Q };
const spine = (hip: Q, lean: number, curl: number): [Q, Q, Q, Q, Q] => { const a = go(hip, lean * 0.8, 22), b = go(a, lean + curl * 0.4, 22), c = go(b, lean + curl, 20); return [a, b, c, go(b, lean + curl - 0.35, 11), go(b, lean + curl + 0.35, 12)]; };
/** A pose with everything in it that was left out. */
export function whole(p: Pose): Whole {
  const hip = p.hip ?? [0, -102], lean = p.lean ?? 0.02, curl = p.curl ?? 0.08, foot = p.foot ?? [5, -5], foot2 = p.foot2 ?? [-7, -5], [, , , s, s2] = spine(hip, lean, curl);
  return { hip, lean, curl, head: p.head ?? 0.06, near: p.near ?? [s[0] + 3, s[1] + 64], far: p.far ?? [s2[0] + 5, s2[1] + 62], foot, foot2, knee: p.knee ?? bend(hip, foot, THIGH, SHIN, 1), knee2: p.knee2 ?? bend(hip, foot2, THIGH, SHIN, 1), open: p.open ?? 0.35, brow: p.brow ?? 0 };
}
/** From one pose to another. */
export function towards(a: Pose, b: Pose, t: number): Pose {
  if (t <= 0) return a;
  if (t >= 1) return b;
  const x = whole(a), y = whole(b), n = (k: 'lean' | 'curl' | 'head' | 'open' | 'brow') => mix(x[k], y[k], t), q = (k: 'hip' | 'near' | 'far' | 'foot' | 'foot2' | 'knee' | 'knee2') => half(x[k], y[k], t);
  return { hip: q('hip'), lean: n('lean'), curl: n('curl'), head: n('head'), near: q('near'), far: q('far'), foot: q('foot'), foot2: q('foot2'), knee: q('knee'), knee2: q('knee2'), open: n('open'), brow: n('brow') };
}
/** A part that is played: at each second a pose, and between two of them the way from one to the other. The same pose twice is a stillness. */
export function play(part: readonly (readonly [number, Pose])[], s: number): Pose {
  const k = part.findIndex(([at]) => at > s);
  if (k === 0) return part[0]![1];
  if (k < 0) return part.at(-1)![1];
  const [a, b] = [part[k - 1]!, part[k]!];
  return towards(a[1], b[1], ease(a[0], b[0], s));
}
/** Walking: `way` is how far it has gone, `much` how long the steps are. */
export function walks(way: number, much = 1, from: Pose = {}): Pose {
  const w = way / (34 * Math.max(0.3, much)), step = (u: number): Q => { const q = ((u % 1) + 1) % 1, on = q < 0.58; return on ? [mix(24, -24, q / 0.58) * much, -5] : [mix(-24, 24, (q - 0.58) / 0.42) * much, -5 - Math.sin(((q - 0.58) / 0.42) * Math.PI) * 11 * much]; }, base = whole(from), sway = Math.sin(w * Math.PI) * 15 * much;
  const foot = step(w / 2), foot2 = step(w / 2 + 0.5), hip: Q = [base.hip[0], base.hip[1] + 3 * much - Math.abs(Math.sin(w * Math.PI)) * 3 * much];
  return { ...from, hip, foot, foot2, knee: bend(hip, foot, THIGH, SHIN, 1), knee2: bend(hip, foot2, THIGH, SHIN, 1), lean: base.lean + 0.05 * much, near: from.near ?? [base.near[0] - sway, base.near[1]], far: from.far ?? [base.far[0] + sway, base.far[1]] };
}

/** Poses that many stories need. */
export const STAND: Pose = {}, PRAY: Pose = { near: [25, -134], far: [27, -134], head: 0.28, curl: 0.14, open: 0.1 },
  BOW: Pose = { lean: 0.42, curl: 0.4, head: 0.35, near: [52, -116], far: [54, -116], hip: [-9, -100] },
  KNEEL: Pose = { hip: [-4, -52], knee: [10, -7], foot: [-38, -5], knee2: [2, -7], foot2: [-46, -5], lean: 0.05, near: [20, -64], far: [24, -66] },
  HEELS: Pose = { hip: [-16, -28], knee: [32, -8], foot: [-18, -5], knee2: [26, -8], foot2: [-24, -5], lean: 0.1, curl: 0.16, near: [24, -34], far: [30, -34], head: 0.2 },
  SIT: Pose = { hip: [-6, -14], knee: [38, -11], foot: [2, -6], knee2: [30, -9], foot2: [14, -6], lean: 0.02, curl: 0.06, near: [28, -24], far: [34, -25] },
  FALLEN: Pose = { hip: [-26, -30], knee: [14, -7], foot: [-36, -5], knee2: [6, -7], foot2: [-44, -5], lean: 1.34, curl: 0.5, head: -0.34, near: [72, -6], far: [84, -6], open: 0.9 },
  LAID: Pose = { hip: [0, -9], lean: -1.56, curl: -0.02, head: -0.1, knee: [48, -12], foot: [94, -7], knee2: [46, -9], foot2: [92, -6], near: [-8, -7], far: [-10, -12] };

/** Where every joint is, in the units of the figure. */
export function joints(pose: Pose, look: Look = {}): Joints {
  const w = whole(pose), [a, b, neck, shoulder, shoulder2] = spine(w.hip, w.lean, w.curl), tilt = w.lean * 0.55 + w.curl * 0.6 + w.head, k = look.child ? 1.24 : 1;
  const near = reach(shoulder, w.near, UPPER + FORE), far = reach(shoulder2, w.far, UPPER + FORE);
  return { hip: w.hip, waist: a, chest: b, neck, head: go(neck, tilt + 0.1, 20 * k), top: go(neck, tilt, 40 * k), near, far, shoulder, shoulder2, elbow: bend(shoulder, near, UPPER, FORE, -1), elbow2: bend(shoulder2, far, UPPER, FORE, -1), knee: w.knee, knee2: w.knee2, foot: w.foot, foot2: w.foot2, tilt, lean: w.lean };
}
/** A point of the figure in the picture. `at.sx` below 0 faces left. */
export const inPicture = (at: At, q: Q): [number, number] => [at.x + q[0] * at.sx, at.y + q[1] * at.sy];

// The head from the side, as two outlines from the crown down to the throat: the face, and the back of the skull.
const FACE: readonly Q[] = [[0, -59], [9, -56], [17, -49], [22, -39], [24, -28], [24.5, -20], [28, -13], [34.5, -3], [33, 0.6], [27, 2], [29, 7], [26, 10.4], [28, 14.6], [25, 18.6], [26, 23], [22, 29], [13, 31], [5, 30], [3, 38], [2, 52]];
const SKULL: readonly Q[] = [[0, -59], [-9, -58], [-17, -54], [-23, -47], [-27, -38], [-29, -29], [-30, -20], [-30, -12], [-29, -4], [-28, 2], [-27, 7], [-26, 12], [-25, 16], [-24, 20], [-24, 24], [-23, 29], [-23, 34], [-23, 39], [-23, 45], [-24, 52]];
const SMALL: readonly Q[] = FACE.map(([x, y], i) => [i > 5 && i < 10 ? x - 3.4 : i > 13 && i < 17 ? x - 2 : x + (i > 1 && i < 6 ? 2 : 0), y] as const);

/** All shapes of one figure go to the graphics card as one strip, in one call. */
class Shapes {
  data = new Float32Array(6 * 9000);
  n = 0;
  light: [number, number] = [0, 0];
  glow: Rgb = [1, 1, 1];
  much = 1;
  fog: Rgb = [0, 0, 0];
  foggy = 0;
  soft = 0.6;
  private put(x: number, y: number, c: Rgb, a: number): void {
    if (this.n * 6 + 6 > this.data.length) { const more = new Float32Array(this.data.length * 2); more.set(this.data); this.data = more; }
    const { data, fog, foggy } = this, i = this.n++ * 6;
    data[i] = x; data[i + 1] = y; data[i + 2] = mix(c[0], fog[0], foggy); data[i + 3] = mix(c[1], fog[1], foggy); data[i + 4] = mix(c[2], fog[2], foggy); data[i + 5] = a;
  }
  /** Between two strips of the same call lie triangles without any size. */
  private gap(x: number, y: number): void { if (this.n) { const i = (this.n - 1) * 6; this.put(this.data[i]!, this.data[i + 1]!, BLACK, 0); this.put(x, y, BLACK, 0); } }
  /** How much an outline at this place is turned to the light. */
  private turned(x: number, y: number, nx: number, ny: number): number { const dx = this.light[0] - x, dy = this.light[1] - y, d = Math.hypot(dx, dy) || 1; return Math.max(0, (nx * dx + ny * dy) / d); }
  /** A shape between two outlines that run side by side. Each edge is soft, a little lighter where it faces the light, and has a bright line there. */
  loft(a: readonly Q[], b: readonly Q[], colour: Rgb, o: { rim?: number; shade?: number; alpha?: number } = {}): void {
    const n = Math.min(a.length, b.length), rim = (o.rim ?? 1) * this.much, alpha = o.alpha ?? 1, side = (p: readonly Q[], i: number, other: readonly Q[]): [number, number, number] => {
      const u = p[Math.max(0, i - 1)]!, v = p[Math.min(n - 1, i + 1)]!, l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1;
      let nx = (v[1] - u[1]) / l, ny = -(v[0] - u[0]) / l;
      const m = Math.min(n - 1, Math.max(0, i)), q = other[m]!, x = p[m]!;
      // Outwards is away from the other outline. At a pointed end the next ones tell.
      let out = nx * (x[0] - q[0]) + ny * (x[1] - q[1]);
      if (Math.abs(out) < 0.01) { const j = i < n / 2 ? Math.min(n - 1, i + 2) : Math.max(0, i - 2); out = nx * (p[j]![0] - other[j]![0]) + ny * (p[j]![1] - other[j]![1]); }
      if (out < 0) { nx = -nx; ny = -ny; }
      return [nx, ny, this.turned(x[0], x[1], nx, ny)];
    };
    const A = Array.from({ length: n }, (_, i) => side(a, i, b)), B = Array.from({ length: n }, (_, i) => side(b, i, a)), shade = o.shade ?? 1;
    const lit = (t: number) => blend(colour, this.glow, 0.2 * t * t * this.much * shade), deep: Rgb = [colour[0] * 0.86, colour[1] * 0.86, colour[2] * 0.86];
    const strip = (at: (i: number) => [number, number, Rgb, number, number, number, Rgb, number]) => { const q = at(0); this.gap(q[0], q[1]); for (let i = 0; i < n; i++) { const [x, y, c, s, u, v, d, t] = at(i); this.put(x, y, c, s); this.put(u, v, d, t); } };
    const f = this.soft;
    strip((i) => { const p = a[i]!, [nx, ny, t] = A[i]!, c = lit(t); return [p[0] + nx * f, p[1] + ny * f, c, 0, p[0], p[1], c, alpha]; });
    strip((i) => { const p = a[i]!, q = b[i]!, c = lit(A[i]![2]); return [p[0], p[1], c, alpha, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, deep, alpha]; });
    strip((i) => { const p = a[i]!, q = b[i]!, c = lit(B[i]![2]); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, deep, alpha, q[0], q[1], c, alpha]; });
    strip((i) => { const p = b[i]!, [nx, ny, t] = B[i]!, c = lit(t); return [p[0], p[1], c, alpha, p[0] + nx * f, p[1] + ny * f, c, 0]; });
    if (rim > 0) for (const [p, N] of [[a, A], [b, B]] as const) {
      if (!N.some((x) => x[2] > 0.15)) continue;
      // The line is broadest where the light falls full on it, and fades out at both ends.
      strip((i) => { const x = p[i]!, [nx, ny, t] = N[i]!, w = 1.9 * Math.min(1, t * 1.6) * Math.min(1, (i + 0.5) / 2, (n - i - 0.5) / 2), s = Math.min(1, rim * ease(0.08, 0.6, t)) * alpha; return [x[0] + nx * 0.35, x[1] + ny * 0.35, this.glow, s, x[0] - nx * w, x[1] - ny * w, this.glow, s * 0.75]; });
    }
  }
  /** A limb: a smooth way through points, as broad as said on either side. Its ends are round. */
  limb(points: readonly Q[], left: readonly number[], colour: Rgb, o: { right?: readonly number[]; rim?: number; shade?: number; steps?: number; round?: readonly [number, number]; alpha?: number } = {}): void {
    const right = o.right ?? left, steps = o.steps ?? 6, [r0, r1] = o.round ?? [1, 1], P: Q[] = [], L: number[] = [], R: number[] = [];
    for (let i = 0; i < points.length - 1; i++) {
      const z = points[Math.max(0, i - 1)]!, a = points[i]!, b = points[i + 1]!, c = points[Math.min(points.length - 1, i + 2)]!;
      for (let k = 0; k < steps; k++) { const t = k / steps, e = t * t * (3 - 2 * t); P.push(spline(z, a, b, c, t)); L.push(mix(left[i]!, left[i + 1]!, e)); R.push(mix(right[i]!, right[i + 1]!, e)); }
    }
    P.push(points.at(-1)!); L.push(left.at(-1)!); R.push(right.at(-1)!);
    const A: Q[] = [], B: Q[] = [], n = P.length;
    const edge = (i: number, over: number, k: number) => { const u = P[Math.max(0, i - 1)]!, v = P[Math.min(n - 1, i + 1)]!, l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, tx = (v[0] - u[0]) / l, ty = (v[1] - u[1]) / l, x = P[i]![0] + tx * over, y = P[i]![1] + ty * over; A.push([x + ty * L[i]! * k, y - tx * L[i]! * k]); B.push([x - ty * R[i]! * k, y + tx * R[i]! * k]); };
    if (r0) for (const q of [0, 0.5, 0.82]) edge(0, -((L[0]! + R[0]!) / 2) * Math.sqrt(1 - q * q) * r0, Math.max(0.02, q));
    for (let i = 0; i < n; i++) edge(i, 0, 1);
    if (r1) for (const q of [0.82, 0.5, 0]) edge(n - 1, ((L[n - 1]! + R[n - 1]!) / 2) * Math.sqrt(1 - q * q) * r1, Math.max(0.02, q));
    this.loft(A, B, colour, o);
  }
  /** A thin line, for folds, lids and brows. */
  line(points: readonly Q[], width: number, colour: Rgb, alpha: number, steps = 4): void {
    const P: Q[] = [];
    for (let i = 0; i < points.length - 1; i++) for (let k = 0; k < steps; k++) P.push(spline(points[Math.max(0, i - 1)]!, points[i]!, points[i + 1]!, points[Math.min(points.length - 1, i + 2)]!, k / steps));
    P.push(points.at(-1)!);
    P.forEach((p, i) => {
      const u = P[Math.max(0, i - 1)]!, v = P[Math.min(P.length - 1, i + 1)]!, l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, w = (width / 2) * Math.sin(((i + 0.6) / (P.length + 0.2)) * Math.PI) ** 0.5, x = ((v[1] - u[1]) / l) * w, y = (-(v[0] - u[0]) / l) * w;
      if (i === 0) this.gap(p[0] + x, p[1] + y);
      this.put(p[0] + x, p[1] + y, colour, alpha); this.put(p[0] - x, p[1] - y, colour, alpha);
    });
  }
}
const BLACK: Rgb = [0, 0, 0];
function spline(z: Q, a: Q, b: Q, c: Q, t: number): Q {
  const t2 = t * t, t3 = t2 * t, at = (j: 0 | 1) => 0.5 * (2 * a[j] + (b[j] - z[j]) * t + (2 * z[j] - 5 * a[j] + 4 * b[j] - c[j]) * t2 + (3 * a[j] - z[j] - 3 * b[j] + c[j]) * t3);
  return [at(0), at(1)];
}
export const smooth = (p: readonly Q[], steps = 5): Q[] => { const o: Q[] = []; for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < steps; k++) o.push(spline(p[Math.max(0, i - 1)]!, p[i]!, p[i + 1]!, p[Math.min(p.length - 1, i + 2)]!, k / steps)); o.push(p.at(-1)!); return o; };
const shapes = new Shapes();

/** Draws somebody. `at`: where the feet stand and how large, with `sx` below 0 to face left. The light is a place in the picture: a fire, a lamp, the Moon, the low Sun. */
export function actor(p: Painter, at: At, look: Look, pose: Pose, lit: Lit, o: { time?: number; alpha?: number; fog?: readonly [Rgb, number]; /** What lies between the body and the near arm: something carried. */ between?: (() => void) | undefined } = {}): Joints {
  const alpha = o.alpha ?? 1, time = o.time ?? 0, w = whole(pose), breath = Math.sin(time * 1.5 + at.x * 0.02) * 0.014;
  const j = joints({ ...pose, curl: w.curl + breath, near: w.near, far: w.far }, look);
  if (alpha <= 0.003) return j;
  const s = shapes, skin = rgb(look.skin ?? '#2c1418'), cloth = rgb(look.cloth ?? '#8a6a58'), hem = rgb(look.hem ?? look.cloth ?? '#c89a72'), over = rgb(look.over ?? look.cloth ?? '#8a6a58'), hair = rgb(look.hair ?? (look.grey ? '#8c8488' : '#160a12')), girth = look.girth ?? 1, child = look.child ?? false;
  s.n = 0;
  s.light = [(lit.x - at.x) / at.sx, (lit.y - at.y) / at.sy];
  s.glow = rgb(lit.colour); s.much = lit.much ?? 1; s.soft = 0.7 / Math.max(0.3, Math.abs(at.sx));
  [s.fog, s.foggy] = o.fog ?? [BLACK, 0];
  const k = (...v: number[]) => v.map((x) => x * girth), dark = (c: Rgb, much = 0.35): Rgb => blend(c, [0.06, 0.02, 0.06], much), pale = (c: Rgb, much = 0.3): Rgb => blend(c, s.glow, much);
  const sari = look.dress === 'sari', robe = look.dress === 'robe', covered = look.top === 'covered' || sari || robe;
  const arm = (shoulder: Q, elbow: Q, hand: Q, far: boolean) => {
    const c = far ? dark(skin, 0.3) : skin, a = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]), palm = half(elbow, hand, 1.06), rim = far ? 0.55 : 1;
    // The hand first, so that the wrist lies over it.
    for (let i = 0; i < 4; i++) { const b = a + (i - 1.3) * (0.08 + 0.2 * w.open), l = (6 + 7 * Math.min(1, w.open * 1.6)) * (i === 3 ? 0.72 : 1); s.limb([palm, [palm[0] + Math.cos(b) * l, palm[1] + Math.sin(b) * l]], [1.9, 1.3], c, { steps: 2, rim: rim * 0.5, shade: 0.6 }); }
    s.limb([half(elbow, hand, 0.9), palm], [3.4, 3.8], c, { steps: 2, rim });
    s.limb([shoulder, elbow, hand], k(7.6, 5.8, 3.3), c, { rim });
    if (covered && !robe) s.limb([shoulder, half(shoulder, elbow, 0.62)], k(8.8, 7.6), far ? dark(over, 0.4) : over, { rim, steps: 3 });
    if (look.gold) { const q = half(elbow, hand, 0.86), n = a + Math.PI / 2; s.line([[q[0] + Math.cos(n) * 4.4, q[1] + Math.sin(n) * 4.4], [q[0] - Math.cos(n) * 4.4, q[1] - Math.sin(n) * 4.4]], 2.4, GOLD, 1, 2); }
  };
  const foot = (q: Q, knee: Q, far: boolean) => { const c = far ? dark(skin, 0.3) : skin, a = Math.atan2(q[1] - knee[1], q[0] - knee[0]), flat = Math.sin(a) > 0.5, toe: Q = flat ? [q[0] + 15, q[1] + 2.6] : [q[0] + Math.cos(a) * 13 - 1, q[1] + 2.4]; s.limb([[q[0] - (flat ? 4 : 0), q[1] + 1.2], [q[0] + (toe[0] - q[0]) * 0.5, q[1] + 0.6], toe], [4, 3.8, 2], c, { steps: 3, rim: far ? 0.4 : 0.9 }); };
  const leg = (knee: Q, ankle: Q, far: boolean) => s.limb([j.hip, knee, ankle], k(10, 7, 4), far ? dark(skin, 0.3) : skin, { rim: far ? 0.5 : 1 });
  /** Cloth down the legs, as one piece from the waist to the hem. */
  const skirt = () => {
    const out = robe ? 0.7 : 1, [f, b] = j.foot[0] >= j.foot2[0] ? [j.foot, j.foot2] : [j.foot2, j.foot], kf = j.knee[0] >= j.knee2[0] ? j.knee : j.knee2, kb = kf === j.knee ? j.knee2 : j.knee, low = Math.max(f[1], b[1]) + 3, folded = j.hip[1] > -75;
    const d = w.lean * 0.5, waist = go(j.hip, d, 12), a = [Math.cos(d), Math.sin(d)] as const;
    const F: Q[] = [[waist[0] + a[0] * 11 * girth, waist[1] + a[1] * 11], [j.hip[0] + a[0] * 15 * girth, j.hip[1] + a[1] * 15]], B: Q[] = [[waist[0] - a[0] * 11 * girth, waist[1] - a[1] * 11], [j.hip[0] - a[0] * 17 * girth, j.hip[1] - a[1] * 17]];
    if (folded) { F.push([kf[0] + 9, kf[1] - 9], [kf[0] + 14, low - 3], [kf[0] - 2, low]); B.push([Math.min(j.hip[0] - 19, b[0] - 3), Math.min(j.hip[1] + 14, low - 8)], [Math.min(j.hip[0] - 14, b[0] - 8), low - 4], [b[0] + 2, low]); }
    else { const spread = (f[0] - b[0]) * 0.25; F.push([kf[0] + 11 + 4 * out, kf[1]], [Math.max(f[0] + 12 + 8 * out, kf[0] + 6) - spread * 0.1, low - 1]); B.push([Math.min(kb[0] - 13, j.hip[0] - 15) - 2 * out, kb[1]], [Math.min(b[0] - 11 - 11 * out, j.hip[0] - 16), low]); }
    const A = smooth(F), C = smooth(B), n = A.length;
    s.loft(A, C, cloth);
    for (let i = 1; i < 8; i++) { const u = i / 8 + 0.03 * Math.sin(i * 2.4); s.line(Array.from({ length: 7 }, (_, q) => { const m = Math.floor((q / 6) * (n - 1)); return half(A[m]!, C[m]!, u + 0.018 * Math.sin(q * 1.6 + i)); }), 1.3, i % 2 ? dark(cloth, 0.5) : pale(cloth), i % 2 ? 0.55 : 0.34, 2); }
    const end = [A[n - 1]!, half(A[n - 1]!, C[n - 1]!, 0.5), C[n - 1]!] as const, up = (q: Q): Q => [q[0], q[1] - 2.4];
    s.line([up(end[0]), [up(end[1])[0], up(end[1])[1] + 1.6], up(end[2])], folded ? 2 : 4, hem, 0.95, 5);
  };
  /** Somebody who sits on the ground with the legs crossed: two rounded knees, one behind the other, a foot between them, and the cloth drawn tight over them. */
  const sits = j.hip[1] > -24 && j.knee[1] > -26 && j.foot[0] < j.knee[0] - 8 && j.foot[1] > -12;
  const lap = () => {
    const [hx, hy] = j.hip, [kx, ky] = j.knee, [fx, fy] = j.knee2, back = dark(cloth, 0.36);
    s.loft(smooth([[hx, hy - 8], [(hx + fx) / 2 + 6, fy - 14], [fx + 12, fy - 12], [fx + 21, fy - 1]]), smooth([[hx, 0], [(hx + fx) / 2, 0], [fx + 12, -1], [fx + 20, fy + 2]]), back);
    s.loft(smooth([[hx - 17, hy + 3], [hx - 12, hy - 10], [hx + 8, hy - 9], [(hx + kx) / 2 + 6, ky - 13], [kx + 3, ky - 11], [kx + 11, ky + 1]]), smooth([[hx - 17, hy + 8], [hx - 15, 0], [hx + 6, 2], [(hx + kx) / 2, 2.6], [kx - 3, 2], [kx + 9, ky + 7]]), cloth);
    for (let i = 0; i < 5; i++) s.line(smooth([[hx - 8 + i * 3, hy - 7 + i * 1.6], [(hx + kx) / 2 + i * 2, ky - 9 + i * 4], [kx + 2 - i * 2, ky - 6 + i * 4]]), 1.2, i % 2 ? pale(cloth) : dark(cloth, 0.5), i % 2 ? 0.34 : 0.5);
    s.limb([[hx + 15, 0], [hx + 25, -2], [hx + 36, 0.5]], [3.6, 4, 2], skin, { steps: 3 }); s.line([[hx - 13, 0.6], [hx + 8, 2], [hx + 15, 1]], 2.4, hem, 0.9);
  };
  /** Cloth round each leg, caught up between them, and its loose end in front. */
  const dhoti = (knee: Q, ankle: Q, far: boolean) => { const c = far ? dark(cloth, 0.4) : cloth, e = half(knee, ankle, 0.72); s.limb([j.hip, knee, e], k(16, 14, 10), c, { rim: far ? 0.5 : 1, round: [1, 0.2] }); for (let i = -1; i < 2; i++) s.line([[j.hip[0] + i * 7, j.hip[1]], [knee[0] + i * 7, knee[1]], [e[0] + i * 5, e[1]]], 1.2, i ? dark(c, 0.45) : pale(c), i ? 0.5 : 0.36); };
  const long = (from: Q, a: number, l: number, width: number, c: Rgb, n = 5) => { for (let i = 0; i < n; i++) { const q = from[0] + (i - n / 2) * (width / n), sway = Math.sin(time * 1.1 + i) * 2; s.limb([[q, from[1]], [q + Math.sin(a) * l * 0.5 + sway * 0.4, from[1] + Math.cos(a) * l * 0.5], [q + Math.sin(a) * l + sway, from[1] + Math.cos(a) * l * (0.9 + 0.1 * Math.sin(i * 2.3))]], [4.4, 4.6, 1.6], i % 2 ? c : dark(c, 0.25), { rim: 0.35, steps: 4 }); } };

  // From the far side to the near one.
  const size = 0.4 * (child ? 1.24 : 1), H = Math.cos(j.tilt), T = Math.sin(j.tilt), head = (x: number, y: number): Q => { const u = (x + 10) * size, v = (y - 50) * size; return [j.neck[0] + u * H - v * T, j.neck[1] + u * T + v * H]; }, heads = (q: readonly Q[]) => q.map(([x, y]) => head(x, y));
  arm(j.shoulder2, j.elbow2, j.far, true);
  if (look.style === 'long' || look.style === 'loose' || look.style === 'locks') long(head(-20, -26), -0.12 + w.lean * 0.2, look.style === 'loose' ? 84 : look.style === 'locks' ? 66 : 50, 17, hair, 6);
  if (sits) { /* The lap comes after the body. */ } else if (sari || robe) { foot(j.foot2, j.knee2, true); foot(j.foot, j.knee, false); } else { leg(j.knee2, j.foot2, true); foot(j.foot2, j.knee2, true); dhoti(j.knee2, j.foot2, true); }
  const trunk = (c: Rgb, more = 0, rim = 1) => s.limb([go(j.hip, w.lean * 0.5, 2), j.waist, j.chest, go(j.chest, w.lean + w.curl, 14)], k(11 + more, 10 + more, (sari ? 12 : 13) + more, 7 + more), c, { right: k(11 + more, 9 + more, (sari ? 16 : 14.5) + more, 7 + more), rim, steps: 7 });
  trunk(covered ? over : skin);
  if (sits) lap(); else if (sari || robe) skirt(); else { leg(j.knee, j.foot, false); foot(j.foot, j.knee, false); dhoti(j.knee, j.foot, false); const q = go(j.hip, w.lean * 0.5, 8); s.limb([[q[0] - 11 * girth, q[1] + 1], [q[0] + 11 * girth, q[1] + 1]], [5, 5], cloth, { steps: 3, rim: 0.4 }); if (j.hip[1] < -75) { const e: Q = [j.hip[0] + 13, j.hip[1] + 62]; s.limb([[j.hip[0] + 9, j.hip[1] - 6], [j.hip[0] + 15, j.hip[1] + 26], e], [3, 5, 4], pale(cloth, 0.14), { rim: 0.6, steps: 4 }); } }
  // The band over the shoulder, or the folds of what covers the breast.
  if (look.top === 'band') { const a = go(j.chest, w.lean + w.curl, 13); s.limb([[a[0] + 3, a[1] - 1], [j.chest[0] + 6, j.chest[1] + 3], [j.waist[0] - 9, j.waist[1] + 8]], [4, 4.6, 4], over, { rim: 0.8, steps: 5 }); }
  if (covered) { const a = go(j.chest, w.lean + w.curl, 12); for (const i of [0, 1, 2]) s.line([[a[0] + 5 - i * 3, a[1] + i], [j.chest[0] + 11 - i * 7, j.chest[1] + 8], [j.waist[0] - 2 - i * 5, j.waist[1] + 6]], i ? 1.2 : 2.6, i ? dark(over, 0.45) : hem, i ? 0.55 : 0.9); }
  if (look.drape) {
    const a = go(j.chest, w.lean + w.curl, 15), low = Math.min(-5, j.hip[1] + 64), sway = Math.sin(time * 1.1) * 1.2, front: Q[] = [[a[0] + 8, a[1]], [j.chest[0] + 15, j.chest[1] + 6], [j.waist[0] + 18, j.waist[1] + 4], [j.hip[0] + 20, Math.min(low - 2, j.hip[1] + 24)], [j.hip[0] + 21 + sway, low]], back: Q[] = [[a[0] - 1, a[1] - 3], [j.chest[0] - 13, j.chest[1] + 10], [j.waist[0] - 18, j.waist[1] + 6], [j.hip[0] - 21, Math.min(low - 2, j.hip[1] + 24)], [j.hip[0] - 23 + sway, low + 4]];
    s.loft(front, back, over); s.line([back[0]!, [j.chest[0] - 4, j.chest[1] + 2], back[1]!], 2.2, hem, 0.9); s.line([front[4]!, back[4]!], 2, hem, 0.8, 2);
    for (let i = 0; i < 4; i++) { const u = 0.16 + i * 0.22; s.line([[a[0] + 5 - i * 1.6, a[1] + 3], [mix(front[2]![0], back[2]![0], u * 0.7), j.waist[1] + 6], [mix(front[4]![0], back[4]![0], u) , low - 2]], 1.3, dark(over, 0.45), 0.55); }
  }
  if (look.gold) for (const r of [0, 1]) { const a = go(j.chest, w.lean + w.curl, 13 - r * 3); s.line([[a[0] - 5, a[1] - 1], [a[0] + 5 + r * 3, a[1] + 5 + r * 6], [a[0] + 9 + r, a[1] - 1 + r * 3]], 1.8, GOLD, 0.95); }
  // The head.
  const veil = look.style === 'veil', cap = look.style !== 'shaven' && look.style !== 'crown' && look.style !== 'turban';
  if (look.style === 'bun') { const q = head(-33, 6); s.limb([[q[0] - 1, q[1] - 3], [q[0], q[1] + 3]], [6.5, 6], hair, { steps: 3, rim: 0.6 }); }
  if (look.style === 'knot' || look.style === 'locks') { const a = head(-10, -56), b = head(-15, child ? -68 : -80); s.limb([a, b], [6, 5], hair, { steps: 4, rim: 0.7 }); s.line([head(-22, -61), head(4, -63)], 2, pale(hair, 0.4), 0.6, 2); }
  const curls = look.style === 'curls'; if (curls) { const a = head(-9, -56), b = head(-11, -69); s.limb([a, b], [11, 7], hair, { steps: 3, rim: 0.7 }); }
  if (look.style === 'tuft') { const a = head(-29, -30); s.limb([a, head(-42, -16), head(-44, 4)], [3, 3, 1.4], hair, { steps: 4, rim: 0.5 }); }
  const shorn = (q: readonly Q[]): Q[] => q.map(([x, y]) => [x, look.style === 'shaven' && y < -16 ? -16 + (y + 16) * 0.74 : y]);
  s.loft(heads(shorn(child ? SMALL : FACE)), heads(shorn(SKULL)), skin);
  if (curls) { s.loft(heads([[2, -62], [13, -55], [18, -47], [16, -40], [2, -34], [-6, -20], [-10, -8], [-16, 2], [-24, 8]]), heads([[2, -62], [-12, -62], [-24, -55], [-31, -44], [-34, -32], [-35, -20], [-34, -10], [-33, 0], [-28, 9]]), hair, { rim: 0.7 }); for (let i = 0; i < 9; i++) s.line(heads([[8 - (i % 3) * 13, -52 + Math.floor(i / 3) * 12 + (i % 3) * 3], [4 - (i % 3) * 13, -50 + Math.floor(i / 3) * 12 + (i % 3) * 3]]), 1.8, pale(hair, 0.5), 0.4, 2); }
  if (cap && !curls) s.loft(heads([[2, -62], [14, -56], [20, -46], [20, -39], [10, -36], [0, -28], [-6, -16], [-9, -2], [-12, 8], [-18, 20], [-20, 30]]), heads([[2, -62], [-12, -62], [-24, -55], [-31, -44], [-34, -32], [-35, -20], [-34, -8], [-33, 4], [-31, 14], [-28, 24], [-24, 32]]), hair, { rim: 0.8 });
  if (cap && !veil && !curls) for (let i = 0; i < 4; i++) s.line(heads([[10 - i * 5, -56 + i * 2], [-10 - i * 4, -44 + i * 5], [-20 - i * 2, -16 + i * 8]]), 0.9, pale(hair, 0.5), 0.3);
  // The ear, the closed eye, the brow, the mouth.
  const ink = blend(pale(skin, 0.75), s.glow, 0.3), pain = w.brow;
  s.line(heads([[-9, -14], [-4, -18], [-1, -11], [-5, -2]]), 1.1, ink, 0.5); s.line(heads([[9, -14], [14, -10.4], [21, -12.4]]), 1.5, ink, 0.95); s.line(heads([[6, -22 + 5 * Math.max(0, -pain) - 4 * Math.max(0, pain)], [14, -27 - 3 * Math.max(0, pain)], [21, -25 - 7 * Math.max(0, -pain)]]), 1.3, ink, 0.8); s.line(heads([[19, 10.6 + 2 * Math.max(0, -pain)], [25, 10.4]]), 1.2, ink, 0.7, 2);
  if (look.mark) s.line(heads([[19, -36], [20.5, -24]]), 2.2, rgb(look.mark), 0.95, 2);
  if (look.beard) {
    // It lies close along the jaw, under the mouth. Only its front edge takes the light.
    const l = look.beard === 'long' ? 74 : 44;
    s.loft(heads([[2, 2], [10, 15], [20, 20], [25, 19], [27, 25], [26, 34], [22, l * 0.72], [13, l]]), heads([[0, 0], [-4, 10], [-4, 20], [-2, 28], [0, 34], [1, l * 0.66], [5, l * 0.86], [13, l]]), hair, { rim: 0 });
    s.line(heads([[26, 20], [27.5, 27], [25, 36], [21, l * 0.74], [13, l]]), 1.5, s.glow, 0.7 * s.much);
    for (let i = 0; i < 3; i++) s.line(heads([[6 + i * 6, 23], [8 + i * 5, l * 0.6], [12 + i, l * 0.9]]), 0.9, pale(hair, 0.5), 0.34);
    s.line(heads([[26.5, 6], [25, 8.6], [20, 11], [16, 16]]), 2.6, hair, 1, 3);
  }
  if (look.style === 'turban') { s.loft(heads([[2, -74], [20, -68], [28, -54], [28, -42], [22, -33]]), heads([[2, -74], [-20, -72], [-36, -58], [-38, -42], [-30, -28]]), hem, { rim: 1 }); for (let i = 0; i < 4; i++) s.line(heads([[26, -40 - i * 7], [-2, -48 - i * 6], [-34, -36 - i * 8]]), 1.2, dark(hem, 0.5), 0.6); }
  if (look.style === 'crown') {
    s.loft(heads([[-6, -30], [-8, 2], [-12, 24], [-20, 34]]), heads([[-30, -30], [-36, 0], [-34, 24], [-26, 36]]), hair, { rim: 0.6 });
    s.loft(heads([[20, -44], [23, -56], [19, -66], [10, -74], [6, -84], [-2, -92], [-6, -102]]), heads([[-24, -42], [-30, -54], [-28, -66], [-20, -75], [-16, -85], [-10, -92], [-6, -102]]), blend(GOLD, [0.5, 0.2, 0.1], 0.3));
    s.loft(heads([[24, -30], [27, -40], [25, -50]]), heads([[-31, -26], [-33, -37], [-30, -47]]), GOLD);
    for (let i = 0; i < 4; i++) { const x = 20 - i * 14; s.limb(heads([[x, -46 + i], [x - 1, -60 + i]]), [5, 1.4], GOLD, { steps: 3, rim: 0.8 }); }
    s.line(heads([[24, -38], [-4, -35], [-31, -34]]), 1.5, rgb('#7a2a20'), 0.9); s.line(heads([[8, -76], [-4, -74], [-18, -76]]), 1.6, GOLD, 1);
  }
  if (look.horns) for (const d of [0, 8]) s.limb(heads([[-4 + d, -50], [-24 + d * 1.6, -70], [-26 + d * 2.4, -98], [-2 + d * 2.6, -116]]), [6, 5, 3.4, 0.6], d ? rgb('#c8b090') : rgb('#6c5848'), { steps: 6 });
  if (veil) { const e = go(j.chest, w.lean + w.curl, 6), low = Math.min(j.hip[1] + 26, -8), drop: Q = [j.waist[0] - 25 * girth + Math.sin(time * 1.2) * 1.5, Math.max(j.waist[1] + 12, low)]; s.loft([...heads([[10, -64], [19, -56], [17, -40], [4, -26], [-5, -6], [-8, 16], [-8, 34]]), [e[0] - 2, e[1]], [j.chest[0] - 9, j.chest[1] + 8], [j.waist[0] - 13 * girth, j.waist[1] + 4], [drop[0] + 7, drop[1] - 3]], [...heads([[10, -64], [-12, -68], [-30, -58], [-39, -40], [-41, -18], [-41, 6], [-42, 30]]), [e[0] - 19 * girth, e[1] + 6], [j.chest[0] - 21 * girth, j.chest[1] + 12], [j.waist[0] - 20 * girth, j.waist[1] + 8], drop], over); s.line(heads([[10, -64], [19, -56], [17, -40], [4, -26], [-5, -6], [-8, 16], [-8, 34]]), 2.6, hem, 0.95); for (let i = 0; i < 3; i++) s.line(heads([[-2 - i * 9, -60 + i * 4], [-16 - i * 7, -30 + i * 6], [-22 - i * 6, 20]]), 1.1, dark(over, 0.45), 0.5); }
  flush(p, at, alpha);
  o.between?.();
  s.n = 0;
  if (look.club) { const a = Math.atan2(j.near[1] - j.elbow[1], j.near[0] - j.elbow[0]) - 0.9, d: Q = [Math.cos(a), Math.sin(a)], at2 = (u: number): Q => [j.near[0] + d[0] * u, j.near[1] + d[1] * u]; s.limb([at2(-20), at2(20), at2(52)], [2.6, 3, 4], rgb('#3c2218'), { steps: 3 }); for (let i = 0; i < 8; i++) { const e = (i / 8) * 6.283, c = at2(62); s.limb([c, [c[0] + Math.cos(e) * 19, c[1] + Math.sin(e) * 19]], [5, 0.6], rgb('#5c5058'), { steps: 2 }); } s.limb([at2(56), at2(68)], [12, 12], rgb('#4a4048'), { steps: 3 }); }
  arm(j.shoulder, j.elbow, j.near, false);
  flush(p, at, alpha);
  return j;
}
const GOLD = rgb('#e8b45a');
function flush(p: Painter, at: At, alpha: number): void { if (shapes.n > 2) p.shape(shapes.data.subarray(0, shapes.n * 6), at, alpha, keeping ? `${keeping} ${keptParts++}` : ''); }
let [keeping, keptParts] = ['', 0];
/** One of a crowd. It is made once for each of its few poses and then only shown, so that fifty cost little. `key` says who it is and in which pose. */
export function extra(p: Painter, at: At, key: string, look: Look, pose: () => Pose, lit: Lit, o: { alpha?: number; fog?: readonly [Rgb, number] } = {}): void {
  // The light comes from one of eight sides, whatever way the figure faces.
  const side = Math.round(Math.atan2(lit.y - (at.y - 100 * at.sy), (lit.x - at.x) * Math.sign(at.sx)) / (Math.PI / 4)), name = `${key} ${side} ${lit.colour}`;
  if (p.again(name, at, o.alpha ?? 1, o.fog)) return;
  const a = (side * Math.PI) / 4;
  [keeping, keptParts] = [name, 0];
  actor(p, { ...at }, look, pose(), { x: at.x + Math.cos(a) * 900 * Math.sign(at.sx) , y: at.y - 100 * at.sy + Math.sin(a) * 900, colour: lit.colour, much: lit.much ?? 1 }, { alpha: 0.004 });
  keeping = '';
  p.again(name, at, o.alpha ?? 1, o.fog);
}

/** Something with soft edges and a bright side, made of the same stuff as the people: a staff, a bundle, a pot. */
export function thing(p: Painter, at: At, lit: Lit, draw: (s: Pick<Shapes, 'loft' | 'limb' | 'line'>) => void, alpha = 1): void {
  const s = shapes;
  s.n = 0; s.light = [(lit.x - at.x) / at.sx, (lit.y - at.y) / at.sy]; s.glow = rgb(lit.colour); s.much = lit.much ?? 1; s.soft = 0.7 / Math.max(0.3, Math.abs(at.sx)); s.foggy = 0;
  draw(s);
  flush(p, at, alpha);
}
