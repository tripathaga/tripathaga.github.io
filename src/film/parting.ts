import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { TREES } from './plates2.ts';
import { BEARERS, PALMS } from './plates8.ts';
import { bird } from './jahnu.ts';
import { wrap } from './plain.ts';
import { clouds, road, starry } from './patna.ts';
import { colours, horizon, level, Row, seen, soft, waves, type View } from './prayag.ts';
import { KNEEL, play, thing, walks, type Pose } from './act.ts';
import { role, stage } from './cast.ts';
import { frame } from './fore.ts';
import { touchable, type Moving } from './things.ts';

/** From Patna to where she parts: the rock of Jahnu, those who carry her water, how she followed the wrong man, how her great stream went to the east, and the first of Bengal. `s` is the second of the whole film. */
type Fog = readonly [Rgb, number];
const fade = (a: readonly Rgb[], b: readonly Rgb[], t: number): Rgb[] => a.map((c, i) => blend(c, b[i]!, t));

/** Rain far and near, in fine slanting lines. */
function rain(p: Painter, time: number, much: number): void {
  if (much <= 0) return;
  const out: number[] = [], c = rgb('#e6f0f4'), w = p.wide + 20;
  for (let i = 0; i < 90; i++) { const u = (hash(i, 1) + time * (0.9 + hash(i, 2) * 0.5)) % 1, x = 195 - w + hash(i, 3) * 2 * w - u * 40, y = -40 + u * 940, l = 16 + hash(i, 4) * 26, a = 0.12 + 0.2 * hash(i, 5), four = [[x, y], [x + 1.3, y], [x - l * 0.14, y + l], [x - l * 0.14 + 1.3, y + l]]; if (out.length) out.push(...out.slice(-6), ...four[0]!, ...c, a); for (const q of four) out.push(...q, ...c, a); }
  p.strip('rain', out, much);
}

const MONSOON = colours('#3e5878', '#7890a0', '#c8c4b0', '#f4d8a8', '#f4d8a8');
/** In the rains. Out of the haze comes a rock that stands in her, with a temple on it. */
export function rock(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, gone = (s - 984) * 0.5 + time * 0.012, v: View = { x: 195 - look * 60, level: 448, high: 250, aside: Math.sin(s * 0.35) * 24 };
  const near = ease(996, 1001, s); p.near(210, 420, 1 + 0.5 * near, near);
  p.sky(MONSOON, [0.2, 0.38, 0.52]); clouds(p, 60, time, look, ['#2c4058', '#f4ecd8'], 0.36); p.glow(v.x + 130, 400, 300, '#ffe0a0', 0.34, 0.7, undefined, 0);
  const haze = rgb('#e4d4b4'), fog = (z: number): Fog => [haze, Math.min(0.8, z / 12.5)];
  level(p, v, 'water', colours('#ecd8b0', '#b49c78', '#5c5648'), undefined, undefined, { near: 0.35 }); p.marks('flow', { x: v.x, y: v.level, eye: v.high, half: 1700, gone: gone - time * 0.16, far: 11, near: 0.5, dark: rgb('#5c5040'), light: rgb('#fff0cc'), alpha: 0.3 });
  waves(p, v, { gone, time, n: 100, light: '#fff4d8', dark: '#5a4c3e', alpha: 0.55 }); horizon(p, v, rgb('#f0dcb4'), rgb('#8c9a84'), 8);
  level(p, v, 'bank', colours('#c4c8a0', '#7c9460', '#3e5c3c'), (z) => 620 + Math.sin((z + gone) * 0.8) * 60, undefined, { near: 0.35 });
  const row = new Row(p, v), rz = mix(9.5, 2.5, ease(983.5, 1000, s)), glad = answer('rock');
  for (let i = 0; i < 18; i++) { const z = 0.7 + wrap(i * 0.66 - gone, 12); row.put(760 + hash(i, 5) * 420, z, 220, (q) => { p.plate('broad', { x: q.x, y: q.y, sx: 1 + Math.sin(time * 1.4 + i) * 0.014, sy: 1 }, { part: [i % TREES, TREES], size: (230 + hash(i, 6) * 110) * q.size, fog: fog(z), alpha: soft(z, 12.3, 0.8) }); }); }
  row.put(30, rz, 400, (q) => {
    const k = 1.62 * q.size; p.glow(q.x, q.y - 300 * k, 260 * k, '#ffd890', 0.22 + glad * 0.4, 1, undefined, 0); p.plate('rock', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [haze, Math.min(0.72, (rz - 2.2) / 9)], alpha: ease(984, 986.5, s) });
    // She breaks against it, white.
    for (let i = 0; i < 24; i++) { const u = (time * 0.5 + hash(i, 8)) % 1, x = (hash(i, 9) - 0.5) * 500; p.glow(q.x + x * k, q.y + (4 + u * 16) * k, (34 + u * 50) * k, '#fff8e6', 0.62 * (1 - u), 0.24, undefined, 0); }
    touchable('rock', q.x, q.y - 150 * k, 110 * k); touchable('shrine', q.x, q.y - 320 * k, 60 * k);
  });
  for (let i = 0; i < 8; i++) { const z = 1.2 + wrap(i * 1.3 + 0.8 - gone * 1.2, 10); row.put(i % 2 ? 330 + hash(i, 7) * 120 : -340 - hash(i, 7) * 260, z, 130, (q) => { const k = 1.15 * q.size; p.plate('boat', { x: q.x, y: q.y + Math.sin(time * 1.7 + i) * 4 * k, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: fog(z), alpha: soft(z, 10.6, 1.25) }); if (z < 5) touchable('boats', q.x, q.y - 20 * k, 50 * k + 8); }); }
  for (let i = 0; i < 6; i++) {
    const turn = time * 0.32 + hash(i, 62) * 5 + answer('dolphin') * 1.3, u = (turn % 1) / 0.42, z = 1.3 + hash(i, 63) * 1.3, x = (i - 2.5) * 105; if (i < 3) { const q = seen(v, x, z); touchable('dolphin', q.x, q.y, 40); } if (u > 1) continue;
    row.put(x + u * 70, z, 100, (q) => { const size = 120 * q.size, a = Math.min(1, u * 9, (1 - u) * 9); p.plate('dolphin', { x: q.x, y: q.y, sx: 1, sy: 1 - (1 - Math.sin(u * 3.14)) * 0.25 }, { part: [u < 0.34 ? 0 : u < 0.7 ? 1 : 2, 4], size, fog: [haze, 0.1], alpha: a }); p.ring(q.x, q.y, size * (0.3 + u * 0.5), 3, '#ffffff', 0.2 * (1 - u) * a); });
  }
  row.draw(); for (let i = 0; i < 10; i++) { const u = time * 0.22 + hash(i, 9) * 6; bird(p, 195 + Math.sin(u) * (60 + hash(i, 10) * p.wide * 0.7) - look * 40, 200 + hash(i, 11) * 150 + Math.cos(u * 1.3) * 26, 7 + hash(i, 12) * 6, time * 5 + i * 1.7, '#fdfdf6', 0.9); }
  rain(p, time, 0.5);
}

