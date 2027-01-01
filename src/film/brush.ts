import { clamp, mix } from './numbers.ts';

export type P = readonly [number, number];
type Stops = readonly (readonly [number, string])[];

/** The same numbers every time, so that a picture painted twice is the same picture. */
export const hash = (x: number, y = 0): number => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
export const noise = (x: number, y: number): number => {
  const i = Math.floor(x), j = Math.floor(y), f = x - i, k = y - j, u = f * f * (3 - 2 * f), v = k * k * (3 - 2 * k);
  return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
};
export const fbm = (x: number, y: number): number => noise(x, y) * 0.55 + noise(x * 2.1, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3) * 0.17;
export const ease = (from: number, to: number, v: number): number => {
  const t = clamp((v - from) / (to - from));
  return t * t * (3 - 2 * t);
};
export function dice(seed: number): { next: () => number; in: (a: number, b: number) => number } {
  let s = (seed * 7919) % 2147483647 || 1;
  const next = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return { next, in: (a, b) => a + (b - a) * next() };
}

/** A smooth way through points. */
export function through(p: readonly P[], n = 14): P[] {
  const o: P[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)]!, b = p[i]!, c = p[i + 1]!, d = p[Math.min(p.length - 1, i + 2)]!;
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const at = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3);
      o.push([at(0), at(1)]);
    }
  }
  o.push(p.at(-1)!);
  return o;
}

/** The hand that paints the still parts of the film, once, when they are first needed. */
export class Brush {
  constructor(readonly g: CanvasRenderingContext2D) {}

  grad(x0: number, y0: number, x1: number, y1: number, stops: Stops): CanvasGradient {
    const l = this.g.createLinearGradient(x0, y0, x1, y1);
    for (const [o, c] of stops) l.addColorStop(o, c);
    return l;
  }
  glow(x: number, y: number, r: number, c: string, a = 1): void {
    const { g } = this;
    g.save();
    g.globalAlpha *= a;
    g.globalCompositeOperation = 'lighter';
    const q = g.createRadialGradient(x, y, 0, x, y, r);
    for (const [o, v] of [[0, 'ff'], [0.18, '99'], [0.38, '48'], [0.62, '1a'], [0.82, '07'], [1, '00']] as const) q.addColorStop(o, c + v);
    g.fillStyle = q;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
    g.restore();
  }
  line(p: readonly P[], c: string | CanvasGradient, w: number, a = 1): void {
    const { g } = this;
    g.beginPath();
    g.moveTo(p[0]![0], p[0]![1]);
    for (let i = 1; i < p.length - 1; i++) g.quadraticCurveTo(p[i]![0], p[i]![1], (p[i]![0] + p[i + 1]![0]) / 2, (p[i]![1] + p[i + 1]![1]) / 2);
    g.lineTo(p.at(-1)![0], p.at(-1)![1]);
    const was = g.globalAlpha;
    g.globalAlpha = was * a;
    g.strokeStyle = c;
    g.lineWidth = w;
    g.lineCap = g.lineJoin = 'round';
    g.stroke();
    g.globalAlpha = was;
  }
  path(p: readonly P[]): void {
    const { g } = this;
    g.beginPath();
    p.forEach((q, i) => { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); });
    g.closePath();
  }
  shape(p: readonly P[], c: string | CanvasGradient): void { this.path(p); this.g.fillStyle = c; this.g.fill(); }
  /** A line that swells and thins. Returns its outline. */
  taper(p: readonly P[], ws: readonly number[], c: string): P[] {
    const q = through(p, 12), left: P[] = [], right: P[] = [];
    q.forEach((a, i) => {
      const b = q[Math.min(i + 1, q.length - 1)]!, z = q[Math.max(0, i - 1)]!, d = Math.hypot(b[0] - z[0], b[1] - z[1]) || 1;
      const nx = -(b[1] - z[1]) / d, ny = (b[0] - z[0]) / d, t = (i / (q.length - 1)) * (ws.length - 1), k = Math.min(ws.length - 2, Math.floor(t)), w = mix(ws[k]!, ws[k + 1]!, t - k) / 2;
      left.push([a[0] + nx * w, a[1] + ny * w]);
      right.push([a[0] - nx * w, a[1] - ny * w]);
    });
    const s = [...left, ...right.reverse()];
    this.shape(s, c);
    return s;
  }
  /** A mountain ridge: flat colour, and brushed lines running down its two sides. */
  ridge(x0: number, x1: number, y: number, amp: number, f: number, seed: number, c0: string, c1: string, o: { b: number; sharp?: number; lines?: number; lit?: string; dark?: string }): void {
    const { g } = this, r = dice(seed + 50), p: P[] = [];
    for (let x = x0; x <= x1; x += 3) p.push([x, y - amp * fbm(x * f + seed, seed) - (o.sharp ?? 0) * Math.abs(noise(x * f * 3 + seed, 9) - 0.5)]);
    const s: P[] = [...p, [x1, o.b], [x0, o.b]];
    this.shape(s, this.grad(0, y - amp, 0, o.b, [[0, c0], [1, c1]]));
    if (!o.lines) return;
    g.save();
    this.path(s);
    g.clip();
    const lines = (o.lines * (x1 - x0)) / 410;
    for (let i = 0; i < lines; i++) {
      const k = Math.floor(r.next() * p.length), [x, yy] = p[k]!, slope = p[Math.min(k + 4, p.length - 1)]![1] - p[Math.max(0, k - 4)]![1], dir = slope > 0 ? 1 : -1;
      let a = x, b = yy + r.next() * amp * 0.9;
      const q: P[] = [[a, b]];
      for (let j = 0; j < 6; j++) { a += dir * r.in(1, 5); b += r.in(4, 11); q.push([a, b]); }
      this.line(q, slope > 0 ? o.lit! : o.dark!, r.in(0.5, 1.6), r.in(0.12, 0.5));
    }
    g.restore();
  }
}

