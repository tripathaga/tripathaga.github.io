import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { FOLK, TREES } from './plates2.ts';
import { WALKERS } from './plates4.ts';
import { bird } from './jahnu.ts';
import { wrap } from './plain.ts';
import { edge } from './fore.ts';
import { touchable, type Moving } from './things.ts';

/** Prayag, where the Yamuna comes to her: the meeting of the waters, the three who hear it, and their way home. `s` is the second of the whole film. */
/** The eye over level ground: where the far end lies in the picture, how high the eye is, and how far it stands aside. */
export interface View { x: number; level: number; high: number; aside: number }
export interface Seen { x: number; y: number; size: number }
export const seen = (v: View, x: number, z: number): Seen => ({ x: v.x + (x - v.aside) / z, y: v.level + v.high / z, size: 1 / z });
export const colours = (...c: string[]): Rgb[] => c.map(rgb);
/** Three colours from far to near. */
export const tone = ([a, b, c]: readonly Rgb[], z: number): Rgb => { const near = Math.min(1, 0.72 / z); return near < 0.35 ? blend(a!, b!, near / 0.35) : blend(b!, c!, (near - 0.35) / 0.65); };
export const DEPTHS = [90, 40, 22, 14, 10, 7.5, 6, 4.8, 3.9, 3.2, 2.6, 2.1, 1.7, 1.4, 1.15, 0.95, 0.78, 0.64, 0.5];
/** A level piece of the picture between two edges, each given for every distance. Without edges it goes on for ever. */
export function level(p: Painter, v: View, name: string, c: readonly Rgb[], from?: (z: number) => number, to?: (z: number) => number, o: { alpha?: number; fade?: [number, number]; near?: number; far?: number } = {}): void {
  const w = p.wide + 20, zs = DEPTHS.filter((z) => z > (o.near ?? 0) && z < (o.far ?? 999));
  // Where a piece begins or ends, its edge is rounded.
  if (o.far) zs.unshift(o.far, ...[0.02, 0.06, 0.13, 0.24, 0.4].map((d) => o.far! - d).filter((z) => z > 0.45)); if (o.near) zs.push(o.near);
  zs.sort((a, b) => b - a);
  const [fa, fb] = o.fade ?? [1, 1];
  p.strip(name, zs.flatMap((z) => { const t = tone(c, z), y = v.level + v.high / z, a = from ? seen(v, from(z), z).x : 195 - w, b = to ? seen(v, to(z), z).x : 195 + w; return [Math.max(-3000, a), y, ...t, fa, Math.min(3400, b), y, ...t, fb]; }), o.alpha);
}
/** Where the far end of the land melts into the sky: a low line of trees in the haze. Without `trees` only the haze. */
export function horizon(p: Painter, v: View, haze: Rgb, trees?: Rgb, high = 9): void {
  const w = p.wide + 20, out: number[] = [];
  if (trees) { const n = Math.round(w / 3.4); for (let i = 0; i <= n; i++) { const x = 195 - w + (i / n) * 2 * w, k = (x - v.x + v.aside * 0.06) * 0.05; out.push(x, v.level - high * (0.55 + 0.3 * Math.sin(k) + 0.25 * Math.sin(k * 2.7 + 1) + 0.16 * Math.sin(k * 6.1)), ...trees, 0.85, x, v.level + 3, ...trees, 0.85); } p.strip('trees', out); }
  const band = (a: number, y0: number, b: number, y1: number) => { p.strip('haze', [195 - w, v.level + y0, ...haze, a, 195 + w, v.level + y0, ...haze, a, 195 - w, v.level + y1, ...haze, b, 195 + w, v.level + y1, ...haze, b]); };
  band(0, -46, 0.5, -4); band(0.5, -4, 0.7, 2); band(0.7, 2, 0, 34);
}
/** Small waves over the whole water, some light and some dark, that come nearer as the eye goes on. */
export function waves(p: Painter, v: View, o: { gone: number; time: number; n: number; light: string; dark: string; alpha: number; far?: number; /** Where there is water, left and right, at each distance. */ from?: (z: number) => number; to?: (z: number) => number }): void {
  const far = o.far ?? 9, n = Math.round(o.n * Math.min(2.4, p.wide / 195)), w = p.wide + 60;
  for (const bright of [false, true]) {
    const out: number[] = [], c = rgb(bright ? o.light : o.dark);
    for (let i = 0; i < n; i++) {
      const u = (hash(i, bright ? 71 : 72) * far - o.gone) % far, z = 0.5 + (u < 0 ? u + far : u), y = v.level + v.high / z; if (y > 1000) continue;
      const span = 2 * w, x = 195 - w + wrap(hash(i, 73) * span + ((v.x - 195) * z - v.aside) / z + o.time * (3 + 14 / z), span), k = Math.min(1.7, 1 / z), half = (12 + hash(i, 74) * 46) * k, tall = (0.8 + hash(i, 75) * 1.9) * k, q = y + Math.sin(o.time * 1.7 + i) * 2.4 * k, at = (x - v.x) * z + v.aside; if ((o.from && at - half * z < o.from(z)) || (o.to && at + half * z > o.to(z))) continue;
      const a = soft(z, far + 0.4, 0.5) * (0.3 + 0.7 * Math.max(0, Math.sin(o.time * (1.2 + hash(i, 76)) + i))), four = [[x - half, q], [x, q - tall], [x, q + tall], [x + half, q]];
      if (out.length) out.push(...out.slice(-6), ...four[0]!, ...c, a);
      for (const e of four) out.push(...e, ...c, a);
    }
    if (out.length) p.strip(bright ? 'dash1' : 'dash0', out, o.alpha);
  }
}
/** Things that stand on the ground, drawn from far to near. */
export class Row {
  private readonly all: { z: number; draw: () => void }[] = [];
  constructor(private readonly p: Painter, private readonly v: View) {}
  put(x: number, z: number, half: number, draw: (q: Seen) => void): void { const q = seen(this.v, x, z); if (Math.abs(q.x - 195) < this.p.wide + half * q.size + 10) this.all.push({ z, draw: () => { draw(q); } }); }
  draw(): void { this.all.sort((a, b) => b.z - a.z); for (const x of this.all) x.draw(); }
}
/** Nothing comes or goes at once: it grows out of the haze, and is let go before it touches the eye. */
export const soft = (z: number, far: number, near = 0.7): number => Math.min(1, Math.max(0, (far - z) * 0.5)) * Math.min(1, Math.max(0, (z - near) * 4));

