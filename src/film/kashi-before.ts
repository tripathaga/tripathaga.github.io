import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { TREES } from './plates2.ts';
import { COURT, VOICES } from './plates6.ts';
import { HOUSES } from './plates5.ts';
import { bird } from './jahnu.ts';
import { wrap } from './plain.ts';
import { colours, horizon, level, Row, soft, waves, type Seen, type View } from './prayag.ts';
import { touchable, type Moving } from './things.ts';

/** Where the three old stories of Kashi begin: a king gives his kingdom away and walks to the city, a boy sits at his loom, a poet stands before an emperor. `s` is the second of the whole film. */

/** Halls are seen through one arch after another, each further off, with more of them to both sides. */
export function arches(p: Painter, row: Row, name: 'bay' | 'arch', wide: number, big: number, haze: Rgb, least: number, each: (q: Seen, k: number, z: number) => void): void {
  for (const z of [6.6, 4.7, 3.3, 2.3]) for (let i = -4; i <= 4; i++) row.put(i * wide * big, z, wide * big, (q) => { const k = big * q.size; p.plate(name, { x: q.x, y: q.y, sx: k, sy: k }, { fog: [haze, Math.min(0.8, least + (z - 2.3) * 0.11)] }); each(q, k, z); });
}
const MORNING = colours('#7fa6c8', '#c4cfd0', '#f6d9a8', '#ffe9b8', '#ffe9b8'), EMPTY = colours('#4a5878', '#8a8496', '#c8a090', '#e8c0a0', '#e8c0a0');
/** Treta yuga. The sage holds out his hand, and the king gives him everything: the gold goes, the lamps go out, and he stands there in bark cloth. */
export function gift(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, near = ease(531, 541, s), gives = ease(538.4, 544, s), bare = ease(541.6, 543, s);
  const v: View = { x: 195 - look * 60, level: 438, high: mix(300, 262, near), aside: mix(-70, 0, near) + Math.sin(s * 0.5) * 12 };
  p.near(195, 560, 1 + 0.14 * near, near);
  p.sky(MORNING.map((c, i) => blend(c, EMPTY[i]!, gives)), [0.2, 0.38, 0.52]);
  p.glow(v.x, v.level - 40, 300, '#fff0c0', 0.5 * (1 - gives * 0.6), 1, undefined, 0);
  for (let i = 0; i < 6; i++) bird(p, v.x + Math.cos(time * 0.3 + i) * (40 + i * 12), v.level - 110 + Math.sin(time * 0.4 + i * 2) * 16, 5, time * 5 + i, '#6a5a60', 0.7);
  const grey = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#4a4460'), 0.45 * gives));
  level(p, v, 'land', grey(colours('#e8d0a0', '#b0a878', '#8a8a60')), undefined, undefined, { near: 5 });
  horizon(p, v, rgb('#ffeec0'), rgb('#a8a88c'));
  level(p, v, 'ground', grey(colours('#e0a880', '#a86450', '#5a2c38')), undefined, undefined, { far: 7 });
  level(p, v, 'sand', grey(colours('#d86a58', '#a8344a', '#6a1c34')), () => -96, () => 96, { far: 7 }); for (const x of [-96, 96]) level(p, v, 'seam', grey(colours('#ffe0a0', '#f0b860', '#c8843c')), () => x - 5, () => x + 5, { far: 7 });
  p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 1500, gone: 1, far: 6, near: 0.5, dark: rgb('#3a1c28'), light: rgb('#ffd8a0'), alpha: 0.12 });
  const row = new Row(p, v), haze = blend(rgb('#f4cc98'), rgb('#6a6478'), gives);
  arches(p, row, 'bay', 264, 2.5, haze, 0.04 + 0.34 * gives, (q, k, z) => { const on = 1 - ease(539 + (6.6 - z) * 0.5, 540.4 + (6.6 - z) * 0.5, s); p.glow(q.x, q.y - 276 * k, 90 * k, '#ffc060', 0.6 * on, 1, undefined, 0); p.glow(q.x, q.y - 280 * k, 9 * k, '#fff4c8', on, 1.7); if (z < 5) touchable('hall', q.x, q.y - 250 * k, 50 * k); });
  const kx = mix(-96, -84, near), sx = 92, K = 1.3;
  row.put(mix(-330, -215, ease(540, 545, s)), 1.62, 120, (q) => { const k = 1.34 * q.size; p.oval(q.x + 16 * k, q.y, 60 * k, 8 * k, rgb('#2a1220'), 0.35); p.plate('mother', { x: q.x, y: q.y, sx: k, sy: k * (1 + Math.sin(time * 1.2) * 0.004) }, { fog: [haze, 0.14] }); touchable('queen', q.x, q.y - 100 * k, 50 * k); });
  // What was his is heaped up at the feet of the sage.
  for (let i = 0; i < 4; i++) row.put(sx + 60 + (i % 2) * 90, 1.45 + i * 0.16, 70, (q) => { const g = ease(539 + i * 0.9, 541 + i * 0.9, s); if (g <= 0) return; const k = 1.25 * q.size * g; p.glow(q.x, q.y - 20 * k, 80 * k, '#ffe07a', 0.5, 0.7, undefined, 0); p.plate('heap', { x: q.x, y: q.y, sx: i % 2 ? -k : k, sy: k }); });
  row.put(sx, 1.2, 90, (q) => { const k = K * q.size; p.oval(q.x, q.y, 46 * k, 8 * k, rgb('#2a1220'), 0.4); p.glow(q.x, q.y - 130 * k, 180 * k, '#ffb060', 0.28, 1, undefined, 0); p.plate('asks', { x: q.x, y: q.y, sx: -k, sy: k * (1 + Math.sin(time * 1.1) * 0.004 + answer('vishvamitra') * 0.02) }); touchable('vishvamitra', q.x, q.y - 130 * k, 50 * k); });
  row.put(kx, 1.18, 90, (q) => {
    const k = K * q.size, at = { x: q.x, y: q.y, sx: k, sy: k * (1 + Math.sin(time * 1.3) * 0.004) };
    p.oval(q.x, q.y, 46 * k, 8 * k, rgb('#2a1220'), 0.4); p.glow(q.x, q.y - 130 * k, 190 * k, '#ffe0a0', 0.36, 1, undefined, 0);
    if (bare > 0) p.plate('rajaPlain', at, { alpha: Math.min(1, bare * 1.6) }); p.plate('raja', at, { alpha: 1 - bare }); p.glow(q.x, q.y - 120 * k, 150 * k, '#fff0c0', 0.8 * Math.sin(bare * 3.14), 1, undefined, 0);
    touchable('harishchandra', q.x, q.y - 130 * k, 50 * k);
  });
  row.draw();
  // It goes from his hands to the other's as light.
  const pour = Math.max(ease(538.2, 539.4, s) * (1 - ease(543.4, 545, s)), answer('harishchandra') * (1 - bare)); if (pour > 0) for (let i = 0; i < 46; i++) { const u = (hash(i, 6) + time * (0.34 + hash(i, 7) * 0.2)) % 1, a = mix(122, 262, u), y = 486 - Math.sin(u * 3.14) * (70 + hash(i, 9) * 90) + u * 60 * hash(i, 8); p.glow(a, y, 6 + hash(i, 10) * 6, ['#ffe07a', '#ffffff', '#ff9a8a', '#a8e8f0'][i % 4]!, pour * Math.sin(u * 3.14) * 0.95); }
}

