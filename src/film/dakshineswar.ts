import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { PALMS } from './plates8.ts';
import { TRAIN } from './plates12.ts';
import { bird } from './jahnu.ts';
import { wrap } from './plain.ts';
import { clouds, road, starry } from './patna.ts';
import { colours, horizon, level, Row, waves, type View } from './prayag.ts';
import { fade, foot } from './puja-then.ts';
import { flame } from './kali-then.ts';
import { groves } from './nadia-then.ts';
import { edge } from './fore.ts';
import { touchable, type Moving } from './things.ts';

/** Dakshineswar as it is seen from the river, in the morning and on the first evening of the year, and the way over to Belur. `s` is the second of the whole film. */
export const DAWN = colours('#5c98c8', '#a8ccd4', '#f8e0bc', '#ffe8b8', '#ffe8b8'), SUNSET = colours('#2c3c74', '#8c6490', '#f09474', '#ffcc8c', '#ffcc8c'), NIGHTLY = colours('#060a20', '#101a40', '#242c5c', '#4c4470', '#4c4470');
const RIVER = colours('#f4ead0', '#b0b494', '#4c6c60'), LAWN = colours('#dce0a8', '#a4b468', '#5c7c40');

export interface Front { sky: readonly Rgb[]; haze: Rgb; /** From 0 to 1: how much of the night lies over everything. */ night: number; aside: number; cam: readonly [number, number, number, number?]; /** Where her water ends and the temple’s bank begins. */ bank?: number; high?: number; level?: number }
/** The visitor is on the river and looks at her eastern bank. */
export function front(p: Painter, m: Moving, o: Front): { v: View; row: Row; fog: (z: number) => readonly [Rgb, number]; dim: (c: readonly Rgb[]) => Rgb[]; bank: number } {
  const { s, time, look } = m, bank = o.bank ?? 2.7, v: View = { x: 195 - look * 60, level: o.level ?? 400, high: o.high ?? 300, aside: o.aside }, dim = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#101a44'), 0.66 * o.night)), fog = (z: number): readonly [Rgb, number] => [blend(o.haze, rgb('#141c44'), 0.5 * o.night), Math.min(0.8, z / 15 + 0.3 * o.night)];
  p.near(o.cam[0], o.cam[1], o.cam[2], o.cam[3] ?? 1); p.sky(o.sky, [0.18, 0.34, 0.47]); starry(p, time, 320, o.night, look); clouds(p, 110, time, look, ['#ffffff', '#ffe8c8'], 0.28 * (1 - o.night));
  level(p, v, 'lawn', dim(LAWN), undefined, undefined, { near: bank - 0.1 }); horizon(p, v, o.haze, dim([rgb('#6c8c64')])[0], 15);
  level(p, v, 'wet', dim(colours('#c8b088', '#a08860', '#6c5440')), undefined, undefined, { near: 0.4, far: bank + 0.06 }); level(p, v, 'water', dim(RIVER), undefined, undefined, { near: 0.4, far: bank }); waves(p, v, { gone: s * 0.16, time, n: 190, light: o.night > 0.5 ? '#c8d8ff' : '#fffae4', dark: o.night > 0.5 ? '#14244c' : '#4c6458', alpha: 0.52, far: bank - 0.2 });
  for (let i = 0; i < 5; i++) { const w = p.wide + 260; p.glow(195 - w + wrap(hash(i, 51) * w * 2 + s * (60 + i * 9), w * 2), v.level + v.high / bank + 46 + i * 44, 180, o.night > 0.5 ? '#8ca0d8' : i % 2 ? '#fff4c8' : '#2c3c34', o.night > 0.5 ? 0.2 : 0.22, 0.3, undefined, 0); }
  return { v, row: new Row(p, v), fog, dim, bank };
}
/** The temple, the twelve of Shiva, and the steps into the river. `risen`: how far it is built, from 0 to 1. `lit`: the lamps of the evening. */
export function house(p: Painter, m: Moving, f: ReturnType<typeof front>, o: { x?: number; lit?: number; trees?: boolean } = {}): void {
  const { time, answer } = m, { row, fog, bank } = f, x = o.x ?? 0, lit = o.lit ?? 0;
  row.put(x + 40, bank + 1.1, 420, (q) => { const k = 2.5 * q.size; p.glow(q.x, q.y - 190 * k, 380 * k, lit > 0 ? '#ffc470' : '#fff4d0', 0.26 + 0.34 * lit + answer('temple') * 0.24, 1, undefined, 0); p.plate('navaratna', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [fog(1)[0], fog(bank)[1] * (1 - 0.7 * lit)] }); touchable('temple', q.x, q.y - 210 * k, 80 * k); for (let i = 0; i < 9 * Math.ceil(lit); i++) p.glow(q.x + (i - 4) * 33 * k, q.y - (i % 2 ? 130 : 250 - Math.abs(i - 4) * 20) * k, 15 * k, '#ffd88c', lit * (0.6 + 0.4 * Math.sin(time * 2 + i * 2)), 1); });
  for (let i = 0; i < 12; i++) { const side = i < 6 ? -1 : 1, n = i % 6; row.put(x + side * (176 + n * 118), bank + 0.12, 60, (q) => { const k = 1.06 * q.size; p.plate('shivaTemple', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [fog(1)[0], fog(bank)[1] * (1 - 0.6 * lit)] }); if (lit > 0) { p.glow(q.x, q.y - 20 * k, 60 * k, '#ffb45c', 0.6 * lit, 1, undefined, 0); flame(p, q.x, q.y - 4 * k, 7 * k, time + i, lit); } if (n === 1) touchable('shivas', q.x, q.y - 70 * k, 50 * k); }); }
  row.put(x, bank + 0.02, 180, (q) => { const k = 1.16 * q.size; p.plate('chandni', { x: q.x, y: q.y - 14 * k, sx: k, sy: k }, { fog: [fog(1)[0], fog(bank)[1] * (1 - 0.6 * lit)] }); touchable('ghat', q.x, q.y + 20 * k, 50 * k); });
  if (o.trees !== false) for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1; row.put(x + side * (880 + (i >> 1) * 210 + hash(i, 3) * 90), bank + 0.3 + hash(i, 4) * 1.6, 300, (q) => { p.plate('palmTrees', { x: q.x, y: q.y, sx: side * (1 + Math.sin(time * 0.9 + i) * 0.014), sy: 1 }, { part: [i % PALMS, PALMS], size: 560 * q.size, fog: fog(bank + 1) }); }); }
  for (let i = 0; i < 9; i++) row.put(x + (i - 4) * 300 + 120, bank + 2.2 + hash(i, 5), 300, (q) => { p.plate('palmTrees', { x: q.x, y: q.y, sx: 1 + Math.sin(time + i) * 0.01, sy: 1 }, { part: [(i + 1) % PALMS, PALMS], size: 640 * q.size, fog: fog(bank + 3) }); });
}
/** Those who stand in the water at the steps. */
const atSteps = (p: Painter, f: ReturnType<typeof front>, x: number, n: number, time: number): void => { for (let i = 0; i < n; i++) f.row.put(x + (i - (n - 1) / 2) * 62 + hash(i, 6) * 26, f.bank - 0.42 + hash(i, 7) * 0.26, 60, (q) => { p.over(q.y); p.plate('today', { x: q.x, y: q.y + (62 + Math.sin(time * 0.9 + i) * 8) * q.size, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [i % 8 === 0 || i % 8 === 5 ? 2 : i % 8, 8], size: 200 * q.size, fog: [rgb(['#c8705c', '#5c7c94', '#c89c58', '#7c6c94'][i % 4]!), 0.6] }); p.clip(); p.glow(q.x, q.y + 2, 60 * q.size, '#ffffff', 0.4, 0.13, undefined, 0); if (i === 2) touchable('bathers', q.x, q.y - 60 * q.size, 40); }); };
/** A ferry full of people, with its wake. */
const ferry = (p: Painter, row: Row, x: number, z: number, k0: number, time: number, o: { flip?: boolean; lit?: number; fog?: readonly [Rgb, number] } = {}): void => { row.put(x, z, 260, (q) => { const k = k0 * q.size, y = q.y + Math.sin(time * 1.3 + z) * 4 * k, back = o.flip ? 1 : -1; p.glow(q.x, q.y + 18 * k, 240 * k, '#1c2c34', 0.4, 0.14, undefined, 0); for (let i = 0; i < 7; i++) p.glow(q.x + back * (200 + i * 44) * k, q.y + 10 * k, (60 + i * 12) * k, '#ffffff', 0.3 * (1 - i / 7), 0.14, undefined, 0); p.plate('launch', { x: q.x, y, sx: back * -k, sy: k }, o.fog ? { fog: o.fog } : {}); if (o.lit) for (let i = 0; i < 6; i++) { p.glow(q.x + (i - 2.5) * 62 * k, y - 100 * k, 26 * k, ['#ffd070', '#ff8c6c', '#8cf0c0'][i % 3]!, o.lit, 1); p.glow(q.x + (i - 2.5) * 62 * k, q.y + 36 * k, 40 * k, '#ffc060', 0.4 * o.lit, 0.4, undefined, 0); } touchable('ferry', q.x, y - 50 * k, 74 * k); }); };