/** On the rock: Ganga cut into a great block. Her own water has washed below it, so that it leans. */
export function stone(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, come = ease(998, 1011, s), v: View = { x: 195 - look * 50, level: 470, high: 210, aside: 0 }, wave = Math.sin(time * 1.3) * 5;
  p.near(195, 400, 1 + 0.16 * come, come); p.sky(MONSOON, [0.2, 0.4, 0.55]); clouds(p, 60, time, look, ['#2c4058', '#f4ecd8'], 0.34);
  level(p, v, 'water', colours('#ecd8b0', '#a89070', '#4c463e'), undefined, undefined, { near: 0.3 }); horizon(p, v, rgb('#f0dcb4'), rgb('#8c9a84'), 8); waves(p, v, { gone: time * 0.06, time, n: 60, light: '#fff4d8', dark: '#4a4036', alpha: 0.5 });
  for (const [x, k] of [[-620, 1.1], [620, -1.1], [10, 1.25]] as const) p.plate('blocks', { x: 195 + x - look * 20, y: 640, sx: k, sy: Math.abs(k) * 1.15 }, { fog: [rgb('#5c5060'), x ? 0.3 : 0.16] });
  const glad = answer('carving'), at = { x: 195 - look * 34, y: 408 + 8 * Math.sin(s * 0.4), sx: 0.9, sy: 0.9 }; p.glow(at.x, at.y - 40, 420, '#1c1426', 0.3, 1, undefined, 0); p.plate('carving', at); p.glow(at.x + 30, at.y - 90, 250, '#ffe0a0', 0.16 + 0.2 * Math.sin(time * 0.7) ** 2 + glad * 0.4, 1, undefined, 0); touchable('carving', at.x + 20, at.y - 60, 110);
  // Light from the water plays on the stone.
  for (let i = 0; i < 20; i++) { const u = time * 0.5 + i; p.glow(at.x - 130 + hash(i, 3) * 260 + Math.sin(u) * 14, at.y - 130 + hash(i, 4) * 300 + Math.cos(u * 1.3) * 9, 46, '#fff0c4', 0.16 * Math.max(0, Math.sin(time * 1.4 + i * 2)), 0.22, undefined, 0); }
  // And she washes at its foot.
  const w = p.wide + 40, y0 = 604 + wave, n = 40, edge = Array.from({ length: n + 1 }, (_, i) => { const x = 195 - w + (i / n) * 2 * w; return [x, y0 + Math.sin(i * 0.7 + time * 1.6) * 7 + Math.sin(i * 1.9 - time) * 4] as const; }), c0 = rgb('#c0a47c'), c1 = rgb('#3c3834');
  p.strip('wash', edge.flatMap(([x, y]) => [x, y, ...c0, 0.96, x, y + 330, ...c1, 1])); p.line(edge, 4, '#fff8e6', 0.85); p.line(edge.map(([x, y]) => [x, y + 13 + Math.sin(x * 0.03 + time * 2) * 4] as const), 2.2, '#fff8e6', 0.45);
  for (let i = 0; i < 26; i++) { const u = (time * 0.4 + hash(i, 6)) % 1; p.glow(195 + (hash(i, 7) - 0.5) * 2 * w, y0 + 14 + hash(i, 8) * 190, 20 + u * 60, '#fff0d0', 0.32 * Math.sin(u * 3.14), 0.14, undefined, 0); }
  rain(p, time, 0.6);
}

/** They fill their pots, and walk. The yokes sway, and there is no end to the people. */
export function carry(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, gone = (s - 1008) * 0.62, v: View = { x: 195 - look * 60, level: 398, high: 300, aside: mix(-150, 40, ease(1010, 1018, s)) + Math.sin(s * 0.5) * 22 }, clear = ease(1016, 1029, s), glad = answer('bearers');
  // From the pot down to their bare feet, then to those who carry.
  p.near(...frame(s, [[1009, 195, 422, 1], [1018, 195, 735, 2], [1022.4, 195, 740, 2], [1025, 200, 590, 1.5], [1030, 195, 430, 1.02]])); p.lit = { x: 120, y: 330, colour: '#ffe4b0', much: 0.9 };
  p.sky(fade(MONSOON, colours('#5c8cb4', '#a4c4cc', '#f0dcb0', '#ffe4a8', '#ffe4a8'), clear), [0.2, 0.34, 0.46]); clouds(p, 70, time, look, ['#3c5468', '#fff4e0'], 0.34); p.glow(v.x - 90, 330, 300, '#ffe0a0', 0.2 + 0.2 * clear, 0.8, undefined, 0);
  const haze = rgb('#e8dcb4'), fog = (z: number): Fog => [haze, Math.min(0.78, z / 12.5)];
  level(p, v, 'field', colours('#c0cc98', '#7ca058', '#345c38'), undefined, undefined, { near: 0.4 }); horizon(p, v, rgb('#f0e0b8'), rgb('#7c987c'), 9);
  const shore = (z: number) => -330 - (s - 1009) * 74 + Math.sin(z * 1.4) * 30; level(p, v, 'water', colours('#ecd8b0', '#b49c78', '#5c5648'), undefined, shore, { near: 0.4 }); level(p, v, 'edge', colours('#fff4d8', '#fff0d0', '#fff0d0'), (z) => shore(z) - 12 - 6 * Math.sin(time * 1.5 + z * 3), shore, { near: 0.4, alpha: 0.7 });
  const way = (z: number) => Math.sin((z + gone) * 0.5) * 60; level(p, v, 'path', colours('#ecd4a0', '#d0a068', '#8c5c40'), (z) => way(z) - 250, (z) => way(z) + 250, { near: 0.4 }); p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 900, gone: -gone, far: 9, near: 0.5, dark: rgb('#6c4838'), light: rgb('#ffe8b8'), alpha: 0.2 });
  // Water stands on the way after the rain, and the sky in it.
  for (let i = 0; i < 9; i++) { const z = 0.8 + wrap(i * 1.1 + gone * 0.62, 9.6); const q = seen(v, way(z) + (hash(i, 2) - 0.5) * 380, z); p.glow(q.x, q.y, 110 * q.size, '#e8f4f4', 0.34 * soft(z, 10, 0.9), 0.14, undefined, 0); }
  const row = new Row(p, v);
  row.put(-760 - (s - 1009) * 74, 5.4, 400, (q) => { const k = 1.6 * q.size; p.plate('rock', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [haze, 0.34] }); });
  for (let i = 0; i < 20; i++) { const z = 0.8 + wrap(i * 0.6 + gone * 0.62, 12); row.put((i % 2 ? 1 : -1) * (i % 2 ? 470 : 1100) + (i % 2 ? 1 : -1) * hash(i, 5) * 500 * Math.max(1, p.wide / 260), z, 220, (q) => { if (i % 2 === 0 && seen(v, shore(z), z).x > q.x - 30) return; p.plate('broad', { x: q.x, y: q.y, sx: 1 + Math.sin(time * 1.3 + i) * 0.014, sy: 1 }, { part: [i % TREES, TREES], size: (240 + hash(i, 6) * 120) * q.size, fog: fog(z), alpha: soft(z, 12.5, 0.9) }); }); }
  // Those at the water's edge: one bends and fills a pot, one has it on the head.
  for (let i = 0; i < 9; i++) { const z = 1.7 + i * 0.5, x = shore(z) + 20 + (i % 2) * 90; row.put(x, z, 70, (q) => { const bend = i % 2 === 0; p.plate('bearers', { x: q.x, y: q.y + 5 * q.size + (bend ? Math.sin(time * 1.4 + i) * 5 * q.size : 0), sx: -1, sy: 1 }, { part: [bend ? 4 : 5, BEARERS], size: 262 * q.size, fog: fog(z) }); if (bend) { for (const u of [0, 0.5]) { const k = (u + time * 0.4 + i * 0.3) % 1; p.glow(q.x - 46 * q.size, q.y + 4, (24 + k * 60) * q.size, '#fff8e0', 0.4 * (1 - k), 0.2, undefined, 0); } if (z < 4) touchable('fills', q.x, q.y - 70 * q.size, 50 * q.size); } }); }
  for (let i = 0; i < 44; i++) {
    const z = 0.72 + wrap(i * 0.255 + hash(i, 1) * 0.1 - gone * 0.9 - time * 0.02, 11.2), lane = ((i * 2) % 5) - 2, x = way(z) + lane * 104 + hash(i, 2) * 34, hop = Math.abs(Math.sin(time * 3.3 + i * 1.9)) * (5 + glad * 12);
    row.put(x, z, 70, (q) => { const k = q.size; p.glow(q.x, q.y, 60 * k, '#2c2024', 0.34 * soft(z, 11.6, 0.95), 0.18, undefined, 0); p.plate('bearers', { x: q.x + Math.sin(time * 1.65 + i * 0.95) * 3 * k, y: q.y - hop * k, sx: i % 3 ? 1 : -1, sy: 1 }, { part: [i % 4, BEARERS], size: 262 * k, fog: fog(z), alpha: soft(z, 11.6, 0.95) }); if (z < 3.4 && z > 1.1) { touchable('bearers', q.x, q.y - 130 * k, 50 * k); if (i % 4 === 1) touchable('yoke', q.x - 50 * k, q.y - 170 * k, 26 * k); } });
  }
  row.draw();
  // Close by they cross the way, one after another, with the yoke on the shoulder and wet feet.
  if (s > 1016) for (let i = 0; i < 9; i++) {
    const k = 1.42 + (i % 3) * 0.08, x = 195 - p.wide - 420 + (s - 1016) * 92 - i * 176 + p.wide * 1.1 + 620, y = 806 + (i % 3) * 14; if (x > 195 + p.wide + 160 || x < 195 - p.wide - 160) continue;
    const woman = i % 3 === 1, swing = Math.sin(time * 3.2 + i * 1.4) * 7; p.oval(x, y, 52 * k, 7 * k, rgb('#4a2c24'), 0.4); p.glow(x, y + 3, 90, '#f4f8f4', 0.4, 0.12, undefined, 0);
    role(p, woman ? 'bearerWoman' : 'bearer', { x, y, sx: k, sy: k }, { pose: walks(x / k, 0.9, { near: [30, -166], far: [-26, -160], head: 0.1, curl: 0.06, open: 0.1 }), between: () => { thing(p, { x, y, sx: k, sy: k }, p.lit, (q) => { q.limb([[-88, -158], [0, -172], [92, -160]], [2.6, 3.4, 2.6], [0.62, 0.4, 0.2], { steps: 7 }); for (const e of [-84, 88]) { q.line([[e, -159], [e + swing * 0.5, -130], [e + swing, -108]], 1.4, [0.8, 0.6, 0.4], 0.9); q.loft([[e + swing - 6, -110], [e + swing - 6, -104], [e + swing - 14, -94], [e + swing - 12, -82], [e + swing - 5, -76]], [[e + swing + 6, -110], [e + swing + 6, -104], [e + swing + 14, -94], [e + swing + 12, -82], [e + swing + 5, -76]], [0.72, 0.4, 0.18]); q.limb([[e - 8, -160], [e + 8, -160]], [6, 6], [0.9, 0.5, 0.12], { steps: 3 }); } }); } });
  }
  rain(p, time, 0.55 * (1 - clear)); for (let i = 0; i < 30; i++) { const u = (hash(i, 15) + time * 0.06) % 1; p.glow(195 + (hash(i, 16) - 0.5) * p.wide * 2, 640 - u * 330, 2.6, '#ffe2a0', clear * 0.7 * Math.sin(u * 3.14)); }
  // One of them dips a pot, and the visitor is in it: the world is a round mouth, and she rocks from shoulder to shoulder. Then she is let go again.
  const pot = ease(1012.6, 1014.4, s) * (1 - ease(1018.4, 1020.4, s)); if (pot <= 0) return;
  p.camera = { x: 0, y: 0, size: 1 };
  const step = time * 3.3, x = 195 + Math.sin(step * 0.5) * 16 * pot, y = 372 + Math.abs(Math.sin(step * 0.5)) * 9 * pot, size = mix(7, 1.2, pot);
  p.cave(x, y, size, 0, rgb('#2a1208'), 1); p.glow(x, y, 300, '#c87838', 0.34 * pot, 1, undefined, 0);
  const rim = (r: number) => Array.from({ length: 49 }, (_, i) => { const a = (i / 48) * 6.2832, d = 130 * size * r * (1 + 0.05 * Math.sin(a * 2 + 1)); return [x + Math.cos(a) * d, y + Math.sin(a) * d] as const; });
  p.line(rim(1.03), 13, '#c98a44'); p.line(rim(1.0), 3, '#ffe2a4'); p.line(rim(1.085), 4, '#6c3c1c'); for (const [r, c] of [[1.24, 0.3], [1.5, 0.2], [1.85, 0.12]] as const) p.line(rim(r), 2.4, '#d89a58', c);
  for (let i = 0; i < 3; i++) p.glow(x + (i - 1) * 110, y + 330 + Math.sin(time * 1.4 + i) * 8, 190, '#7cc4c8', 0.24 * pot, 0.22, undefined, 0);
}

