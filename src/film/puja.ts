import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { PALMS } from './plates8.ts';
import { KASH, PUJA } from './plates9.ts';
import { bird } from './jahnu.ts';
import { wrap } from './plain.ts';
import { clouds, road, starry } from './patna.ts';
import { colours, horizon, level, Row, soft, waves, type View } from './prayag.ts';
import { foot } from './puja-then.ts';
import { play, towards, type Pose } from './act.ts';
import { role } from './cast.ts';
import { edge, frame } from './fore.ts';
import { touchable, type Moving } from './things.ts';

/** Durga Puja today: clay from the bank, the image, the bath of the nine plants, the nights, and how she goes back into the river. `s` is the second of the whole film. */
const fade = (a: readonly Rgb[], b: readonly Rgb[], t: number): Rgb[] => a.map((c, i) => blend(c, b[i]!, t));
const CLEAR = colours('#2c7cc0', '#78b8e0', '#dcecdc', '#fcf0cc', '#fcf0cc'), GOLDEN = colours('#5c80b0', '#d0b0a0', '#fccc88', '#ffe6a4', '#ffe6a4');
/** The river in autumn between white grass, seen as the eye goes down with her. Gives back what is needed to put something on her water. */
export function channel(p: Painter, m: Moving, o: { from: number; warm: number; speed: number; kash: number; homes: boolean; wide?: number; pan?: number }): { v: View; mid: (z: number) => number; half: (z: number) => number; haze: Rgb; gone: number } {
  const { s, time, look } = m, gone = (s - o.from) * o.speed + time * 0.01, v: View = { x: 195 - look * 60, level: 404, high: 290, aside: Math.sin(s * 0.35) * 30 + (o.pan ?? 0) }, haze = blend(rgb('#e8f0dc'), rgb('#fcd8a0'), o.warm), fog = (z: number): readonly [Rgb, number] => [haze, Math.min(0.7, z / 13)];
  p.sky(fade(CLEAR, GOLDEN, o.warm), [0.18, 0.34, 0.48]); p.glow(v.x - 90, 300, 320, '#fff0c0', 0.3 + 0.1 * o.warm, 1, undefined, 0);
  // Heaps of white cloud, as after the rains.
  for (let i = 0; i < 7; i++) { const x = 195 - p.wide - 150 + wrap(hash(i, 61) * 1500 + time * 4, p.wide * 2 + 300) - look * 20, y = 130 + hash(i, 62) * 170, k = 0.6 + hash(i, 63) * 0.7; for (let j = 0; j < 5; j++) p.glow(x + (j - 2) * 40 * k, y - Math.sin((j / 4) * 3.14) * 26 * k, (86 + hash(i, j) * 30) * k, o.warm > 0.3 && j % 2 ? '#fff0d8' : '#ffffff', 0.14, 0.66, undefined, 0); }
  const mid = (z: number) => Math.sin((z + gone) * 0.5) * 110 * Math.min(1, z / 2.6), half = (z: number) => (o.wide ?? 225) + Math.sin((z + gone) * 1.5) * 24; level(p, v, 'field', fade(colours('#c8dca0', '#80ac54', '#2c6038'), colours('#e0d898', '#94a850', '#345c34'), o.warm), undefined, undefined, { near: 0.4 }); horizon(p, v, haze, blend(rgb('#7ca480'), rgb('#98986c'), o.warm), 12);
  level(p, v, 'shore', colours('#f4e4b8', '#d4b480', '#94704c'), (z) => mid(z) - half(z) - 46, (z) => mid(z) + half(z) + 46, { near: 0.4 }); level(p, v, 'water', fade(colours('#e4f0e4', '#80b8c0', '#1c6478'), colours('#fff0c0', '#a0bca8', '#2c6064'), o.warm), (z) => mid(z) - half(z), (z) => mid(z) + half(z), { near: 0.4 });
  waves(p, v, { gone, time, n: 150, light: '#ffffff', dark: '#2c6474', alpha: 0.42, far: 5, from: (z) => mid(z) - half(z), to: (z) => mid(z) + half(z) }); road(p, v.x - 90, v.level + 4, 320, time, '#fff8dc', 0.5, 36);
  const row = new Row(p, v), edge = (z: number, side: number) => mid(z) + side * (half(z) + 40);
  for (let i = 0; i < 20; i++) { const z = 1 + wrap(i * 0.62 - gone, 12), side = i % 2 ? 1 : -1; row.put(edge(z, side) + side * (300 + hash(i, 5) * 460 * Math.max(1, p.wide / 220)), z, 220, (q) => { p.plate('palmTrees', { x: q.x, y: q.y, sx: side * (1 + Math.sin(time * 0.9 + i) * 0.014), sy: 1 }, { part: [(i * 3 + Math.floor(i / 4)) % PALMS, PALMS], size: (300 + hash(i, 6) * 130) * q.size, fog: fog(z), alpha: soft(z, 12.5, 1.1) }); }); }
  if (o.homes) for (let i = 0; i < 4; i++) { const z = 1.4 + wrap(i * 2.9 + 1.9 - gone, 11.2), side = i % 2 ? 1 : -1; row.put(edge(z, side) + side * 330, z, 160, (q) => { const k = 1.1 * q.size; p.plate('bangla', { x: q.x, y: q.y, sx: side * k, sy: k }, { fog: fog(z), alpha: soft(z, 12, 1.4) }); }); }
  // Kash, kash, kash.
  for (let i = 0; i < 64; i++) { const z = 0.8 + wrap(i * 0.18 + hash(i, 64) * 0.1 - gone, 11.4), side = i % 2 ? 1 : -1; row.put(edge(z, side) + side * (18 + hash(i, 65) * (i % 5 > 2 ? Math.max(210, p.wide * 1.5) : 210)), z, 150, (q) => { p.plate('kash', { x: q.x + Math.sin(time * 1.1 + i) * 3 * q.size, y: q.y + 5 * q.size, sx: side * (1 + Math.sin(time * 1.2 + i * 0.7) * 0.04), sy: 1 }, { part: [i % KASH, KASH], size: (170 + hash(i, 66) * 80) * o.kash * q.size, fog: [haze, Math.min(0.5, z / 16)], alpha: soft(z, 11.8, 0.9) }); if (i < 6 && z < 4) touchable('kash', q.x, q.y - 130 * q.size, 54 * q.size); }); }
  row.draw(); return { v, mid, half, haze, gone };
}
const shade = (p: Painter, x: number, y: number, r: number, c = '#1c2c3c'): void => { p.glow(x, y, r, c, 0.36, 0.16, undefined, 0); };