// People as silhouettes, one unit tall, with their feet at 0,0.
const BODY = {
  woman: 'M-.13 0C-.14-.2-.12-.38-.085-.5C-.1-.6-.115-.7-.1-.77C-.085-.82-.05-.825-.035-.835L-.03-.86C-.075-.885-.075-.985 0-.995C.07-.985.075-.9.04-.865L.04-.835C.075-.825.105-.8.115-.75C.13-.66.115-.6.1-.52C.13-.36.15-.2.17 0Z',
  veil: 'M-.15 0C-.15-.25-.15-.45-.13-.6C-.13-.72-.105-.8-.075-.85C-.075-.96-.035-1 .005-1C.06-1 .085-.94.08-.86C.12-.78.135-.65.135-.5C.15-.3.17-.15.18 0Z',
  man: 'M-.115 0L-.125-.05C-.125-.25-.115-.38-.1-.48C-.11-.6-.13-.7-.12-.76C-.1-.815-.055-.82-.034-.835L-.03-.865C-.065-.89-.066-.985 0-.99C.066-.985.065-.89.03-.865L.034-.835C.06-.82.11-.815.125-.76C.13-.7.11-.6.1-.48C.12-.38.14-.22.13-.05L.125 0L.05 0L.02-.2L-.03 0Z',
  trousers: 'M-.1 0L-.1-.3L-.095-.5C-.115-.6-.125-.7-.12-.77C-.1-.82-.05-.825-.034-.838L-.03-.865C-.066-.89-.07-.99 0-.995C.07-.99.066-.89.03-.865L.034-.838C.055-.825.105-.82.12-.77C.125-.7.115-.6.095-.5L.1-.3L.1 0L.035 0L.012-.4L-.012-.4L-.035 0Z',
  bend: 'M-.1 0C-.12-.2-.13-.35-.1-.46C-.08-.56 0-.64.12-.655C.17-.7.25-.7.27-.64C.285-.58.25-.54.2-.54C.12-.52.08-.47.07-.4C.1-.25.1-.1.1 0Z',
  sit: 'M-.24 0C-.27-.05-.2-.12-.1-.13C-.12-.25-.125-.35-.1-.41C-.07-.445-.04-.45-.03-.46C-.065-.49-.065-.585 0-.59C.065-.585.065-.49.03-.46C.04-.45.07-.445.1-.41C.125-.35.12-.25.1-.13C.2-.12.27-.05.24 0Z',
};
export type Body = keyof typeof BODY;
export interface Pose { arms?: 'pray' | 'up' | 'offer' | 'reins' | 'phone' | 'pot' | 'staff' | 'down' | 'dip' | 'teach'; top?: 'knot' | 'bun' | 'turban' | 'hat'; beard?: boolean; rim?: string; shift?: P; flip?: boolean }