/** This morning. She carries the visitor along the temple’s bank, until its steps lie right ahead. */
export function arrives(p: Painter, m: Moving): void {
  const { s, time, answer } = m, near = ease(2041, 2058, s), f = front(p, m, { sky: DAWN, haze: rgb('#f8ead0'), night: 0, aside: mix(-900, 24, ease(2037, 2055, s)) + Math.sin(s * 0.4) * 16, cam: [195, mix(470, 450, near), mix(1.02, 1.44, near)] }), { v, row } = f, rise = ease(2041, 2052, s);
  p.glow(v.x + 120, 330 - 60 * rise, 280, '#fff0c0', 0.36, 0.8, undefined, 0); road(p, v.x + 120, v.level + 112, 200, time, '#fff8dc', 0.4, 30);
  house(p, m, f); atSteps(p, f, 0, 9, time); ferry(p, row, mix(-760, 560, ease(2042, 2061, s)), 1.72, 0.9, time);
  for (let i = 0; i < 3; i++) row.put([-620, 420, 900][i]! - (s - 2041) * (10 + i * 5), 2 - i * 0.16, 150, (q) => { const k = 0.9 * q.size; p.plate('nouka', { x: q.x, y: q.y + (Math.sin(time * 1.4 + i) * 4 + answer('boats') * Math.sin(time * 6) * 6) * k, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: f.fog(2) }); touchable('boats', q.x, q.y - 40 * k, 50 * k); });
  row.draw(); for (let i = 0; i < 9; i++) { const u = time * 0.2 + hash(i, 9) * 6; bird(p, 195 + Math.sin(u) * (60 + hash(i, 10) * p.wide * 0.8), 240 + hash(i, 11) * 110 + Math.cos(u * 1.3) * 24, 6 + hash(i, 12) * 6, time * 5 + i * 1.7, '#fdfdf6', 0.9); } foot(p, '#1c3c38', 680, 0.5); edge(p, 'reeds', { side: 1, size: 1, time, aside: -m.look * 110 + 240 * ease(2044, 2052, s), colour: '#16281f' }); edge(p, 'prow', { side: -1, size: 1, time, aside: -m.look * 110 - 260 * (1 - ease(2046, 2054, s)), colour: '#2c1c18' });
}