/** An autumn morning. Clay is cut from her bank and carried away by boat. */
export function autumn(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, { v, mid, half, haze } = channel(p, m, { from: 2343, warm: 0.3 * ease(2358, 2366, s), speed: 0.3, kash: 1, homes: true }), row = new Row(p, v); p.lit = { x: 105, y: 280, colour: '#fff0c8', much: 0.95 };
  const z = 5.2 - (s - 2344) * 0.245; for (let i = 0; i < 3; i++) { const a = soft(z + i * 0.3, 99, 1); row.put(mid(z) - half(z) - 6 - i * 30, z + i * 0.28, 90, (q) => { p.plate('puja', { x: q.x, y: q.y + Math.sin(time * 2 + i * 2) * 4 * q.size, sx: i % 2 ? -1 : 1, sy: 1 + Math.sin(time * 2 + i * 2) * 0.03 }, { part: [7, PUJA], size: 250 * q.size, fog: [haze, Math.min(0.5, z / 13)], alpha: a }); if (i === 0) touchable('cutters', q.x, q.y - 80 * q.size, 50 * q.size); }); }
  row.put(mid(z) - half(z) + 165, z - 0.1, 200, (q) => { const k = 0.98 * q.size, y = q.y + Math.sin(time * 1.3) * 4 * k + answer('clay') * Math.sin(time * 6) * 5 * k; shade(p, q.x, y + 20 * k, 190 * k); p.plate('clay', { x: q.x, y, sx: k, sy: k }, { fog: [haze, Math.min(0.4, z / 15)], alpha: soft(z, 99, 0.95) }); touchable('clay', q.x, y - 40 * k, 70 * k); });
  for (const [i, x, z0] of [[0, 130, 3.4], [1, -40, 6.2]] as const) row.put(mid(z0) + x + Math.sin(s * 0.3 + i) * 20, z0 - (s - 2354) * 0.05, 150, (q) => { const k = 0.95 * q.size; shade(p, q.x, q.y + 18 * k, 150 * k); p.plate('nouka', { x: q.x, y: q.y + Math.sin(time * 1.4 + i) * 4 * k, sx: (i ? -1 : 1) * k, sy: k }, { fog: [haze, Math.min(0.5, z0 / 14)] }); });
  row.draw(); for (let i = 0; i < 11; i++) bird(p, v.x - 120 + i * 19 + (s - 2344) * 10 - look * 10, 200 + Math.abs(i - 5) * 9 + Math.cos(time * 0.3) * 12, 8, time * 4 + i * 0.5, '#ffffff', 0.95);
  for (let i = 0; i < 30; i++) { const u = (hash(i, 15) + time * 0.06) % 1; p.glow(195 + (hash(i, 16) - 0.5) * p.wide * 2 + u * 90, 700 - u * 300, 4, '#ffffff', 0.7 * Math.sin(u * 3.14)); }
}