const LATE = colours('#4a6a9c', '#a89cb0', '#f0b080', '#ffd898', '#ffd898'), LOW = colours('#2c3466', '#7a5a80', '#e0785c', '#ffb468', '#ffb468');
/** The three go on foot, along her bank, and the city of Shiva comes up out of the haze. */
export function exile(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, late = ease(547, 559, s), gone = (s - 546) * 0.62, close = ease(546, 560, s);
  const v: View = { x: 195 - look * 60 - 14, level: 424, high: 270, aside: Math.sin(s * 0.45) * 22 };
  p.sky(LATE.map((c, i) => blend(c, LOW[i]!, late)), [0.2, 0.36, 0.5]);
  const sx = v.x - 40, sy = v.level - mix(96, 34, late); p.glow(sx, sy, 300, '#ffb060', 0.4, 1, undefined, 0); p.glow(sx, sy, 27, '#fff4d0', 1);
  for (let i = 0; i < 5; i++) p.glow(195 - p.wide - 100 + wrap(hash(i, 1) * 1400 + time * 5, p.wide * 2 + 200) - look * 20, 130 + i * 44, 160, i % 2 ? '#ffc0a0' : '#ffe0c0', 0.26, 0.13, undefined, 0);
  const shore = (z: number) => 250 + Math.sin((z + gone) * 0.9) * 40 + Math.sin((z + gone) * 2.3) * 14 - Math.max(0, z - 3) * 34;
  level(p, v, 'water', colours('#ffd8a0', '#a88c90', '#3c5470'), undefined, undefined, { near: 0.4 });
  waves(p, v, { gone, time, n: 70, light: '#fff0c8', dark: '#4a5068', alpha: 0.5 });
  horizon(p, v, rgb('#ffd8a0'), rgb('#b08878'), 7);
  // The city, always a little nearer.
  const tall = mix(54, 168, close ** 1.5), haze = rgb('#f8bc88');
  for (let i = 0; i < 9; i++) { const x = v.x - look * 10 + (i - 5.2) * tall * 0.66 - 10; p.plate('houses', { x, y: v.level + 4, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [[3, 2, 0, 1, 1, 2, 3, 0, 2][i]!, HOUSES], size: tall * (0.84 + hash(i, 3) * 0.4 + (i === 4 ? 0.3 : 0)), fog: [haze, mix(0.72, 0.36, close)], alpha: ease(546.4, 549, s) }); } if (close > 0.3) touchable('city', v.x - 30, v.level - tall * 0.5, tall * 0.5 + 14);
  p.glow(v.x, v.level, 260, '#ffc888', 0.36, 0.28, undefined, 0);
  level(p, v, 'sand', colours('#f0c090', '#c88a60', '#6e4038'), undefined, shore, { near: 0.4 }); level(p, v, 'lip', colours('#fff0cc', '#ffe0b0', '#e8b890'), (z) => shore(z) - 2, (z) => shore(z) + 10 + Math.sin(time * 1.4 + z * 5) * 5, { near: 0.4, alpha: 0.7 });
  p.marks('cracks', { x: v.x - 200, y: v.level, eye: v.high, half: 900, gone, far: 9, near: 0.5, dark: rgb('#5a3028'), light: rgb('#ffdca8'), alpha: 0.3 });
  const row = new Row(p, v), fog = (z: number): readonly [Rgb, number] => [haze, Math.min(0.7, z / 12)];
  for (let i = 0; i < 12; i++) { const z = 0.8 + wrap(i * 0.95 - gone, 11.4); row.put(-430 - hash(i, 2) * 620, z, 260, (q) => { p.plate('broad', { x: q.x, y: q.y, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [i % TREES, TREES], size: (420 + hash(i, 4) * 120) * q.size, fog: fog(z), alpha: soft(z, 11.8, 0.8) }); }); }
  // His people come after him for a while, and stay behind.
  for (let i = 0; i < 9; i++) { const z = 1.7 + hash(i, 5) * 1.7 - (s - 546.5) * 0.3; if (z > 0.7) row.put((i % 2 ? 1 : -1) * (150 + hash(i, 6) * 130) - 30, z, 60, (q) => { p.plate('folk', { x: q.x, y: q.y + Math.sin(time * 2 + i) * 2 * q.size, sx: i % 2 ? -1 : 1, sy: 1 }, { part: [[1, 2, 4, 7, 5][i % 5]!, 8], size: 172 * q.size, fog: [haze, 0.1], alpha: soft(z, 99, 0.72) }); if (z > 1) touchable('people', q.x, q.y - 80 * q.size, 50 * q.size); }); }
  const step = s * 3.6, far = mix(1.3, 1.62, close);
  const walks = (name: 'rajaPlain' | 'mother', x: number, z: number, of: number, id: string) => { row.put(x, z, 90, (q) => { const k = 1.32 * q.size, up = Math.abs(Math.sin(step + of)) * 5 * k; p.strip(`cast${name}`, [q.x - 24 * k, q.y, ...rgb('#4a2430'), 0.5, q.x + 24 * k, q.y, ...rgb('#4a2430'), 0.5, q.x - 20 * k, q.y + 190 * k, ...rgb('#4a2430'), 0, q.x + 60 * k, q.y + 190 * k, ...rgb('#4a2430'), 0]); p.plate(name, { x: q.x + Math.sin(step + of) * 2.5 * k, y: q.y - up, sx: k, sy: k }); for (let i = 0; i < 5; i++) { const u = (i / 5 + time * 0.5) % 1; p.glow(q.x + Math.sin(i * 7) * 26 * k, q.y - u * 16 * k, (16 + u * 30) * k, '#ffd8a8', 0.24 * (1 - u), 0.5, undefined, 0); } touchable(id, q.x, q.y - 120 * k, 52 * k); }); };
  walks('mother', 34, far + 0.12, 1.3, 'queen'); walks('rajaPlain', -74, far, 0, 'harishchandra');
  row.draw();
  const call = answer('people'); if (call > 0) for (let i = 0; i < 20; i++) { const u = (hash(i, 7) + time * 0.5) % 1; p.glow(195 + (hash(i, 8) - 0.5) * 340, 700 - u * 200, 8, '#ffe2a0', call * (1 - u)); }
}