/** She comes from behind the eye and parts in two: to the left, the east, and to the right, the south. Everything is given for each distance. */
interface Arms { tip: number; at: number; left: number; right: number; gone: number }
const spread = (g: number, k: number): number => k * (55 * Math.sqrt(g) + 105 * g ** 1.08);
const arms = (o: Arms) => {
  const g = (z: number) => Math.max(0, z - o.tip), sway = (z: number) => Math.sin((z + o.gone) * 1.3) * 16 + Math.sin((z + o.gone) * 3) * 6;
  const landL = (z: number) => o.at - spread(g(z), 1.15) + sway(z) * Math.min(1, g(z)), landR = (z: number) => o.at + spread(g(z), 0.8) + sway(z + 3) * Math.min(1, g(z));
  return { landL, landR, bankL: (z: number) => landL(z) - o.left + sway(z + 5), bankR: (z: number) => landR(z) + o.right + sway(z + 8) };
};
const FIELD = colours('#c8d0a0', '#84a45c', '#3c6440'), SAND = colours('#f4e4bc', '#e8cc94', '#c8a068'), WATER = colours('#e4e4c4', '#7cb0a8', '#235e64');
const CLEAR = colours('#5090c0', '#9cc4d4', '#e8e4c4', '#fcecc0', '#fcecc0');

/** Today. The eye goes up, and below it she parts. */
export function fork(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, up = ease(1029, 1038, s), gone = (s - 1028) * 0.3, v: View = { x: 195 - look * 60, level: mix(430, 262, up), high: mix(300, 640, up), aside: mix(-120, -130, ease(1029, 1040, s)) + Math.sin(s * 0.4) * 30 };
  p.sky(CLEAR, [0.12, 0.24, 0.34]); p.glow(v.x + 130, v.level - 70, 280, '#fff0c4', 0.3, 1, undefined, 0); clouds(p, 40, time, look, ['#ffffff', '#fff4e0'], 0.3);
  const a = arms({ tip: mix(5.4, 1.75, ease(1028, 1043, s)), at: 120, left: 840, right: 130, gone }), tip = mix(5.4, 1.75, ease(1028, 1043, s)), haze = rgb('#ecead0'), fog = (z: number): Fog => [haze, Math.min(0.78, z / 13)];
  level(p, v, 'field', FIELD, undefined, undefined, { near: 0.4 }); horizon(p, v, rgb('#f4ecc8'), rgb('#98b094'), 7);
  level(p, v, 'shore', SAND, (z) => a.bankL(z) - 70, (z) => a.bankR(z) + 26, { near: 0.4 }); level(p, v, 'water', WATER, a.bankL, a.bankR, { near: 0.4 }); p.marks('flow', { x: v.x, y: v.level, eye: v.high, half: 1100, gone: gone - time * 0.1, far: 9, near: 0.5, dark: rgb('#2c6a6c'), light: rgb('#fffbe6'), alpha: 0.2 * (1 - up * 0.6) }); waves(p, v, { gone, time, n: 90, light: '#fffbe6', dark: '#2c6464', alpha: 0.5, far: tip, from: a.bankL, to: a.bankR });
  level(p, v, 'spit', SAND, a.landL, a.landR, { near: tip }); level(p, v, 'isle', FIELD, (z) => a.landL(z) + 50 * Math.min(1, z - tip), (z) => a.landR(z) - 22 * Math.min(1, z - tip), { near: tip + 0.1 });
  const row = new Row(p, v);
  for (let i = 0; i < 74; i++) { const z = tip + 0.7 + hash(i, 1) ** 1.6 * 9, side = i % 3, x = side === 0 ? a.bankR(z) + 90 + hash(i, 2) * 500 : side === 1 ? mix(a.landR(z) - 70, a.landL(z) + 90, hash(i, 2)) : a.bankL(z) - 130 - hash(i, 2) * 300; if (side === 1 && a.landR(z) - a.landL(z) < 180) continue; row.put(x, z, 200, (q) => { p.plate('palmTrees', { x: q.x, y: q.y, sx: 1 + Math.sin(time + i) * 0.012, sy: 1 }, { part: [i % PALMS, PALMS], size: (200 + hash(i, 3) * 90) * q.size, fog: fog(z), alpha: soft(z, 11.5, 0.9) }); }); }
  for (let i = 0; i < 9; i++) { const z = tip + 1.3 + i * 0.5, x = i % 2 ? a.bankR(z) + 130 : a.landR(z) - 150; if (i % 2 === 0 && a.landR(z) - a.landL(z) < 330) continue; row.put(x, z, 160, (q) => { const k = 0.8 * q.size; p.plate('bangla', { x: q.x, y: q.y, sx: k, sy: k }, { fog: fog(z) }); }); }
  for (let i = 0; i < 12; i++) { const z = 1.5 + hash(i, 5) * 6, slide = time * 4 + hash(i, 6) * 600, left = i % 4 !== 0, x = left ? a.bankL(z) + 100 + wrap(slide, 560) : mix(a.landR(z), a.bankR(z), 0.5); row.put(x, z, 130, (q) => { const k = (left ? 0.75 : 0.42) * q.size; p.plate('nouka', { x: q.x, y: q.y, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: fog(z), alpha: soft(z, 9, 1.1) * (!left && z < tip ? 0 : 1) }); }); }
  row.draw();
  const e = seen(v, mix(a.bankL(tip + 2.4), a.landL(tip + 2.4), 0.5), tip + 2.4), w = seen(v, mix(a.landR(tip + 1.4), a.bankR(tip + 1.4), 0.5), tip + 1.4), lit = ease(1036, 1039, s);
  for (const [q, id, z] of [[e, 'padma', 2.4], [w, 'bhagirathi', 1.4]] as const) { touchable(id, q.x, q.y, 46); p.glow(q.x, q.y, 120 * (id === 'padma' ? 1.3 : 0.7), '#ffffff', (0.2 + answer(id) * 0.5) * lit * (0.6 + 0.4 * Math.sin(time * 1.6 + z)), 0.4, undefined, 0); }
  for (let i = 0; i < 14; i++) { const u = time * 0.2 + hash(i, 9) * 6; bird(p, 195 + Math.sin(u) * (60 + hash(i, 10) * p.wide * 0.8) - look * 40, 260 + hash(i, 11) * 330 + Math.cos(u * 1.3) * 26, 7 + hash(i, 12) * 7, time * 5 + i * 1.7, '#fdfdf6', 0.9); }
}