/** The workshop: straw, then clay, then colour, and last of all the eyes. */
export function maker(p: Painter, m: Moving): void {
  const { s, time, look } = m, clay = ease(2521, 2524.6, s), paint = ease(2524.9, 2528, s), sees = ease(2529, 2530.4, s), near = ease(2526.6, 2529.2, s), x = 195 - look * 26, y = 668, k = 0.84, w = p.wide + 20;
  p.lit = { x: 60, y: 260, colour: '#ffcc88', much: 1 }; p.near(...frame(s, [[2513, 195, 470, 1.06], [2517, 260, 560, 1.7], [2520.4, 250, 540, 1.6], [2523, 195, 470, 1.04], [2526, 195, 470, 1.1], [2528, 215, 420, 2.5], [2530.6, 208, 412, 2.9], [2532.4, 205, 430, 1.5]]));
  p.sky(colours('#2c1a24', '#54302c', '#8c5438', '#54302c', '#2c1a24'), [0.2, 0.5, 0.7]); for (let i = -9; i <= 9; i++) p.line([[195 + i * 52 - look * 10, 130], [195 + i * 62 - look * 10, 560]], 7, i % 2 ? '#7c5030' : '#94643c', 0.6); for (const q of [190, 300, 420]) p.line([[195 - w, q], [195 + w, q - 6]], 6, '#5c3824', 0.8);
  p.strip('floor', [195 - w, 556, ...rgb('#7c5038'), 1, 195 + w, 556, ...rgb('#7c5038'), 1, 195 - w, 1000, ...rgb('#2c1820'), 1, 195 + w, 1000, ...rgb('#2c1820'), 1]); p.glow(195 - 150, 230, 420, '#ffc880', 0.34, 1.2, undefined, 0);
  // Others wait behind, still straw or bare clay.
  for (const [i, dx] of [-330, 330, -600, 600].entries()) p.plate(i % 2 ? 'clayed' : 'strawed', { x: 195 + dx - look * 14, y: 590, sx: 0.58, sy: 0.58 }, { fog: [rgb('#4c2c28'), 0.4] });
  const at = { x, y, sx: k, sy: k }, top = y - 406 * k, c1 = mix(y + 14, top, clay), c2 = mix(top, y + 14, paint); p.glow(x, y, 250, '#180c14', 0.5, 0.14, undefined, 0);
  if (clay < 1) { p.over(c1); p.plate('strawed', at); p.clip(); } if (clay > 0 && paint < 1) { p.below(Math.max(c1, paint > 0 ? c2 : c1)); p.plate('clayed', at); p.clip(); } if (paint > 0) { p.over(c2); p.plate('protima', at); p.clip(); }
  for (const [u, c] of [[clay, c1], [paint, c2]] as const) if (u > 0 && u < 1) for (let i = 0; i < 24; i++) p.glow(x + (hash(i, 1) - 0.5) * 380, c + (hash(i, 2) - 0.5) * 30, 16 + hash(i, 3) * 20, '#fff0cc', 0.5 * Math.sin(time * 4 + i) ** 2, 0.6, undefined, 0);
  if (sees > 0) { p.plate('eyes', at, { alpha: sees }); p.glow(x, y - 314 * k, 130, '#fff4cc', 0.5 * Math.sin(Math.min(1, sees) * 3.14) + 0.14, 1, undefined, 0); }
  touchable('image', x, y - 200 * k, 130); touchable('eyes', x, y - 302 * k, 24);
  // He binds straw, he smooths clay, he steps back. For the eyes he climbs up, steadies one hand with the other, and holds his breath: one stroke. Then he lowers the brush and looks.
  const up = ease(2526.4, 2527.6, s), stroke = ease(2529, 2530.2, s), down = ease(2530.8, 2531.8, s), works = Math.sin(s * 3), EYE: Pose = { near: [mix(64, 60, stroke), mix(-168, -172, stroke)], far: [44, -152], lean: 0.1, curl: 0.06, head: -0.1, open: 0, brow: 0.6 }, pose = s < 2526.4 ? play([[2520.6, { near: [58, -128 + 20 * works], far: [52, -112 - 20 * works], lean: 0.14, curl: 0.14, head: 0.16, open: 0.1 }], [2521.8, { near: [60 + 6 * works, -140], far: [54 - 6 * works, -104], lean: 0.18, curl: 0.14, head: 0.1, open: 1 }], [2524.4, { near: [60 + 6 * works, -140], far: [54 - 6 * works, -104], lean: 0.18, curl: 0.14, head: 0.1, open: 1 }], [2525.4, { near: [14, -96], far: [-22, -108], lean: -0.12, head: -0.16 }]], s) : towards(towards({ near: [20, -96], lean: -0.1, head: -0.16 }, EYE, up), { near: [26, -104], far: [22, -100], lean: -0.1, head: -0.1, brow: 1 }, down), px = mix(mix(326, 356, ease(2524.6, 2525.6, s)), x + 76, up) - look * 10 * (1 - up), py = mix(722, 604, up), pk = mix(1.04, 1.12, up) * (up > 0.5 ? 0.86 : 1);
  if (up > 0.02) { p.strip('stool', [px - 40, py + 2, ...rgb('#4c2c20'), up, px + 52, py + 2, ...rgb('#4c2c20'), up, px - 46, 760, ...rgb('#2c1818'), up, px + 58, 760, ...rgb('#2c1818'), up]); }
  p.glow(px, py, 70, '#180c14', 0.5 * (1 - up), 0.2, undefined, 0); const j = role(p, 'potter', { x: px, y: py, sx: -pk, sy: pk }, { pose }); touchable('potter', px, py - 120, 70);
  if (s > 2525.6) { const hx = px - j.near[0] * pk, hy = py + j.near[1] * pk; p.line([[hx + 9, hy + 7], [hx - 15, hy - 9]], 1.8, '#a8703c'); p.line([[hx - 15, hy - 9], [hx - 21, hy - 13]], 2.4, '#140810'); }
  if (near > 0) foot(p, '#20081a', 620, 0.5 * near); edge(p, 'pots', { side: -1, colour: '#180c10', aside: -look * 110, y: 850 });
}