export function person(brush: Brush, x: number, y: number, h: number, body: Body, colour: string, o: Pose = {}): void {
  const { g } = brush;
  const arm = (w: number, ...p: P[]) => { g.lineCap = g.lineJoin = 'round'; g.lineWidth = w; g.beginPath(); p.forEach((q, i) => { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke(); };
  const draw = (c: string) => {
    g.fillStyle = g.strokeStyle = c;
    g.fill(new Path2D(BODY[body]));
    for (const s of [-1, 1]) {
      if (o.arms === 'pray') arm(0.045, [s * 0.1, -0.74], [s * 0.14, -0.58], [0, -0.66]);
      if (o.arms === 'up') arm(0.04, [s * 0.1, -0.76], [s * 0.15, -0.92], [s * 0.07, -1.12]);
      if (o.arms === 'reins') arm(0.045, [s * 0.11, -0.74], [s * 0.19, -0.6], [s * 0.15, -0.5]);
    }
    if (o.arms === 'pray') arm(0.03, [0, -0.64], [0, -0.72]);
    if (o.arms === 'offer') { arm(0.04, [-0.08, -0.74], [0.06, -0.62], [0.24, -0.68]); arm(0.04, [0.08, -0.74], [0.14, -0.6], [0.25, -0.68]); }
    if (o.arms === 'phone') { arm(0.038, [0.1, -0.75], [0.19, -0.82], [0.17, -0.98]); arm(0.04, [-0.1, -0.75], [-0.15, -0.58], [-0.1, -0.45]); }
    if (o.arms === 'pot') { arm(0.038, [0.1, -0.76], [0.18, -0.88], [0.08, -1.03]); g.beginPath(); g.ellipse(0, -1.08, 0.1, 0.08, 0, 0, 7); g.ellipse(0, -1.17, 0.05, 0.02, 0, 0, 7); g.fill(); }
    if (o.arms === 'down') for (const s of [-1, 1]) arm(0.04, [s * 0.1, -0.75], [s * 0.14, -0.58], [s * 0.12, -0.42]);
    if (o.arms === 'dip') arm(0.04, [0.15, -0.6], [0.2, -0.4], [0.24, -0.2]);
    if (o.arms === 'staff') { arm(0.04, [0.1, -0.75], [0.17, -0.62], [0.2, -0.66]); arm(0.016, [0.2, 0], [0.21, -1.05]); }
    if (o.arms === 'teach') { arm(0.035, [0.1, -0.38], [0.17, -0.28], [0.19, -0.42]); arm(0.035, [-0.1, -0.38], [-0.16, -0.24], [-0.06, -0.15]); }
    // Who sits has the head lower.
    const up = body === 'sit' ? 0.4 : 0;
    if (o.top) {
      g.beginPath();
      if (o.top === 'knot') g.ellipse(0, -1.02 + up, 0.035, 0.045, 0, 0, 7);
      else if (o.top === 'bun') g.ellipse(-0.06, -0.92 + up, 0.04, 0.045, 0, 0, 7);
      else if (o.top === 'turban') g.ellipse(0, -0.985 + up, 0.095, 0.055, -0.1, 0, 7);
      else { g.ellipse(0, -0.965, 0.12, 0.022, 0, 0, 7); g.ellipse(0, -0.99, 0.065, 0.055, 0, 0, 7); }
      g.fill();
    }
    if (o.beard) { g.beginPath(); g.moveTo(-0.05, -0.9 + up); g.quadraticCurveTo(0, -0.72 + up, 0.05, -0.9 + up); g.fill(); }
  };
  g.save();
  g.translate(x, y);
  g.scale(h * (o.flip ? -1 : 1) * (body === 'man' ? 0.88 : 1), h);
  if (o.rim) { const [dx, dy] = o.shift ?? [-0.018, -0.008]; g.save(); g.translate(dx, dy); g.globalAlpha = 0.9; draw(o.rim); g.restore(); }
  draw(colour);
  if (o.arms === 'phone') { g.fillStyle = '#cfeaff'; g.fillRect(0.13, -1.07, 0.075, 0.1); }
  g.restore();
}
