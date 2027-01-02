import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { PALMS } from './plates8.ts';
import { KASH } from './plates9.ts';
import { GOING, ILISH } from './plates13.ts';
import { bird } from './jahnu.ts';
import { wrap } from './plain.ts';
import { stand } from './kali-then.ts';
import { clouds, road, starry } from './patna.ts';
import { colours, horizon, level, Row, soft, waves, type View } from './prayag.ts';
import { fade, foot, petals } from './puja-then.ts';
import { touchable, type Moving } from './things.ts';

/** Where most of her water goes: the villages she takes and gives, the wide Padma, the quarrel that made three rivers, the song at night, the postman, and the hilsa that swim up from the sea. `s` is the second of the whole film. */
const RAINS = colours('#4c6c88', '#8ca4ac', '#d4d0b8', '#f4dcac', '#f4dcac'), CLEAR = colours('#3c88c0', '#8cc0d8', '#e4ecd4', '#fcf0cc', '#fcf0cc'), WARM = colours('#4c6c9c', '#c8a0a0', '#f8c08c', '#ffe0a0', '#ffe0a0');
const MUD = colours('#e8dcb8', '#a89878', '#5c5c50'), WIDE = colours('#ecf0dc', '#8cb8b4', '#2c6470'), FIELD = colours('#ccdca4', '#84ac58', '#345c38'), SAND = colours('#f8ecc8', '#e4cc98', '#b89468');
const NIGHT = colours('#060c28', '#101c48', '#243468', '#4c5c8c', '#4c5c8c'), HEAVEN = colours('#3c4c9c', '#a07cb4', '#f4b49c', '#ffe4a4', '#ffe4a4');

/** When each piece of the bank goes, and how far it then reaches to the left. The last one takes the ground of the house. */
const FALLS: readonly (readonly [number, number])[] = [[1138.4, 30], [1141.8, 74], [1145.4, 112], [1149.6, 150], [1155, 404]];
/** The bank from the side: high and steep, and she cuts under it. Piece after piece it goes into her, and a family takes its house apart and goes. */
export function eats(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, w = p.wide + 60, near = ease(1134, 1146, s), TOP = 470, LOW = 596; p.near(mix(214, 250, near), 500, 1.02 + 0.12 * near, 1);
  p.sky(RAINS, [0.2, 0.38, 0.52]); clouds(p, 70, time, look, ['#3c5468', '#fff0d8'], 0.34); p.glow(70, 380, 300, '#ffe4b0', 0.3, 0.7, undefined, 0);
  const sea = (y: number, c: Rgb, a = 1) => [195 - w * 1.4, y, ...c, a, 195 + w * 1.4, y, ...c, a]; p.strip('far', [...sea(452, rgb('#e8dcb8')), ...sea(500, rgb('#b0a080')), ...sea(620, rgb('#8c8064')), ...sea(1000, rgb('#3c443c'))]);
  for (let i = 0; i < 9; i++) { const x = 195 - w + wrap(i * 150 - s * 9, 2 * w); if (x < 40) p.plate('palmTrees', { x, y: 456, sx: 1, sy: 1 }, { part: [i % PALMS, PALMS], size: 54, fog: [rgb('#d4d0b4'), 0.66] }); }
  // What still stands.
  const edge = FALLS.reduce((e, [t, to]) => (s >= t ? to : e), -6), right = 195 + w * 1.4, bite = (y: number) => Math.sin(y * 0.11) * 5 + Math.sin(y * 0.05 + 2) * 7;
  const block = (x0: number, x1: number, dy: number, lean: number, name: string, a = 1) => {
    const rows = [0, 0.05, 0.09, 0.3, 0.62, 1].map((u) => ({ y: mix(TOP, LOW + 40, u), c: u < 0.05 ? rgb('#7cac4c') : u < 0.09 ? rgb('#4c7c3c') : blend(rgb('#c89460'), rgb('#6c4434'), u) })); p.strip(name, rows.flatMap(({ y, c }) => { const under = x0 > -900 ? (y - TOP) * 0.09 : 0; return [x0 + bite(y) + under + lean * (LOW - y), y + dy + lean * 20, ...c, a, x1 + (x1 < 900 ? bite(y) : 0) + lean * (LOW - y), y + dy - lean * 20, ...c, a]; }));
    for (let i = 0; i < 4; i++) { const y = 502 + i * 22 + dy; p.line([[x0 + 9 + lean * (LOW - y), y], [Math.min(x1, x0 + 260) - 4 + lean * (LOW - y), y + 5 * Math.sin(i * 2)]], 2, i % 2 ? '#e0b078' : '#7c5038', 0.6 * a); }
  };
  const going = ease(1144.6, 1146.4, s), hx = 352; block(edge, right, 0, 0, 'bank');
  for (const [i, x, size] of [[1, 470, 210], [2, 560, 250], [0, 690, 230], [3, 840, 260], [1, 1010, 240]] as const) p.plate('palmTrees', { x: x - look * 10, y: TOP + 2, sx: 1 + Math.sin(time * 1.1 + i) * 0.014, sy: 1 }, { part: [i, PALMS], size });
  for (const x of [640, 940, -1]) if (x > 0) p.plate('tinHouse', { x, y: TOP + 2, sx: 0.7, sy: 0.7 }, { fog: [rgb('#d4d0b4'), 0.2] });
  const house = (dy: number) => { const at = { x: hx - 60, y: TOP + 1 + dy, sx: 0.92, sy: 0.92 }; p.plate('bareHouse', at, { alpha: ease(1144.6, 1145.2, s) }); p.plate('tinHouse', at, { alpha: 1 - going }); if (dy < 30) touchable('house', at.x, at.y - 70, 70); };
  const last = s - 1155, drop = last > 0 ? last * last * 46 : 0; if (s < 1155) house(0);
  // Each piece leans out, slides, and is gone; brown water and foam stand up where it was.
  FALLS.forEach(([t, to], i) => {
    const u = s - t, from = i ? FALLS[i - 1]![1] : -6; if (u < 0 || u > 3.4) return; const dy = u * u * 46, sink = Math.min(1, u / 2.2), x = (from + to) / 2;
    if (dy < 220) { block(from, to, dy, -0.1 * sink, `piece${i}`, 1 - ease(150, 215, dy)); if (i === 1) p.plate('palmTrees', { x: 52 - 12 * sink, y: TOP + dy + 2, sx: 1, sy: 1 }, { part: [0, PALMS], size: 210, alpha: 1 - ease(150, 215, dy) }); if (i === 4) house(drop); }
    for (let k = 0; k < 26; k++) { const v = u * (0.7 + hash(k, i) * 0.6), a = Math.sin(Math.min(1, v / 2.2) * 3.14); p.glow(x + (hash(k, i + 9) - 0.5) * (70 + v * 90), LOW + 6 - Math.sin(Math.min(1, v / 2) * 3.14) * 90 * hash(k, i + 5), 18 + hash(k, 7) * 30, k % 3 ? '#f4e8cc' : '#a8845c', 0.6 * a * Math.min(1, u * 1.6), 0.8, undefined, 0); }
  });
  if (s < 1141.8) p.plate('palmTrees', { x: 52, y: TOP + 2, sx: 1 + Math.sin(time * 1.1) * 0.02, sy: 1 }, { part: [0, PALMS], size: 210 });
  // They carry away what can be carried.
  for (let i = 0; i < 10; i++) { const t0 = 1145.6 + i * 0.9, u = (s - t0) / 7.5; if (u <= 0 || u >= 1) continue; const x = mix(hx - 40, hx + 420, u), a = Math.min(1, u * 9, (1 - u) * 9); p.glow(x, TOP + 4, 34, '#1c2418', 0.34 * a, 0.2, undefined, 0); p.plate('going', { x, y: TOP + 5 - Math.abs(Math.sin(s * 4 + i)) * 3, sx: 1, sy: 1 }, { part: [i % GOING, GOING], size: 138, alpha: a }); if (i % 2 === 0) touchable('family', x, TOP - 60, 50); }
  // The water in front, quick and brown.
  p.strip('front', [...sea(LOW - 2 + Math.sin(time * 1.4) * 2, rgb('#c0a880')), ...sea(660, rgb('#8c7c5c')), ...sea(1000, rgb('#343c34'))]);
  for (let i = 0; i < 70; i++) { const y = LOW + 4 + hash(i, 2) ** 1.4 * 250, x = 195 - w * 1.2 + wrap(hash(i, 1) * 2000 + s * (70 + (y - LOW) * 0.9), w * 2.4), l = 18 + (y - LOW) * 0.34; p.line([[x - l, y], [x, y + Math.sin(time * 2 + i) * 2.4], [x + l, y]], 1.6 + (y - LOW) * 0.008, i % 3 ? '#f8ecd0' : '#4c4434', 0.5); }
  const swirl = mix(-90, edge, 0.8); for (let i = 0; i < 12; i++) { const a = time * 1.6 + i * 0.52, r = 20 + i * 5; p.glow(swirl + Math.cos(a) * r, LOW + 16 + Math.sin(a) * r * 0.3, 20, '#fff8e4', 0.5, 0.4, undefined, 0); } touchable('bank', edge + 40, 540, 50); foot(p, '#1c241c', 690, 0.5);
  void answer;
}