const DIM = colours('#101c4c', '#34407c', '#a06c88', '#f8a878', '#f8a878'), ROSE = colours('#4c7cb8', '#b0b8cc', '#fcd0a0', '#ffe8b4', '#ffe8b4');
const PARTY: readonly (readonly [number, number, number])[] = [[-210, 2.05, 0], [-330, 2.3, 1], [-120, 2.5, 3], [240, 2.05, 1], [350, 2.3, 0], [130, 2.5, 2], [-470, 2.1, 2], [500, 2.15, 3], [-640, 2.4, 0], [680, 2.35, 1], [-800, 2.1, 3], [840, 2.1, 2]];
/** Before sunrise, on the seventh day: drums on the bank, and the nine plants are bathed in her. */
export function nine(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, light = ease(2532, 2546, s), v: View = { x: 195 - look * 60, level: 392, high: 310, aside: Math.sin(s * 0.4) * 20 }, haze = blend(rgb('#d88c84'), rgb('#fce0b4'), light), dim = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#1c1c48'), 0.5 * (1 - light)));
  p.near(...frame(s, [[2531, 195, 500, 1.1], [2534.6, 130, 560, 1.7], [2537.4, 195, 540, 1.3], [2540, 200, 540, 2.0], [2543, 200, 540, 1.8], [2546, 195, 470, 1.04], [2549, 195, 480, 1.1]])); p.lit = { x: 195, y: 360, colour: '#ffdca8', much: 1 }; p.sky(fade(DIM, ROSE, light), [0.18, 0.34, 0.47]); starry(p, time, 230, 1 - ease(2533, 2539, s), look); clouds(p, 90, time, look, ['#ffb0a0', '#ffe4c0'], 0.3); const sy = v.level + 20 - 74 * light; p.glow(v.x, sy, 340, '#ffb868', 0.36, 1, undefined, 0); p.oval(v.x, sy, 30, 30, blend(rgb('#ff8c58'), rgb('#fff4cc'), light));
  level(p, v, 'water', dim(colours('#ffe0b4', '#a8b4b8', '#345c70')), undefined, undefined, { near: 0.4 }); horizon(p, v, haze, dim([rgb('#7c8c7c')])[0], 10); waves(p, v, { gone: time * 0.05, time, n: 130, light: '#fff0cc', dark: '#3c4c6c', alpha: 0.5 }); road(p, v.x, v.level + 4, 330, time, '#ffe0a0', 0.7, 46);
  const row = new Row(p, v), dip = Math.sin(ease(2538.4, 2543.6, s) * 9.42) ** 2 * 62 + answer('plants') * 16;
  // Drummers and women stand to their shins in the water, left and right.
  for (const [i, [x, z, part]] of PARTY.entries()) row.put(x, z, 90, (q) => { const drum = part < 2, hop = drum ? Math.abs(Math.sin(time * 5.4 + i)) * (7 + answer('drums') * 14) * q.size : 0; p.over(q.y); p.plate('puja', { x: q.x + (drum ? Math.sin(time * 2.7 + i) * 4 * q.size : 0), y: q.y + 26 * q.size - hop, sx: x < 0 ? 1 : -1, sy: 1 }, { part: [part, PUJA], size: 300 * q.size, fog: [haze, 0.06 + 0.1 * (1 - light)] }); p.clip(); p.glow(q.x, q.y + 2, 90 * q.size, '#ffecc4', 0.4, 0.12, undefined, 0); if (Math.abs(x) < 360) touchable(drum ? 'drums' : 'women', q.x, q.y - 130 * q.size, 50 * q.size); });
  row.put(10, 1.62, 120, (q) => { const k = q.size; p.glow(q.x, q.y - 120 * k, 260 * k, '#ffe0a0', 0.34 + answer('plants') * 0.3, 1, undefined, 0); p.over(q.y); p.plate('puja', { x: q.x, y: q.y + (62 + dip) * k, sx: 1, sy: 1 }, { part: [4, PUJA], size: 320 * k }); p.clip(); for (const u of [0, 0.33, 0.66]) { const w = (u + time * 0.3) % 1; p.glow(q.x, q.y + 3, (90 + w * 260) * k, '#fff4d8', 0.5 * (1 - w), 0.13, undefined, 0); } for (let i = 0; i < 20; i++) { const u = (hash(i, 5) + time * 0.9) % 1; p.glow(q.x + 20 * k + (hash(i, 6) - 0.5) * 190 * k * u, q.y - Math.sin(u * 3.14) * 70 * k, 9 * k, '#ffffff', (dip / 62) * (1 - u)); } touchable('plants', q.x + 10 * k, q.y - 120 * k, 66 * k); });
  row.draw(); edge(p, 'backs', { side: 1, time, colour: '#141428', aside: 30 - look * 110, seed: 43 }); edge(p, 'reeds', { side: -1, time, colour: '#141428', aside: -look * 120, size: 0.8 });
}

