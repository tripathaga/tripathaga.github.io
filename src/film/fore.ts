import { ease, hash } from './brush.ts';
import { mix } from './numbers.ts';
import { blend, rgb, type At } from './gl.ts';
import type { Painter } from './painter.ts';
import { smooth, thing, type Lit } from './act.ts';

/** What stands close to the eye, dark and unsharp at the lower edge of the picture, so that the visitor looks from a place and not at a stage. Each scene takes what belongs there. */

/** Grass or reeds: `n` blades from one place, that bend in the wind. */
export function blades(p: Painter, at: At, lit: Lit, o: { n?: number; wide?: number; high?: number; time?: number; colour?: string; seed?: number; ear?: string } = {}): void {
  const { n = 14, wide = 120, high = 130, time = 0, seed = 1 } = o, c = rgb(o.colour ?? '#1a1a1c');
  thing(p, at, lit, (s) => {
    for (let i = 0; i < n; i++) {
      const x = (hash(i, seed) - 0.5) * wide, h = high * (0.55 + hash(i, seed + 1) * 0.6), lean = (hash(i, seed + 2) - 0.5) * 60 + Math.sin(time * 1.1 + i * 0.7) * 7;
      s.limb([[x, 12], [x + lean * 0.25, -h * 0.5], [x + lean, -h]], [3.4, 2.6, 0.5], blend(c, [0, 0, 0], hash(i, seed + 3) * 0.3), { steps: 4, rim: 0.7 });
      if (o.ear && i % 2) s.limb([[x + lean * 0.9, -h * 0.94], [x + lean * 1.3, -h * 1.12], [x + lean * 1.9, -h * 1.2]], [3, 6, 1], rgb(o.ear), { steps: 4, rim: 1 });
    }
  });
}
/** Wood, laid crosswise. */
export function logs(p: Painter, at: At, lit: Lit, n = 5, colour = '#241318'): void {
  thing(p, at, lit, (s) => { for (let i = 0; i < n; i++) { const y = -i * 15, x = (hash(i, 4) - 0.5) * 30, w = 74 - i * 5, tilt = (hash(i, 5) - 0.5) * 12; s.limb([[x - w, y - tilt], [x + w, y + tilt]], [9, 8], rgb(colour), { steps: 4 }); s.line([[x - w * 0.7, y - 2], [x, y + 1], [x + w * 0.6, y - 1]], 1, blend(rgb(colour), [1, 0.7, 0.5], 0.3), 0.5); } });
}
/** A clay pot. */
export function pot(p: Painter, at: At, lit: Lit, colour = '#4a2420'): void {
  thing(p, at, lit, (s) => { s.loft(smooth([[-12, -62], [-15, -58], [-9, -52], [-27, -40], [-34, -24], [-27, -8], [-12, 0]]), smooth([[12, -62], [15, -58], [9, -52], [27, -40], [34, -24], [27, -8], [12, 0]]), rgb(colour)); s.line([[-9, -51], [0, -49], [9, -51]], 2, blend(rgb(colour), [0, 0, 0], 0.5), 0.8); s.line([[-29, -36], [0, -32], [29, -36]], 1, blend(rgb(colour), [1, 0.8, 0.6], 0.4), 0.4); });
}
/** A long stick, held at one place and turned. */
export function staff(p: Painter, at: At, lit: Lit, angle: number, o: { up?: number; down?: number; colour?: string | undefined; width?: number } = {}): void {
  const { up = 90, down = 120, width = 2.6 } = o, x = Math.sin(angle), y = -Math.cos(angle);
  thing(p, at, lit, (s) => { s.limb([[-x * down, -y * down], [0, 0], [x * up, y * up]], [width, width, width * 0.8], rgb(o.colour ?? '#2c1712'), { steps: 2 }); });
}
/** A wall, a post or a step: a dark piece of the near side, with an edge that the light catches. */
export function slab(p: Painter, x0: number, y0: number, x1: number, y1: number, colour: string, edge: string, alpha = 1): void {
  const c = rgb(colour), e = rgb(edge);
  p.strip('slab', [x0, y0, ...c, alpha, x1, y0, ...c, alpha, x0, y1, ...c, alpha, x1, y1, ...c, alpha]); p.line([[x0, y0], [x1, y0]], 1.6, edge, 0.8 * alpha);
  p.strip('slabEdge', [x0, y0, ...e, 0.22 * alpha, x1, y0, ...e, 0.22 * alpha, x0, y0 + 22, ...e, 0, x1, y0 + 22, ...e, 0]);
}