const OLD = colours('#8c6c8c', '#d89880', '#f8c888', '#ffe4a4', '#ffe4a4'), EARTH = colours('#f4d09c', '#d89c68', '#8c5440');
/** The land of long ago, before she had come: dry, in the light of evening. Gives back its haze. */
function dry(p: Painter, m: Moving, v: View, gone: number, sun: number): Rgb {
  const { time, look } = m; p.sky(OLD, [0.18, 0.34, 0.48]); p.glow(v.x + sun, v.level - 46, 330, '#ffd488', 0.38, 1, undefined, 0); p.glow(v.x + sun, v.level - 46, 30, '#fffbe2', 1); clouds(p, 90, time, look, ['#f8a888', '#ffe4b8'], 0.28);
  level(p, v, 'earth', EARTH, undefined, undefined, { near: 0.35 }); p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 1500, gone, far: 10, near: 0.5, dark: rgb('#6c3c34'), light: rgb('#ffe4b0'), alpha: 0.34 }); horizon(p, v, rgb('#ffe0a4'), rgb('#b88c70'), 8);
  return rgb('#f8d09c');
}
/** Her water where it was dry a moment ago, between two edges, as far as `front`. It comes on with light and foam. */
function comes(p: Painter, v: View, time: number, front: number, from: (z: number) => number, to: (z: number) => number, name = 'her', part: 'bed' | 'water' | 'both' = 'both'): void {
  if (front < 0.5) return;
  const pinch = (z: number) => Math.min(1, Math.max(0, front - z) / 0.5) ** 0.5, a = (z: number) => mix((from(z) + to(z)) / 2, from(z), pinch(z)), b = (z: number) => mix((from(z) + to(z)) / 2, to(z), pinch(z));
  if (part !== 'water') level(p, v, `${name}w`, colours('#8c5c44', '#70483c', '#54342e'), (z) => a(z) - 30 * pinch(z), (z) => b(z) + 30 * pinch(z), { near: 0.35, far: front + 0.03 }); if (part === 'bed') return;
  level(p, v, name, colours('#fff0c8', '#70b4b4', '#1e5c68'), a, b, { near: 0.35, far: front });
  for (let i = 0; i < 46; i++) { const u = hash(i, 31), edge = i % 3, z = edge === 2 ? front - 0.05 - hash(i, 32) * 0.4 : 0.6 + (front - 0.6) * u, x = edge === 0 ? a(z) : edge === 1 ? b(z) : mix(a(z), b(z), hash(i, 33)), q = seen(v, x, z); if (q.y > 900 || Math.abs(q.x - 195) > p.wide + 60) continue; p.glow(q.x + Math.sin(time * 2 + i) * 5, q.y, (38 + 16 * Math.sin(time * 3 + i)) * q.size, '#fffdf0', edge === 2 ? 0.7 : 0.4, 0.34, undefined, 0); }
  for (let i = 0; i < 40; i++) { const z = 0.55 + wrap(hash(i, 34) * 8 + time * 0.5, Math.max(0.6, front - 0.7)), q = seen(v, mix(a(z), b(z), 0.12 + 0.76 * hash(i, 35)), z); p.glow(q.x, q.y, 40 * q.size, i % 3 ? '#ffffff' : '#ffe4a0', 0.5 * Math.max(0, Math.sin(time * 2 + i)), 0.12, undefined, 0); }
  const q = seen(v, (a(front - 0.3) + b(front - 0.3)) / 2, front - 0.2); p.glow(q.x, q.y, 230 * q.size, '#fff0c0', 0.5, 0.6, undefined, 0);
}
/** Bhagiratha in his chariot, seen from behind. `y` is the ground. */
function drives(p: Painter, x: number, y: number, k: number, time: number, fog: Fog): void {
  const hop = Math.abs(Math.sin(time * 6)) * 3; for (let i = 0; i < 9; i++) { const u = (time * 0.7 + hash(i, 41)) % 1; p.glow(x + (i - 4) * 16 * k, y - u * 44 * k, (26 + u * 60) * k, '#ffe0b0', 0.3 * (1 - u), 0.7, undefined, 0); }
  for (const side of [-1, 1]) p.plate('horse', { x: x + side * 22 * k, y: y - (24 + hop * (side > 0 ? 1 : 0.5)) * k, sx: side * 0.92 * k, sy: 0.92 * k }, { fog }); p.plate('chariot', { x, y: y + Math.sin(time * 9) * 0.8 * k, sx: k, sy: k }, { fog });
}
const grove = (p: Painter, row: Row, v: View, gone: number, time: number, haze: Rgb, clear = 420): void => { for (let i = 0; i < 20; i++) { const z = 0.8 + wrap(i * 0.6 - gone, 12), side = i % 2 ? 1 : -1; row.put(side * (clear + 120 + hash(i, 5) * 700) + v.aside * 0.2, z, 220, (q) => { p.plate('broad', { x: q.x, y: q.y, sx: 1 + Math.sin(time + i) * 0.012, sy: 1 }, { part: [i % TREES, TREES], size: (230 + hash(i, 6) * 120) * q.size, fog: [haze, Math.min(0.84, 0.2 + z / 14)], alpha: soft(z, 12.5, 0.9) }); }); } };