const LATE = colours('#0a0e2c', '#1c1c4c', '#4c2c5c', '#a04c50', '#a04c50');
/** The nights: streets of light, everyone on foot, and at the end of the way she. */
export function nights(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, go = ease(2547, 2559, s), in_ = ease(2556.6, 2561, s), gone = (s - 2547) * 0.5, v: View = { x: 195 - look * 60, level: 430, high: 250, aside: Math.sin(s * 0.5) * 24 * (1 - in_) }, pz = mix(7.2, 1.5, go), haze = rgb('#54284c');
  p.near(...frame(s, [[2546, 195, 470, 1.0], [2551, 195, 470, 1.1], [2555, 195, 480, 1.0], [2558.6, 195, 480, 1.1], [2561.4, 150, 540, 1.7], [2563.6, 235, 530, 1.6], [2566.4, 195, 480, 1.3]])); p.lit = { x: 195, y: 420, colour: '#ffb868', much: 1 }; p.sky(LATE, [0.22, 0.42, 0.54]); starry(p, time, 200, 0.7, look); p.glow(v.x, v.level - 40, 420, '#ff9050', 0.36, 0.8, undefined, 0); level(p, v, 'street', colours('#a05850', '#5c3440', '#24162c'), undefined, undefined, { near: 0.4 });
  const row = new Row(p, v);
  // Houses on both sides, strings of lamps across.
  for (let i = 0; i < 12; i++) { const z = 1.1 + wrap(i * 1.1 - gone, 12.6), side = i % 2 ? 1 : -1; row.put(side * (760 + hash(i, 1) * 80), z, 700, (q) => { const k = 1.9 * q.size; p.plate('roofs', { x: q.x, y: q.y, sx: side * k, sy: k * 1.5 }, { fog: [haze, Math.min(0.75, 0.3 + z / 14)], alpha: soft(z, 13.2, 1.1) * (1 - in_) }); }); }
  for (let i = 0; i < 9; i++) { const z = 0.9 + wrap(i * 1.25 - gone, 11.2); if (z < pz - 0.2 || in_ < 1) row.put(0, z, 9999, (q) => { const a = soft(z, 11.8, 0.95) * (1 - in_) * (z < pz ? 1 : 0.5), out = 430 * q.size, y = q.y - 620 * q.size, sag = 130 * q.size, c = ['#ffd070', '#ff8060', '#80e0ff', '#a0ffb0'][i % 4]!; if (a < 0.02) return; for (let j = 0; j <= 22; j++) { const u = j / 11 - 1, yy = y + sag * (1 - u * u); p.glow(q.x + u * out, yy, 15 * q.size + 2, j % 2 ? c : '#fff0c0', a * (0.65 + 0.35 * Math.sin(time * 3 + j + i)), 1); } for (const side of [-1, 1]) p.line([[q.x + side * out, y], [q.x + side * out, q.y]], 7 * q.size, '#3c2038', a); }); }
  // She stands in her house of cloth.
  row.put(0, pz + 0.14, 600, (q) => { const k = 1.12 * q.size, at = { x: q.x, y: q.y - 8 * k, sx: 0.56 * k, sy: 0.56 * k }, a = ease(2547.4, 2549, s); p.glow(q.x, q.y - 150 * k, 430 * k, '#ffb050', 0.4 * a + answer('image') * 0.2, 1, undefined, 0); p.strip('inside', [q.x - 124 * k, q.y - 270 * k, ...rgb('#7c2438'), a, q.x + 124 * k, q.y - 270 * k, ...rgb('#7c2438'), a, q.x - 124 * k, q.y, ...rgb('#3c1428'), a, q.x + 124 * k, q.y, ...rgb('#3c1428'), a]); p.glow(q.x, q.y - 130 * k, 170 * k, '#ffd080', 0.6 * a, 1, undefined, 0); p.plate('protima', at, { alpha: a }); p.plate('eyes', at, { alpha: a }); p.plate('pandal', { x: q.x, y: q.y, sx: k, sy: k }, { alpha: a }); for (let i = 0; i < 24; i++) { const u = (i / 23) * 3.14, x = q.x - Math.cos(u) * 128 * k, y = q.y - Math.sin(u) ** 0.8 * 268 * k; p.glow(x, y, 13 * k, ['#fff0c0', '#ff9a60', '#9ae8ff'][i % 3]!, a * (0.6 + 0.4 * Math.sin(time * 5 - i)), 1); } touchable('image', q.x, at.y - 180 * k, 70 * k); touchable('pandal', q.x + 170 * k, q.y - 210 * k, 50 * k); });
  // Everyone goes the same way.
  for (let i = 0; i < 46; i++) { const z = 0.95 + wrap(hash(i, 9) * 9 - gone * 0.55, 9); if (z > pz - 0.15 || (in_ > 0.3 && z < 1.25)) continue; row.put((hash(i, 10) - 0.5) * 700, z, 70, (q) => { const mine = Math.abs(q.x - 195) < 60 ? 1 - 0.7 * in_ : 1; p.plate(i % 3 ? 'today' : 'puja', { x: q.x + Math.sin(time * 3 + i) * 2 * q.size, y: q.y - Math.abs(Math.sin(time * 4 + i)) * 5 * q.size, sx: i % 2 ? 1 : -1, sy: 1 }, { part: i % 3 ? [i % 8, 8] : [i % 2 ? 2 : 3, PUJA], size: (i % 3 ? 190 : 250) * q.size, fog: [rgb('#3c1c38'), 0.14 + Math.min(0.5, z / 14)], alpha: soft(z, 9.7, 1) * mine }); if (i % 9 === 0 && z > 1.3) touchable('crowd', q.x, q.y - 120 * q.size, 44 * q.size); }); }
  // Before her: two drummers, a dancer with smoke, lamps.
  if (in_ > 0) for (const [x, z, part, id] of [[-190, 1.34, 0, 'drums'], [190, 1.34, 1, 'drums'], [-96, 1.22, 5, 'smoke'], [330, 1.24, 2, 'crowd'], [-330, 1.24, 3, 'crowd']] as const) row.put(x, z, 90, (q) => { const k = q.size, hop = Math.abs(Math.sin(time * 5.4 + x)) * (8 + answer(id) * 14) * k, lean = part === 5 ? Math.sin(time * 2.7) * 12 * k : 0; p.plate('puja', { x: q.x + lean, y: q.y - hop, sx: x < 0 ? 1 : -1, sy: 1 }, { part: [part, PUJA], size: 210 * k, alpha: in_, fog: [rgb('#3c1c38'), 0.1] }); if (in_ > 0.5) touchable(id, q.x, q.y - 100 * k, 44 * k); });
  if (in_ > 0) row.put(84, 1.2, 60, (q) => { const k = 0.66 * q.size; p.plate('lampstand', { x: q.x, y: q.y, sx: k, sy: k }, { alpha: in_ }); for (const dx of [-50, 50]) p.glow(q.x + dx * k, q.y - 104 * k, (110 + 10 * Math.sin(time * 9)) * k, '#ffb850', 0.5 * in_, 1, undefined, 0); touchable('lamps', q.x, q.y - 80 * k, 50 * k); });
  row.draw(); for (let i = 0; i < 22; i++) { const u = (i / 22 + time * 0.07) % 1; p.glow(195 - 90 + Math.sin(u * 6 + i) * 60 + u * 60, 640 - u * 420, 60 + u * 130, '#f0dcd8', 0.17 * in_ * Math.sin(u * 3.14), 1, undefined, 0); }
  // The visitor stands among them.
  edge(p, 'backs', { time, colour: '#140c1c', aside: -look * 110, y: 858, seed: 47 });
}

