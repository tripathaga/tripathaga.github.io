import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { FOLK } from './plates2.ts';
import { HOUSES, TENDS } from './plates5.ts';
import { bird } from './jahnu.ts';
import { wrap } from './plain.ts';
import { colours, DEPTHS, horizon, level, Row, seen, soft, tone, waves, type Seen, type View } from './prayag.ts';
import { edge } from './fore.ts';
import { touchable, type Moving } from './things.ts';

/** Kashi from her water: the long curve of steps on her left bank, this morning and tonight. `s` is the second of the whole film. */
const STEPS = 11, RISE = 27, TREAD = 30, TOP = STEPS * RISE;
/** Where the lowest step stands, `z` far off. Further on the bank comes round to the right, so the whole city is seen at once. */
const bank = (z: number, gone: number): number => -250 + 17 * Math.max(0, z - 1) ** 1.72 + Math.sin((z + gone) * 1.1) * 26 + Math.sin((z + gone) * 2.7) * 9;
/** A point above the ground. */
const above = (v: View, x: number, z: number, h: number): Seen => { const q = seen(v, x, z); return { ...q, y: q.y - h * q.size }; };
const FAR = 13;

/** All the steps as one strip, from the highest to the lowest: the face of each, and then what one walks on. */
function stairs(p: Painter, v: View, gone: number, face: readonly Rgb[], tread: readonly Rgb[], haze: Rgb, much: number): void {
  const zs = [FAR, ...DEPTHS.filter((z) => z < FAR), 0.4, 0.3, 0.2], out: number[] = [];
  const piece = (a: (z: number) => Seen, b: (z: number) => Seen, c: readonly Rgb[], dark: number) => zs.forEach((z, i) => {
    const f = blend(blend(tone(c, z), haze, Math.min(0.85, (z / FAR) * much)), [0.1, 0.06, 0.14], dark), al = soft(z, FAR + 0.6, 0), [q, r] = [a(z), b(z)];
    if (!i && out.length) out.push(...out.slice(-6), q.x, q.y, ...f, al);
    out.push(q.x, q.y, ...f, al, r.x, r.y, ...f, al);
  });
  for (let k = STEPS - 1; k >= 0; k--) {
    const x = (z: number) => bank(z, gone) - k * TREAD;
    piece((z) => above(v, x(z) - TREAD, z, (k + 1) * RISE), (z) => above(v, x(z), z, (k + 1) * RISE), tread, 0);
    piece((z) => above(v, x(z), z, (k + 1) * RISE), (z) => above(v, x(z), z, k * RISE), face, 0.04 + (k % 2) * 0.05);
  }
  p.strip('stairs', out);
}
/** The high ground behind the steps, on which the city stands. */
function land(p: Painter, v: View, gone: number, c: readonly Rgb[], haze: Rgb, much: number): void {
  const zs = [FAR, ...DEPTHS.filter((z) => z < FAR), 0.4, 0.3];
  p.strip('land', zs.flatMap((z) => { const q = above(v, bank(z, gone) - STEPS * TREAD + 4, z, TOP), f = blend(tone(c, z), haze, Math.min(0.85, (z / FAR) * much)), a = soft(z, FAR + 0.6, 0); return [Math.min(q.x, 195 - p.wide - 20), q.y, ...f, a, q.x, q.y, ...f, a]; }));
}
/** Many small lights at once: x, y, how large, and how bright. */
function sparks(p: Painter, all: readonly (readonly [number, number, number, number])[], c: Rgb, tall = 1): void {
  const out: number[] = [];
  for (const [x, y, r, a] of all) {
    const o = (k: number) => [x + Math.cos(k * 1.0472) * r, y + Math.sin(k * 1.0472) * r * tall, ...c, 0], mid = [x, y, ...c, a];
    if (out.length) out.push(...out.slice(-6), ...o(0));
    for (const k of [0, 2, 4]) out.push(...o(k), ...o(k + 1), ...mid, ...o(k + 2));
  }
  if (out.length) p.light(out);
}
/** The palaces, temples and houses above the steps. They are drawn before the steps, far ones first. */
function city(p: Painter, v: View, gone: number, haze: Rgb, much: number, least: number, each: (q: Seen, z: number, i: number) => void): void {
  const all = Array.from({ length: 34 }, (_, i) => ({ i, z: 0.5 + wrap(i * 0.36 - gone, 34 * 0.36) })).sort((a, b) => b.z - a.z);
  for (const { i, z } of all) {
    const back = i % 3 === 1 ? 150 : 0, q = above(v, bank(z, gone) - STEPS * TREAD - 70 - back - hash(i, 1) * 40, z, TOP - 12 + back * 0.3), tall = (430 + hash(i, 2) * 150) * q.size;
    if (Math.abs(q.x - 195) > p.wide + tall * 0.4) continue;
    p.plate('houses', { x: q.x, y: q.y + 6 * q.size, sx: 1, sy: 1 }, { part: [[0, 1, 2, 3, 2, 1, 0, 2, 3, 1, 2][i % 11]!, HOUSES], size: tall, fog: [haze, Math.min(0.88, least + (z / FAR) * much * (1 - least))], alpha: soft(z, 12.9, 0.5) });
    each(q, z, i);
  }
}