/** Long before Rama: he goes ahead, and wherever his wheels have been, she comes. */
export function led(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, gone = (s - 1042) * 1.25 + time * 0.03, v: View = { x: 195 - look * 60, level: 418, high: 300, aside: Math.sin(s * 0.5) * 40 }, haze = dry(p, m, v, gone, 90), lane = (z: number) => Math.sin((z + gone) * 0.5) * 50, cz = 2.5 - 0.5 * ease(1043, 1050, s) + Math.sin(s * 0.6) * 0.1, row = new Row(p, v);
  p.near(...frame(s, [[1042, 195, 422, 1], [1046.6, 195, 440, 1.1], [1050, 195, 400, 1.9], [1053, 200, 620, 1.5], [1056, 180, 430, 1.1]]));
  comes(p, v, time, cz - 0.55, (z) => lane(z) - 230, (z) => lane(z) + 230); grove(p, row, v, gone, time, haze);
  row.put(lane(cz), cz, 120, (q) => { const k = 1.9 * q.size, glad = answer('chariot'); p.glow(q.x, q.y - 80 * k, 130 * k, '#ffe0a0', 0.22 + glad * 0.5, 1, undefined, 0); drives(p, q.x, q.y, k, time, [haze, 0.06]); touchable('chariot', q.x, q.y - 80 * k, 70 * k); }); row.draw();
  const q = seen(v, lane(1.2), 1.2); touchable('her', q.x, q.y, 60); if (answer('her') > 0) p.glow(q.x, q.y, 220, '#ffffff', 0.5 * answer('her'), 0.4, undefined, 0);
  for (let i = 0; i < 24; i++) { const u = (hash(i, 15) + time * 0.1) % 1; p.glow(195 + (hash(i, 16) - 0.5) * p.wide * 2, 720 - u * 330, 3, '#ffe8b0', 0.7 * Math.sin(u * 3.14)); }
}

/** The sage Padma with his staff, and the flower whose name he has. He walks to the left. */
function sage(p: Painter, x: number, y: number, k: number, way: number, fog: Fog): void {
  const at = { x, y, sx: -k, sy: k }, step = Math.sin(way * 0.05) * 6, j = role(p, 'padmaSage', at, { fog, pose: walks(way, 0.9, { near: [34 + step, -122], far: [20, -146], head: 0.06, curl: 0.06, open: 0.1 }) });
  thing(p, { x: x + j.far[0] * -k, y: y + j.far[1] * k, sx: k, sy: k }, p.lit, (q) => { q.line([[-6, 10], [14, -14], [40, -40]], 2, [0.3, 0.44, 0.24], 1); for (let i = -2; i <= 2; i++) q.limb([[40, -38], [44 + i * 7, -48], [48 + i * 9, -62 + Math.abs(i) * 4]], [3, 5, 0.6], [0.86, 0.36, 0.5], { steps: 4 }); });
}

/** Another man walks here, to the east. She takes him for the king, and turns after him. */
export function mistakes(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, go = ease(1056, 1071, s), v: View = { x: 195 - look * 60, level: 410, high: 320, aside: mix(40, -170, ease(1058, 1069, s)) + Math.sin(s * 0.4) * 16 }, haze = dry(p, m, v, 0, 130), row = new Row(p, v);
  const sx = mix(60, -560, go), sz = mix(1.75, 2.75, go), kz = mix(3, 9.5, ease(1053, 1066, s)), turn = (z: number) => sx * Math.min(1.3, Math.max(0, (z - 0.5) / (sz - 0.5))) ** 1.7, front = sz - mix(0.72, 0.36, go);
  // Her king drives on, to the right. The sage comes across from there and passes close before her: she no longer sees the king, and when the way is free again she looks after the wrong man. Behind his feet she turns; and the king, small, drives on alone.
  p.near(...frame(s, [[1055, 195, 422, 1], [1057, 215, 470, 1.36], [1060, 190, 500, 1.5], [1062.4, 190, 520, 1.3], [1064.6, 130, 540, 1.5], [1068, 195, 430, 1]])); p.lit = { x: v.x + 130, y: v.level - 40, colour: '#ffd890', much: 1 };
  comes(p, v, time, front, (z) => turn(z) - 200 - 30 * z, (z) => turn(z) + 200 + 30 * z); grove(p, row, v, 3.1, time, haze, 800);
  // She stands in her own water and holds out her hand to the king, then to the one who goes before her eyes, and goes after him.
  const shows = ease(1055.4, 1057, s) * (1 - ease(1066.4, 1068, s)), gz = front - 0.1, gx = turn(gz) * 0.9 + 20, SEES: Pose = { near: [50, -142], far: [18, -108], head: -0.04, lean: 0.04, open: 0.9, brow: 0.8 }, LOST: Pose = { near: [26, -128], far: [20, -108], head: 0.1, open: 0.9, brow: -1 }, AFTER: Pose = { near: [62, -140], far: [34, -120], lean: 0.16, head: -0.06, open: 1, brow: 0.8 };
  // The tracks of his wheels lead away from her, to him.
  for (const side of [-1, 1]) p.line(Array.from({ length: 14 }, (_, i) => { const u = i / 13, z = mix(front + 0.12, kz, u), q = seen(v, mix(gx + 90, 330, Math.min(1, u * 1.3)) + side * 60, z); return [q.x, q.y] as const; }), 2.6, '#6c3c30', 0.5);
  stage(p, v, row, answer)('gangaSmiles', gx, gz, { k: 1.5, wet: 0.72, alpha: shows, bare: true, id: 'ganga', face: mix(1, -1, ease(1060.6, 1061.4, s)), light: { ...p.lit, colour: '#d8ffff' }, pose: play([[1057.4, SEES], [1058.8, SEES], [1059.6, LOST], [1061, LOST], [1062, AFTER]], s) });
  row.put(330, kz, 120, (q) => { const k = 1.9 * q.size; drives(p, q.x, q.y, k, time, [haze, Math.min(0.75, kz / 12)]); if (s < 1064) touchable('chariot', q.x, q.y - 80 * k, 60 * k + 10); });
  const cx = s < 1061 ? mix(620, sx, ease(1055.6, 1061, s)) : sx; row.put(cx, sz, 120, (q) => { const k = 1.95 * q.size, step = Math.abs(Math.sin(time * 2.6)) * 5, glad = answer('sage'); p.glow(q.x, q.y - 120 * k, 170 * k, '#fff0cc', 0.26 + glad * 0.5, 1, undefined, 0); p.glow(q.x, q.y + 2, 70 * k, '#4a2420', 0.4, 0.2, undefined, 0); void step; sage(p, q.x, q.y, k * 0.92, s * 42, [haze, 0.05]); touchable('sage', q.x, q.y - 130 * k, 60 * k); });
  row.draw(); for (let i = 0; i < 7; i++) bird(p, v.x + Math.cos(time * 0.24 + i) * (80 + i * 14), 190 + Math.sin(time * 0.4 + i * 2) * 40, 7, time * 5 + i, '#6a3a44', 0.8);
}