/** The tenth day. She is touched, fed and painted like a daughter who must go. */
export function farewell(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, red = ease(2571.6, 2574.4, s), w = p.wide + 20, x = 226 - look * 24, k = 1.02, y = 700;
  p.near(...frame(s, [[2564.6, 200, 470, 1.04], [2567.4, 195, 470, 1.2], [2569.4, 185, 400, 2.0], [2571.4, 170, 420, 1.9], [2573.4, 195, 480, 1.1], [2577, 200, 470, 1.24]])); p.lit = { x: 226, y: 330, colour: '#ffd490', much: 1 }; p.sky(colours('#4c1428', '#8c2c38', '#d87848', '#8c2c38', '#3c1020'), [0.24, 0.5, 0.72]); for (let i = -12; i <= 12; i++) p.line([[195 + i * 54 - look * 10, -60], [195 + i * 50 + Math.sin(i) * 8 - look * 10, 640]], 16, i % 2 ? '#a83c40' : '#6c1c30', 0.5); p.glow(x, 400, 400, '#ffc070', 0.44, 1, undefined, 0);
  p.strip('floor', [195 - w, 660, ...rgb('#8c4c38'), 1, 195 + w, 660, ...rgb('#8c4c38'), 1, 195 - w, 1000, ...rgb('#2c1020'), 1, 195 + w, 1000, ...rgb('#2c1020'), 1]); const at = { x, y, sx: k, sy: k }; p.plate('protima', at); p.plate('eyes', at); p.glow(x, y - 330 * k, 130, '#fff0c8', 0.14 + answer('image') * 0.4, 1, undefined, 0); touchable('image', x, y - 290, 70);
  // The mother of the house is as tall as she. A tear of light.
  const mx = mix(20, 84, ease(2565.5, 2568, s)) - look * 34; p.glow(mx, 740, 80, '#1c0814', 0.5, 0.2, undefined, 0);
  // With a betel leaf she wipes the face, slowly, once on either side. She holds a sweet to the lips. Then she cannot look any more: she turns away and hides her own face.
  const away = ease(2571.2, 2572, s), wipe = Math.sin((s - 2567.6) * 2.4), reachUp: Pose = { near: [66 + 3 * wipe, -226 + 10 * wipe], far: [30, -120], lean: 0.14, head: -0.3, open: 0.8, brow: -0.8 }, sweet: Pose = { near: [66, -214], far: [44, -150], lean: 0.12, head: -0.24, open: 0.2, brow: -0.6 }, hides: Pose = { near: [24, -172], far: [18, -126], lean: 0.1 + 0.02 * Math.sin(s * 5), curl: 0.24, head: 0.5, brow: -1 }, turn = Math.cos(away * 3.14), bk = 1.72;
  const bj = role(p, 'boron', { x: mx + 4, y: 742, sx: bk * (Math.abs(turn) < 0.36 ? 0.36 : turn), sy: bk }, { pose: play([[2566.6, { near: [30, -120], far: [26, -118], head: -0.1 }], [2567.6, reachUp], [2569.4, reachUp], [2570, sweet], [2571, sweet], [2572, hides]], s) }); touchable('mother', mx, 520, 80); if (away < 0.5) { const lx = mx + 4 + bj.near[0] * bk, ly = 742 + bj.near[1] * bk; if (s < 2569.8) { p.oval(lx + 8, ly - 10, 15, 11, rgb('#3c7c3c')); p.line([[lx - 4, ly - 4], [lx + 20, ly - 16]], 1.4, '#a8d08c', 0.8); } else { p.glow(lx + 8, ly - 8, 20, '#ffffff', 0.3, 1, undefined, 0); p.oval(lx + 8, ly - 8, 8, 8, rgb('#f4e8d0')); } }
  p.glow(mx - 7, 506 + ((time * 9) % 26), 4, '#ffffff', ease(2568.5, 2570, s) * 0.9);
  for (const [i, dx] of [-250, 360, -380, 500].entries()) p.plate('puja', { x: 195 + dx * Math.max(0.56, Math.min(1, p.wide / 420)) - look * 40, y: 800 - Math.abs(Math.sin(time * 3 + i)) * 10, sx: dx < 0 ? 1 : -1, sy: 1 }, { part: [i % 2 ? 2 : 6, PUJA], size: 330, alpha: ease(2566, 2568, s) });
  // Red powder fills the air.
  for (let i = 0; i < 44; i++) { const u = (hash(i, 1) + time * (0.12 + 0.1 * hash(i, 2))) % 1; p.glow(195 + (hash(i, 3) - 0.5) * p.wide * 2.1 + Math.sin(time + i) * 30, 740 - u * 560, 40 + 100 * hash(i, 4), i % 3 ? '#e02838' : '#ff6a58', red * 0.34 * Math.sin(u * 3.14), 0.9, undefined, 0); } foot(p, '#20081a', 590, 0.66); touchable('sindur', 330, 600, 50); edge(p, 'backs', { time, colour: '#1c0814', aside: -look * 110, y: 872, seed: 51 });
}