export const BROWN = colours('#e6d4ae', '#b89a6a', '#6b5636'), GREEN = colours('#b9d6c4', '#3f958c', '#0f5054');
const NOON = colours('#6aa3cc', '#a9cede', '#e6e8d2', '#f8ecc8', '#f8ecc8');

/** Today: the brown water and the green one come together below the fort. */
export function meeting(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m;
  const up = ease(399.5, 407, s), gone = (s - 387) * 0.86 + time * 0.03, tip = 11.7 - (s - 387) * 0.86, TIP = 250;
  const v: View = { x: 195 - look * 60, level: mix(486, 430, up), high: mix(230, 450, up), aside: mix(-20, TIP + 30, ease(393.5, 402.5, s)) + Math.sin(s * 0.4) * 24 };
  p.sky(NOON, [0.24, 0.44, 0.56]);
  const sun = v.x + 110; p.glow(sun, 250, 300, '#fff0c8', 0.3, 1, undefined, 0); p.glow(sun, 250, 30, '#fffdf0', 1);
  for (let i = 0; i < 6; i++) p.glow(195 - p.wide - 100 + wrap(hash(i, 1) * 1400 + time * 5, p.wide * 2 + 200) - look * 20, 150 + i * 40, 150, '#ffffff', 0.35, 0.16, undefined, 0);
  // The line between the two waters, never at rest.
  const touch = answer('waters'), seam = (z: number) => TIP + Math.sin((z + gone) * 0.9) * 46 + Math.sin((z + gone) * 2.6 + time * 0.5) * (17 + touch * 20) - 14 * Math.max(0, z - tip);
  level(p, v, 'green', GREEN);
  level(p, v, 'brown', BROWN, undefined, seam);
  level(p, v, 'mingle', BROWN, seam, (z) => seam(z) + 70 + 24 * Math.sin((z + gone) * 4), { fade: [1, 0] });
  for (const k of [0, 1]) p.marks('flow', { x: v.x, y: v.level, eye: v.high, half: 1500, gone: gone * (1 + k * 0.25) + time * 0.3 * k, far: 11, near: 0.5, dark: rgb('#2f6a66'), light: rgb('#fffbe6'), alpha: k ? 0.3 : 0.36 });
  waves(p, v, { gone, time, n: 90, light: '#fff8e0', dark: '#3c5a50', alpha: 0.55 });
  // Where they touch there are eddies, and a little foam.
  for (let i = 0; i < 46; i++) { const z = 0.6 + wrap(hash(i, 2) * 9 - gone, 9); if (z < tip) continue; const q = seen(v, seam(z) + (hash(i, 3) - 0.5) * 60, z), a = time * (1 + hash(i, 4)) + i; p.glow(q.x + Math.cos(a) * 8 * q.size, q.y, (16 + touch * 16) * q.size, i % 3 ? '#ffffff' : '#ffe2a6', (0.5 + 0.3 * Math.sin(a)) * soft(z, 9.6, 0.6), 0.34, undefined, 0); }
  horizon(p, v, rgb('#f6ecc8'), rgb('#9fb59c'));
  // The left bank, low and sandy.
  const bank = (z: number) => -560 - Math.sin((z + gone) * 0.8) * 60 - Math.sin((z + gone) * 2.1) * 20;
  level(p, v, 'bank', colours('#dfe2c0', '#dcc894', '#b89860'), undefined, bank);
  // The land between them, which ends here.
  const land = (z: number) => TIP + Math.sin((z + gone) * 1.7) * 22, tongue = (z: number) => Math.max(0, tip - z);
  if (tip > 0.5) level(p, v, 'land', colours('#dfd8b4', '#d8bf8a', '#a8854e'), (z) => land(z) + 30 - 60 * Math.min(1, tongue(z)) ** 0.5, (z) => land(z) + 30 + Math.min(1700, tongue(z) ** 0.5 * 300 + tongue(z) ** 1.2 * 130), { far: tip });
  const haze = rgb('#e9ebd4'), row = new Row(p, v), fog = (z: number): readonly [Rgb, number] => [haze, Math.min(0.8, z / 13)];
  for (let i = 0; i < 26; i++) { const z = 0.6 + wrap(i * 0.55 + hash(i, 5) * 0.3 - gone, 14.3); row.put(-900 - hash(i, 6) * 1300, z, 200, (q) => { p.plate('broad', { x: q.x, y: q.y, sx: 1 + Math.sin(time + i) * 0.01, sy: 1 }, { part: [i % TREES, TREES], size: (230 + hash(i, 7) * 120) * q.size, fog: fog(z), alpha: soft(z, 14.5) }); }); }
  // Akbar's fort stands behind the tip, on the side of the Yamuna.
  const fz = tip - 1.5; if (fz > 0.7) row.put(TIP + 470, fz, 700, (q) => { const k = 1.75 * q.size; p.plate('fort', { x: q.x, y: q.y, sx: k, sy: k }, { fog: fog(fz), alpha: soft(fz, 99, 0.75) }); touchable('fort', q.x, q.y - 50 * k, 130 * k); });
  for (let i = 0; i < 7; i++) { const z = tip - 0.5 - i * 0.12; if (z > 0.7) row.put(TIP + 130 + i * 46, z, 60, (q) => { p.plate('today', { x: q.x, y: q.y, sx: i % 2 ? -1 : 1, sy: 1 }, { part: [(i * 3) % FOLK, FOLK], size: 74 * q.size, fog: fog(z), alpha: soft(z, 99) }); }); }
  for (let i = 0; i < 16; i++) { const z = tip - 0.25 - i * 0.16; if (z > 0.6) row.put(TIP + 30 + hash(i, 20) * 40 + (i % 3) * 150 * Math.min(1, i / 5), z, 60, (q) => { const k = (0.55 + hash(i, 21) * 0.4) * q.size; p.plate('reeds', { x: q.x, y: q.y + 6 * k, sx: k * (1 + Math.sin(time * 1.3 + i) * 0.03), sy: k }, { fog: fog(z), alpha: soft(z, 99, 0.6) }); }); }
  // Boats bring people to the very line.
  for (let i = 0; i < 15; i++) {
    const z = 0.8 + wrap(tip + 1.1 + i * 0.85 - 0.8, 13), x = TIP + (i % 2 ? 1 : -1) * (100 + hash(i, 8) * 210) - 10 * (z - tip); if (z < tip + 0.5) continue;
    row.put(x, z, 130, (q) => { const k = 1.25 * q.size, rock = Math.sin(time * 1.5 + i) * 3 * k + answer('boats') * Math.sin(time * 6 + i) * 6 * k; p.plate('boat', { x: q.x, y: q.y + rock, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: fog(z), alpha: soft(z, 13.5, 0.85) }); if (z > 1 && z < 6) touchable('boats', q.x, q.y - 20 * k, 50 * k + 10); });
  }
  row.draw();
  const w = seen(v, seam(Math.max(2, tip + 0.6)), Math.max(2, tip + 0.6)); touchable('waters', w.x, w.y, 50);
  for (let i = 0; i < 13; i++) { const u = time * 0.24 + hash(i, 9) * 6; bird(p, 195 + Math.sin(u) * (70 + hash(i, 10) * p.wide * 0.8) - look * 40, 300 + hash(i, 11) * 210 + Math.cos(u * 1.3) * 30, 8 + hash(i, 12) * 9, time * 5 + i * 1.7, '#fdfdf6', 0.9); }
  // The boat that carries the visitor.
  edge(p, 'prow', { side: 1, size: 1.1, time, aside: -look * 110 + 300 * (1 - ease(390, 393, s)) + 300 * ease(405.5, 408, s), lit: { x: 195, y: 300, colour: '#fff4d0' } });
}