/** He looks round, and there is only dry earth behind him. */
export function calls(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, near = ease(1067, 1081, s), plead = ease(1073.2, 1074.6, s), v: View = { x: 195 - look * 60, level: 452, high: 250, aside: mix(-90, 50, near) }, haze = dry(p, m, v, 0, -120);
  // He stands by his wheels and looks round; he runs; he falls on his knees in the dust; his folded hands.
  p.near(...frame(s, [[1067, 215, 440, 1.1], [1069, 232, 470, 1.6], [1071, 190, 470, 1.1], [1073, 120, 560, 1.5], [1075.4, 132, 600, 2], [1078, 130, 590, 1.8], [1081, 195, 440, 1]])); p.lit = { x: v.x - 120, y: v.level - 40, colour: '#ffd890', much: 1 };
  // Far off, to the east, a thread of light goes away.
  const far: [number, number][] = Array.from({ length: 16 }, (_, i) => { const q = seen(v, mix(-180, -2600, (i / 15) ** 1.2), mix(3.4, 9.5, i / 15)); return [q.x, q.y + Math.sin(i + time) * 0.6]; }); p.line(far, 5, '#fff6d4', 0.75 * (1 - 0.5 * plead)); for (let i = 0; i < 12; i++) { const q = far[i]!; p.glow(q[0], q[1], 20, '#ffffff', 0.6 * Math.max(0, Math.sin(time * 2 + i)), 0.4, undefined, 0); }
  const row = new Row(p, v); grove(p, row, v, 1.7, time, haze, 700); row.put(250, 2.3, 120, (q) => { const k = 1.9 * q.size; for (const side of [-1, 1]) p.plate('horse', { x: q.x + side * 22 * k, y: q.y - 24 * k, sx: side * 0.92 * k, sy: 0.92 * k }, { fog: [haze, 0.2] }); p.plate('chariot', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [haze, 0.2] }); touchable('chariot', q.x, q.y - 70 * k, 54 * k); }); row.draw();
  // She is not behind him any more. He runs back a few steps, sinks down, and calls after her.
  const glad = answer('king'), runs = ease(1070, 1072.8, s), x = mix(262, 128, runs) - look * 30, y = mix(672, 700, runs), k = mix(1.24, 1.42, runs), face = mix(1, -1, ease(1068.9, 1069.5, s)), call = ease(1074.4, 1075, s);
  p.glow(x, y - 130, 250, '#ffe4a8', 0.24 + glad * 0.4, 1, undefined, 0); p.oval(x, y, 50 * k, 8 * k, rgb('#4a2420'), 0.4);
  const LOOKS: Pose = { near: [30, -176], far: [16, -98], head: -0.08, open: 0.9, brow: 0.8 }, RUN: Pose = { near: [62, -146], far: [-22, -116], lean: 0.24, head: -0.16, open: 1, brow: -1 }, FALLS: Pose = { ...KNEEL, near: [58, -98], far: [48, -84], lean: 0.24, head: -0.1, open: 1, brow: -1 }, CALLS: Pose = { ...KNEEL, near: [30, -128], far: [32, -128], lean: 0.04, head: -0.34, open: 0.1, brow: -1 };
  role(p, 'bhagiratha', { x, y, sx: k * (Math.abs(face) < 0.36 ? 0.36 : face), sy: k }, { pose: s > 1070 && s < 1072.6 ? walks(-x * 1.7, 1.3, RUN) : play([[1067, { near: [26, -110] }], [1068.8, { near: [26, -110], head: 0.02 }], [1069.5, LOOKS], [1070, LOOKS], [1072.6, RUN], [1073.4, FALLS], [1074, FALLS], [1074.8, CALLS], [1077, CALLS], [1079, { ...CALLS, head: 0.4, curl: 0.24 }], [1080.6, { ...CALLS, head: -0.1 }]], s) }); touchable('king', x, y - 130 * k, 80);
  if (call > 0) for (let i = 0; i < 4; i++) { const u = (i / 4 + time * 0.22) % 1; p.ring(x - 30, y - 150 * k, 16 + u * 250, 2.2, '#fff0c0', call * (1 - u) * 0.34 * (1 - ease(1078, 1080, s))); }
  // The wind carries dust over the empty ground.
  for (let i = 0; i < 16; i++) p.glow(195 - p.wide - 100 + wrap(hash(i, 1) * 1400 + time * (40 + hash(i, 2) * 50), p.wide * 2 + 200), 560 + hash(i, 3) * 200, 130, '#ffe0b4', 0.14, 0.3, undefined, 0);
}

/** She hears him, and comes back. Part of her water stays with the other, and goes on to the east. */
export function turns(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, up = ease(1080, 1093, s), v: View = { x: 195 - look * 60, level: mix(400, 318, up), high: mix(330, 520, up), aside: mix(-70, 60, ease(1080, 1091, s)) }, haze = dry(p, m, v, 0, 120), row = new Row(p, v), tip = 1.55;
  const a = arms({ tip, at: 20, left: 330, right: 250, gone: 2 }), south = mix(0.5, 11, ease(1082, 1096.5, s) ** 1.5), one = ease(1080, 1084, s); grove(p, row, v, 1.7, time, haze, 1500);
  // The arm to the east was there first; then the one to the south fills.
  for (const part of ['bed', 'water'] as const) { comes(p, v, time, 11, a.bankL, (z) => mix(a.bankL(z) + 330, a.landL(z), one), 'east', part); comes(p, v, time + 3, south, (z) => mix(a.landL(z) - 60, a.landR(z), Math.min(1, Math.max(0, z - tip) * 3)), a.bankR, 'south', part); }
  const ez = mix(4, 8, ease(1080, 1097, s)); row.put(a.landL(ez) - 165, ez + 0.5, 100, (q) => { const k = 1.95 * q.size; sage(p, q.x, q.y, k * 0.92, s * 42, [haze, 0.34]); touchable('sage', q.x, q.y - 120 * k, 50 * k + 8); });
  const kz = mix(2.3, 9, ease(1086, 1097, s) ** 1.4), kx = (z: number) => (a.landR(z) + a.bankR(z)) / 2; row.put(kx(kz + 0.6), kz + 0.6, 120, (q) => { const k = 1.95 * q.size; drives(p, q.x, q.y, k, time, [haze, Math.min(0.7, kz / 12)]); touchable('chariot', q.x, q.y - 80 * k, 60 * k + 8); });
  // Her form, where the waters part, for a moment.
  const form = ease(1081, 1083.4, s) * (1 - ease(1089.5, 1092.5, s)); if (form > 0) row.put(20, 1.72, 160, (q) => { const k = 1.15 * q.size; p.glow(q.x, q.y - 170 * k, 330 * k, '#fff0c0', 0.5 * form, 1, undefined, 0); p.plate('devi', { x: q.x, y: q.y + 6 * k + Math.sin(time * 1.2) * 3, sx: k, sy: k }, { alpha: form * 0.94 }); for (let i = 0; i < 16; i++) { const u = (hash(i, 51) + time * 0.3) % 1; p.glow(q.x + (hash(i, 52) - 0.5) * 220 * k, q.y - u * 330 * k, 7 * k, '#ffffff', form * Math.sin(u * 3.14)); } touchable('ganga', q.x, q.y - 180 * k, 90 * k); });
  row.draw(); if (answer('ganga') > 0) p.glow(195, 430, 330, '#ffffff', 0.34 * answer('ganga'), 1, undefined, 0);
}