const GOLD = colours('#5b86b8', '#b9b8c4', '#f7c795', '#ffe3a8', '#ffe3a8'), ROSE = colours('#3f5a8c', '#a98aa4', '#f0a07c', '#ffd28c', '#ffd28c');
/** This morning. First the whole curve from above, then from a boat, with the Sun on the other side. */
export function kashi(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, down = ease(508, 518.5, s), light = ease(508, 524, s), gone = (s - 505) * 0.3 + time * 0.012;
  const v: View = { x: 195 - look * 60 + 26 * (1 - down), level: mix(300, 436, down), high: mix(900, 214, down), aside: mix(40, -6, down) + Math.sin(s * 0.3) * 18 };
  p.sky(ROSE.map((c, i) => blend(c, GOLD[i]!, light)), [0.2, 0.38, 0.5]);
  const sx = v.x + Math.min(132, p.wide * 0.66) * mix(0.9, 1.06, down), sy = v.level - mix(6, 96, ease(507, 531, s));
  p.glow(sx, sy, 330, '#ffc070', 0.34, 1, undefined, 0); p.glow(sx, sy, 34, '#fffbe4', 1);
  for (let i = 0; i < 5; i++) p.glow(195 - p.wide - 100 + wrap(hash(i, 1) * 1400 + time * 4, p.wide * 2 + 200) - look * 20, v.level - 300 + i * 46, 170, i % 2 ? '#ffd0a0' : '#fff0d8', 0.3, 0.13, undefined, 0);
  const haze = rgb('#f6cf9c');
  level(p, v, 'water', colours('#f4d9a8', '#8fa9a0', '#2c5a60'), undefined, undefined, { near: 0.4 });
  // The sand on the other side, where nobody has built.
  level(p, v, 'sand', colours('#f0d8a8', '#e8c890', '#c8a068'), (z) => bank(z, gone) + 1500 + 260 * Math.sin((z + gone) * 0.5) + z * 60, undefined, { near: 1.5 });
  for (const k of [0, 1]) p.marks('flow', { x: v.x, y: v.level, eye: v.high, half: 1700, gone: gone * (1 + k * 0.3) - time * 0.1, far: 11, near: 0.5, dark: rgb('#3c6a6c'), light: rgb('#fff2cc'), alpha: 0.16 });
  waves(p, v, { gone, time, n: 90, light: '#fff0c4', dark: '#3a5a5c', alpha: 0.55 });
  horizon(p, v, rgb('#ffe6b0'), rgb('#c0a080'));
  // The Sun's road on the water.
  for (let i = 0; i < 54; i++) { const d = hash(i, 2) ** 1.5, y = v.level + 5 + d * 300, k = 0.3 + d * 1.5; p.glow(sx + (hash(i, 3) - 0.5) * (30 + d * 130) + Math.sin(time + i) * 7, y, 19 * k, '#ffeebc', 0.8 * Math.max(0, Math.sin(time * 1.5 + i * 2)), 0.2, undefined, 0); }
  land(p, v, gone, colours('#dcb088', '#cf9a74', '#b07c60'), haze, 0.9);
  city(p, v, gone, haze, 0.95, 0.04, (q, z, i) => { if (z > 1.6 && z < 7 && i % 4 === 0) touchable('ghats', q.x, q.y - 120 * q.size, 70 * q.size + 12); });
  stairs(p, v, gone, colours('#e8b888', '#d99a70', '#a86850'), colours('#ffe2b4', '#f7cc98', '#d8a078'), haze, 0.9);
  // The city stands on its head in her.
  level(p, v, 'mirror', colours('#d8a884', '#b07a5c', '#6a4a48'), (z) => bank(z, gone) - 4, (z) => bank(z, gone) + 190 + Math.sin(z * 9 + time * 2) * 18, { alpha: 0.5, fade: [0.9, 0], far: FAR, near: 0.4 });
  const row = new Row(p, v), glad = answer('bathers'), fog = (z: number): readonly [Rgb, number] => [haze, Math.min(0.75, z / 13)];
  for (let i = 0; i < 92; i++) {
    const z = 0.65 + wrap(hash(i, 4) * 11 - gone, 11), k = Math.floor(hash(i, 5) ** 1.7 * 9), x = bank(z, gone) - k * TREAD - 12;
    row.put(x, z, 40, (q) => { const hop = glad * Math.abs(Math.sin(time * 5 + i)) * 8 * q.size, y = q.y - k * RISE * q.size; p.plate('today', { x: q.x, y: y - hop, sx: i % 2 ? 1 : -1, sy: 1 + Math.sin(time * 1.5 + i) * 0.01 }, { part: [Math.floor(hash(i, 6) * FOLK), FOLK], size: (84 + hash(i, 7) * 12) * q.size, fog: [rgb('#c8805c'), 0.3 + fog(z)[1] * 0.6], alpha: soft(z, 11.4, 0.62) }); if (i % 10 === 3 && z < 4) touchable('bathers', q.x, y - 40 * q.size, 40 * q.size + 10); });
  }
  for (let i = 0; i < 20; i++) { const z = 0.8 + wrap(i * 0.56 - gone, 11.2), k = 1 + (i % 3); row.put(bank(z, gone) - k * TREAD - 20, z + 0.02, 70, (q) => { const g = 1.35 * q.size, y = q.y - k * RISE * q.size; p.plate('parasol', { x: q.x, y, sx: g * (1 + Math.sin(time + i) * 0.01), sy: g }, { fog: fog(z), alpha: soft(z, 11.6, 0.75) }); if (z < 4.5 && i % 2) touchable('parasol', q.x, y - 70 * g, 44 * g + 8); }); }
  for (let i = 0; i < 12; i++) {
    const z = 1 + wrap(i * 0.95 + 0.9 - gone * 1.25, 11.4), x = bank(z, gone) + 90 + hash(i, 8) * 330 + (i % 3) * 70;
    row.put(x, z, 130, (q) => { const k = (i % 4 === 1 ? 1.25 : 0.95) * q.size, rock = Math.sin(time * 1.5 + i) * 3 * k + answer('boats') * Math.sin(time * 6 + i) * 6 * k; p.plate('boat', { x: q.x, y: q.y + rock, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: fog(z), alpha: soft(z, 11.8, 1.05) }); if (z < 5.5) touchable('boats', q.x, q.y - 20 * k, 50 * k + 10); });
  }
  row.draw();
  // Pigeons go up from the roofs, all together.
  for (let i = 0; i < 22; i++) { const u = time * 0.3 + hash(i, 9) * 1.3, r = 70 + hash(i, 10) * 60; bird(p, 170 + Math.cos(u) * r * 1.5 - look * 30, v.level - 190 + Math.sin(u) * r * 0.5 + hash(i, 11) * 40, 6 + hash(i, 12) * 5, time * 7 + i, i % 3 ? '#fff8ea' : '#8a7484', 0.9); }
  edge(p, 'prow', { side: 1, size: 1, time, aside: -look * 110 + 300 * (1 - ease(513, 516.5, s)), colour: '#1c1420', lit: { x: 300, y: 380, colour: '#ffd090' } });
}