const SUNSET = colours('#2a2c5c', '#70507c', '#d8705c', '#ffb060', '#ffb060'), DARK = colours('#0c1030', '#221e48', '#54344e', '#8a4a4c', '#8a4a4c');
/** In a street of Kashi, while the Sun goes down. She is led away with the boy, and last of all he goes with the keeper of the burning ground. */
export function parting(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, night = ease(563, 573.5, s), away = ease(564.4, 571.5, s), sold = ease(568.4, 571, s), near = ease(558, 564, s) * (1 - 0.6 * ease(565, 571, s));
  const v: View = { x: 195 - look * 60, level: 420, high: 262, aside: Math.sin(s * 0.4) * 14 + 30 * away };
  p.near(195, 560, 1 + 0.16 * near, near);
  p.sky(SUNSET.map((c, i) => blend(c, DARK[i]!, night)), [0.18, 0.36, 0.5]);
  p.glow(v.x, v.level - 10 + 60 * night, 320, '#ff9a50', 0.5 * (1 - night * 0.7), 1, undefined, 0); p.glow(v.x, v.level - 22 + 70 * night, 30, '#fff0c0', 1 - ease(0.1, 0.6, night));
  const haze = blend(rgb('#f09a68'), rgb('#4a3050'), night), dusk = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#1c1838'), 0.55 * night));
  horizon(p, v, blend(rgb('#ffc080'), rgb('#7a4450'), night));
  level(p, v, 'ground', dusk(colours('#f0b078', '#b0705a', '#58303c')), undefined, undefined, { near: 0.4 });
  p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 900, gone: 1.5, far: 9, near: 0.5, dark: rgb('#4a2430'), light: rgb('#ffcf98'), alpha: 0.3 });
  const row = new Row(p, v);
  for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1, z = 2.1 + (i >> 1) * 1.15; for (const out of [0, 1, 2]) row.put(side * (640 + out * 620 + hash(i, 1) * 50), z + out * 0.02, 330, (q) => { p.plate('houses', { x: q.x, y: q.y, sx: side, sy: 1 }, { part: [(i + out + (i >> 2)) % HOUSES, HOUSES], size: 880 * q.size, fog: [haze, Math.min(0.85, 0.2 + z * 0.075)] }); }); }
  for (let i = 0; i < 12; i++) { const side = i % 2 ? 1 : -1, z = 2 + hash(i, 3) * 3; row.put(side * (230 + hash(i, 4) * 150), z, 60, (q) => { p.plate('folk', { x: q.x, y: q.y, sx: -side, sy: 1 + Math.sin(time * 1.4 + i) * 0.008 }, { part: [[0, 2, 4, 5][i % 4]!, 8], size: 170 * q.size, fog: [haze, 0.24 + z * 0.06] }); }); }
  const shade = (q: Seen, k: number) => { p.oval(q.x, q.y, 50 * k, 8 * k, rgb('#1a0c1c'), 0.42); }, step = Math.abs(Math.sin(s * 3.4)) * 5 * Math.sin(away * 3.14);
  // The old man with the purse, the queen, and the boy who does not let go.
  row.put(mix(170, 120, away), mix(1.5, 4.6, away), 90, (q) => { const k = 1.28 * q.size; shade(q, k); p.plate('buyer', { x: q.x, y: q.y - step * q.size, sx: k, sy: k }, { fog: [haze, 0.06 + 0.4 * away] }); touchable('buyer', q.x, q.y - 110 * k, 46 * k); });
  row.put(mix(26, 20, away), mix(1.24, 4.2, away), 110, (q) => { const k = 1.32 * q.size; shade(q, k); p.glow(q.x + 20 * k, q.y - 90 * k, 150 * k, '#ffd0a0', 0.34, 1, undefined, 0); p.plate('mother', { x: q.x, y: q.y - step * q.size, sx: k, sy: k * (1 + Math.sin(time * 1.3) * 0.004) }, { fog: [haze, 0.34 * away] }); touchable('queen', q.x, q.y - 120 * k, 44 * k); touchable('rohita', q.x + 56 * k, q.y - 60 * k, 34 * k); });
  const kz = mix(1.2, 1.26, sold), kx = mix(-100, -74, ease(565, 568, s)) + 20 * sold;
  row.put(kx, kz, 90, (q) => { const k = 1.34 * q.size; shade(q, k); p.plate('rajaPlain', { x: q.x, y: q.y, sx: k, sy: k * (1 + Math.sin(time * 1.3) * 0.004) }); touchable('harishchandra', q.x, q.y - 130 * k, 50 * k); });
  if (sold > 0) row.put(mix(330, 96, sold), 1.22, 90, (q) => { const k = 1.34 * q.size; shade(q, k); p.plate('keeper', { x: q.x, y: q.y - Math.abs(Math.sin(s * 4)) * 4 * (sold < 1 ? 1 : 0), sx: -k, sy: k }); p.glow(q.x + 52 * k * -1, q.y - 200 * k, 60 * k, '#ff8a4a', 0.3 + 0.5 * answer('keeper'), 1, undefined, 0); touchable('keeper', q.x, q.y - 120 * k, 46 * k); });
  row.draw();
  // Something of him goes with them.
  const t = ease(565, 567, s) * (1 - ease(571, 573, s)); if (t > 0) for (let i = 0; i < 14; i++) { const u = (i / 14 + time * 0.16) % 1; p.glow(mix(150, 205, u), mix(520, 440, u) - Math.sin(u * 3.14) * 24, 7 - u * 4, '#ffe2b0', t * Math.sin(u * 3.14) * 0.9); }
}