/** The bed in the south fills with sand, flood after flood, and the great stream breaks away to the east. Years go by like breaths. */
export function bed(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, shift = ease(1101, 1114, s), flood = Math.sin((s - 1096) * 1.9) ** 2 * ease(1100, 1102, s) * (1 - ease(1113, 1115, s)), v: View = { x: 195 - look * 60, level: 232, high: 620, aside: mix(300, -110, ease(1102, 1115.5, s)) + Math.sin(s * 0.4) * 16 }, gone = time * 0.008;
  p.sky(fade(CLEAR, colours('#4c607c', '#8c9ca4', '#d0ccb4', '#ece0bc', '#ece0bc'), flood), [0.1, 0.2, 0.3]); clouds(p, 30, time * 6, look, ['#ffffff', '#8c9cac'], 0.3); const haze = rgb('#ecead0'), fog = (z: number): Fog => [haze, Math.min(0.72, z / 13)];
  const L = mix(70, 800, shift) * (1 + flood * 0.14), R = mix(640, 120, shift) * (1 + flood * 0.16), a = arms({ tip: 1.7, at: 30, left: L, right: R, gone }), old = arms({ tip: 1.7, at: 30, left: L, right: 660, gone });
  level(p, v, 'field', FIELD, undefined, undefined, { near: 0.4 }); horizon(p, v, rgb('#f4ecc8'), rgb('#98b094'), 6); const tip = 1.7;
  level(p, v, 'sand', SAND, (z) => a.bankL(z) - 50, (z) => old.bankR(z) + 24, { near: 0.4 }); level(p, v, 'water', fade(WATER, colours('#ecdcb4', '#b89c74', '#6c5c48'), flood * 0.7), a.bankL, a.bankR, { near: 0.4 }); level(p, v, 'spit', SAND, a.landL, a.landR, { near: tip }); level(p, v, 'isle', FIELD, (z) => a.landL(z) + 40 * Math.min(1, z - tip), (z) => a.landR(z) - 26 * Math.min(1, z - tip), { near: tip + 0.1 });
  waves(p, v, { gone: -time * 0.05, time, n: 80, light: '#fffbe6', dark: '#3c6460', alpha: 0.45, far: tip + 0.3, from: a.bankL, to: a.bankR });
  const row = new Row(p, v);
  // Grass comes up on the sand that she has left.
  const green = ease(1106, 1115, s); for (let i = 0; i < 26; i++) { const z = 0.9 + hash(i, 1) * 5, x = mix(a.bankR(z) + 40, old.bankR(z), hash(i, 2)); row.put(x, z, 60, (q) => { const k = 0.9 * q.size * green; if (k > 0.02) p.plate('reeds', { x: q.x, y: q.y + 4 * k, sx: k * (1 + Math.sin(time * 1.3 + i) * 0.03), sy: k }, { fog: fog(z) }); }); }
  for (let i = 0; i < 66; i++) { const z = tip + 0.7 + hash(i, 5) ** 1.6 * 8, side = i % 3, x = side === 0 ? old.bankR(z) + 110 + hash(i, 6) * 460 : side === 1 ? mix(a.landR(z) - 70, a.landL(z) + 90, hash(i, 6)) : a.bankL(z) - 130 - hash(i, 6) * 300; if (side === 1 && a.landR(z) - a.landL(z) < 180) continue; row.put(x, z, 200, (q) => { p.plate('palmTrees', { x: q.x, y: q.y, sx: 1 + Math.sin(time + i) * 0.012, sy: 1 }, { part: [i % PALMS, PALMS], size: (190 + hash(i, 7) * 80) * q.size, fog: fog(z), alpha: soft(z, 11.5, 0.9) }); }); }
  // Boats: in the south they stop, one after the other, and lie on the sand.
  for (let i = 0; i < 9; i++) { const z = 1.15 + i * 0.52, x = mix(old.landR(z), old.bankR(z), 0.28 + 0.64 * ((i * 0.38) % 1)), dryNow = ease(0, 60, x - a.bankR(z)); row.put(x, z, 130, (q) => { const k = 0.62 * q.size; p.plate('nouka', { x: q.x, y: q.y + Math.sin(time * 1.6 + i) * 3 * k * (1 - dryNow), sx: (i % 2 ? -1 : 1) * k, sy: k * (1 - 0.1 * dryNow) }, { fog: [blend(haze, rgb('#a88c70'), dryNow), 0.1 + z * 0.04 + 0.2 * dryNow] }); if (z < 3.4) touchable('stranded', q.x, q.y - 20 * k, 50 * k + 8); }); }
  for (let i = 0; i < 9; i++) { const z = 1.4 + i * 0.6, x = mix(a.bankL(z), a.landL(z), wrap(hash(i, 9) + time * 0.02, 1)); row.put(x, z, 130, (q) => { const k = 0.66 * q.size * shift; if (k > 0.03) p.plate('nouka', { x: q.x, y: q.y + Math.sin(time * 1.6 + i) * 3 * k, sx: k, sy: k }, { fog: fog(z), alpha: shift }); }); }
  row.draw(); const q = seen(v, mix(a.bankL(3.4), a.landL(3.4), 0.5), 3.4), q2 = seen(v, mix(old.landR(2.5), old.bankR(2.5), 0.6), 2.5); touchable('newbed', q.x, q.y, 48); touchable('silt', q2.x, q2.y, 46); p.glow(q.x, q.y, 190, '#ffffff', 0.2 * shift + 0.4 * answer('newbed'), 0.4, undefined, 0); if (answer('silt') > 0) p.glow(q2.x, q2.y, 150, '#ffe4a0', 0.6 * answer('silt'), 0.4, undefined, 0); rain(p, time, flood * 0.5);
}

/** Today. The barrage lies across her, and beside it a canal leads part of her water away. */
export function gates(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, aside = ease(1122.5, 1133.5, s), come = ease(1116, 1126, s), v: View = { x: 195 - look * 60, level: mix(392, 360, aside), high: mix(300, 400, aside), aside: mix(-120, 1010, aside) + Math.sin(s * 0.5) * 20 }, bz = mix(5.6, 2.3, come), haze = rgb('#f0e8cc'), fog = (z: number): Fog => [haze, Math.min(0.74, z / 13)], BANK = 760;
  p.sky(CLEAR, [0.18, 0.32, 0.44]); p.glow(v.x - 80, v.level - 130, 300, '#fff4d0', 0.34, 1, undefined, 0); clouds(p, 70, time, look, ['#ffffff', '#fff4e0'], 0.34);
  level(p, v, 'field', FIELD, undefined, undefined, { near: 0.4 }); horizon(p, v, rgb('#f8f0d0'), rgb('#98b094'), 8); level(p, v, 'water', WATER, undefined, () => BANK, { near: 0.4 }); level(p, v, 'edge', SAND, () => BANK, () => BANK + 60, { near: 0.4 });
  // The canal: straight, between two banks of earth.
  const inlet = (z: number) => 330 * Math.max(0, 1.9 - z); level(p, v, 'dyke', SAND, (z) => BANK + 130 - inlet(z), () => BANK + 520, { near: 0.4 }); level(p, v, 'canal', colours('#e8ecd0', '#68aca8', '#20606a'), (z) => BANK + 190 - inlet(z), () => BANK + 460, { near: 0.4 });
  for (let i = 0; i < 46; i++) { const z = 0.6 + wrap(hash(i, 1) * 9 + time * 0.55, 9), q = seen(v, BANK + 210 + hash(i, 2) * 230, z); p.glow(q.x, q.y, 50 * q.size, '#ffffff', (0.5 + 0.3 * answer('canal')) * soft(z, 9.4, 0.7) * Math.max(0, Math.sin(time * 2 + i)), 0.12, undefined, 0); }
  waves(p, { ...v }, { gone: -time * 0.08, time, n: 80, light: '#fffbe6', dark: '#2c6464', alpha: 0.42 * (1 - aside), far: bz - 0.2 });
  const row = new Row(p, v), n = Math.ceil((p.wide * bz) / 120) + 9;
  for (let i = -n; i * 124 < BANK - 20; i++) row.put(i * 124 - 20, bz, 62, (q) => { const k = q.size * 1.03; p.plate('sluice', { x: q.x, y: q.y, sx: k, sy: k * 1.5 }, { fog: fog(bz * 0.7) }); p.glow(q.x, q.y + 6 * k, 54 * k, '#ffffff', 0.34 + 0.2 * Math.sin(time * 3 + i), 0.2, undefined, 0); if (Math.abs(i) < 3) touchable('barrage', q.x, q.y - 120 * k, 60 * k); });
  // A train and lorries go over.
  for (let i = 0; i < 20; i++) { const train = i < 11, x = train ? wrap(time * 150 - i * 92, 4200) - 2700 : wrap(time * -95 + i * 530, 3900) - 2600; if (x > BANK - 90) continue; row.put(x, bz - 0.01 + (train ? 0.02 : 0), 60, (q) => { const k = q.size, y = q.y - 268 * k, c = rgb(train ? (i ? '#3c64a0' : '#d85a34') : ['#e8a040', '#d8e0e0', '#b84838'][i % 3]!), w = train ? 42 : 20, h = train ? 32 : 22; p.strip('van', [q.x - w * k, y - h * k, ...c, 1, q.x + w * k, y - h * k, ...c, 1, q.x - w * k, y, ...c, 1, q.x + w * k, y, ...c, 1]); if (train) p.line([[q.x - w * 0.84 * k, y - h * 0.6 * k], [q.x + w * 0.84 * k, y - h * 0.6 * k]], 7 * k, '#ffeebc', 0.9); }); }
  for (let i = 0; i < 24; i++) { const z = 0.9 + hash(i, 5) * 9, x = BANK + (i % 2 ? 620 + hash(i, 6) * 500 : 92); if (i % 2 === 0 && z < 3.5) continue; row.put(x, z, 200, (q) => { p.plate('palmTrees', { x: q.x, y: q.y, sx: 1 + Math.sin(time + i) * 0.012, sy: 1 }, { part: [i % PALMS, PALMS], size: (i % 2 ? 300 : 210) * q.size, fog: fog(z), alpha: soft(z, 11.5, 0.9) }); }); }
  for (let i = 0; i < 3; i++) { const z = 1.15 + i * 0.3, x = -330 + i * 270; row.put(x, z, 130, (q) => { const k = 0.9 * q.size; p.plate('nouka', { x: q.x, y: q.y + Math.sin(time * 1.5 + i) * 4 * k, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: fog(z), alpha: soft(z, 99, 0.8) }); touchable('fishers', q.x, q.y - 20 * k, 50 * k + 6); }); }
  row.draw(); const q = seen(v, BANK + 325, 2.2); touchable('canal', q.x, q.y, 50); for (let i = 0; i < 10; i++) { const u = time * 0.22 + hash(i, 9) * 6; bird(p, 195 + Math.sin(u) * (60 + hash(i, 10) * p.wide * 0.8), 170 + hash(i, 11) * 130 + Math.cos(u * 1.3) * 26, 7 + hash(i, 12) * 6, time * 5 + i * 1.7, '#fdfdf6', 0.9); }
}