const DUSK = colours('#1a2250', '#4a3c70', '#a85a68', '#f09a5c', '#f09a5c'), NIGHT = colours('#040819', '#0a1236', '#182150', '#34305e', '#34305e');
/** When the fires are passed, when the lamps are lit, and when the eye goes up. */
const LIT = 613.4;
/** Today from evening into night. First the fires that do not go out, then the night of the lamps. */
export function tonight(p: Painter, m: Moving): void {
  // Drawn on its own clock, before the old stories were given more time.
  const s = m.s - 109.6, { time, look, answer } = m, night = ease(600, 614, s), up = ease(625, 634.5, s), moon = ease(612, 634, s);
  const gone = (s - 598) * 0.42 + time * 0.012, glad = answer('lamps');
  const v: View = { x: 195 - look * 60, level: mix(440, 366, up), high: mix(206, 560, up), aside: mix(-60, 0, ease(606, 617, s)) + Math.sin(s * 0.3) * 18 };
  p.sky(DUSK.map((c, i) => blend(c, NIGHT[i]!, night)), [0.18, 0.34, 0.48]);
  const stars: [number, number, number, number][] = [];
  for (let i = 0; i < 90 * Math.min(1.7, p.wide / 195); i++) stars.push([195 + (hash(i, 1) - 0.5) * p.wide * 2.1 - look * 12, hash(i, 2) ** 1.1 * v.level, 2 + hash(i, 3) * 2.6, night * (0.3 + 0.7 * Math.sin(time * (0.8 + hash(i, 4)) + i) ** 2)]);
  sparks(p, stars, rgb('#eef2ff'));
  // The full Moon of Kartik comes up over the sand.
  const mx = v.x + Math.min(128, p.wide * 0.6), my = v.level + 40 - moon * 230;
  p.glow(mx, my, 210, '#ffe2b0', 0.3 * moon, 1, undefined, 0); p.oval(mx, my, 21, 21, blend(rgb('#ffcf8c'), rgb('#fff8e4'), moon), ease(0, 0.2, moon));
  const haze = blend(rgb('#8a5068'), rgb('#232450'), night), dim = (c: readonly Rgb[], much: number) => c.map((x) => blend(x, rgb('#131538'), much * night));
  level(p, v, 'water', dim(colours('#e0956a', '#5c4a6c', '#1c2248'), 0.7), undefined, undefined, { near: 0.4 });
  level(p, v, 'sand', dim(colours('#a87870', '#7a5a60', '#4a3a4c'), 0.6), (z) => bank(z, gone) + 1500 + 260 * Math.sin((z + gone) * 0.5) + z * 60, undefined, { near: 1.5 });
  p.marks('flow', { x: v.x, y: v.level, eye: v.high, half: 1700, gone: gone * 1.2 - time * 0.1, far: 11, near: 0.5, dark: rgb('#141a3c'), light: rgb('#ffb878'), alpha: 0.14 });
  waves(p, v, { gone, time, n: 80, light: '#ffcf98', dark: '#10142e', alpha: 0.5 });
  horizon(p, v, blend(rgb('#e89068'), rgb('#4a3c68'), night), blend(rgb('#5a3c58'), rgb('#1c1c3c'), night));
  for (let i = 0; i < 26; i++) { const d = hash(i, 5) ** 1.4; p.glow(mx + (hash(i, 6) - 0.5) * (20 + d * 110) + Math.sin(time + i) * 6, v.level + 5 + d * 290, 8 + 24 * d, '#fff0cc', moon * 0.6 * Math.max(0, Math.sin(time * 1.4 + i * 2)), 0.18, undefined, 0); }
  const shine = ease(LIT, 622, s);
  land(p, v, gone, dim(colours('#8a5a62', '#6a4250', '#432a40'), 0.5), haze, 0.7);
  city(p, v, gone, blend(haze, rgb('#b06a58'), shine * 0.35), 0.75, 0.05 + 0.5 * night - 0.16 * shine, () => undefined);
  // The plates know only day, so the evening is laid over them.
  const shade = mix(0.34, 0.6, night);
  stairs(p, v, gone, dim(colours('#a8706c', '#7a4a58', '#4a2c40'), 0.5), dim(colours('#c88a78', '#9a6268', '#64404e'), 0.5), haze, 0.7);
  level(p, v, 'mirror', dim(colours('#8a5060', '#5a3850', '#2a2040'), 0.5), (z) => bank(z, gone) - 4, (z) => bank(z, gone) + 190 + Math.sin(z * 9 + time * 2) * 18, { alpha: 0.55, fade: [0.9, 0], far: FAR, near: 0.4 });
  shadow(p, v, gone, shade);
  // Manikarnika: a flat place by the water, wood in high stacks, and the fires.
  const fz = 6 - (s - 598) * 0.42, here = (d: number) => fz + d, smoke = 1 - ease(616, 619, s);
  const row = new Row(p, v);
  for (const [i, d, k] of [[0, 0.95, 6], [1, 0.1, 5], [2, 1.9, 6], [3, 0.55, 8], [4, 1.5, 8]] as const) { const z = here(d); if (z > 0.8) row.put(bank(z, gone) - k * TREAD, z + 0.03, 130, (q) => { const g = 1.1 * q.size; p.plate('wood', { x: q.x, y: q.y - k * RISE * q.size, sx: g, sy: g }, { fog: [haze, 0.18 + z / 16], alpha: soft(z, 99, 0.85) }); if (i < 3 && s < 617) touchable('wood', q.x, q.y - (k * RISE + 50) * q.size, 50 * q.size + 8); }); }
  for (const [i, d, k] of [[0, 0.4, 2], [1, 1.1, 3], [2, 1.55, 1], [3, 0.0, 4], [4, 2.2, 3]] as const) {
    const z = here(d); if (z > 0.8) row.put(bank(z, gone) - k * TREAD - 8, z, 200, (q) => {
      const y = q.y - k * RISE * q.size, g = q.size, a = soft(z, 99, 0.85), leap = 1 + 0.5 * answer('fires');
      p.glow(q.x, y - 20 * g, 190 * g, '#ff8a3a', 0.42 * a, 0.9, undefined, 0); p.plate('pyre', { x: q.x, y, sx: g, sy: g }, { alpha: a, fog: [haze, 0.1] });
      for (let j = 0; j < 13; j++) { const u = (hash(j, i + 20) + time * (0.8 + hash(j, i + 30) * 0.7)) % 1; p.glow(q.x + ((hash(j, i + 40) - 0.5) * 74 * (1 - u * 0.8) + Math.sin(time * 5 + j) * 5 * u) * g, y - (26 + u * 92 * leap) * g, (25 - u * 17) * g, u < 0.3 ? '#fff0b0' : u < 0.65 ? '#ffae4a' : '#e8542a', 0.85 * (1 - u * 0.8) * a, 1.6, undefined, 0); }
      for (let j = 0; j < 4; j++) p.glow(q.x + Math.sin(time * 2 + j) * 6 * g, q.y + (14 + j * 24) * g, (44 - j * 5) * g, '#ff9a4a', 0.5 * a * (1 - j * 0.2), 0.34, undefined, 0);
      if (s < 617) touchable('fires', q.x, y - 50 * g, 50 * g + 10);
    });
    // Smoke leans over the city and thins out among the stars.
    const q0 = above(v, bank(Math.max(0.8, z), gone) - k * TREAD - 8, Math.max(0.8, z), k * RISE); for (let j = 0; j < 7; j++) { const u = (j / 7 + time * 0.05 + i * 0.13) % 1; p.glow(q0.x + (Math.sin(u * 4 + i) * 40 * u + u * 60) * q0.size ** 0.5, q0.y - (70 * q0.size + u * 300 * (q0.size ** 0.5)), (34 + u * 110) * q0.size ** 0.5, '#b88a90', 0.15 * Math.sin(u * 3.14) * smoke * Math.min(1, z), 1, undefined, 0); }
  }
  for (const [i, d, k, x] of [[0, 0.32, 2, 74], [1, 1.02, 3, -86], [2, 0.75, 4, 40], [3, 0.2, 1, -60], [4, 0.24, 1, -104], [5, 0.9, 1, 56], [1, 0.05, 4, -74], [2, 1.5, 3, 70], [3, 1.45, 1, -70]] as const) { const z = here(d); if (z > 0.8) row.put(bank(z, gone) - k * TREAD - 8 + x, z - 0.03, 60, (q) => { const y = q.y - k * RISE * q.size; p.plate('tends', { x: q.x + (i < 3 ? Math.sin(time * 1.2 + d * 9) * 4 * q.size : 0), y, sx: x > 0 ? -1 : 1, sy: 1 }, { part: [i, TENDS], size: 122 * q.size, fog: [haze, i === 3 || i === 4 ? 0.38 : 0.08], alpha: soft(z, 99, 0.85) }); if (i < 3 && s < 617) touchable('doms', q.x, y - 55 * q.size, 40 * q.size + 8); }); }
  // People who have come to see the lamps, and boats full of them.
  const come = ease(LIT, 620, s);
  for (let i = 0; i < 86; i++) { const z = 0.65 + wrap(hash(i, 7) * 11 - gone, 11), k = Math.floor(hash(i, 8) * 9); if (z > fz - 0.5 && z < fz + 2.7) continue; row.put(bank(z, gone) - k * TREAD - 14, z, 40, (q) => { p.plate('today', { x: q.x, y: q.y - k * RISE * q.size, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [Math.floor(hash(i, 9) * FOLK), FOLK], size: 86 * q.size, fog: [rgb('#3a2440'), 0.3], alpha: soft(z, 11.4, 0.62) * (i % 4 ? come : 1) }); }); }
  for (let i = 0; i < 11; i++) { const z = 1 + wrap(i * 1.03 + 0.5 - gone * 1.2, 11.3); row.put(bank(z, gone) + 130 + hash(i, 10) * 360 + (i % 3) * 80, z, 130, (q) => { const k = 1.05 * q.size, y = q.y + Math.sin(time * 1.5 + i) * 3 * k; p.plate('boat', { x: q.x, y, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: [rgb('#1c1a3c'), 0.35], alpha: soft(z, 11.7, 1.05) }); p.glow(q.x + 50 * k, y - 34 * k, 40 * k + 2, '#ffbe6a', 0.7 * soft(z, 11.7, 1.05), 1, undefined, 0); if (z < 5 && s > 617) touchable('boats', q.x, q.y - 20 * k, 50 * k + 10); }); }
  row.draw();
  rows(p, v, gone, s, time, glad, fz);
  // Small lamps that are given to her, and go with her.
  const give = ease(618, 623, s); if (give > 0) {
    const cups: [number, number, number, number][] = [], under: [number, number, number, number][] = [];
    for (let i = 0; i < 150; i++) { const z = 0.75 + wrap(hash(i, 11) * 10 - gone * 1.1 + time * 0.03, 10), q = seen(v, bank(z, gone) + 50 + hash(i, 12) ** 1.5 * 900, z), a = give * soft(z, 10.4, 0.8) * (0.75 + 0.25 * Math.sin(time * 7 + i)); if (Math.abs(q.x - 195) > p.wide + 20 || q.y > 690) continue; cups.push([q.x, q.y, 9 * q.size + 1.6, a]); under.push([q.x, q.y + 9 * q.size, 26 * q.size + 3, a * 0.4]); if (i % 30 === 4 && z < 4) touchable('diya', q.x, q.y, 40); }
    sparks(p, under, rgb('#ff9a40'), 0.8); sparks(p, cups, rgb('#fff0b8'), 1.3);
  }
}
/** The dark of the evening on walls and steps, from the water up to above the roofs. */
function shadow(p: Painter, v: View, gone: number, much: number): void {
  const c = rgb('#12102e'), zs = [FAR, ...DEPTHS.filter((z) => z < FAR), 0.4, 0.3, 0.2];
  p.strip('shade', zs.flatMap((z) => { const a = above(v, bank(z, gone) - STEPS * TREAD, z, TOP + 20), b = seen(v, bank(z, gone), z), al = much * 0.62 * soft(z, FAR + 0.6, 0); return [a.x, a.y, ...c, al, b.x, b.y, ...c, al * 0.5]; }));
}
/** A lamp on every step, lit one after another from far to near. */
function rows(p: Painter, v: View, gone: number, s: number, time: number, glad: number, fz: number): void {
  const lit = ease(LIT, LIT + 6.5, s); if (lit <= 0) return;
  const reach = mix(FAR + 1, -0.3, lit), flames: [number, number, number, number][] = [], halo: [number, number, number, number][] = [], below: [number, number, number, number][] = [];
  for (let k = 0; k <= STEPS; k++) {
    const each = 0.085 * (1 + (k % 2) * 0.1), n = Math.floor(11.4 / each);
    for (let i = 0; i < n; i++) {
      const z = 0.5 + wrap(i * each - gone, n * each), on = Math.min(1, Math.max(0, (z - reach) * 1.4)) * soft(z, 11.8, 0.5); if (on <= 0 || (z > 5 && (i + k) % 2) || (z > fz - 0.2 && z < fz + 2.4)) continue;
      const q = above(v, bank(z, gone) - k * TREAD, z, (k === STEPS ? STEPS : k + 0) * RISE); if (Math.abs(q.x - 195) > p.wide + 12) continue;
      const a = on * (0.78 + 0.22 * Math.sin(time * 8 + i * 2.4 + k)), r = 5.4 * q.size + 1.5 + glad * 1.5;
      flames.push([q.x, q.y - 4 * q.size, r, a]); if ((i + k) % 3 === 0) halo.push([q.x, q.y - 4 * q.size, 26 * q.size + 3, a * 0.34]);
      if (k < 7 && i % 2 === 0) { const w = above(v, bank(z, gone) + 14 + k * 20, z, 0); below.push([w.x + Math.sin(time * 2 + i) * 3 * q.size, w.y, 15 * q.size + 1.5, a * 0.5]); }
      if (k === 3 && z < 4.5 && i % 22 === 0) touchable('lamps', q.x, q.y, 44);
    }
  }
  sparks(p, below, rgb('#ffa050'), 0.5); sparks(p, halo, rgb('#ff9a40')); sparks(p, flames, rgb('#ffe9a8'), 1.35);
}