/** What she takes from one bank she lays down at another. Out of the water comes new sand; grass grows on it, and people build again. */
export function laysDown(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, up = ease(1156.6, 1163, s), green = ease(1161, 1166.4, s), v: View = { x: 195 - look * 60, level: 392, high: 300, aside: mix(-90, 70, ease(1156, 1175, s)) + Math.sin(s * 0.5) * 16 }, haze = rgb('#f0ecd0'), fog = (z: number): readonly [Rgb, number] => [haze, Math.min(0.7, z / 13)];
  p.near(195, 500, 1.03 + 0.14 * ease(1160, 1174, s), 1); p.sky(fade(RAINS, CLEAR, ease(1156, 1163, s)), [0.18, 0.34, 0.47]); clouds(p, 80, time, look, ['#ffffff', '#fff4e0'], 0.34); level(p, v, 'water', fade(MUD, WIDE, 0.6 * up), undefined, undefined, { near: 0.4 }); horizon(p, v, haze, rgb('#98b094'), 7); waves(p, v, { gone: s * 0.2, time, n: 170, light: '#fffbe6', dark: '#5c6c5c', alpha: 0.5 });
  // The sand-bank: first a shimmer, then land.
  const mid = 2.5, r = 1.25 * up, half = (z: number, k: number) => k * 560 * Math.max(1, p.wide / 300) * Math.sqrt(Math.max(0, 1 - ((z - mid) / (r + 0.01)) ** 2)) * up + Math.sin(z * 5) * 14 * up, far = mid + r, near = mid - r;
  if (up > 0.02) { level(p, v, 'foam', colours('#ffffff', '#ffffff', '#ffffff'), (z) => -half(z, 1.05) - 10, (z) => half(z, 1.05) + 10, { near: near - 0.05, far: far + 0.05, alpha: 0.5 }); level(p, v, 'sand', SAND, (z) => -half(z, 1), (z) => half(z, 1), { near, far }); if (green > 0) level(p, v, 'green', FIELD, (z) => -half(z, 0.84) * green, (z) => half(z, 0.84) * green, { near: mix(mid, near + 0.3, green), far: mix(mid, far - 0.2, green), alpha: green }); }
  for (let i = 0; i < 20; i++) { const a = i * 0.9 + time * 0.3, q = { x: v.x - v.aside / mid + Math.cos(a) * 210 * (1 - up * 0.3), y: v.level + v.high / mid + Math.sin(a) * 40 }; p.glow(q.x, q.y, 50, '#fff4d0', 0.5 * (1 - up) , 0.3, undefined, 0); }
  const row = new Row(p, v), broad = Math.max(1, p.wide / 300);
  for (let i = 0; i < 44; i++) { const z = 1.9 + hash(i, 1) * 1.5, x = (hash(i, 2) - 0.5) * 900 * broad, grow = ease(1160.5 + hash(i, 3) * 3, 1163 + hash(i, 3) * 3, s); if (grow <= 0 || (Math.abs(x) < 300 && z < 2.5)) continue; row.put(x, z, 90, (q) => { p.plate('kash', { x: q.x + Math.sin(time * 1.1 + i) * 3, y: q.y + 4, sx: 1 + Math.sin(time * 1.2 + i) * 0.04, sy: 1 }, { part: [i % KASH, KASH], size: (150 + hash(i, 4) * 60) * grow * q.size, fog: fog(z) }); }); }
  for (const [i, x, z, t] of [[0, 40, 2.25, 1166], [1, -330, 2.8, 1167.4], [2, 360, 2.9, 1168.2], [3, -620, 3, 1169], [4, 640, 3, 1169.6]] as const) row.put(x, z, 200, (q) => { const k = 1.14 * q.size, frame = ease(t - 2, t - 1, s), done = ease(t, t + 1.2, s), at = { x: q.x, y: q.y, sx: k, sy: k * mix(0.7, 1, frame) }; p.glow(q.x, q.y, 150 * k, '#2c3c24', 0.34 * frame, 0.14, undefined, 0); p.plate('bareHouse', at, { alpha: frame * (1 - done), fog: fog(z) }); p.plate('tinHouse', { ...at, sy: k }, { alpha: done, fog: fog(z) }); if (i === 0 && frame > 0.5) touchable('newhouse', q.x, q.y - 70 * k, 70 * k); });
  for (let i = 0; i < 8; i++) { const t0 = 1160.6 + i * 0.7, u = ease(t0, t0 + 6, s); if (u <= 0) continue; row.put(mix(-560 * broad, [-230, -130, 250, 190, 420, -420, 330, -520][i]!, u), 1.94 + (i % 3) * 0.16, 70, (q) => { const step = u < 1 ? Math.abs(Math.sin(s * 4.4 + i)) * 6 * q.size : 0; p.glow(q.x, q.y, 50 * q.size, '#2c3c24', 0.36, 0.2, undefined, 0); p.plate('going', { x: q.x, y: q.y - step, sx: u < 1 || i % 2 ? 1 : -1, sy: 1 }, { part: [(i * 3 + 1) % GOING, GOING], size: 250 * q.size, alpha: Math.min(1, u * 12), fog: fog(1.4) }); if (i < 3) touchable('family', q.x, q.y - 90 * q.size, 50 * q.size); }); }
  for (const [i, x, z] of [[0, -250, 1.35], [1, 330, 1.2]] as const) row.put(x + Math.sin(s * 0.4 + i) * 24, z, 150, (q) => { const k = 0.9 * q.size; p.plate('nouka', { x: q.x, y: q.y + (Math.sin(time * 1.5 + i) * 4 + answer('boats') * Math.sin(time * 6) * 6) * k, sx: (i ? -1 : 1) * k, sy: k }); touchable('boats', q.x, q.y - 30 * k, 50 * k); });
  row.draw(); for (let i = 0; i < 12; i++) { const u = time * 0.24 + hash(i, 9) * 6; bird(p, 195 + Math.sin(u) * (60 + hash(i, 10) * p.wide * 0.8), 220 + hash(i, 11) * 130 + Math.cos(u * 1.3) * 24, 7 + hash(i, 12) * 6, time * 5 + i * 1.7, '#fdfdf6', 0.9); } const q = { x: v.x - v.aside / 1.7 - 90, y: v.level + v.high / 1.7 }; if (up > 0.6) touchable('sand', q.x, q.y, 44); foot(p, '#1c3c3c', 690, 0.45);
}