const DAY = colours('#7ab0d0', '#b8d4d4', '#f4e0b4', '#ffe8b8', '#ffe8b8'), LAST = colours('#070b20', '#101a3c', '#1c2a50', '#2c3a60', '#2c3a60');
/** About five hundred years ago: a weaver's room. The boy sits at his loom, people laugh at him from the door, and then it is night. */
export function loom(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, night = ease(615.5, 621, s), near = ease(606, 615, s), x0 = 195 - look * 24, y0 = 654, K = 0.98;
  p.near(x0 + 20, 540, 1 + 0.12 * near, near);
  // Outside the wide door: the street, her water, and whoever stands there.
  p.sky(DAY.map((c, i) => blend(c, LAST[i]!, night)), [0.34, 0.48, 0.58]);
  const w = p.wide + 30, dim = (c: string, much = 0.72) => blend(rgb(c), rgb('#120f2a'), much * night), wy = 470;
  for (let i = 0; i < 30; i++) p.glow(x0 - 130 + hash(i, 1) * 260, 300 + hash(i, 2) * 160, 2 + hash(i, 3) * 1.6, '#eef2ff', night * (0.3 + 0.7 * Math.sin(time + i * 2) ** 2));
  p.strip('water', [195 - w, wy, ...dim('#e8dcb8'), 1, 195 + w, wy, ...dim('#e8dcb8'), 1, 195 - w, 560, ...dim('#5a98a0'), 1, 195 + w, 560, ...dim('#5a98a0'), 1]); p.strip('bank', [195 - w, 548, ...dim('#e8c090'), 1, 195 + w, 548, ...dim('#e8c090'), 1, 195 - w, 640, ...dim('#a87450'), 1, 195 + w, 640, ...dim('#a87450'), 1]);
  for (let i = 0; i < 24; i++) { const d = hash(i, 5); p.glow(x0 - 140 + wrap(hash(i, 6) * 280 + time * (4 + d * 6), 280), wy + 6 + d * 66, 10 + d * 16, night > 0.5 ? '#9ab4e8' : '#ffffff', 0.5 * Math.max(0, Math.sin(time * 1.5 + i * 2)), 0.14, undefined, 0); }
  // They come, have their laugh, and go.
  const come = ease(611.6, 613.4, s) * (1 - ease(616.4, 618.4, s)), laugh = ease(613, 614, s) * (1 - ease(616, 617, s)) + answer('mockers');
  if (come > 0) for (const [i, part, x] of [[0, 1, -96], [1, 5, -40], [2, 3, 96]] as const) { const side = x < 0 ? -1 : 1, px = x0 + x + side * (1 - come) * 190, hop = Math.abs(Math.sin(time * 6 + i * 2)) * 6 * laugh; p.plate('talkers', { x: px, y: 600 - hop, sx: part === 3 ? 1 : 1, sy: 1 }, { part: [part, VOICES], size: 196, fog: [rgb('#3a2030'), 0.18] }); if (come > 0.6) touchable('mockers', px, 480, 44); }
  // At night one small lamp goes down to the water.
  const far = ease(617.6, 618.6, s), lx = x0 + mix(-96, 74, ease(617.6, 623, s)); if (far > 0) { const ly = 556 + Math.sin(s * 5) * 1.5; p.plate('ramananda', { x: lx, y: ly, sx: 0.42, sy: 0.42 }, { alpha: far, fog: [rgb('#141430'), 0.35] }); p.glow(lx + 28, ly - 62, 70, '#ffb050', 0.6 * far, 1, undefined, 0); p.glow(lx + 28, ly - 63, 6, '#fff2c0', far, 1.6); touchable('ramananda', lx, ly - 40, 46); }
  // The wall with its door, and the floor.
  const lampOn = 0.35 + 0.65 * night, wall = (x: number): Rgb => blend(blend(rgb('#c8905c'), rgb('#3a2038'), 0.25 + 0.5 * night), rgb('#ffc070'), 0.34 * lampOn * Math.exp(-(((x - x0 - 150) / 190) ** 2))), low = (x: number, y: number) => blend(wall(x), rgb('#2a1428'), 0.45 * Math.max(0, (y + 60) / 700));
  const block = (a: number, b: number, y: number, z: number) => { const n = Math.max(2, Math.ceil((b - a) / 40)), out: number[] = []; for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; out.push(x, y, ...low(x, y), 1, x, z, ...low(x, z), 1); } p.strip('wall', out); };
  const d0 = x0 - 142, d1 = x0 + 132; block(195 - w, d0, -60, 640); block(d1, 195 + w, -60, 640); block(d0 - 1, d1 + 1, -60, 322);
  p.line([[d0, 640], [d0, 322], [d1, 322], [d1, 640]], 7, '#5a3028'); p.line([[d0 + 3, 640], [d0 + 3, 326], [d1 - 3, 326], [d1 - 3, 640]], 1.6, '#ffc88a', 0.8);
  // Lengths of cloth that he has made hang over a line and move in the wind from the door.
  p.line([[195 - w, 196], [x0, 214], [195 + w, 196]], 1.8, '#5a3030'); const n = Math.ceil(p.wide / 58);
  for (let i = -n; i <= n; i++) { const x = x0 + i * 62 - 8, c = ['#b8404a', '#e0a848', '#3a6a9a', '#e8dcc8', '#7a3a6a', '#3a8078'][((i % 6) + 6) % 6]!, sway = (y: number) => Math.sin(time * 1.1 + i * 0.9 + y * 2) * 5 * y, tall = 74 + hash(i + 20, 4) * 30, y = 199 + 15 * Math.max(0, 1 - Math.abs(x - 195) / w), col = blend(blend(rgb(c), rgb('#2a1838'), 0.22 + 0.42 * night), rgb('#ffc070'), 0.16 * lampOn); p.strip('cloth', [0, 0.33, 0.66, 1].flatMap((u) => [x - 23 + sway(u), y + u * tall, ...blend(col, rgb('#1a1030'), u * 0.2), 1, x + 23 + sway(u), y + u * tall, ...col, 1])); for (const u of [0.72, 0.8]) p.line([[x - 23 + sway(u), y + u * tall], [x + 23 + sway(u), y + u * tall]], 2, '#ffe2a8', 0.6); }
  p.strip('floor', [195 - w, 634, ...blend(rgb('#8a5640'), rgb('#22142c'), 0.3 + 0.45 * night), 1, 195 + w, 634, ...blend(rgb('#a86a48'), rgb('#3a2030'), 0.3 + 0.3 * night), 1, 195 - w, 1100, ...rgb('#1e1022'), 1, 195 + w, 1100, ...rgb('#2a1628'), 1]);
  p.glow(x0, 690, 230, '#ffe0a8', 0.34 * (1 - night), 0.3, undefined, 0);
  const lx1 = x0 + 166, ly1 = 560; p.glow(lx1, ly1, 190, '#ffb050', 0.45 * lampOn, 1, undefined, 0);
  p.plate('loom', { x: x0, y: y0, sx: K, sy: K }); p.oval(lx1, ly1 + 10, 12, 4, rgb('#a8602c')); p.glow(lx1, ly1 - 1, 10 + Math.sin(time * 11) * 0.8, '#fff2c0', 1, 1.7);
  // The threads part and close, and the shuttle goes through between them.
  const beat = time * 1.5, shed = Math.sin(beat * 3.1416) * 15, at = (x: number, y: number): [number, number] => [x0 + x * K, y0 + y * K];
  for (let i = 0; i < 9; i++) { const d = (i % 2 ? 1 : -1) * shed, e = (i - 4) * 1.5; p.line([at(-166, -84 + e), at(-44, -76 + e * 0.5 + d * 0.5), at(-8, -74 + e * 0.3 + d), at(22, -72 + e * 0.2)], 1.3, i % 3 ? '#ffe8c0' : '#ff9a7a', 0.85); }
  for (const k of [0, 1]) { const y = (k ? 1 : -1) * shed; p.line([at(-20 + k * 16, -182), at(-20 + k * 16, -108 + y)], 1.6, '#e8b070', 0.9); p.line([at(-20 + k * 16, -108 + y), at(-20 + k * 16, -40 + y)], 3, '#a8683c'); }
  const made = blend(rgb('#3a6a9a'), rgb('#22285a'), 0.3 * night); p.strip('made', [...at(20, -76), ...made, 1, ...at(20, -66), ...made, 1, ...at(62, -78), ...made, 1, ...at(62, -56), ...made, 1]); for (let i = 0; i < 5; i++) { const u = (i / 5 + time * 0.03) % 1; p.line([at(20 + u * 42, -75), at(20 + u * 42, -61)], 1.8, '#ffd890', 0.8); }
  const g = Math.abs(((beat * 0.5) % 1) * 2 - 1); p.glow(...at(10 + g * 3, -74), 12, '#ffffff', 0.5 + 0.5 * Math.sin(beat * 6.28) ** 2); touchable('loom', x0 - 60, y0 - 90, 54);
  // What he says to himself while he works.
  const love = Math.max(ease(612, 613.6, s) * (1 - ease(620, 622.5, s)) * 0.55, answer('kabir')); for (let i = 0; i < 4; i++) { const q = (i / 4 + time * 0.16) % 1; p.ring(...at(126, -92), 12 + q * 110, 1.8, '#ffe2a0', love * (1 - q) * 0.7); }
  touchable('kabir', ...at(124, -96), 50);
}