const RED = colours('#34386c', '#945c78', '#e88858', '#ffc880', '#ffc880');
/** Into the river. Paint runs, clay melts, and straw is left. */
export function into(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, sink = ease(2577.6, 2585.4, s), v: View = { x: 195 - look * 60, level: 380, high: 320, aside: Math.sin(s * 0.5) * 20 }, haze = rgb('#e8946c');
  p.near(...frame(s, [[2573, 195, 500, 1.04], [2577, 195, 480, 1.16], [2580, 195, 540, 1.5], [2583, 195, 560, 1.7], [2586, 195, 520, 1.1]])); p.lit = { x: 265, y: 350, colour: '#ffc888', much: 1 }; p.sky(RED, [0.18, 0.34, 0.46]); clouds(p, 80, time, look, ['#ff9a70', '#ffd8a0'], 0.3); p.glow(v.x + 70, v.level - 30, 340, '#ffb060', 0.4, 1, undefined, 0); p.oval(v.x + 70, v.level - 30, 30, 30, rgb('#ffb468'));
  level(p, v, 'water', colours('#ffd09c', '#a87c7c', '#34304c'), undefined, undefined, { near: 0.4 }); horizon(p, v, rgb('#ffc890'), rgb('#705460'), 10); waves(p, v, { gone: time * 0.05, time, n: 130, light: '#ffe4b4', dark: '#3c2c4c', alpha: 0.5 }); road(p, v.x + 70, v.level + 6, 300, time, '#ffd898', 0.7, 42);
  const row = new Row(p, v); for (let i = 0; i < 7; i++) row.put((i - 3) * 600 + Math.sin(time * 0.1 + i) * 50, 4.4 + hash(i, 1) * 2, 200, (q) => { const k = 0.9 * q.size; if (i % 2) { const at = { x: q.x, y: q.y, sx: 0.84 * k, sy: 0.84 * k }; p.plate('protima', at, { fog: [haze, 0.36] }); } p.plate('lashed', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [haze, 0.36] }); });
  row.put(0, 1.9, 400, (q) => {
    const k = 1.46 * q.size, line = q.y, depth = sink * 418 * k, tilt = Math.sin(time * 1.3) * 3, at = { x: q.x + tilt, y: line + 6 * k + depth, sx: k, sy: k }, a = answer('image');
    p.glow(q.x, line - 180 * k, 360 * k, '#ffc878', 0.34 * (1 - sink) + a * 0.3, 1, undefined, 0); p.over(line); p.plate('protima', at); p.plate('eyes', at); p.clip();
    // Below the line she is seen once more, dim and trembling.
    const ghost = 1 - sink; p.plate('protima', { x: at.x + Math.sin(time * 2) * 4, y: line + 4 * k - depth * 0.9, sx: k, sy: -k * 0.5 }, { alpha: 0.2 * ghost, fog: [rgb('#543848'), 0.4] });
    for (let i = 0; i < 5; i++) { const w = (i / 5 + time * 0.24) % 1; p.glow(q.x, line + 6, (260 + w * 420) * k, i % 2 ? '#ffe8c0' : '#c89078', 0.4 * (1 - w), 0.1, undefined, 0); }
    // Her colours go into the water.
    for (let i = 0; i < 40; i++) { const u = (hash(i, 7) + time * 0.1) % 1, c = ['#c8202e', '#f2b64a', '#fff4dc', '#2c6a8c', '#a89c90'][i % 5]!; p.glow(q.x + (hash(i, 8) - 0.5) * (420 + u * 380) * k, line + 14 + u * 150 * k, (40 + u * 90) * k, c, ease(2578.4, 2581.5, s) * 0.4 * Math.sin(u * 3.14), 0.22, undefined, 0); }
    for (let i = 0; i < 16; i++) { const u = (hash(i, 11) + time * 0.06) % 1; p.glow(q.x + (hash(i, 12) - 0.5) * 560 * k, line + 24 + u * 120, 9, i % 2 ? '#ff9a4a' : '#ffd870', ease(2578, 2580, s) * 0.9, 0.6); }
    if (sink < 0.9) touchable('image', q.x, line - 200 * k * (1 - sink), 100 * k); touchable('colours', q.x, line + 50, 60);
  });
  // Those who let her down stand around in the water.
  for (const [i, x] of [-226, 226, -430, 430, -640, 640].entries()) row.put(x, 1.46 + (i > 1 ? 0.3 : 0), 90, (q) => { p.over(q.y); p.plate('puja', { x: q.x, y: q.y + 96 * q.size - answer('men') * 12 * Math.abs(Math.sin(time * 5)), sx: x < 0 ? 1 : -1, sy: 1 }, { part: [i % 3 === 2 ? 6 : 5, PUJA], size: 300 * q.size, fog: [rgb('#5c3040'), 0.16] }); p.clip(); p.glow(q.x, q.y + 2, 100 * q.size, '#ffe0b0', 0.4, 0.12, undefined, 0); if (i < 2) touchable('men', q.x, q.y - 90 * q.size, 50 * q.size); });
  row.draw();
}