/** In Bangladesh. So wide that the other side is only a line, or nothing. */
export function padmaWide(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, rise = ease(1172, 1190, s), gone = (s - 1172) * 0.7, v: View = { x: 195 - look * 60, level: mix(430, 372, rise), high: mix(230, 450, rise), aside: mix(-90, 90, ease(1172, 1192, s)) + Math.sin(s * 0.5) * 120 }, haze = rgb('#f0f0d8'), fog = (z: number): readonly [Rgb, number] => [haze, Math.min(0.72, z / 13)]; p.near(195, 470, mix(1.55, 1, ease(1174, 1194, s)), 1);
  p.sky(CLEAR, [0.18, 0.34, 0.46]); p.glow(v.x + 110, v.level - 120, 300, '#fff4cc', 0.34, 1, undefined, 0); clouds(p, 90, time, look, ['#ffffff', '#fff4e0'], 0.4); for (let i = 0; i < 5; i++) { const x = 195 - p.wide - 150 + wrap(hash(i, 61) * 1500 + time * 5, p.wide * 2 + 300), y = 160 + hash(i, 62) * 130; for (let j = 0; j < 5; j++) p.glow(x + (j - 2) * 34, y - Math.sin((j / 4) * 3.14) * 22, 80 + hash(i, j) * 30, '#ffffff', 0.15, 0.66, undefined, 0); }
  level(p, v, 'water', WIDE, undefined, undefined, { near: 0.35 }); horizon(p, v, haze); waves(p, v, { gone, time, n: 400, light: '#ffffff', dark: '#3c7078', alpha: 0.6 }); road(p, v.x + 110, v.level + 6, 340, time, '#fffbe0', 0.6, 50);
  const row = new Row(p, v), glad = answer('boats');
  for (let i = 0; i < 9; i++) { const z = 1.3 + wrap(i * 1.05 + 0.5 - gone, 9.4), side = i % 2 ? 1 : -1; row.put(side * (130 + hash(i, 5) * 420 * Math.max(1, p.wide / 250)) + Math.sin(s * 0.3 + i) * 30, z, 230, (q) => { const k = (i % 3 === 1 ? 0.95 : 1.05) * q.size, y = q.y + (Math.sin(time * 1.4 + i) * 5 + glad * Math.sin(time * 6) * 7) * k; p.glow(q.x, q.y + 20 * k, 170 * k, '#1c3c44', 0.34, 0.14, undefined, 0); p.plate(i % 3 === 1 ? 'nouka' : i % 3 === 2 ? 'jele' : 'houseboat', { x: q.x, y, sx: -side * k * (i % 3 === 0 ? 0.72 : 1), sy: k * (i % 3 === 0 ? 0.72 : 1) }, { fog: fog(z), alpha: soft(z, 10.4, 1.3) }); if (z < 6) touchable('boats', q.x, q.y - 40 * k, 60 * k); }); }
  row.put(mix(-1100, 420, ease(1172, 1194, s)), 2.7, 300, (q) => { const k = 1.25 * q.size; for (let i = 0; i < 8; i++) p.glow(q.x - (200 + i * 50) * k, q.y + 10 * k, (70 + i * 14) * k, '#ffffff', 0.4 * (1 - i / 8), 0.14, undefined, 0); p.plate('launch', { x: q.x, y: q.y + Math.sin(time * 1.2) * 4 * k, sx: k, sy: k }, { fog: fog(2) }); touchable('ferry', q.x, q.y - 60 * k, 90 * k); });
  for (let i = 0; i < 5; i++) { const turn = time * 0.3 + hash(i, 62) * 5 + answer('dolphin') * 1.3, u = (turn % 1) / 0.42, z = 1.2 + hash(i, 63), x = (i - 2) * 130; if (i < 2) row.put(x, z, 40, (q) => { touchable('dolphin', q.x, q.y, 34); }); if (u < 1) row.put(x + u * 70, z, 100, (q) => { const size = 120 * q.size, a = Math.min(1, u * 9, (1 - u) * 9); p.plate('dolphin', { x: q.x, y: q.y, sx: 1, sy: 1 - (1 - Math.sin(u * 3.14)) * 0.25 }, { part: [u < 0.34 ? 0 : u < 0.7 ? 1 : 2, 4], size, alpha: a }); p.ring(q.x, q.y, size * (0.3 + u * 0.5), 3, '#ffffff', 0.2 * (1 - u) * a); }); }
  row.draw(); for (let i = 0; i < 14; i++) { const u = time * 0.2 + hash(i, 9) * 6; bird(p, 195 + Math.sin(u) * (60 + hash(i, 10) * p.wide * 0.8), 210 + hash(i, 11) * 180 + Math.cos(u * 1.3) * 26, 7 + hash(i, 12) * 7, time * 5 + i * 1.7, '#fdfdf6', 0.9); } touchable('padma', v.x - 60, v.level + 130, 50); foot(p, '#143c48', 690, 0.4);
}