/** The first evening of the year. The steps and the bank are full, and the lamps are lit. */
export function vesper(p: Painter, m: Moving): void {
  const { s, time, answer } = m, late = ease(2320, 2332, s), f = front(p, m, { sky: fade(SUNSET, NIGHTLY, late * 0.8), haze: blend(rgb('#ffcc9c'), rgb('#5c4c74'), late * 0.8), night: 0.7 * late, aside: mix(-130, 130, ease(2319, 2336, s)) + Math.sin(s * 0.5) * 22, cam: [195, 490, 1.2 + 0.05 * Math.sin(s * 0.3)] }), { row, bank } = f, lit = 0.35 + 0.65 * ease(2321, 2328, s);
  house(p, m, f, { lit });
  // So many have come that they fill the bank and the steps, and still more come.
  const many = Math.ceil((p.wide * 2 * 2.6 + 300) / 46); for (let i = 0; i < many * 3; i++) { const lane = i % 3, span = many * 46, x = wrap(Math.floor(i / 3) * 46 + hash(i, 1) * 30 + (s - 2320) * (18 - lane * 14), span) - span / 2; row.put(x, bank - 0.02 + lane * 0.05 - (Math.abs(x) < 150 ? 0.1 : 0), 60, (q) => { p.plate('today', { x: q.x, y: q.y - Math.abs(Math.sin(s * 3 + i)) * 3 * q.size, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [[1, 2, 3, 4, 6, 7][(i * 5 + lane) % 6]!, 8], size: 172 * q.size, fog: [blend(rgb(['#d8785c', '#7c6c94', '#d8a060', '#a8485c'][(i * 3 + lane) % 4]!), rgb('#3c2c54'), 0.5 * late), 0.64] }); if (i % 23 === 0) touchable('crowd', q.x, q.y - 60 * q.size, 50); if (i % 5 === 0) p.glow(q.x + 10 * q.size, q.y - 90 * q.size, 12, '#ffd890', lit, 1); }); }
  for (let i = 0; i < 26; i++) { const u = wrap(hash(i, 21) * 900 + time * (8 + hash(i, 22) * 8), 900) - 450; row.put(u * (p.wide / 195), 1.2 + hash(i, 23) * 1.2, 30, (q) => { flame(p, q.x, q.y, 11 * q.size, time + i, lit); p.glow(q.x, q.y + 12 * q.size, 50 * q.size, '#ffb050', 0.34 * lit, 0.5, undefined, 0); if (i % 9 === 0) touchable('lamps', q.x, q.y, 34); }); }
  ferry(p, row, mix(300, -760, ease(2322, 2338, s)), 1.66, 0.84, time, { flip: true, lit, fog: [rgb('#4c3458'), 0.3 * late] });
  row.draw(); p.glow(195, 430, 420, '#ffb060', 0.12 * lit + answer('lamps') * 0.1, 0.5, undefined, 0); foot(p, '#141434', 680, 0.55); edge(p, 'prow', { side: 1, size: 1, time, aside: -m.look * 110, colour: '#1c1428' });
}