const SKYBLUE = colours('#5a9cc8', '#9accd8', '#dcecdc', '#fff4d0', '#fff4d0');
/** About three hundred and fifty years ago: the white hall of the emperor, and the poet who speaks there. */
export function court(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, near = ease(656, 668, s);
  const v: View = { x: 195 - look * 60, level: mix(430, 446, near), high: mix(320, 258, near), aside: mix(60, 0, near) + Math.sin(s * 0.5) * 12 };
  p.near(195, 540, 1 + 0.12 * near, near);
  p.sky(SKYBLUE, [0.24, 0.42, 0.54]); p.glow(v.x, v.level - 60, 280, '#fff4d0', 0.45, 1, undefined, 0);
  for (let i = 0; i < 8; i++) bird(p, v.x + Math.cos(time * 0.35 + i) * (30 + i * 13), v.level - 120 + Math.sin(time * 0.4 + i * 2) * 20, 5, time * 6 + i, '#ffffff', 0.9);
  level(p, v, 'land', colours('#c8e0b0', '#7ab080', '#5a9a70'), undefined, undefined, { near: 5 }); horizon(p, v, rgb('#fff4d4'), rgb('#7aa890'), 16);
  level(p, v, 'ground', colours('#fff0d8', '#e8c8ac', '#a87c78'), undefined, undefined, { far: 7 });
  level(p, v, 'sand', colours('#e08a70', '#c0484a', '#7a2038'), () => -150, () => 150, { far: 7 }); for (const x of [-150, 150]) level(p, v, 'seam', colours('#ffe8b0', '#f0c060', '#c88a40'), () => x - 7, () => x + 7, { far: 7 });
  // A runnel of water through the floor of the hall.
  level(p, v, 'runnel', colours('#d0f0f0', '#6ac0cc', '#2a7a90'), () => -26, () => 26, { far: 7 }); for (let i = 0; i < 20; i++) { const z = 0.9 + wrap(hash(i, 1) * 5.6 - time * 0.3, 5.6); p.glow(v.x + ((hash(i, 2) - 0.5) * 40 - v.aside) / z, v.level + v.high / z, 24 / z + 2, '#ffffff', 0.7 * Math.max(0, Math.sin(time * 2 + i)), 0.16, undefined, 0); }
  const row = new Row(p, v), haze = rgb('#fff0d8');
  arches(p, row, 'arch', 300, 2.3, haze, 0.02, (q, k, z) => { if (z < 5) touchable('hall', q.x - 124 * k, q.y - 190 * k, 30 * k + 8); });
  row.put(0, 2.9, 200, (q) => { const k = 2.1 * q.size; p.glow(q.x, q.y - 130 * k, 220 * k, '#ffe08a', 0.4, 1, undefined, 0); p.oval(q.x, q.y + 4, 110 * k, 16 * k, rgb('#8a3040'), 0.8); p.plate('emperor', { x: q.x, y: q.y, sx: k, sy: k }); touchable('shahjahan', q.x, q.y - 120 * k, 70 * k); });
  const nod = ease(662, 664, s);
  for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1, z = 1.75 + (i >> 1) * 0.5; row.put(side * (214 + (i % 3) * 40 + (i >> 1) * 22), z, 70, (q) => { const bow = nod * Math.max(0, Math.sin(time * 1.6 + i)) * 4 * q.size; p.plate('courtiers', { x: q.x, y: q.y + bow, sx: side, sy: 1 - bow * 0.002 }, { part: [(i + (i >> 2)) % COURT, COURT], size: 218 * q.size, fog: [haze, 0.05 + z * 0.06] }); if (z < 2.5) touchable('courtiers', q.x, q.y - 120 * q.size, 50 * q.size); }); }
  row.put(-82, 1.2, 90, (q) => { const k = 1.34 * q.size; p.oval(q.x, q.y, 46 * k, 8 * k, rgb('#5a2030'), 0.4); p.glow(q.x, q.y - 130 * k, 180 * k, '#fff0c0', 0.3 + 0.3 * answer('poet'), 1, undefined, 0); p.plate('reciter', { x: q.x, y: q.y, sx: k, sy: k * (1 + Math.sin(time * 1.6) * 0.006) }); touchable('poet', q.x, q.y - 130 * k, 54 * k); });
  row.draw();
  // His words go up through the hall as gold leaf.
  const sing = ease(658, 660, s); for (let i = 0; i < 44; i++) { const u = (i / 44 + time * 0.14) % 1, a = u * 7 + i, x = mix(150, v.x, u) + Math.sin(a) * (20 + 60 * u), y = mix(430, 250, u) - Math.sin(u * 3.14) * 50 + Math.cos(a * 1.3) * 14; p.glow(x, y, 8 - u * 3, i % 4 ? '#ffd870' : '#ffffff', sing * Math.sin(u * 3.14) * 0.95); }
}