/** Vishnu’s house: pillars of light on clouds. */
function heaven(p: Painter, m: Moving, much: number): void {
  const { s, time, look } = m; p.sky(HEAVEN, [0.2, 0.42, 0.6]); starry(p, time, 260, 0.6 * (1 - much), look); p.glow(195, 330, 460, '#ffe8b0', 0.34, 1, undefined, 0);
  const n = Math.ceil(p.wide / 150) + 1; for (let i = -n; i <= n; i++) { const x = 195 + i * 150 + 75 - look * 16, c = rgb('#fff0cc'), d = rgb('#e09c84'); p.strip('pillar', [x - 15, 150, ...c, 0.9, x + 15, 150, ...d, 0.9, x - 12, 180, ...c, 0.9, x + 12, 180, ...d, 0.9, x - 12, 560, ...c, 0.9, x + 12, 560, ...d, 0.9]); p.strip('cap', [x - 24, 138, ...c, 1, x + 24, 138, ...c, 1, x - 15, 158, ...d, 1, x + 15, 158, ...d, 1]); } const w = p.wide + 20; for (const [y, c] of [[104, '#fff0cc'], [118, '#f4b894'], [130, '#ffe0a8']] as const) p.line([[195 - w, y], [195 + w, y]], 13, c, 0.9);
  p.strip('floor', [195 - w, 552, ...rgb('#ffe8c0'), 1, 195 + w, 552, ...rgb('#ffe8c0'), 1, 195 - w, 700, ...rgb('#e8a890'), 1, 195 + w, 700, ...rgb('#e8a890'), 1, 195 - w, 1000, ...rgb('#7c5c94'), 1, 195 + w, 1000, ...rgb('#7c5c94'), 1]);
  for (let i = 0; i < 16; i++) p.glow(195 - w + wrap(hash(i, 1) * 1600 + s * 14, 2 * w), 690 + hash(i, 2) * 130, 130 + hash(i, 3) * 80, i % 3 ? '#fff0e0' : '#ffc8c0', 0.4, 0.34, undefined, 0);
}
/** Three wives of Vishnu live in one house. A smile, a quarrel, and three curses. */
export function quarrel(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, smile = ease(1197.4, 1199.4, s) * (1 - ease(1202.6, 1204, s)), away = ease(1204, 1207.6, s), anger = ease(1203, 1205.4, s), bars = ease(1206.6, 1208.4, s) * (1 - ease(1214.4, 1215.6, s)), near = ease(1196, 1201, s); p.near(mix(195, 186, smile), 480, mix(1, 1.07, near) + 0.03 * Math.sin(s * 0.4), 1); heaven(p, m, 0);
  const x = (at: number) => at - look * 24, breath = (k: number) => 1 + Math.sin(time * 1.3 + k) * 0.005, curse = (t: number) => ease(t, t + 0.6, s) * (1 - ease(t + 1.8, t + 2.6, s));
  const c1 = curse(1210), c2 = curse(1213.4), c3 = curse(1216.6), hit = (k: number) => 1 + k * 0.02 * Math.sin(time * 30);
  // He laughs, and when they quarrel he leaves the hall.
  const hx = x(mix(176, 176 + p.wide + 190, away)), ha = answer('vishnu'); p.glow(hx, 420, 230, '#a8c8ff', 0.3 + 0.3 * smile + ha * 0.3, 1, undefined, 0); p.plate('hari', { x: hx, y: 540 - Math.abs(Math.sin(s * 4)) * 4 * (away > 0 && away < 1 ? 1 : 0), sx: 0.98, sy: 0.98 * breath(0) }); if (away < 0.4) touchable('vishnu', hx, 430, 60);
  const gx = x(72), gy = 664, sx = x(mix(344, 276, anger) + 50 * ease(1212.6, 1213.6, s)), lx = x(mix(262, 174, bars)), ly = mix(628, 650, bars);
  stand(p, 'lakshmi', lx, ly, 1, time, { light: '#ffc0a0', much: 0.3 + 0.5 * c1 + answer('lakshmi') * 0.3, alpha: 1 - bars, id: 'lakshmi' }); if (bars > 0) stand(p, 'lakshmiBars', lx, ly, hit(c1), time, { light: '#ffc0a0', much: 0.3 + 0.5 * c1, alpha: bars, id: 'lakshmi' });
  const ga = ease(1212.8, 1213.6, s); stand(p, 'gangaSmiles', gx, gy, 1.06, time, { light: '#a8f4ff', much: 0.3 + 0.4 * smile + 0.5 * c3 + answer('ganga') * 0.3, alpha: 1 - ga, id: 'ganga' }); if (ga > 0) stand(p, 'gangaCurses', gx, gy, 1.06 * hit(c3), time, { light: '#a8f4ff', much: 0.3 + 0.5 * c3, alpha: ga, id: 'ganga' });
  stand(p, 'sarasvati', sx, 664, 1.04, time, { light: '#ffffff', much: 0.24, alpha: 1 - anger, id: 'sarasvati' }); if (anger > 0) stand(p, 'sarasvatiPulls', sx, 664, 1.04 * hit(c2), time, { flip: true, light: '#ffb0c0', much: 0.3 + 0.5 * c2 + answer('sarasvati') * 0.3, alpha: anger, id: 'sarasvati' });
  // Her smile goes to him, again and again.
  for (let i = 0; i < 22; i++) { const u = (i / 22 + s * 0.34) % 1; p.glow(mix(gx, hx, u), mix(gy - 196, 392, u) - Math.sin(u * 3.14) * 46, 13, i % 2 ? '#e8ffff' : '#ffe0a0', smile * Math.sin(u * 3.14), 1); }
  // A curse goes across like a stroke of light, and where it lands a river shows for a moment.
  for (const [c, a, b, col] of [[c1, [sx - 80, 500], [lx, 560], '#fff0ff'], [c2, [gx + 90, 480], [sx, 560], '#b0ffff'], [c3, [sx - 80, 500], [gx, 580], '#fff0ff']] as const) if (c > 0) { const pts = Array.from({ length: 12 }, (_, i) => [mix(a[0], b[0], i / 11), mix(a[1], b[1], i / 11) + Math.sin(i * 2 + time * 12) * 9 * Math.sin((i / 11) * 3.14)] as const); p.line(pts, 12, col, 0.34 * c, true); p.line(pts, 3.4, '#ffffff', 0.9 * c, true); for (let i = 0; i < 3; i++) p.glow(b[0], b[1] + 70 + i * 16, 150, '#8ce0f0', 0.34 * c, 0.2, undefined, 0); }
  petals(p, time, 20, 0.6 * (1 - anger)); foot(p, '#3c2c64', 700, 0.5);
}