const LATE = colours('#33406e', '#8a5a7c', '#e8875c', '#fcc878', '#fcc878'), FIRST = colours('#0f1638', '#2b2c5c', '#6a4670', '#c9705a', '#c9705a');
/** Long ago: three walk through the great forest until the sun hangs low, and hear the two waters. */
export function walk(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, late = ease(417, 426, s), out = ease(417, 423.5, s), step = (s - 407) * 0.62 * (1 - 0.42 * ease(421, 427, s)), gone = step + time * 0.01;
  const v: View = { x: 195 + Math.sin(s * 0.5) * 16 - look * 60, level: 468, high: 236, aside: Math.sin(s * 0.33) * 30 + 120 * ease(417, 426, s) };
  p.near(262, 480, 1 + 0.3 * ease(420, 429, s), ease(420, 429, s));
  p.sky(LATE.map((c, i) => blend(c, FIRST[i]!, late)), [0.2, 0.38, 0.54]);
  const sun = mix(410, 478, ease(408, 424, s)); p.glow(v.x + 20, sun, 330, '#ffa050', 0.5 * (1 - 0.5 * late), 1, undefined, 0); p.glow(v.x + 20, sun, 34, '#fff0c4', 1 - late);
  for (let i = 0; i < 50; i++) p.glow(195 + (hash(i, 1) - 0.5) * p.wide * 2, hash(i, 2) * 260, 1.6 + hash(i, 3) * 1.6, '#eef0ff', late * (0.4 + 0.6 * Math.sin(time + i) ** 2));
  // Beyond the trees, the two waters, and where they strike each other.
  const call = answer('sound'), hear = Math.max(ease(413.5, 416.5, s) * 0.6, out);
  const shore = 3.1 + Math.max(0, 426 - s) * 0.42, water = colours('#ffcf90', '#b87a66', '#5a3a58'), other = colours('#c8b8a0', '#4a7480', '#1c3a58');
  horizon(p, v, blend(rgb('#ffc07a'), rgb('#a85a60'), late), blend(rgb('#8a4a4a'), rgb('#3a2244'), late), 14);
  const ground = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#1c1530'), 0.45 * late));
  level(p, v, 'far', ground(water), undefined, () => 0, { near: shore }); level(p, v, 'far2', ground(other), () => 0, undefined, { near: shore });
  for (let i = 0; i < 60; i++) { const z = shore + hash(i, 4) ** 2 * 7, side = i % 2 ? 1 : -1, u = (hash(i, 5) + time * 0.12) % 1, q = seen(v, side * (1 - u) * 800, z); p.glow(q.x, q.y, 60 * q.size, side < 0 ? '#ffe0a8' : '#c8ecf0', hear * Math.sin(u * 3.1) * 0.6, 0.16, undefined, 0); }
  for (let i = 0; i < 30; i++) { const u = (hash(i, 6) + time * (0.6 + hash(i, 7) * 0.4)) % 1, q = seen(v, (hash(i, 8) - 0.5) * 220, shore + 0.3 + hash(i, 9) * 4); p.glow(q.x, q.y - Math.sin(u * 3.14) * (50 + call * 90) * q.size, (20 + call * 16) * q.size, '#fff8e4', hear * (1 - u) * 0.8, 1, undefined, 0); }
  if (hear > 0) for (let i = 0; i < 4; i++) { const u = (i / 4 + time * 0.16) % 1, q = seen(v, 0, shore + 1.5); p.ring(q.x, q.y, 20 + u * (210 + call * 160), 2, '#ffe9c0', hear * (1 - u) * (0.24 + call * 0.5) * (1 - ease(424, 427, s))); }
  level(p, v, 'soil', ground(colours('#a8705a', '#70483c', '#33202a')), undefined, undefined, { far: shore });
  const way = (z: number) => Math.sin((z + gone) * 0.9) * 90 * Math.min(1, Math.max(0, z - 1.6)) + Math.sin((z + gone) * 2.3) * 16;
  for (const side of [-1, 1]) level(p, v, 'path', ground(colours('#e0a070', '#a06c4c', '#553632')), (z) => way(z), (z) => way(z) + side * (120 + Math.sin((z + gone) * 3) * 16), { far: shore, fade: [0.9, 0] });
  p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 1100, gone, far: Math.min(9, shore), near: 0.5, dark: rgb('#1c1018'), light: rgb('#ffc07c'), alpha: 0.4 });
  const row = new Row(p, v), haze = blend(rgb('#e0865c'), rgb('#4a2c50'), late), fog = (z: number): readonly [Rgb, number] => [haze, Math.min(0.72, Math.max(0, z - 1) / 11)];
  // The forest. It opens in front of them.
  for (let i = 0; i < 40; i++) {
    const side = i % 2 ? 1 : -1, z = 0.55 + wrap(i * 0.3 + hash(i, 10) * 0.2 - gone, 12), x = side * (190 + hash(i, 11) * 260 + (i % 4 > 1 ? 420 : 0) + out * (120 + Math.max(0, z - 1.4) * 260)); if (z > shore + 0.2) continue;
    row.put(x, z, 150, (q) => { const k = (1.1 + hash(i, 12) * 0.4) * q.size; p.plate('trunk', { x: q.x, y: q.y, sx: side * k, sy: k * 1.3 }, { fog: fog(z), alpha: soft(z, 12.4, 0.6) * Math.min(1, (shore + 0.2 - z) * 3) }); });
    if (i % 2 === 0 && z < shore) row.put(x * 1.25, z + 0.05, 200, (q) => { p.plate('broad', { x: q.x, y: q.y + 6 * q.size, sx: 1, sy: 1 + Math.sin(time + i) * 0.008 }, { part: [i % TREES, TREES], size: 210 * q.size, fog: [fog(z)[0], Math.min(0.9, fog(z)[1] + 0.2)], alpha: soft(z, 12.4, 0.8) }); });
  }
  // Deer stand in the way, look up, and are gone.
  for (let i = 0; i < 6; i++) { const z = 1 + wrap(i * 1.3 + 2.6 - gone * 1.1, 8), side = i % 2 ? 1 : -1, run = Math.max(1 - ease(1.6, 3.2, z), answer('deer')); if (z < shore) row.put(side * (170 + run * 330), z, 60, (q) => { const k = 0.95 * q.size; p.plate('deer', { x: q.x, y: q.y - run * Math.abs(Math.sin(time * 7 + i)) * 50 * q.size, sx: side * k, sy: k }, { fog: fog(z), alpha: soft(z, 8.6, 1) }); if (z < 5) touchable('deer', q.x, q.y - 26 * k, 40 * k + 14); }); }
  const water0 = seen(v, -240, shore + 0.9); touchable('sound', water0.x, water0.y, 44);
  // The home of Bharadvaja, its smoke, and its light.
  const hz = 2.35 + Math.max(0, 426.5 - s) * 0.5;
  const puff = seen(v, 262, hz); for (let i = 0; i < 16; i++) { const u = (i / 16 + time * 0.05) % 1; p.glow(puff.x + Math.sin(u * 5 + time * 0.3) * 30 * u + u * 50, puff.y - 70 * puff.size - u * 250, 20 + u * 60, '#c08a80', ease(411, 414, s) * 0.2 * Math.sin(u * 3.14) * (1 + answer('ashram') * 0.6), 1, undefined, 0); }
  row.put(262, hz, 260, (q) => { const k = 1.95 * q.size, lit = ease(414, 419, s); p.glow(q.x, q.y - 30 * k, 240 * k, '#ffb050', (0.3 + 0.4 * late + answer('ashram') * 0.3) * lit, 0.8, undefined, 0); p.plate('ashram', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [haze, Math.min(0.6, (hz - 2) / 8)], alpha: lit });
    for (let i = 0; i < 12; i++) { const u = (hash(i, 13) + time * (0.9 + hash(i, 14))) % 1; p.glow(q.x - 46 * k + (hash(i, 15) - 0.5) * 16 * k * (1 - u), q.y - u * 34 * k, (13 - u * 9) * k, u < 0.4 ? '#fff0b0' : '#ff9a40', (1 - u) * lit, 1.4, undefined, 0); }
    touchable('ashram', q.x, q.y - 60 * k, 90 * k); });
  // They go one behind the other: Lakshmana, Sita, Rama.
  const still = ease(425, 427.5, s);
  for (const [i, x, z] of [[0, -62, 2.15], [1, 0, 1.95], [2, 66, 1.8]] as const) row.put(x, z, 60, (q) => { const t = (s * 4.6 + i * 1.4) * (1 - still * 0.0), sway = (1 - still) * Math.sin(t); p.oval(q.x, q.y + 2, 42 * q.size, 8 * q.size, rgb('#1a0e16'), 0.45); p.plate('walkers', { x: q.x + sway * 3, y: q.y - Math.abs(sway) * 7 * q.size, sx: i === 1 ? 1 : -1, sy: 1 }, { part: [i, WALKERS], size: 250 * q.size }); touchable(i === 1 ? 'sita' : i ? 'rama' : 'lakshmana', q.x, q.y - 120 * q.size, 44 * q.size + 8); });
  row.draw();
  // Fireflies, and light between the trunks.
  for (let i = 0; i < 24; i++) { const u = time * 0.3 + i; p.glow(195 + Math.sin(u + i * 2.3) * p.wide, 420 + hash(i, 16) * 320 + Math.cos(u * 1.7) * 30, 4, '#ffe9a0', (0.3 + 0.7 * late) * Math.sin(time * 1.6 + i * 3) ** 2); }
  edge(p, 'trunk', { side: -1, size: 1, time, aside: -look * 110 - 120 * ease(417, 423, s), lit: { x: 215, y: 430, colour: '#ff9c58' }, colour: '#1c0f18' });
}