/** The morning after. Cranes lift the frames out; then there is only she, the grass, and a year to wait. Here the film rests for now. */
export function after(p: Painter, m: Moving): void {
  const { s, time, look } = m, { v, mid, haze } = channel(p, m, { from: 2584, warm: 0.12, speed: 0.3, kash: 1.05, homes: true, wide: 300 }), row = new Row(p, v), z = 3.1 - (s - 2584) * 0.19, lift = ease(2585, 2589, s);
  if (z > 0.9) row.put(mid(z) + 150, z, 260, (q) => { const k = 1.25 * q.size, a = soft(z, 99, 1), y = q.y + Math.sin(time * 1.1) * 3 * k, hx = q.x - 120 * k, hy = y - 262 * k; shade(p, q.x, y + 14 * k, 180 * k); p.plate('crane', { x: q.x, y, sx: -k, sy: k }, { fog: [haze, Math.min(0.4, z / 14)], alpha: a }); const fy = mix(y + 90 * k, y - 60 * k, lift), sway = Math.sin(time * 1.6) * 5 * k; p.line([[hx, hy], [hx + sway, fy - 128 * k]], 2.6 * k, '#3a3038', a); p.over(y + 8 * k); p.plate('frame', { x: hx + sway, y: fy, sx: 0.9 * k, sy: 0.9 * k }, { alpha: a, fog: [haze, 0.1] }); p.clip(); for (let i = 0; i < 8; i++) { const u = (hash(i, 1) + time * 1.2) % 1; p.glow(hx + sway + (hash(i, 2) - 0.5) * 90 * k, fy + u * (y - fy), 6 * k, '#e4f4ff', lift * a * (1 - u)); } touchable('crane', q.x, y - 90 * k, 70 * k); touchable('frame', hx, fy - 60 * k, 50 * k); });
  for (let i = 0; i < 12; i++) { const fz = 1 + wrap(hash(i, 3) * 6 - (s - 2584) * 0.3, 6); row.put(mid(fz) + (hash(i, 4) - 0.5) * 460, fz, 30, (q) => { p.glow(q.x, q.y + Math.sin(time * 2 + i) * 2, 13 * q.size + 3, i % 2 ? '#ff9a4a' : '#ffd870', soft(fz, 6.6, 1) * 0.95, 0.6); if (i < 3) touchable('flowers', q.x, q.y, 30); }); }
  const bz = 4.6 - (s - 2584) * 0.05; row.put(mid(bz) - 120, bz, 150, (q) => { const k = 0.95 * q.size; shade(p, q.x, q.y + 18 * k, 150 * k); p.plate('nouka', { x: q.x, y: q.y + Math.sin(time * 1.4) * 4 * k, sx: -k, sy: k }, { fog: [haze, 0.24] }); });
  row.draw(); for (let i = 0; i < 11; i++) bird(p, v.x + 90 - i * 19 - (s - 2584) * 7 - look * 10, 190 + Math.abs(i - 5) * 9, 8, time * 4 + i * 0.5, '#ffffff', 0.95);
}