/** They must go down and be rivers: Sarasvati white, Ganga blue, Lakshmi gold. */
export function threeFall(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, down = ease(1218, 1228, s), land = ease(1224, 1229, s), on = ease(1229, 1240, s), v: View = { x: 195 - look * 60, level: mix(640, 300, land), high: 540, aside: mix(0, 300, on) + Math.sin(s * 0.4) * 20 }, haze = rgb('#fce4bc');
  p.sky(fade(HEAVEN, CLEAR, land), [0.16, 0.3, 0.42]); starry(p, time, 300, 0.5 * (1 - land), look); for (let i = 0; i < 20; i++) p.glow(195 - p.wide - 90 + wrap(hash(i, 1) * 1400 + time * 9, p.wide * 2 + 180), wrap(hash(i, 2) * 1100 - (s - 1218) * 120, 1100) - 130, 190, '#ffffff', 0.34 * (1 - land), 0.34, undefined, 0);
  const RIVERS = [[-330, '#f4f4ff', '#b8b8dc', '#6c6c9c', 'sarasvati'], [0, '#dcfcff', '#64c4d4', '#14607c', 'gangaSmiles'], [300, '#fff4c8', '#ecc470', '#a06c34', 'lakshmi']] as const;
  if (land > 0) {
    level(p, v, 'field', FIELD, undefined, undefined, { near: 0.4, alpha: 1 }); horizon(p, v, haze, rgb('#94a87c'), 9);
    // At last the golden one is the wide river of the east.
    RIVERS.forEach(([x, a, b, c], i) => { const way = (z: number) => x * (0.5 + z * 0.24) + Math.sin(z * 1.3 + i * 2 + s * 0.2) * 40, half = i === 2 ? mix(80, 330, on) : 80; level(p, v, `bank${i}`, SAND, (z) => way(z) - half - 26, (z) => way(z) + half + 26, { near: 0.4, alpha: land }); level(p, v, `river${i}`, i === 2 ? fade(colours(a, b, c), WIDE, 0.75 * on) : colours(a, b, c), (z) => way(z) - half, (z) => way(z) + half, { near: 0.4, alpha: land }); });
    waves(p, v, { gone: s * 0.5, time, n: 130, light: '#ffffff', dark: '#8ca08c', alpha: 0.4 * land });
  }
  RIVERS.forEach(([x, a, b, c, who], i) => {
    const t = Math.max(0, s - 1218), fx = v.x + x * 0.36 - v.aside * 0.4, gone = ease(1227.4, 1229.6, s), y = mix(300 + i * 24, 560, down) + Math.sin(time * 1.1 + i) * 9, k = 0.78 - 0.16 * down, pts = Array.from({ length: 26 }, (_, j) => { const u = j / 25; return [fx + Math.sin(u * 5 - s * 2 + i) * 30 * u, y - 60 - u * (420 + t * 60), (30 - 20 * u) * (1 - gone)] as const; });
    p.strip(`veil${i}`, pts.flatMap(([px, py, w], j) => { const e = (1 - j / 25) * 0.8; return [px - w, py, ...rgb(b), e, px + w, py, ...rgb(a), e]; })); for (let j = 0; j < 14; j++) { const u = (hash(j, i) + s * 0.4) % 1, q = pts[Math.floor(u * 25)]!; p.glow(q[0] + (hash(j, 5) - 0.5) * 40, q[1], 8, '#ffffff', (1 - u) * (1 - gone), 1); }
    p.glow(fx, y - 90, 190, a, (0.34 + answer(['sarasvati', 'ganga', 'lakshmi'][i]!) * 0.4) * (1 - gone), 1, undefined, 0); p.plate(who, { x: fx, y, sx: k, sy: k }, { alpha: (1 - gone) * 0.96, fog: [rgb(b), 0.3 * land] }); if (gone < 0.4) touchable(['sarasvati', 'ganga', 'lakshmi'][i]!, fx, y - 90, 56); void c;
    if (gone > 0 && gone < 1) for (let j = 0; j < 10; j++) p.glow(fx + (hash(j, 7) - 0.5) * 260 * gone, y + (hash(j, 8) - 0.5) * 60, 60 * (1 - gone) + 14, '#ffffff', 0.7 * (1 - gone), 0.4, undefined, 0);
  });
  if (land > 0.8) touchable('padma', v.x + (300 * 0.9 - v.aside) / 1.3, v.level + v.high / 1.3, 54); foot(p, '#1c3c44', 700, 0.4 * land);
}

/** Night on the Padma. A child wakes at the window of a boat. Somebody goes by and sings. */
export function window(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, out = ease(1248, 1256, s), v: View = { x: 195 - look * 60, level: 404, high: 290, aside: Math.sin(s * 0.3) * 30 }, mx = v.x + 70, my = 236; p.near(195, mix(470, 430, out), mix(1, 1.5, ease(1248, 1262, s)), 1);
  p.sky(NIGHT, [0.2, 0.36, 0.48]); starry(p, time, 380, 0.9, look); p.glow(mx, my, 230, '#cfdcff', 0.34, 1, undefined, 0); p.glow(mx, my, 25, '#fffbea', 1, 1); p.glow(mx, my, 60, '#e8eeff', 0.5, 1, undefined, 0); touchable('moon', mx, my, 40);
  level(p, v, 'water', colours('#a8b8dc', '#4c6094', '#101c44'), undefined, undefined, { near: 0.4 }); horizon(p, v, rgb('#5c6c9c'), rgb('#1c2850'), 8); waves(p, v, { gone: s * 0.04, time: time * 0.5, n: 110, light: '#dce8ff', dark: '#101c44', alpha: 0.34 }); road(p, mx, v.level + 4, 380, time * 0.7, '#f4f8ff', 0.9, 90);
  // The dinghy comes out of the dark, crosses the light of the Moon, and goes.
  const row = new Row(p, v), bx = mix(430 + p.wide * 0.7, -330 - p.wide * 0.7, (s - 1240) / 31), bz = mix(2.4, 1.9, Math.sin(((s - 1240) / 31) * 3.14)); row.put(bx, bz, 200, (q) => { const k = 1.5 * q.size, pull = Math.sin(s * 1.5) * 6 * k, glad = answer('singer'); p.glow(q.x, q.y + 16 * k, 150 * k, '#060a20', 0.5, 0.14, undefined, 0); p.plate('dinghi', { x: q.x + pull, y: q.y + Math.sin(time * 1.2) * 3 * k, sx: -k, sy: k }, { fog: [rgb('#2c3c6c'), 0.16] });
    for (let i = 0; i < 5; i++) { const u = (i / 5 + s * 0.16) % 1; p.ring(q.x - 14 * k, q.y - 88 * k, (16 + u * 210) * k, 2.6, '#ffe8b8', (0.34 + glad * 0.4) * (1 - u) * ease(0, 0.1, u)); } p.glow(q.x - 14 * k, q.y - 84 * k, 90 * k, '#ffe0a0', 0.3 + glad * 0.3, 1, undefined, 0); for (let i = 0; i < 6; i++) p.glow(q.x + (110 + i * 40) * k, q.y + 12 * k, (40 + i * 12) * k, '#dce8ff', 0.34 * (1 - i / 6), 0.12, undefined, 0); touchable('singer', q.x, q.y - 60 * k, 66 * k); });
  row.draw();
  // The cabin around the window, and the child. Then we are through it, and out on the water.
  const open = mix(1, 4.6, out), a = 1 - ease(0.66, 1, out), w = p.wide * 1.6 + 400, half = Math.min(300, Math.max(158, p.wide * 0.42)) * open, L = 195 - half, R = 195 + half, T = 430 - 250 * open, B = 430 + 176 * open; if (a <= 0) { foot(p, '#080c24', 690, 0.5); return; }
  const dark = rgb('#0c0c20'), wood = rgb('#1c1830'); p.strip('left', [-w, -900, ...dark, a, L, -900, ...wood, a, -w, 1900, ...dark, a, L, 1900, ...wood, a]); p.strip('right', [R, -900, ...wood, a, w + 390, -900, ...dark, a, R, 1900, ...wood, a, w + 390, 1900, ...dark, a]); p.strip('over', [L, -900, ...dark, a, R, -900, ...dark, a, L, T, ...wood, a, R, T, ...wood, a]); p.strip('under', [L, B, ...rgb('#4c4464'), a, R, B, ...rgb('#4c4464'), a, L, B + 26, ...wood, a, R, B + 26, ...wood, a, L, 1900, ...dark, a, R, 1900, ...dark, a]);
  p.line([[L, T], [R, T], [R, B], [L, B], [L, T]], 5 * open, '#6c7cac', 0.8 * a); for (const side of [-1, 1]) for (let i = 0; i < 9; i++) { const x = side < 0 ? L : R, y = mix(T, B, (i + 0.5) / 9); p.line([[x + side * 8, y], [x + side * 52 * open, y + 9 * side]], 4, '#3c3c64', 0.8 * a); }
  const k = 1.06 * open ** 0.5; p.plate('khoka', { x: 195 - look * 20, y: B + 16 + 190 * out, sx: k, sy: k * (1 + Math.sin(time * 1.1) * 0.006) }, { alpha: a }); if (out < 0.3) touchable('child', 195, B - 90, 60);
}