const ALOFT = colours('#3f83bd', '#7fb8d8', '#cfe3e0', '#f6e6c2', '#f6e6c2');
/** Fourteen years later: they fly home, and she lies below them. */
export function flight(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, gone = (s - 426) * 0.31, sink = ease(441, 449, s), turn = Math.sin(s * 0.42) * 0.5;
  const v: View = { x: 195 - look * 70 + turn * 50, level: 300, high: mix(760, 560, sink), aside: 0 };
  p.near(195, 400, mix(1.5, 1, ease(427, 433, s)) + 0.12 * sink, 1 - ease(428, 433, s) * 0.9);
  p.sky(ALOFT, [0.14, 0.26, 0.36]);
  p.glow(v.x - 90, 210, 280, '#fff2cc', 0.34, 1, undefined, 0); p.glow(v.x - 90, 210, 30, '#fffef4', 1);
  // The land, far down: woods and clearings.
  level(p, v, 'land', colours('#d8dfc0', '#7fa070', '#47704c'));
  for (const [half, far, dark, light] of [[2600, 12, '#335a40', '#a8bf7c'], [1700, 8, '#2c5440', '#d8cf8c']] as const) p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half, gone, far, near: 0.7, dark: rgb(dark), light: rgb(light), alpha: 0.55 });
  // Woods, like dark moss, and fields between them.
  for (let i = 0; i < 90; i++) { const z = 0.8 + wrap(hash(i, 1) ** 1.5 * 10 - gone, 10), q = seen(v, (hash(i, 2) - 0.5) * (1400 + z * 900), z); if (Math.abs(q.x - 195) < p.wide + 190 * q.size && q.y < 940) for (let k = 0; k < 3; k++) p.oval(q.x + (k - 1) * 70 * q.size, q.y + (k % 2) * 14 * q.size, (70 + hash(i, 3 + k) * 70) * q.size, (22 + hash(i, 6 + k) * 20) * q.size, blend(rgb(i % 4 === 3 ? '#a9b467' : '#3a6a48'), rgb('#d8dfc0'), Math.min(0.8, z / 12)), 0.55 * soft(z, 10.6)); }
  // The rivers. Seen from the south: the Yamuna comes from the left, Ganga from straight ahead, and both go on to the right.
  const j = 7.2 - gone, shine = answer('below'), PALE = rgb('#dfe5d0');
  type Way = [number, number][];
  const bend = (points: readonly (readonly [number, number])[]): Way => { const q: Way = []; for (let i = 0; i < points.length - 1; i++) for (let k = 0; k < 12; k++) { const a = points[Math.max(0, i - 1)]!, b = points[i]!, d = points[i + 1]!, e = points[Math.min(points.length - 1, i + 2)]!, t = k / 12, f = (n: 0 | 1) => 0.5 * (2 * b[n] + (d[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * d[n] - e[n]) * t * t + (3 * b[n] - a[n] - 3 * d[n] + e[n]) * t ** 3); q.push([f(0), f(1)]); } return q; };
  const lay = (q: Way, half: (u: number) => number, c: (u: number) => Rgb, a: (u: number) => number) => { const out: number[] = []; q.forEach(([x, z], i) => { const b = q[Math.max(0, i - 1)]!, d = q[Math.min(q.length - 1, i + 1)]!, dx = d[0] - b[0], dz = (d[1] - b[1]) * 760, l = Math.hypot(dx, dz) || 1, u = i / (q.length - 1); for (const k of [-1, 1]) { const o = seen(v, x - (k * dz * half(u)) / l, Math.max(0.55, z + (k * dx * half(u)) / l / 760)); out.push(o.x, o.y, ...blend(c(u), PALE, Math.min(0.75, Math.max(0, z) / 14)), a(u)); } }); p.strip('way', out); };
  if (j > -1.5) {
    const green = bend([[-5200, j - 1], [-3000, j + 0.5], [-1500, j - 0.45], [-420, j + 0.06], [500, j], [1500, j - 0.4], [3200, j + 0.3], [5600, j - 0.3]]), brown = bend([[-900, j + 15], [800, j + 8], [-420, j + 4.4], [260, j + 2], [-60, j + 0.85], [120, j + 0.08]]);
    const one = () => 1, wide = (u: number) => 130 + 70 * ease(0.5, 0.64, u), sand = rgb('#ecdcae'), G = rgb('#2f8f8c'), B = rgb('#c8a66c'), M = rgb('#8fa584');
    lay(green, (u) => wide(u) + 60, () => sand, one); lay(brown, () => 215, () => sand, (u) => 1 - ease(0.93, 0.98, u));
    lay(green, wide, (u) => blend(G, M, ease(0.55, 0.72, u)), one); lay(brown, () => 150, (u) => blend(B, M, ease(0.9, 1, u) * 0.5), (u) => 1 - ease(0.93, 1, u));
    // The brown one goes on beside the green one for a while.
    lay(bend([[60, j + 0.16], [700, j + 0.1], [1500, j - 0.27], [2600, j + 0.06]]), () => 62, () => B, (u) => 0.85 * (1 - ease(0.35, 1, u)) * ease(0, 0.12, u));
    for (const [q, light] of [[green, '#e4fff4'], [brown, '#fffbe0']] as const) for (let i = 0; i < 30; i++) { const u = (hash(i, 9) + time * 0.02) % 1, a = q[Math.floor(u * (q.length - 1))]!; if (a[1] < 0.7) continue; const o = seen(v, a[0] + (hash(i, 10) - 0.5) * 200, a[1] + (hash(i, 11) - 0.5) * 0.2); if (Math.abs(o.x - 195) < p.wide + 40) p.glow(o.x, o.y, (56 + shine * 70) * o.size, light, Math.max(0, Math.sin(time * 2 + i * 2)) * (0.7 + shine * 0.4), 0.26, undefined, 0); }
    if (j > 0.9) { const q = seen(v, 120, j); p.glow(q.x, q.y, 300 * q.size + 30, '#fff0c0', 0.3 + shine * 0.5, 0.4, undefined, 0); touchable('below', q.x, Math.min(740, q.y), 60);
      // Smoke still rises from the same home.
      const h = seen(v, -230, j + 0.5); for (let i = 0; i < 7; i++) { const u = (i / 7 + time * 0.08) % 1; p.glow(h.x + u * 20, h.y - u * 90 * (h.size + 0.2), 8 + u * 20, '#ffffff', 0.4 * (1 - u), 1, undefined, 0); } }
  }
  horizon(p, v, rgb('#f4ecd0'));
  const cloud = (i: number, front: boolean) => {
    const z = 0.75 + wrap(i * 0.9 - gone * 2.4 - time * 0.02, 9); if (front !== z < 1.9) return;
    const side = i % 2 ? 1 : -1, x = v.x + (side * (330 + hash(i, 6) * 900)) / z, y = 330 + ((hash(i, 7) * 560) / z) * (i % 3 ? 1 : 0.3), a = soft(z, 9.6, 0.8) * (front ? 0.5 : 0.8);
    for (let k = 0; k < 6; k++) p.glow(x + (k - 2.5) * 74 / z, y - Math.sin(k * 1.2) * 26 / z, (150 + hash(k, i) * 70) / z, '#ffffff', a * 0.5, 0.5, undefined, 0);
  };
  for (let i = 0; i < 10; i++) cloud(i, false);
  // White swans draw it.
  const cx = 195 - look * 26 + Math.sin(time * 0.7) * 5 + turn * 26, cy = mix(506, 490, sink) + Math.sin(time * 1.1) * 7, K = 0.66, call = answer('swans');
  const swans = [[-96, 250], [96, 250], [-48, 298], [48, 298], [0, 336]] as const;
  for (const [i, [dx, dy]] of swans.entries()) {
    const x = cx + dx * 0.98 + turn * dy * 0.12, y = cy - dy * 0.8 + Math.sin(time * 1.6 + i) * 5, k = mix(1.02, 0.8, (dy - 250) / 86), beat = Math.sin(time * (4.2 + call * 5) + i * 0.5);
    p.line([[cx + dx * 0.22, cy - 24 * K], [(x + cx) / 2, (y + cy) / 2 + 26], [x, y + 16 * k]], 1.6, '#ffe2a0', 0.75);
    for (const side of [-1, 1]) { const out: number[] = []; for (let q = 0; q <= 10; q++) { const u = q / 10, wx = x + side * (5 + u * 70) * k, wy = y - 2 * k - beat * (u ** 1.3) * 34 * k - Math.sin(u * 2.6) * 9 * k, c = blend(rgb('#ffffff'), rgb('#b8c8dc'), u * 0.7); out.push(wx, wy, ...c, 1, wx - side * u * 6 * k, wy + (19 - u * 14) * k, ...blend(c, rgb('#8fa6c4'), 0.5), 1); } p.strip('wing', out); }
    p.plate('swan', { x, y, sx: k, sy: k * 0.7 });
    if (i === 4) touchable('swans', cx, cy - 236, 74);
  }
  p.glow(cx, cy - 60, 170, '#ffe6a0', 0.3 + answer('chariot') * 0.4, 1, undefined, 0);
  p.plate('pushpaka', { x: cx, y: cy, sx: K, sy: K });
  touchable('chariot', cx, cy - 150 * K, 56); touchable('sita', cx + 24 * K, cy - 60 * K, 34);
  for (let i = 0; i < 10; i++) cloud(i, true);
  // Petals of light trail behind.
  for (let i = 0; i < 18; i++) { const u = (hash(i, 8) + time * 0.35) % 1; p.glow(cx + (hash(i, 9) - 0.5) * 220 * (1 + u), cy + 20 + u * 230, 5, '#fff2c0', (1 - u) * 0.9); }
}