/** What stands between the eye and the scene. */
export type Edge = 'grass' | 'reeds' | 'backs' | 'leaf' | 'lotus' | 'steps' | 'pots' | 'prow' | 'trunk' | 'roots';
/**
 * The near side of a picture: dark, large and cut off by its edge, in the place of the lower third that lay empty. It does not follow the camera, and it slides a little faster than the scene when the visitor looks aside.
 * `side` is the corner, -1 or 1, or 0 for both; `aside` moves it.
 */
export function edge(p: Painter, kind: Edge, o: { side?: -1 | 0 | 1; size?: number; time?: number; seed?: number; colour?: string; aside?: number; y?: number; lit?: Lit; n?: number; alpha?: number } = {}): void {
  const { size = 1, time = 0, seed = 1, aside = 0, lit = p.lit, alpha = 1 } = o, c = rgb(o.colour ?? '#15121c'), shown = p.camera, w = p.wide, y = o.y ?? 844;
  if (alpha <= 0.003) return;
  p.camera = { x: 0, y: 0, size: 1 };
  for (const side of o.side ? [o.side] : [-1, 1]) {
    const x = 195 + side * w + aside, at: At = { x, y, sx: -side * size, sy: size }, sd = seed + side * 3;
    if (kind === 'grass' || kind === 'reeds') { const high = kind === 'reeds' ? 300 : 170; for (const [dx, h] of [[18, 1], [74, 0.72], [128, 0.46]] as const) blades(p, { ...at, x: x - side * dx * size }, lit, { n: kind === 'reeds' ? 9 : 13, wide: 110, high: high * h, time, seed: sd + dx, colour: o.colour ?? '#15121c', ...(kind === 'reeds' ? { ear: '#4a3a34' } : {}) }); }
    else if (kind === 'backs') {
      // People who stand in front of the visitor and look on: heads and shoulders from behind.
      const n = o.n ?? Math.max(2, Math.round(w / 100)); let far = -12 + 40 * hash(1, sd);
      for (let i = 0; i < n; i++) {
        const q = hash(i, sd), sway = Math.sin(time * 0.9 + i * 2 + side) * 3, k = size * (0.84 + 0.34 * hash(i, sd + 1)), kind = Math.floor(hash(i, sd + 5) * 3), nod = (hash(i, sd + 6) - 0.5) * 16 + sway, low = 20 + 60 * hash(i, sd + 2) + far * 0.16, cloth = blend(c, rgb(['#5c302c', '#2c4454', '#64503c', '#3c4c34'][(i + sd + 9) % 4]!), 0.34);
        const H = (pts: readonly (readonly [number, number])[], m: number): (readonly [number, number])[] => smooth(pts.map(([a, b]) => [a * m + nod, b] as const));
        thing(p, { x: x - side * far + sway, y: y + low, sx: k, sy: k }, lit, (s) => {
          if (kind !== 1) { const up: (readonly [number, number])[] = [[4, -216], [19, -209], [25, -192], [22, -172], [15, -160], [17, -140], [20, -124]]; s.loft(H(up, -1), H(up, 1), blend(c, rgb('#2c1c18'), 0.3)); if (kind === 2) s.loft(H([[2, -232], [10, -226], [12, -218], [5, -210]], -1), H([[2, -232], [10, -226], [12, -218], [5, -210]], 1), c); }
          const slope = 8 * (q - 0.5); s.loft(smooth([[-14, -146], [-34, -136 + slope], [-66, -124 + slope], [-82, -96], [-90, 30]]), smooth([[14, -146], [34, -136 - slope], [66, -124 - slope], [82, -96], [90, 30]]), cloth);
          if (kind === 1) { const up: (readonly [number, number])[] = [[4, -218], [22, -210], [30, -190], [33, -164], [46, -138], [70, -112], [84, 30]]; s.loft(H(up, -1), H(up, 1), blend(cloth, [1, 0.9, 0.8], 0.1)); s.line([[nod - 2, -214], [nod * 0.6 - 4, -170], [-10, -120]], 1.4, blend(cloth, [1, 0.9, 0.8], 0.3), 0.4); }
        }, alpha);
        far += (78 + 66 * hash(i, sd + 7)) * size; }
    } else if (kind === 'leaf') for (let i = 0; i < (o.n ?? 3); i++) {
      // The broad leaves of a banana plant, torn by the wind.
      const bendy = Math.sin(time * 0.8 + i + side) * 8, far = 150 + 60 * hash(i, sd), up = 130 + i * 84, leaf = blend(c, rgb('#2c5c34'), 0.35 - i * 0.08);
      thing(p, { ...at, x: x + side * 20 }, lit, (s) => { const mid = smooth([[0, 20], [far * 0.3, -up * 0.8 + bendy * 0.3], [far * 0.75, -up + bendy], [far * 1.2, -up * 0.72 + bendy * 1.5]], 6), wide = (u: number): number => 30 * Math.sin(Math.min(1, u * 1.04) * Math.PI) ** 0.6; s.loft(mid.map(([a, b], j) => [a - 3, b - wide(j / (mid.length - 1))]), mid.map(([a, b], j) => [a + 3, b + wide(j / (mid.length - 1)) * (j % 3 ? 1 : 0.72)]), leaf); s.line(mid, 2.2, blend(leaf, [1, 0.95, 0.7], 0.34), 0.8); }, alpha);
    } else if (kind === 'lotus') for (let i = 0; i < (o.n ?? 5); i++) { const q = hash(i, sd), dx = 20 + i * 52 * size + q * 20, yy = y - 30 - 84 * hash(i, sd + 1) + Math.sin(time * 0.9 + i) * 2, r = (30 + 26 * hash(i, sd + 2)) * size; p.oval(x - side * dx, yy + 4, r * 1.03, r * 0.36, blend(c, rgb('#a8c8a0'), 0.34), alpha); p.oval(x - side * dx, yy + 6, r, r * 0.34, blend(c, rgb('#1c4038'), 0.5), alpha); p.line([[x - side * dx, yy + 6], [x - side * dx + r * 0.8, yy + 2]], 1.4, '#6c9078', 0.4 * alpha); }
    else if (kind === 'steps') for (let i = 3; i >= 0; i--) { const top = y - 26 - i * 34 * size, far = (210 - i * 44) * size, x0 = x + side * 30; slab(p, Math.min(x0, x0 - side * far), top, Math.max(x0, x0 - side * far), y + 10, `#${c.map((v) => Math.round(Math.min(1, v * (1.5 - i * 0.16)) * 255).toString(16).padStart(2, '0')).join('')}`, lit.colour, alpha); }
    else if (kind === 'pots') for (const [dx, dy, k] of [[34, 6, 1.9], [122, 24, 1.5]] as const) pot(p, { x: x - side * dx * size, y: y + dy, sx: k * size, sy: k * size }, lit, o.colour ?? '#2c1818');
    else if (kind === 'prow') thing(p, { ...at, y: y + Math.sin(time * 1.2) * 4 }, lit, (s) => { s.loft(smooth([[-40, -34], [70, -44], [170, -92], [236, -176]], 6), smooth([[-40, 60], [90, 60], [196, -30], [242, -172]], 6), blend(c, rgb('#3c2418'), 0.4)); s.line(smooth([[-40, -24], [72, -32], [174, -80]], 6), 2, blend(c, rgb('#c89058'), 0.5), 0.6); for (let i = 0; i < 4; i++) s.limb([[i * 42 - 10, -38 - i * i * 4], [i * 42 - 6, 20]], [3, 3], c, { steps: 2 }); }, alpha);
    else if (kind === 'trunk') thing(p, { ...at, x: at.x + 30 * at.sx }, lit, (s) => { const b = Math.sin(time * 0.4) * 2; s.loft(smooth([[-60, -900], [-56, -600], [-64, -300], [-70, 20]], 6), smooth([[22 + b, -900], [14 + b, -620], [26, -300], [62, 20]], 6), blend(c, rgb('#3c2820'), 0.3)); for (let i = 0; i < 6; i++) s.line([[-30 + i * 9, -760 + i * 90], [-26 + i * 10, -600 + i * 90]], 1.6, blend(c, rgb('#8c6c54'), 0.4), 0.5); }, alpha);
    else for (let i = 0; i < (o.n ?? 7); i++) { const dx = -6 + i * 19 + 10 * hash(i, sd), long = (430 - i * 42 + 130 * hash(i, sd + 1)) * size, sw = Math.sin(time * 0.7 + i) * 5; thing(p, { ...at, y: y - 844 }, lit, (s) => { s.limb([[dx, -10], [dx + 4 * Math.sin(i), long * 0.5], [dx + sw, long]], [3.4, 2.4, 0.8], c, { steps: 5, rim: 0.6 }); }, alpha); }
  }
  p.camera = shown;
}
/** The camera as a way through a few places: at each second where it looks and how near it is. */
export function frame(s: number, way: readonly (readonly [number, number, number, number])[]): [number, number, number, number] {
  const k = way.findIndex(([at]) => at > s), a = way[k < 0 ? way.length - 1 : Math.max(0, k - 1)]!, b = way[k < 0 ? way.length - 1 : k]!, t = a === b ? 0 : ease(a[0], b[0], s);
  return [mix(a[1], b[1], t), mix(a[2], b[2], t), mix(a[3], b[3], t), 1];
}