/** At Shilaidaha, years later. The postman sings, and the man on the roof of the boat listens. */
export function postman(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, late = ease(1264, 1290, s), walk = ease(1264, 1273, s), sky = fade(WARM, colours('#3c4c84', '#a87c94', '#f4a07c', '#ffc884', '#ffc884'), late), v: View = { x: 195 - look * 60, level: 380, high: 320, aside: Math.sin(s * 0.5) * 34 }, haze = rgb('#fcdcac'), near = ease(1270, 1282, s); p.near(mix(195, 190, near), mix(480, 510, near), 1.03 + 0.17 * near, 1);
  p.sky(sky, [0.18, 0.34, 0.46]); clouds(p, 90, time, look, ['#ffd0b0', '#fff0d0'], 0.34); const sy = v.level - mix(96, 30, late); p.glow(v.x - 110, sy, 330, '#ffd490', 0.4, 1, undefined, 0); p.oval(v.x - 110, sy, 27, 27, blend(rgb('#fff8dc'), rgb('#ffb070'), late));
  level(p, v, 'water', fade(WIDE, colours('#ffe4b0', '#c8a894', '#3c5c74'), 0.7), undefined, undefined, { near: 0.4 }); horizon(p, v, haze, rgb('#b89c84'), 6); waves(p, v, { gone: s * 0.1, time, n: 150, light: '#fff4d0', dark: '#5c6474', alpha: 0.5 }); road(p, v.x - 110, v.level + 4, 300, time, '#ffe8b0', 0.7, 50);
  const shore = (z: number) => 40 * Math.sin(z * 3), row = new Row(p, v); level(p, v, 'wet', colours('#d8b888', '#b08c60', '#7c5c44'), undefined, undefined, { near: 0.4, far: 1.62 }); level(p, v, 'bank', colours('#e4d098', '#b8a860', '#5c6838'), undefined, undefined, { near: 0.4, far: 1.52 }); void shore;
  row.put(90, 2.25, 360, (q) => { const k = 1.72 * q.size, y = q.y + Math.sin(time * 1.1) * 3 * k; p.glow(q.x, q.y + 24 * k, 250 * k, '#2c3c4c', 0.4, 0.12, undefined, 0); p.plate('houseboat', { x: q.x, y, sx: -k, sy: k }); const rk = 0.5 * k; p.glow(q.x + 74 * k, y - 150 * k, 110 * k, '#fff0c8', 0.34 + answer('rabindranath') * 0.4, 1, undefined, 0); p.plate('rabi', { x: q.x + 74 * k, y: y - 104 * k, sx: rk, sy: rk * (1 + Math.sin(time * 1.3) * 0.005) }); touchable('rabindranath', q.x + 74 * k, y - 160 * k, 46 * k); touchable('houseboat', q.x - 30 * k, y - 50 * k, 60 * k); });
  const gx = mix(-430 - p.wide, -96, walk); row.put(gx, 1.24, 120, (q) => { const k = 1.14 * q.size, step = walk < 1 ? Math.abs(Math.sin(s * 4.6)) * 7 * k : Math.abs(Math.sin(s * 1.4)) * 3 * k; stand(p, 'gagan', q.x, q.y - step, k, time, { light: '#ffe0a0', much: 0.3 + answer('gagan') * 0.4, id: 'gagan' }); });
  row.draw(); const sing = ease(1271.6, 1273.6, s), q0 = { x: v.x + (gx - v.aside) / 1.24, y: v.level + v.high / 1.24 - 170 }, q1 = { x: v.x + (90 - v.aside) / 2.25 + 56, y: v.level + v.high / 2.25 - 132 };
  // The tune goes over to him, and out over the water.
  for (let i = 0; i < 34; i++) { const u = (i / 34 + s * 0.11) % 1, wide = (hash(i, 3) - 0.5) * 110 * u; p.glow(mix(q0.x, q1.x, u), mix(q0.y, q1.y, u) - Math.sin(u * 3.14) * 60 + Math.sin(u * 14 + s * 2) * 10 + wide * 0.5, 8 + hash(i, 4) * 8, ['#ffe08c', '#ffffff', '#ffb47c'][i % 3]!, 0.9 * sing * Math.sin(u * 3.14), 1); } if (sing > 0.5) touchable('tune', mix(q0.x, q1.x, 0.5), mix(q0.y, q1.y, 0.5) - 60, 40);
  for (let i = 0; i < 10; i++) { const x = 195 + (i - 4.5) * (p.wide / 4.2); p.plate('kash', { x, y: 880 + hash(i, 1) * 30, sx: 1 + Math.sin(time * 1.2 + i) * 0.04, sy: 1 }, { part: [i % KASH, KASH], size: 190 }); } for (let i = 0; i < 9; i++) bird(p, v.x - 20 + i * 17 - (s - 1266) * 8, 210 + Math.abs(i - 4) * 9, 7, time * 4 + i * 0.5, '#5c4454', 0.8); foot(p, '#2c2434', 700, 0.45);
}