const GOLDEN = colours('#4c74a4', '#a4acb8', '#f8c48c', '#ffe09c', '#ffe09c'), DUSK = colours('#1c2450', '#5c4c7c', '#d87c78', '#ffb478', '#ffb478');
/** On the old bed to the south: palms, straw roofs, boats with a hood, and lamps when evening falls. Here the film rests for now. */
export function bengal(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, late = ease(1350, 1363, s), gone = (s - 1345) * 0.34 * (1 - 0.3 * late) + time * 0.01, v: View = { x: 195 - look * 60, level: 410, high: 280, aside: Math.sin(s * 0.4) * 34 }, haze = blend(rgb('#fcdca4'), rgb('#c87c80'), late), fog = (z: number): Fog => [haze, Math.min(0.72, z / 12.5)], dark = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#2c2450'), 0.42 * late));
  p.sky(fade(GOLDEN, DUSK, late), [0.18, 0.34, 0.48]); starry(p, time, 220, ease(1357, 1363, s) * 0.8, look); clouds(p, 90, time, look, ['#ffc4a0', '#ffe8c0'], 0.28); const sx = v.x + 84, sy = v.level - mix(104, 14, late); p.glow(sx, sy, 340, '#ffc070', 0.4, 1, undefined, 0); p.oval(sx, sy, 30, 30, blend(rgb('#fffbe2'), rgb('#ff8c50'), late)); p.glow(sx, sy, 110, '#ffc078', 0.5, 1, undefined, 0); touchable('sun', sx, sy, 44);
  const mid = (z: number) => Math.sin((z + gone) * 0.55) * 130 * Math.min(1, z / 2.6), half = (z: number) => 300 + Math.sin((z + gone) * 1.5) * 24; level(p, v, 'field', dark(colours('#d8d098', '#88a050', '#305834')), undefined, undefined, { near: 0.4 }); horizon(p, v, blend(rgb('#ffe8b4'), rgb('#ffb080'), late), blend(rgb('#88986c'), rgb('#584870'), late), 12);
  level(p, v, 'shore', dark(colours('#f0d8a0', '#c8a068', '#7c5840')), (z) => mid(z) - half(z) - 34, (z) => mid(z) + half(z) + 34, { near: 0.4 }); level(p, v, 'water', fade(colours('#fff0c0', '#9cb8a0', '#2c5c5c'), colours('#ffc88c', '#a0707c', '#2c2c54'), late), (z) => mid(z) - half(z), (z) => mid(z) + half(z), { near: 0.4 });
  waves(p, v, { gone, time, n: 150, light: '#fff0c4', dark: '#3c4c58', alpha: 0.4, far: 5, from: (z) => mid(z) - half(z), to: (z) => mid(z) + half(z) }); road(p, sx, v.level + 4, 330, time, '#ffdc94', 0.62, 42);
  const row = new Row(p, v), edge = (z: number, side: number) => mid(z) + side * (half(z) + 30);
  for (let i = 0; i < 34; i++) { const z = 0.75 + wrap(i * 0.36 - gone, 12), side = i % 2 ? 1 : -1; row.put(edge(z, side) + side * (90 + hash(i, 5) * 420 * Math.max(1, p.wide / 220)), z, 220, (q) => { p.plate('palmTrees', { x: q.x, y: q.y, sx: side * (1 + Math.sin(time * 0.9 + i) * 0.014), sy: 1 }, { part: [(i * 3 + Math.floor(i / 4)) % PALMS, PALMS], size: (300 + hash(i, 6) * 150) * q.size, fog: [blend(haze, rgb('#4a3050'), 0.7 * late), Math.max(fog(z)[1], 0.42 * late)], alpha: soft(z, 12.3, 0.85) }); }); }
  for (let i = 0; i < 8; i++) { const z = 1 + wrap(i * 1.45 + 0.9 - gone, 11.6), side = i % 2 ? 1 : -1; row.put(edge(z, side) + side * 165, z - 0.3, 160, (q) => { const k = 1.15 * q.size, a = soft(z, 11.9, 1); p.plate('bangla', { x: q.x, y: q.y, sx: side * k, sy: k }, { fog: fog(z), alpha: a }); p.glow(q.x, q.y - 28 * k, 130 * k, '#ffb050', (0.2 + 0.5 * late + answer('homes') * 0.4) * a, 0.7, undefined, 0); if (z < 5.5) touchable('homes', q.x, q.y - 70 * k, 70 * k); }); row.put(edge(z, side) + side * 26, z - 0.36, 60, (q) => { p.plate('folk', { x: q.x, y: q.y, sx: side, sy: 1 }, { part: [1, 8], size: 190 * q.size, fog: fog(z), alpha: soft(z, 11.6, 1.2) }); }); }
  for (let i = 0; i < 16; i++) { const z = 0.8 + wrap(i * 0.75 - gone, 11), side = i % 2 ? 1 : -1; row.put(edge(z, side) - side * 14, z, 60, (q) => { const k = 1.1 * q.size; p.plate('reeds', { x: q.x, y: q.y + 6 * k, sx: k * (1 + Math.sin(time * 1.3 + i) * 0.03), sy: k }, { fog: fog(z), alpha: soft(z, 11.4, 0.9) }); }); }
  for (const [i, x, z0] of [[0, -90, 1.95], [1, 120, 3.3], [2, -40, 5.2], [3, 60, 7.4]] as const) row.put(mid(z0) + x + Math.sin(s * 0.3 + i) * 20, z0 + Math.sin(s * 0.13 + i) * 0.2, 150, (q) => { const k = 1.02 * q.size, rock = Math.sin(time * 1.4 + i) * 4 * k + answer('boatman') * Math.sin(time * 6) * 5 * k; p.glow(q.x, q.y + 18 * k, 150 * k, '#1c1c30', 0.3, 0.16, undefined, 0); p.plate('nouka', { x: q.x, y: q.y + rock, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: [haze, fog(z0)[1] * 0.7] }); p.glow(q.x + (i % 2 ? 52 : -52) * k, q.y - 26 * k + rock, 70 * k, '#ffb850', 0.3 + 0.4 * late, 1, undefined, 0); touchable('boatman', q.x + 20 * k, q.y - 50 * k, 70 * k); });
  row.draw(); for (let i = 0; i < 34; i++) { const u = time * 0.5 + i * 2.3; p.glow(195 + (hash(i, 14) - 0.5) * p.wide * 2 + Math.sin(u) * 22, 440 + hash(i, 15) * 200 + Math.cos(u * 0.8) * 16, 6, '#e8ff90', late * Math.max(0, Math.sin(time * 1.5 + i * 1.7)) ** 3); }
  for (let i = 0; i < 9; i++) bird(p, v.x - 60 + i * 15 + Math.sin(time * 0.2) * 60, 190 + Math.abs(i - 4) * 9 + Math.cos(time * 0.3) * 14, 7, time * 4 + i * 0.5, '#4a3450', 0.85);
}