const EVENING = colours('#2a2a60', '#6a4a80', '#c8688a', '#f0a080', '#f0a080'), DIMMED = colours('#121840', '#2c2a5c', '#5a3c6c', '#90587a', '#90587a');
/** A lane in Kashi. The two walk through it, people turn away, and one door after another is shut. */
export function lane(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, dark = ease(669, 681, s), gone = (s - 668) * 46, x0 = 195 - look * 20, near = ease(668, 678, s), base = 604;
  p.near(195, 540, 1 + 0.1 * near, near);
  p.sky(EVENING.map((c, i) => blend(c, DIMMED[i]!, dark)), [0.14, 0.28, 0.44]);
  for (let i = 0; i < 40; i++) p.glow(195 + (hash(i, 1) - 0.5) * p.wide * 2.1, hash(i, 2) * 260, 1.6 + hash(i, 3) * 1.6, '#eef0ff', dark * (0.3 + 0.6 * Math.sin(time + i * 2) ** 2));
  const mx = 300 - look * 8, my = 150; p.glow(mx, my, 120, '#dfe4ff', 0.45 * dark); p.oval(mx, my, 15, 15, rgb('#fbf6e2'), 0.3 + 0.7 * dark);
  const w = p.wide + 30, cool = (c: string, k = 0.5) => blend(rgb(c), rgb('#1e1a44'), k * (0.4 + 0.6 * dark));
  for (let i = 0; i < 12; i++) { const x = 195 - w - 260 + wrap(i * 190 - gone * 0.3, 2280); if (Math.abs(x - 195) < w + 190) p.plate('houses', { x, y: 330, sx: 1, sy: 1 }, { part: [(i * 3 + (i >> 2)) % HOUSES, HOUSES], size: 250, fog: [cool('#a06a80'), 0.66] }); }
  // The fronts of the houses, each with its door.
  const each = 236, many = Math.ceil((2 * w + 2 * each) / each) + 1;
  for (let i = 0; i < many; i++) {
    const n = Math.floor((gone - w) / each) + i, x = Math.round((195 + n * each - gone + each / 2 - 20) * 4) / 4; if (Math.abs(x - 195) > w + each) continue;
    const shut = ease(150, 50, x - 195), o = { size: 378, fog: [cool('#3a2a50'), 0.14 + 0.34 * dark] as const };
    p.plate('doors', { x, y: base, sx: 1, sy: 1 }, { ...o, part: [1, 2] }); if (shut < 1) { p.plate('doors', { x, y: base, sx: 1, sy: 1 }, { ...o, part: [0, 2], alpha: 1 - shut }); p.glow(x, base - 110, 150, '#ffc060', 0.5 * (1 - shut), 1.1, undefined, 0); p.glow(x, base + 40, 120, '#ffc060', 0.4 * (1 - shut), 0.3, undefined, 0); }
    if (x > 60 && x < 340) touchable('doors', x, base - 120, 54);
  }
  p.strip('floor', [195 - w, base - 4, ...cool('#c08a78'), 1, 195 + w, base - 4, ...cool('#c08a78'), 1, 195 - w, 720, ...cool('#8a5a60'), 1, 195 + w, 720, ...cool('#8a5a60'), 1, 195 - w, 1100, ...rgb('#241636'), 1, 195 + w, 1100, ...rgb('#241636'), 1]);
  for (let j = 0; j < 6; j++) { const y = base + 8 + j * j * 6 + j * 12, k = 1 + j * 0.24; p.line([[195 - w, y], [195 + w, y]], 1.2, '#3a2244', 0.5); for (let i = 0; i < 9 * Math.ceil(p.wide / 195); i++) { const x = 195 - w + wrap(i * 74 * k + (j % 2) * 34 - gone * k, 74 * k * 9 * Math.ceil(p.wide / 195)); p.line([[x, y], [x - 7, y + 13 + j * 7]], 1.2, '#3a2244', 0.45); } }
  // Whoever stands at a door turns round when they come by.
  for (let i = 0; i < 9; i++) { const x = 195 + 250 + i * 128 + hash(i, 5) * 40 - gone * 1.02; if (Math.abs(x - 195) > w + 60) continue; const turn = ease(128, 84, x - 195), back = mix(1, -1, turn), y = base + 10 + (i % 2) * 8; p.plate('talkers', { x: x + turn * 14, y, sx: Math.abs(back) < 0.12 ? 0.12 : back, sy: 1 }, { part: [[0, 2, 1, 4, 3, 5][i % 6]!, VOICES], size: 232, fog: [cool('#2c1c3c'), 0.2 + 0.3 * turn] }); if (x > 30 && x < 360) touchable('pandits', x, y - 130, 44); }
  const k = 1.3, y = 668, step = s * 3.2, lift = Math.abs(Math.sin(step)) * 4, call = answer('pair');
  p.oval(x0 + 14, y, 84, 11, rgb('#140a20'), 0.42); p.glow(x0 + 20, y - 140, 230, '#ffe0b0', 0.36 + 0.3 * call, 1, undefined, 0); p.plate('pair', { x: x0 - 22 + Math.sin(step) * 2.4, y: y - lift, sx: k, sy: k }); touchable('poet', x0 - 22, y - 150, 46); touchable('lavangi', x0 + 48, y - 130, 42);
  for (let i = 0; i < 7; i++) { const u = (i / 7 + time * 0.35) % 1; p.glow(x0 - 20 - u * 70 + i * 5, y - u * 12, 14 + u * 22, '#ffd8b0', 0.2 * (1 - u), 0.5, undefined, 0); }
}