/** Her water, seen from within: green gold, with shafts of light. */
function depths(p: Painter, s: number, time: number, look: number, dim = 0): void {
  p.sky(fade(colours('#d8f4d0', '#7cc4ac', '#2c8c8c', '#145868', '#0c3444'), colours('#ecd8a8', '#a8a074', '#5c7464', '#2c4c4c', '#142c34'), dim), [0.12, 0.34, 0.66]); const w = p.wide + 60; for (let i = 0; i < 9; i++) { const x = 195 - w + wrap(hash(i, 1) * 1600 + s * 12, 2 * w) - look * 20, sway = Math.sin(time * 0.5 + i) * 40, c = rgb('#f8ffd8'); p.strip('ray', [x - 16, -40, ...c, 0.26, x + 30, -40, ...c, 0.26, x - 130 + sway, 760, ...c, 0, x + 20 + sway, 760, ...c, 0]); }
  for (let i = 0; i < 50; i++) p.glow(195 - w + wrap(hash(i, 4) * 1700 + s * (30 + hash(i, 5) * 60), 2 * w), wrap(hash(i, 6) * 900 - s * 9, 900), 3 + hash(i, 7) * 5, '#f4ffdc', 0.5, 1); for (let i = 0; i < 18; i++) { const x = 195 - w + (i / 17) * 2 * w; p.glow(x, 24 + Math.sin(time * 1.4 + i) * 9, 90, '#ffffff', 0.34, 0.24, undefined, 0); }
}
/** One hilsa that beats its tail. `k` is its size. */
const fish = (p: Painter, x: number, y: number, k: number, beat: number, o: { flip?: boolean; alpha?: number; fog?: readonly [Rgb, number] } = {}): void => { const turn = Math.sin(beat), part = turn < -0.34 ? 0 : turn < 0.34 ? 1 : 2; p.plate('ilish', { x, y: y + 62 * k, sx: o.flip ? -1 : 1, sy: 1 }, { part: [part, ILISH], size: 124 * k, alpha: o.alpha ?? 1, ...(o.fog ? { fog: o.fog } : {}) }); };
/** They come from the sea, and swim up against her. */
export function shoal(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, come = ease(1288, 1293, s), glad = answer('hilsa'); p.near(195, 440, 1.03 + 0.05 * Math.sin(s * 0.4), 1); depths(p, s, time, look);
  const w = p.wide + 200, n = Math.round(54 * Math.min(2, p.wide / 220)); for (let i = 0; i < n; i++) { const d = i / n, k = mix(0.2, 1.05, d ** 2), lane = hash(i, 11), span = 2 * w, x = 195 + w - wrap(hash(i, 12) * span + (s - 1286) * mix(40, 120, d) + glad * 30, span), y = mix(170, 690, lane) + Math.sin(s * 0.8 + i) * 16, a = come * ease(0, 60, x - (195 - w)) * ease(0, 60, 195 + w - x); fish(p, x, y, k, s * (9 - 3 * d) + i, { alpha: a, fog: [rgb('#4ca49c'), 0.66 * (1 - d)] }); if (d > 0.7 && hash(Math.floor(s * 2), i) > 0.6) p.glow(x - 10 * k, y - 10 * k, 50 * k, '#ffffff', 0.6 * a, 0.7); if (d > 0.72) touchable('hilsa', x, y, 40); }
  for (let i = 0; i < 12; i++) { const u = (hash(i, 21) + time * 0.1) % 1; p.ring(195 + (hash(i, 22) - 0.5) * p.wide * 2, 780 - u * 760, 4 + hash(i, 23) * 6, 1.6, '#ffffff', 0.5 * Math.sin(u * 3.14)); } touchable('sea', 195 + p.wide * 0.6, 640, 44); foot(p, '#08303c', 690, 0.5);
}

/** Twenty-two days nobody may fish. The boats lie still; then, at midnight, all the lamps go out on the river. */
export function spared(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, late = ease(1306, 1315, s), go = ease(1317, 1325, s), v: View = { x: 195 - look * 60, level: 386, high: 310, aside: mix(-50, 60, ease(1306, 1328, s)) + Math.sin(s * 0.5) * 70 }, haze = blend(rgb('#fcc894'), rgb('#2c3460'), late); p.near(195, mix(510, 470, go), mix(1.3, 1.02, go), 1);
  p.sky(fade(WARM, NIGHT, late), [0.18, 0.34, 0.46]); starry(p, time, 330, late, look); clouds(p, 90, time, look, ['#ffb898', '#ffe0b8'], 0.3 * (1 - late)); p.glow(v.x + 90, v.level - 20 + 50 * late, 300, '#ffb070', 0.4 * (1 - late), 1, undefined, 0); const dim = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#101a44'), 0.7 * late));
  level(p, v, 'water', dim(colours('#ffe0b0', '#b09c98', '#3c5870')), undefined, undefined, { near: 0.4 }); horizon(p, v, haze, dim([rgb('#8c7c74')])[0], 6); waves(p, v, { gone: s * 0.3, time, n: 190, light: late > 0.5 ? '#c8d8ff' : '#fff0cc', dark: '#1c2c54', alpha: 0.44 }); level(p, v, 'mud', dim(colours('#d8b080', '#a07c58', '#5c4438')), undefined, undefined, { near: 0.4, far: 1.66 });
  const row = new Row(p, v), broad = Math.max(1, p.wide / 220);
  // On the mud: boats pulled up, nets on poles, men who wait.
  for (let i = 0; i < 7; i++) { const x = (i - 3) * 290 * Math.min(1.6, broad) + 40, leaves = ease(1317.4 + hash(i, 1) * 2, 1323 + hash(i, 1) * 3, s); row.put(mix(x, x * 0.7, leaves), mix(1.5, 2.6 + (i % 3) * 0.9, leaves), 200, (q) => { const k = 1.12 * q.size, y = q.y + Math.sin(time * 1.5 + i) * 4 * k * leaves; p.glow(q.x, q.y + 14 * k, 150 * k, '#101424', 0.44, 0.14, undefined, 0); p.plate(i % 2 ? 'jeleSad' : 'nouka', { x: q.x, y, sx: (i % 3 ? -1 : 1) * k, sy: k }, { fog: [blend(rgb('#fcc894'), rgb('#141c44'), late), 0.1 + 0.34 * late] }); const lit = ease(1316.4 + hash(i, 2), 1317.6 + hash(i, 2), s); p.glow(q.x + 20 * k, y - 50 * k, 100 * k, '#ffb050', 0.6 * lit, 1, undefined, 0); p.glow(q.x + 20 * k, y - 50 * k, 13 * k, '#fff0b0', lit, 1); if (leaves > 0.1) p.glow(q.x + 20 * k, q.y + 46 * k, 50 * k, '#ffb050', 0.5 * lit, 1.6, undefined, 0); touchable('boats', q.x, q.y - 40 * k, 60 * k); }); }
  for (let i = 0; i < 4; i++) { const x = (i - 1.5) * 380 * Math.min(1.5, broad), up = 1 - ease(1315, 1317.4, s); row.put(x, 1.2, 190, (q) => { const k = q.size, h = 190 * k; for (const d of [-130, 130]) p.line([[q.x + d * k, q.y], [q.x + d * k, q.y - h]], 6 * k, '#4c3428'); if (up > 0) for (let j = 0; j <= 9; j++) { const u = j / 9; p.line(Array.from({ length: 7 }, (_, t) => [q.x + mix(-130, 130, t / 6) * k, q.y - h + (Math.sin((t / 6) * 3.14) * 36 + u * 96) * k] as const), 1.2, '#f4e4c4', 0.7 * up); p.line([[q.x + mix(-130, 130, u) * k, q.y - h + Math.sin(u * 3.14) * 36 * k], [q.x + mix(-130, 130, u) * k, q.y - h + (Math.sin(u * 3.14) * 36 + 96) * k]], 1.2, '#f4e4c4', 0.7 * up); } if (i === 1 && up > 0.5) touchable('net', q.x, q.y - h + 70 * k, 56 * k); }); }
  for (let i = 0; i < 5; i++) { const x = [-250, 205, 470, -480, 20][i]!; row.put(x, 1.34 + (i % 2) * 0.1, 60, (q) => { const k = q.size, off = ease(1316.4, 1317.6, s); p.glow(q.x, q.y, 50 * k, '#0c101c', 0.4 * (1 - off), 0.2, undefined, 0); p.plate('folk', { x: q.x, y: q.y, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [[2, 0, 5, 2, 5][i]!, 8], size: 180 * k, alpha: 1 - off }); if (i < 2 && off < 0.5) touchable('fishers', q.x, q.y - 90 * k, 46 * k); }); }
  // Far out, lamp after lamp.
  for (let i = 0; i < 46; i++) { const t0 = 1317.6 + hash(i, 31) * 7, z = mix(1.9, 10, hash(i, 32) ** 0.8); row.put((hash(i, 33) - 0.5) * 300 * z * broad + (s - t0) * 9, z, 30, (q) => { const a = ease(t0, t0 + 1.4, s) * (0.75 + 0.25 * Math.sin(time * 3 + i)); p.glow(q.x, q.y - 3, 46 * q.size + 5, '#ffc060', a, 1); p.glow(q.x, q.y + 9 * q.size + 3, 30 * q.size + 5, '#ffb050', 0.6 * a, 2.2, undefined, 0); if (i % 9 === 0 && a > 0.5) touchable('lamps', q.x, q.y, 36); }); }
  row.draw(); p.glow(195, v.level + 40, 430, '#ffb060', 0.14 * go + answer('lamps') * 0.2, 0.4, undefined, 0); foot(p, '#0c1028', 690, 0.55);
}