/** Over the river to Belur, where the evening’s song has begun. */
export function across(p: Painter, m: Moving): void {
  const { s, time, answer } = m, come = ease(2332, 2345, s), f = front(p, m, { sky: fade(SUNSET, NIGHTLY, 0.72), haze: rgb('#8c6484'), night: 0.66, aside: mix(150, -40, come) + Math.sin(s * 0.5) * 24, cam: [195, mix(474, 462, come), mix(1, 1.3, come)], bank: mix(4, 2.9, come) }), { v, row, bank } = f;
  p.glow(v.x - 120, v.level - 10, 280, '#ffb07c', 0.36, 0.6, undefined, 0); road(p, v.x, v.level + v.high / bank + 4, 240, time, '#ffc880', 0.7, 50);
  row.put(0, bank + 0.3, 460, (q) => { const k = 1.9 * q.size; p.glow(q.x, q.y - 110 * k, 330 * k, '#ffc070', 0.4 + answer('belur') * 0.3, 0.8, undefined, 0); p.plate('belur', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [rgb('#6c4868'), 0.16] }); for (let i = 0; i < 14; i++) p.glow(q.x + (i - 6.5) * 27 * k, q.y - 4 * k, 15 * k, '#ffd88c', 0.7 + 0.3 * Math.sin(time * 2 + i * 2), 1); touchable('belur', q.x, q.y - 90 * k, 90 * k); });
  for (let i = 0; i < 18; i++) { const side = i % 2 ? 1 : -1; row.put(side * (560 + (i >> 1) * 230 + hash(i, 3) * 90), bank + 0.3 + hash(i, 4) * 1.4, 300, (q) => { p.plate('palmTrees', { x: q.x, y: q.y, sx: side * (1 + Math.sin(time * 0.9 + i) * 0.014), sy: 1 }, { part: [i % PALMS, PALMS], size: 560 * q.size, fog: [rgb('#40345c'), 0.6] }); }); }
  // Monks on the steps swing lamps before the river.
  for (let i = 0; i < 9; i++) row.put((i - 4) * 92, bank + 0.02, 80, (q) => { const k = 0.72 * q.size, a = time * 1.6 + i; p.plate('train', { x: q.x, y: q.y, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [i % TRAIN, TRAIN], size: 236 * k, fog: [rgb('#6c3c3c'), 0.2] }); flame(p, q.x + Math.cos(a) * 30 * k, q.y - (190 - Math.sin(a) * 22) * k, 17 * k, time + i, 1); if (i === 4) touchable('arati', q.x, q.y - 130 * k, 60 * k + 20); });
  ferry(p, row, mix(-340, 150, ease(2332, 2347, s)), mix(1.5, 2, come), 0.8, time, { lit: 1, fog: [rgb('#3c2c50'), 0.3] }); for (let i = 0; i < 20; i++) { const u = wrap(hash(i, 21) * 900 + time * 10, 900) - 450; row.put(u * (p.wide / 195), 1.1 + hash(i, 23) * 1.4, 30, (q) => { flame(p, q.x, q.y, 10 * q.size, time + i, 0.9); p.glow(q.x, q.y + 12 * q.size, 50 * q.size, '#ffb050', 0.3, 0.5, undefined, 0); }); }
  groves(p, row, bank + 2.4, 2600, 620, time, [rgb('#40345c'), 0.6]); row.draw(); foot(p, '#121230', 680, 0.55); edge(p, 'reeds', { side: -1, size: 1, time, aside: -m.look * 110, colour: '#10142a' });
}