/** Upstream with the hilsa, to the gates they cannot pass. Somebody lifts some of them over. */
export function upstream(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, over = ease(1337.4, 1344, s), come = ease(1326, 1335, s), v: View = { x: 195 - look * 60, level: mix(400, 356, over), high: mix(250, 430, over), aside: Math.sin(s * 0.5) * mix(30, 110, over) }, bz = mix(mix(6.4, 2.5, come), 0.86, over), haze = rgb('#f0ecd0'), fog = (z: number): readonly [Rgb, number] => [haze, Math.min(0.72, z / 13)];
  p.sky(CLEAR, [0.18, 0.34, 0.46]); p.glow(v.x - 80, v.level - 110, 300, '#fff4d0', 0.34, 1, undefined, 0); clouds(p, 80, time, look, ['#ffffff', '#fff4e0'], 0.36); level(p, v, 'water', WIDE, undefined, undefined, { near: 0.35 }); horizon(p, v, haze, rgb('#98b094'), 7); waves(p, v, { gone: s * 0.24 + Math.max(0, s - 1338) * 0.5, time, n: 260, light: '#ffffff', dark: '#3c7078', alpha: 0.55 });
  const row = new Row(p, v), n = Math.ceil((p.wide * bz) / 124) + 2, rise = 260 * over; for (let i = -n; i <= n; i++) row.put(i * 124 + 62, bz, 62, (q) => { const k = q.size * 1.03, y = q.y + rise * 2.4; p.plate('sluice', { x: q.x, y, sx: k, sy: k * 1.5 }, { fog: fog(bz * 0.7), alpha: soft(bz, 99, 0.8) }); p.glow(q.x, y + 6 * k, 54 * k, '#ffffff', 0.5 + 0.2 * Math.sin(time * 3 + i), 0.2, undefined, 0); if (Math.abs(i) < 2 && over < 0.3) touchable('barrage', q.x, q.y - 120 * k, 60 * k); });
  // Backs and leaps of silver, in front of the gates.
  const leap = (x: number, z: number, i: number, a: number, id = true) => { const u = ((s * 0.55 + hash(i, 41)) % 1) / 0.5; row.put(x + (u < 1 ? -u * 50 : 0), z, 60, (q) => { if (u < 1) { const k = 0.62 * q.size; p.glow(q.x, q.y, 70 * k, '#ffffff', 0.5 * a, 0.2, undefined, 0); p.over(q.y + 2); fish(p, q.x, q.y - Math.sin(u * 3.14) * 130 * k + 24 * k, k, s * 12 + i, { alpha: a }); p.clip(); } if (id && i % 5 === 0 && a > 0.5) touchable('hilsa', q.x, q.y - 20, 36); }); };
  for (let i = 0; i < 30; i++) { const z = 1.05 + hash(i, 42) * 1.25; leap((hash(i, 43) - 0.5) * 620 * Math.max(1, p.wide / 250) * (z / 1.5), z, i, 1 - ease(1336.6, 1338.4, s)); }
  // Above the gates: a boat, and fish let go into the water.
  if (over > 0) { row.put(mix(-620 * Math.max(1, p.wide / 250), -40, ease(1339, 1342, s)), 1.75, 200, (q) => { const k = 1.34 * q.size, y = q.y + Math.sin(time * 1.3) * 3 * k; p.glow(q.x, q.y + 18 * k, 170 * k, '#1c3c44', 0.4, 0.14, undefined, 0); p.plate('jele', { x: q.x, y, sx: k, sy: k }); touchable('lifted', q.x + 60 * k, y - 50 * k, 56 * k); const pour = ease(1341.6, 1342.6, s); for (let i = 0; i < 16; i++) { const u = (hash(i, 51) + s * 0.5) % 1; fish(p, q.x + (80 + u * 150 + hash(i, 52) * 40) * k, y - (70 * Math.sin((0.25 + u * 0.75) * 3.14) - 14) * k, 0.24 * k, s * 14 + i, { flip: i % 2 === 0, alpha: pour * Math.sin(u * 3.14) }); } for (let i = 0; i < 4; i++) { const u = (i / 4 + time * 0.3) % 1; p.glow(q.x + 190 * k, q.y + 12 * k, (40 + u * 190) * k, '#ffffff', 0.5 * (1 - u) * pour, 0.14, undefined, 0); } });
    for (let i = 0; i < 34; i++) leap((hash(i, 53) - 0.5) * 900 * Math.max(1, p.wide / 250), 1.5 + hash(i, 54) * 3.4, i + 60, ease(1341 + hash(i, 55) * 2, 1342.4 + hash(i, 55) * 2, s), false); }
  row.draw(); for (let i = 0; i < 12; i++) { const u = time * 0.22 + hash(i, 9) * 6; bird(p, 195 + Math.sin(u) * (60 + hash(i, 10) * p.wide * 0.8), 190 + hash(i, 11) * 130 + Math.cos(u * 1.3) * 24, 7 + hash(i, 12) * 6, time * 5 + i * 1.7, '#fdfdf6', 0.9); } void answer; foot(p, '#143c48', 690, 0.45);
}
