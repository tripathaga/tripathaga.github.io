import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { CROWD } from './plates.ts';
import { TREES } from './plates2.ts';
import { KASH } from './plates9.ts';
import { bird } from './jahnu.ts';
import { wrap } from './plain.ts';
import { clouds, road, starry } from './patna.ts';
import { colours, horizon, level, Row, soft, waves, type View } from './prayag.ts';
import { touchable, type Moving } from './things.ts';
import { channel } from './puja.ts';

/** The old stories of Durga Puja: the two daughters of the Mountain, and the king and the merchant who made the first image of river earth; and the boats of 1803. `s` is the second of the whole film. */
export const fade = (a: readonly Rgb[], b: readonly Rgb[], t: number): Rgb[] => a.map((c, i) => blend(c, b[i]!, t));
export const petals = (p: Painter, time: number, n: number, much: number, c: readonly string[] = ['#ffd27a', '#ff9a6a', '#ffffff']): void => { for (let i = 0; i < n; i++) { const u = (hash(i, 3) + time * (0.05 + hash(i, 4) * 0.05)) % 1; p.glow(195 + (hash(i, 5) - 0.5) * p.wide * 2 + Math.sin(time + i) * 24, -20 + u * 820, 6 + hash(i, 6) * 5, c[i % c.length]!, much * Math.sin(u * 3.14), 0.7); } };
/** The ground before the Mountain’s home, and his peaks behind it. */
export function heights(p: Painter, m: Moving, v: View, sky: readonly Rgb[], fog: Rgb, much: number, ground: readonly Rgb[]): void {
  const { time, look } = m; p.sky(sky, [0.18, 0.36, 0.5]); clouds(p, 80, time, look, ['#ffffff', '#fff0d4'], 0.3); p.plate('peaks', { x: -look * 30 - v.aside * 0.06, y: v.level - 500, sx: 1, sy: 1 }, { fog: [fog, much] }); p.glow(195, v.level - 6, 420, '#' + fog.map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join(''), 0.5, 0.24, undefined, 0);
  level(p, v, 'meadow', ground, undefined, undefined, { near: 0.4 }); horizon(p, v, fog);
}
const MORNING = colours('#4c8cc0', '#90c0d8', '#e0e8dc', '#f8ecd0', '#f8ecd0'), MEADOW = colours('#c8d8b4', '#88ac70', '#3c6c4c');

/** The Mountain, his queen, and their two girls. */
export function sisters(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, near = 0.6 * ease(1171, 1186, s), v: View = { x: 195 - look * 60, level: 470, high: 210, aside: Math.sin(s * 0.3) * 30 };
  p.near(195, 500, 1 + 0.34 * near, near); heights(p, m, v, MORNING, rgb('#dcecec'), 0.3, MEADOW);
  const g = answer('mountain'), bx = 195 - look * 22, by = 560 + Math.sin(time * 0.5) * 2; p.glow(bx, by - 260, 330, '#fff8e0', 0.24 + g * 0.3, 1, undefined, 0); p.plate('himavat', { x: bx, y: by, sx: 1.06, sy: 1.06 }, { fog: [rgb('#dcecec'), 0.12] }); touchable('mountain', bx, by - 250, 80);
  p.strip('hill', Array.from({ length: 41 }, (_, i) => { const w = p.wide + 20, x = 195 - w + (i / 40) * 2 * w, y = 536 + Math.sin(i * 0.5) * 7 + Math.abs(x - 195) * 0.05; return [x, y, ...rgb('#9cbc80'), 1, x, 1000, ...rgb('#3c6c4c'), 1]; }).flat());
  const row = new Row(p, v); for (let i = 0; i < 18; i++) { const side = i % 2 ? 1 : -1; row.put(side * (400 + hash(i, 2) * 900), 1.6 + hash(i, 3) * 2, 200, (q) => { p.plate('deodar', { x: q.x, y: q.y, sx: 1, sy: 1 }, { part: [i % TREES, TREES], size: 360 * q.size, fog: [rgb('#dcecec'), 0.12 + 0.05 * i % 0.3] }); }); } row.draw();
  const sway = (k: number) => Math.sin(time * 1.4 + k) * 0.01, hop = (k: number, id: string) => Math.abs(Math.sin(time * 2.4 + k)) * (4 + answer(id) * 16), call = ease(1178.6, 1180, s);
  const put = (name: 'mena' | 'gangaGirl' | 'umaGirl', x: number, y: number, k: number, id: string, glow: string, lit: number) => { const px = x - look * 34, py = y - (name === 'mena' ? 0 : hop(x, id)); p.glow(px, y, 62 * k, '#1c3a30', 0.4, 0.2, undefined, 0); p.glow(px, py - 100 * k, 170 * k, glow, 0.2 + lit * 0.4 + answer(id) * 0.4, 1, undefined, 0); p.plate(name, { x: px, y: py, sx: k, sy: k * (1 + sway(x)) }); touchable(id, px, py - 120 * k, 74 * k); };
  put('mena', 195, 636, 0.94, 'mena', '#ffe0a0', 0); put('gangaGirl', 92, 668, 0.66, 'ganga', '#a8f0f0', call * (1 - ease(1181.6, 1182.6, s))); put('umaGirl', 300, 668, 0.58, 'uma', '#ffc860', ease(1181.8, 1183, s));
  // Water follows the elder wherever she moves.
  for (let i = 0; i < 16; i++) { const u = time * 0.8 + i * 0.4; p.glow(92 - look * 34 + Math.cos(u) * 62, 560 + Math.sin(u * 1.3) * 80, 7, '#e8ffff', 0.6 * (0.5 + 0.5 * Math.sin(u * 2)), 1); }
  for (let i = 0; i < 9; i++) { const x = 195 + (i - 4) * (p.wide / 3.6), k = 0.5 + hash(i, 8) * 0.2; for (let j = 0; j < 3; j++) p.glow(x + j * 16 + hash(j, i) * 40, 700 + hash(i, j + 3) * 110, 9 * k + 4, ['#ffd0e0', '#ffffff', '#ffe08c'][j]!, 0.9, 1); }
}

const ALOFT = colours('#101c4c', '#24407c', '#5484ac', '#c4d8d4', '#f4e4bc');
/** The gods ask for the elder one, and she goes up, and is a river there. */
export function taken(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, up = ease(1187, 1198, s), v: View = { x: 195 - look * 60, level: mix(520, 1060, up), high: 220, aside: 0 }, glad = answer('ganga');
  p.sky(fade(MORNING, ALOFT, ease(1185.5, 1191, s)), [0.3, 0.56, 0.78]); starry(p, time, 520, ease(1188, 1193, s), look);
  p.plate('peaks', { x: -look * 30, y: v.level - 500, sx: 1, sy: 1 }, { fog: [rgb('#c8dce4'), 0.34] }); level(p, v, 'meadow', MEADOW, undefined, undefined, { near: 0.4 }); for (let i = 0; i < 7; i++) p.glow(195 - p.wide - 90 + wrap(hash(i, 1) * 1400 + time * 7, p.wide * 2 + 180), -160 + wrap(hash(i, 2) * 1100 + up * 900, 1180), 190, '#ffffff', 0.4, 0.3, undefined, 0);
  const gy = 176 + 10 * Math.sin(time * 0.8), ga = ease(1185.6, 1188, s); p.glow(195, gy - 60, 330, '#ffe4a0', 0.34 * ga, 0.8, undefined, 0); p.plate('gods', { x: 195 - look * 20, y: gy + 34, sx: 0.86, sy: 0.86 }, { alpha: ga }); touchable('gods', 195, gy - 40, 90);
  const gx = 195 - look * 30 + Math.sin(s * 0.9) * 26, hy = mix(650, 470, ease(1187, 1192, s)) + Math.sin(time * 1.2) * 6, k = 0.86;
  // What trails behind her is already water.
  const n = 34, tail = Array.from({ length: n }, (_, i) => { const t = i / (n - 1), y = hy - 24 * k + t * (v.level + 150 - hy), x = gx + Math.sin(t * 5 - time * 1.6) * 34 * t + (150 - gx) * t * 0.5; return [x, y, 16 + 46 * t * (1 + 0.15 * Math.sin(time * 2 + t * 12))] as const; }); p.strip('tail', tail.flatMap(([x, y, w], i) => { const t = i / (n - 1), a = ease(0, 0.18, t) * up ** 0.4; return [x - w, y, ...rgb('#2f8ba0'), a * 0.9, x + w, y, ...rgb('#9fdce0'), a * 0.9]; }));
  for (const o of [-0.6, -0.1, 0.4]) p.line(tail.map(([x, y, w], i) => [x + w * o + Math.sin(i * 0.6 - time * 4) * 5, y] as const), 2.4, '#f4ffff', 0.7 * up); for (let i = 0; i < 40; i++) { const u = (hash(i, 7) + time * 0.34) % 1, [x, y, w] = tail[Math.floor(u * (n - 1))]!; p.glow(x + (hash(i, 8) - 0.5) * w * 2.6, y, 7 + hash(i, 9) * 9, '#ffffff', up * 0.8 * Math.sin(u * 3.14), 1); }
  p.glow(gx, hy - 110, 230, '#c8fbff', 0.3 + glad * 0.5, 1, undefined, 0); p.plate('gangaGirl', { x: gx, y: hy, sx: k, sy: k * (1 + Math.sin(time * 2) * 0.008) }); touchable('ganga', gx, hy - 120, 80);
  // Below, the younger one waves until she cannot see her any more.
  const uy = v.level + 156; if (uy < 980) { p.glow(318, uy, 50, '#1c3a30', 0.4, 0.2, undefined, 0); p.plate('umaGirl', { x: 318 - look * 34, y: uy, sx: 0.56, sy: 0.56 * (1 + Math.sin(time * 5) * 0.012) }); touchable('uma', 318 - look * 34, uy - 70, 46); }
}

const SNOW = colours('#0c1640', '#243a74', '#5c74a4', '#b8c4d8', '#d8dce4'), ICE = colours('#c8d8ec', '#8ca8cc', '#4a628c');
/** Uma goes to Shiva. He sits on a mountain of snow, very far from her mother’s house. */
export function kailasa(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, near = ease(1197, 1211, s), go = ease(1197, 1203.4, s), v: View = { x: 195 - look * 60, level: 452, high: 230, aside: 0 };
  p.near(210, 520, 1 + 0.26 * near, near); p.sky(SNOW, [0.2, 0.4, 0.54]); starry(p, time, 430, 0.9, look);
  // Lights of the north hang over the snow.
  for (let i = 0; i < 9; i++) p.glow(195 + (i - 4) * p.wide * 0.3 + Math.sin(time * 0.3 + i) * 40, 200 + Math.sin(time * 0.2 + i * 2) * 50, 190, i % 2 ? '#5ca8c8' : '#8878c8', 0.2, 1.3, undefined, 0);
  p.plate('peaks', { x: -look * 30, y: v.level - 470, sx: 1, sy: 1.1 }, { fog: [rgb('#4a649c'), 0.4] }); level(p, v, 'snow', ICE, undefined, undefined, { near: 0.4 }); horizon(p, v, rgb('#9cb4d8')); p.strip('drift', Array.from({ length: 41 }, (_, i) => { const w = p.wide + 20, x = 195 - w + (i / 40) * 2 * w, y = 606 - 20 * Math.exp(-(((x - 150) / 150) ** 2)) + Math.sin(i * 0.7) * 5; return [x, y, ...rgb('#dce8f4'), 1, x, 1000, ...rgb('#4a628c'), 1]; }).flat());
  const g = answer('shiva'), x = 140 - look * 30; p.glow(x, 500, 270, '#b8d8ff', 0.3 + g * 0.5, 1, undefined, 0); p.plate('shiva', { x, y: 636, sx: 1.22, sy: 1.22 * (1 + Math.sin(time * 0.9) * 0.006) }); touchable('shiva', x, 480, 90);
  const ux = mix(460 + p.wide * 0.4, 292, go) - look * 36, uy = 668 - Math.abs(Math.sin(time * 3)) * 5 * (1 - go), u = answer('uma'); p.glow(ux, uy, 62, '#24365c', 0.5, 0.2, undefined, 0); p.glow(ux, uy - 110, 200, '#ffc468', 0.34 + u * 0.4, 1, undefined, 0); p.plate('uma', { x: ux, y: uy, sx: 0.98, sy: 0.98 }); touchable('uma', ux, uy - 120, 74);
  for (let i = 0; i < 90; i++) { const q = (hash(i, 11) + time * (0.05 + hash(i, 12) * 0.07)) % 1; p.glow(195 + (hash(i, 13) - 0.5) * p.wide * 2.2 + Math.sin(time * 0.8 + i) * 22, -30 + q * 900, 3 + hash(i, 14) * 5, '#ffffff', 0.85 * Math.sin(q * 3.14), 1); }
}

const AUTUMN = colours('#3c84bc', '#8cc0dc', '#e8e8d0', '#fcecc0', '#fcecc0');
/** Lets the picture grow dark towards its foot, where the words stand. */
export const foot = (p: Painter, c: string, from: number, much: number): void => { const w = p.wide * 1.3 + 40; p.strip('foot', ([[from, 0], [from + 90, much], [1100, much]] as const).flatMap(([y, k]) => [195 - w, y, ...rgb(c), k, 195 + w, y, ...rgb(c), k])); };

/** Autumn. The mother stands at the door and asks the Mountain to go. */
export function asks(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, near = ease(1210, 1221, s), v: View = { x: 195 - look * 60, level: 470, high: 210, aside: mix(-30, 20, near) };
  p.near(180, 490, 1.02 + 0.2 * near, near); heights(p, m, v, AUTUMN, rgb('#f0ecd4'), 0.34, colours('#dce0b0', '#a4b06c', '#4c7048'));
  const g = answer('mountain'), nod = Math.sin(Math.max(0, s - 1216) * 2.2) * 5 * ease(1216, 1217, s) * (1 - ease(1219, 1220, s)), bx = 306 - look * 22; p.glow(bx, 320, 330, '#fff8e0', 0.24 + g * 0.3, 1, undefined, 0); p.plate('himavat', { x: bx, y: 590 + nod, sx: 1.06, sy: 1.06 }, { fog: [rgb('#f0ecd4'), 0.1] }); touchable('mountain', bx, 330, 90);
  p.strip('hill', Array.from({ length: 41 }, (_, i) => { const w = p.wide + 20, x = 195 - w + (i / 40) * 2 * w, y = 560 + Math.sin(i * 0.6) * 6; return [x, y, ...rgb('#b4bc7c'), 1, x, 1000, ...rgb('#4c7048'), 1]; }).flat());
  const mx = 104 - look * 34, k = 1.04; p.glow(mx, 664, 66, '#1c3a30', 0.4, 0.2, undefined, 0); p.glow(mx, 540, 200, '#ffe0a0', 0.26 + answer('mena') * 0.4, 1, undefined, 0); p.plate('menaAsks', { x: mx, y: 664, sx: k, sy: k * (1 + Math.sin(time * 1.3) * 0.006) }); touchable('mena', mx, 530, 80);
  // What she sees before her: her girl, as she was.
  const dream = ease(1211.4, 1213, s) * (1 - ease(1216.4, 1218, s)); if (dream > 0) { const dx = 206, dy = 348 + Math.sin(time) * 5; p.glow(dx, dy - 50, 130, '#fff0c0', 0.5 * dream, 1, undefined, 0); p.plate('umaGirl', { x: dx, y: dy, sx: 0.44, sy: 0.44 }, { alpha: dream * 0.86, fog: [rgb('#fff0c8'), 0.24] }); }
  for (let i = -6; i <= 6; i++) { const x = 195 + i * 74 * Math.max(1, p.wide / 400) + hash(i + 9, 1) * 30; p.plate('kash', { x, y: 800 + hash(i + 9, 2) * 30, sx: 1 + Math.sin(time * 1.1 + i) * 0.03, sy: 1 }, { part: [(i + 9) % KASH, KASH], size: 150 + hash(i + 9, 3) * 50, fog: [rgb('#2c4c38'), 0.3] }); }
  foot(p, '#16302c', 600, 0.62);
  for (let i = 0; i < 7; i++) bird(p, 60 + i * 20 + (s - 1210) * 9, 210 + Math.abs(i - 3) * 9, 8, time * 4 + i * 0.6, '#5a6a7c', 0.8);
}

/** She comes, with her children, down to the land where her sister flows. */
export function comesHome(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, { v, mid, haze } = channel(p, m, { from: 1220, warm: 0.55, speed: 0.34, kash: 1.25, homes: false, wide: 290 }), glow = ease(1225.5, 1228, s);
  const row = new Row(p, v), z = mix(3.6, 1.62, ease(1219, 1228, s));
  row.put(mid(z) * 0.6 - 60 * ease(1222, 1227, s), z, 300, (q) => {
    const k = 0.86 * q.size, rock = Math.sin(time * 1.3) * 4 * k, y = q.y + rock, glad = answer('uma'); p.glow(q.x, y - 130 * k, 330 * k, '#ffd480', 0.34 + glad * 0.4, 1, undefined, 0); p.glow(q.x, y + 22 * k, 240 * k, '#1c2c3c', 0.34, 0.12, undefined, 0);
    p.plate('lashed', { x: q.x, y, sx: k, sy: k }); p.plate('children', { x: q.x, y: y + 12 * k, sx: 0.74 * k, sy: 0.74 * k }, { fog: [haze, 0.04] }); p.plate('uma', { x: q.x, y: y - 2 * k, sx: 0.94 * k, sy: 0.94 * k }); touchable('uma', q.x, y - 120 * k, 50 * k); touchable('children', q.x + 100 * k, y - 60 * k, 50 * k); touchable('children', q.x - 100 * k, y - 60 * k, 50 * k);
  });
  // The elder one rises out of her own water, to see her.
  if (glow > 0) row.put(mid(2.5) + 270, 2.5, 200, (q) => { const k = 1.16 * q.size; p.glow(q.x, q.y - 160 * k, 280 * k, '#d8ffff', 0.4 * glow + answer('ganga') * 0.4, 1, undefined, 0); p.plate('devi', { x: q.x, y: q.y + 8 * k + (1 - glow) * 60 * k, sx: k, sy: k }, { alpha: glow * 0.95 }); for (let i = 0; i < 14; i++) { const u = (hash(i, 51) + time * 0.3) % 1; p.glow(q.x + (hash(i, 52) - 0.5) * 220 * k, q.y - u * 330 * k, 7 * k, '#ffffff', glow * Math.sin(u * 3.14)); } touchable('ganga', q.x, q.y - 160 * k, 80 * k); });
  row.draw(); petals(p, time, 26, 0.7); for (let i = 0; i < 9; i++) bird(p, v.x - 100 + i * 18 + (s - 1220) * 8, 190 + Math.abs(i - 4) * 9 - look * 6, 7, time * 4 + i * 0.5, '#5a5068', 0.8);
}

const DUSK = colours('#2c3468', '#7c5880', '#d88468', '#f8c078', '#f8c078'), DARK = colours('#080c24', '#141a3c', '#2c2c50', '#54404c', '#54404c');
/** The forest. A king without a kingdom, a merchant without a home, and an old man by his fire. */
export function wood(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, late = ease(1238, 1247, s), sit = ease(1244, 1249, s), step = Math.min(s, 1246) - 1232, gone = step * 0.34, v: View = { x: 195 + Math.sin(s * 0.5) * 10 - look * 60, level: 430, high: 350, aside: mix(-40, 20, ease(1233, 1247, s)) };
  p.near(195, 540, 1 + 0.2 * ease(1246, 1254, s), ease(1246, 1254, s)); p.sky(fade(DUSK, DARK, late), [0.2, 0.38, 0.52]); starry(p, time, 260, late, look); p.glow(v.x - 30, 420, 330, '#ffa858', 0.42 * (1 - late), 1, undefined, 0);
  const haze = blend(rgb('#d8906c'), rgb('#24244a'), late), ground = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#14142c'), 0.5 * late)); horizon(p, v, haze, blend(rgb('#8a5450'), rgb('#20203c'), late), 16); level(p, v, 'soil', ground(colours('#b8866c', '#745444', '#33262c')), undefined, undefined, { near: 0.4 });
  p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 1100, gone, far: 9, near: 0.5, dark: rgb('#20141c'), light: rgb('#f0b480'), alpha: 0.3 * (1 - 0.5 * late) });
  const row = new Row(p, v), fog = (z: number): readonly [Rgb, number] => [haze, Math.min(0.74, Math.max(0, z - 0.8) / 9)];
  for (let i = 0; i < 34; i++) { const side = i % 2 ? 1 : -1, z = 0.9 + wrap(i * 0.36 + hash(i, 10) * 0.2 - gone, 11.4), x = side * (330 + hash(i, 11) * 300 + (i % 4 > 1 ? 480 : 0)); row.put(x, z, 200, (q) => { const k = (1.1 + hash(i, 12) * 0.4) * q.size; p.plate('trunk', { x: q.x, y: q.y, sx: side * k, sy: k * 1.3 }, { fog: fog(z), alpha: soft(z, 12, 0.95) }); }); if (i % 2 === 0) row.put(x * 1.2, z + 0.05, 200, (q) => { p.plate('broad', { x: q.x, y: q.y + 6 * q.size, sx: 1, sy: 1 + Math.sin(time + i) * 0.008 }, { part: [i % TREES, TREES], size: 220 * q.size, fog: [haze, Math.min(0.9, fog(z)[1] + 0.2)], alpha: soft(z, 12, 1) }); }); }
  // The old man and his fire come out of the dusk.
  const fire = ease(1242.5, 1246, s), fz = mix(4.4, 2, ease(1240, 1247.5, s)); row.put(20, fz, 200, (q) => { const k = 1.9 * q.size; p.glow(q.x, q.y - 70 * k, 260 * k, '#ffa040', 0.4 * fire, 0.9, undefined, 0); p.plate('medhas', { x: q.x, y: q.y, sx: k, sy: k * (1 + Math.sin(time * 1.2) * 0.006) }, { alpha: ease(1240.5, 1243, s), fog: fog(fz) }); if (fire > 0.4) touchable('sage', q.x, q.y - 130 * k, 60 * k); });
  row.put(20, fz - 0.32, 120, (q) => { for (let i = 0; i < 26; i++) { const u = (hash(i, 13) + time * (0.8 + hash(i, 14))) % 1; p.glow(q.x + (hash(i, 15) - 0.5) * 50 * q.size * (1 - u), q.y - u * 130 * q.size, (34 - u * 26) * q.size, u < 0.35 ? '#fff0b0' : u < 0.7 ? '#ffae4a' : '#e0502a', fire * (1 - u) * 0.9, 1.5, undefined, 0); } p.glow(q.x, q.y, 200 * q.size, '#ff9a40', 0.5 * fire, 0.24, undefined, 0); });
  const meet = ease(1239.6, 1242.6, s), walk = (1 - ease(1245, 1247, s)) * Math.sin(s * 5);
  for (const [name, x, z, id, a] of [['suratha', mix(mix(0, -84, meet), -196, sit), mix(1.9, 1.66, sit), 'king', 1], ['samadhi', mix(mix(560, 92, meet), 214, sit), 1.66, 'merchant', ease(1238.6, 1239.6, s)]] as const) row.put(x, z, 90, (q) => { const k = 1.5 * q.size; p.glow(q.x, q.y, 70 * k, '#140c18', 0.5, 0.2, undefined, 0); p.glow(q.x, q.y - 110 * k, 170 * k, '#ffc078', 0.16 + 0.2 * fire + answer(id) * 0.4, 1, undefined, 0); p.plate(name, { x: q.x, y: q.y - Math.abs(walk) * 7 * k, sx: k * (x > 0 ? -1 : 1), sy: k }, { alpha: a, fog: [rgb('#241c38'), 0.22 * late * (1 - 0.6 * fire)] }); touchable(id, q.x, q.y - 130 * k, 54 * k); });
  row.draw(); for (let i = 0; i < 26; i++) { const u = time * 0.3 + i; p.glow(195 + Math.sin(u + i * 2.3) * p.wide, 420 + hash(i, 16) * 300 + Math.cos(u * 1.7) * 30, 4, '#e8ffa0', late * Math.sin(time * 1.6 + i * 3) ** 2); }
}

const STORM = colours('#120a24', '#38183c', '#7c2c3c', '#d86438', '#d86438'), BRIGHT = colours('#2c4c8c', '#7c88b8', '#f0c890', '#fff0c0', '#fff0c0');
/** What the sage tells: the buffalo has thrown the gods out of heaven; out of their anger comes light, and the light is a woman. */
export function light(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, rise = ease(1255.6, 1259, s), form = ease(1258, 1261, s), v: View = { x: 195 - look * 60, level: 560, high: 200, aside: 0 }, shake = Math.sin(time * 26) * 2.5 * (1 - rise);
  p.camera = { x: shake, y: shake * 0.6, size: 1 + 0.06 * ease(1253, 1262, s) }; p.sky(fade(STORM, BRIGHT, rise * 0.7), [0.24, 0.5, 0.68]); clouds(p, 120, time * 3, look, ['#2c1028', '#a8442c'], 0.5 * (1 - rise * 0.6)); level(p, v, 'plain', fade(colours('#c85c38', '#6c2c34', '#24101c'), colours('#f0c890', '#a87868', '#4c3448'), rise * 0.8), undefined, undefined, { near: 0.35 });
  for (let i = 0; i < 30; i++) { const u = (hash(i, 1) + time * (0.1 + 0.1 * hash(i, 2))) % 1; p.glow(195 + (hash(i, 3) - 0.5) * p.wide * 2, 700 - u * 600, 4 + 4 * hash(i, 4), '#ffa850', (1 - rise) * Math.sin(u * 3.14)); }
  // He tramples to and fro, dark and huge.
  const bx = 190 + Math.sin(s * 0.8) * 40 - look * 30, by = 640 - Math.abs(Math.sin(time * 3.4)) * 12, k = 0.94; for (let i = 0; i < 12; i++) { const u = (hash(i, 6) + time * 0.5) % 1; p.glow(bx + (hash(i, 7) - 0.5) * 420, 650 - u * 90, 90 + u * 90, '#8c3c30', 0.4 * (1 - u) * (1 - form), 0.6, undefined, 0); }
  p.plate('buffalo', { x: bx, y: by, sx: k, sy: k }, { alpha: 1 - 0.86 * form, fog: [rgb('#7c2c3c'), 0.1 + rise * 0.3] }); if (form < 0.5) touchable('mahisha', bx, by - 120, 120);
  // The gods stand all round, and from each a ray goes to the middle.
  const cx = 195 - look * 24, cy = 360; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + (i / 8) * 0.84), far = 330 + 90 * Math.sin(i * 2), x = cx + Math.cos(a) * (far + p.wide), y = cy + Math.sin(a) * 620, t = ease(1254 + i * 0.22, 1256.6 + i * 0.22, s), w = 20; const c = rgb(['#ffe9a0', '#ff9a70', '#a8d8ff', '#ffd0e0'][i % 4]!); if (t > 0) { const ex = mix(x, cx, t), ey = mix(y, cy, t), l = Math.hypot(ex - x, ey - y) || 1, nx = -(ey - y) / l, ny = (ex - x) / l; p.light([x + nx * 3, y + ny * 3, ...c, 0.1 * rise + 0.3, x - nx * 3, y - ny * 3, ...c, 0.1 * rise + 0.3, ex + nx * w, ey + ny * w, ...c, 0.2, ex - nx * w, ey - ny * w, ...c, 0.2], 0.75); } }
  p.plate('gods', { x: cx, y: 206 + Math.sin(time) * 4, sx: 0.72, sy: 0.72 }, { alpha: ease(1253.6, 1255.4, s) * (1 - form), fog: [rgb('#ffd890'), 0.16] }); if (form < 0.4) touchable('gods', cx, 90, 80);
  const beat = 1 + 0.06 * Math.sin(time * 5); p.glow(cx, cy, 330 * beat, '#ffe8a8', 0.5 * rise + answer('goddess') * 0.3, 1, undefined, 0); p.glow(cx, cy, 120 * beat, '#ffffff', 0.5 * rise * (1 - form * 0.6), 1.3, undefined, 0);
  if (form > 0) { const q = 0.78 + 0.08 * form; p.plate('rides', { x: cx + 6, y: cy + 176 - 10 * form, sx: q, sy: q }, { alpha: form, fog: [rgb('#fff6d0'), 1 - 0.9 * ease(1259.4, 1262, s)] }); touchable('goddess', cx, cy - 40, 90); }
}

/** The fight. Again and again he is something else, until her foot is on him. */
export function slays(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, end = ease(1269.4, 1270.6, s), run = (s - 1261) * 1.5, v: View = { x: 195 - look * 60, level: 520, high: 220, aside: 0 };
  const near = ease(1271, 1276, s); p.near(195, 500, 1 + 0.16 * near, near); p.sky(fade(colours('#241440', '#6c2c50', '#d86c48', '#ffc070', '#ffc070'), BRIGHT, end), [0.22, 0.44, 0.6]); clouds(p, 100, time * 4, look, ['#54204c', '#ffb070'], 0.4); p.glow(195, 470, 380, '#ffc070', 0.34, 0.8, undefined, 0);
  level(p, v, 'plain', fade(colours('#e89058', '#944440', '#341828'), colours('#f8dca0', '#c89870', '#5c4050'), end), undefined, undefined, { near: 0.35 }); p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 1500, gone: run * (1 - end), far: 10, near: 0.5, dark: rgb('#2c1428'), light: rgb('#ffc890'), alpha: 0.34 });
  if (end < 1) {
    // Three times they meet; each time he bursts into smoke, and is there again.
    const beat = (s - 1261) / 2.85, i = Math.floor(beat), u = beat - i, flip = i % 2 ? -1 : 1, meet = ease(0.1, 0.62, u), leap = Math.sin(Math.min(1, u * 1.5) * 3.14), kind = ease(0.62, 0.72, u), back = ease(0.0, 0.12, u), a = 1 - end;
    // She rides on through the smoke and out of the picture, and turns where nobody sees it.
    const out = p.wide + 210, on = ease(0.66, 1, u);
    const dx = 195 - flip * (on > 0 ? mix(44, -out, on) : mix(i ? out : 150, 44, meet)) - look * 30, dy = 640 - leap * 110 - Math.sin(on * 3.14) * 50, bx = 195 + flip * mix(300, 92, meet) - look * 30, by = 660 - Math.abs(Math.sin(time * 5)) * 12;
    for (let j = 0; j < 14; j++) { const w = (hash(j, 21) + time * 0.9) % 1; p.glow(bx + (hash(j, 22) - 0.5) * 260, 662 - w * 70, 60 + w * 90, '#ffb078', 0.3 * (1 - w) * a, 0.6, undefined, 0); }
    p.plate('buffalo', { x: bx, y: by, sx: flip * (0.72 + 0.12 * i), sy: 0.72 + 0.12 * i }, { alpha: back * (1 - kind) * a, fog: [rgb('#a83c30'), 0.08] }); if (kind < 0.5) touchable('mahisha', bx, by - 90, 80);
    for (let j = 0; j < 22; j++) { const t = ease(0.58, 1, u); if (t <= 0) break; const q = hash(j, 23) * 6.28; p.glow(bx - flip * 10 + Math.cos(q) * 170 * t * hash(j, 24), by - 90 + Math.sin(q) * 130 * t, 90 + 70 * t, j % 2 ? '#3c1c38' : '#ff9a58', 0.6 * Math.sin(t * 3.14) * a, 1, undefined, 0); }
    p.glow(dx, dy - 190, 260, '#ffe0a0', 0.34 * a, 1, undefined, 0); p.plate('rides', { x: dx, y: dy, sx: flip * 0.84, sy: 0.84 }, { alpha: a }); touchable('goddess', dx, dy - 220, 90);
  }
  p.glow(195, 420, 420, '#fff8dc', 0.9 * Math.exp(-(((s - 1269.9) / 0.55) ** 2)), 1, undefined, 0);
  if (end > 0) { const k = 1.02, y = 664, glad = answer('goddess'); for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.28 + time * 0.06, c = rgb('#ffe8b0'); p.light([195, 400, ...c, 0.24 * end, 195, 400, ...c, 0.24 * end, 195 + Math.cos(a) * 620, 400 + Math.sin(a) * 620, ...c, 0, 195 + Math.cos(a + 0.2) * 620, 400 + Math.sin(a + 0.2) * 620, ...c, 0]); } p.glow(195, 420, 300, '#ffe0a0', 0.34 + glad * 0.3, 1, undefined, 0); const at = { x: 195 - look * 24, y, sx: k, sy: k }; p.plate('durga', at, { alpha: end }); p.plate('eyes', at, { alpha: end }); touchable('goddess', at.x, y - 300, 60); touchable('mahisha', at.x + 70, y - 70, 50); petals(p, time * 2, 44, end); }
}

const PALE = colours('#3c5c94', '#98a8c4', '#f0cca8', '#ffe4b0', '#ffe4b0'), NIGHT = colours('#060c24', '#141c44', '#2a3260', '#4a4870', '#4a4870');
/** On the sandbank: out of river earth two men make the first image, pray to it for three years, and are heard. */
export function sandbank(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, years = ease(1282, 1283, s) * (1 - ease(1287, 1288, s)), turn = Math.max(0, s - 1282) * 0.6, night = years * (0.5 - 0.5 * Math.cos(turn * 6.283)), come = ease(1287.6, 1290, s), made = ease(1275.5, 1281, s), v: View = { x: 195 - look * 60, level: 410, high: 270, aside: mix(-60, 0, ease(1275, 1284, s)) + Math.sin(s * 0.4) * 10 }, near = ease(1276, 1288, s) * (1 - 0.4 * come);
  p.near(195, 540, 1 + 0.24 * near, near); p.sky(fade(PALE, NIGHT, night), [0.18, 0.34, 0.48]); starry(p, time, 260, night, look); clouds(p, 90, time, look, ['#ffd8c0', '#fff4dc'], 0.3 * (1 - night)); if (years > 0) { const arc = (turn % 1) * 6.283; p.glow(v.x + Math.sin(arc) * 190, v.level - Math.cos(arc) * 190, 90, '#ffe0a0', years * ease(-0.1, 0.3, Math.cos(arc)), 1, undefined, 0); } else p.glow(v.x + 70, v.level - 60, 260, '#ffe4b0', 0.34, 1, undefined, 0);
  const haze = blend(rgb('#fce4bc'), rgb('#2c3460'), night), dim = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#10163c'), 0.6 * night)); level(p, v, 'water', dim(colours('#fce8c0', '#98b8b8', '#2c6470')), undefined, undefined, { near: 0.4 }); horizon(p, v, haze, dim([rgb('#8ca088')])[0], 8); waves(p, v, { gone: time * 0.06, time, n: 110, light: '#fff8dc', dark: '#3c6c70', alpha: 0.5 }); road(p, v.x + 70, v.level + 4, 180, time, '#fff0c0', 0.5 * (1 - night), 34);
  const edge = (z: number) => -560 - Math.sin(z * 2.1) * 60, other = (z: number) => 560 + Math.sin(z * 1.7 + 1) * 60; level(p, v, 'foam', dim(colours('#fff8e4', '#fff8e4', '#fff8e4')), (z) => edge(z) - 16 - 5 * Math.sin(time * 1.5 + z * 3), (z) => other(z) + 16, { near: 0.4, far: 2.95, alpha: 0.7 }); level(p, v, 'sand', dim(colours('#f8e4b8', '#e8c890', '#b88c60')), edge, other, { near: 0.4, far: 2.9 });
  const row = new Row(p, v); for (let i = 0; i < 20; i++) { const side = i % 2 ? 1 : -1, z = 1.25 + hash(i, 1) * 1.5; row.put(side * (360 + hash(i, 2) * 130), z, 120, (q) => { p.plate('kash', { x: q.x, y: q.y, sx: 1 + Math.sin(time * 1.2 + i) * 0.03, sy: 1 }, { part: [i % KASH, KASH], size: (190 + hash(i, 3) * 70) * q.size, fog: [haze, 0.1 + 0.2 * night] }); }); }
  const glad = answer('image'); row.put(0, 1.75, 120, (q) => { const k = 1.34 * q.size; p.glow(q.x, q.y, 120 * k, '#4c3428', 0.45, 0.2, undefined, 0); p.glow(q.x, q.y - 80 * k, 220 * k, '#ffc878', 0.18 + 0.3 * night + glad * 0.5, 1, undefined, 0); p.plate('earthen', { x: q.x, y: q.y, sx: k * mix(1.25, 1, made), sy: k * mix(0.12, 1, made) }); touchable('image', q.x, q.y - 80 * k, 70 * k);
    for (const side of [-1, 1]) { const x = q.x + side * 112 * k; for (let i = 0; i < 6; i++) { const u = (hash(i, 30 + side) + time * 0.9) % 1; p.glow(x + (hash(i, 31) - 0.5) * 10 * k, q.y + 4 - u * 32 * k, (15 - u * 10) * k, u < 0.4 ? '#fff0b0' : '#ff9a40', ease(1281, 1282.5, s) * (1 - u), 1.4, undefined, 0); } for (let i = 0; i < 7; i++) { const u = (i / 7 + time * 0.12) % 1; p.glow(x + Math.sin(u * 7 + time * 0.6) * 20 * u * k, q.y - u * 220 * k, (16 + u * 44) * k, '#f4ece8', 0.26 * ease(1281, 1283, s) * Math.sin(u * 3.14), 1, undefined, 0); } } });
  // She herself, as light above the earth they shaped.
  if (come > 0) row.put(0, 1.9, 300, (q) => { const k = 1.3 * q.size, y = q.y - 236 * q.size + Math.sin(time * 1.1) * 5; p.glow(q.x, y - 190 * k, 420 * k, '#ffe8b0', 0.5 * come, 1, undefined, 0); const at = { x: q.x, y, sx: k, sy: k }; p.plate('durga', at, { alpha: come * 0.96, fog: [rgb('#fff4cc'), 0.14 + 0.8 * (1 - come)] }); p.plate('eyes', at, { alpha: come }); touchable('goddess', q.x, y - 220 * k, 110 * k); });
  // Hands at work at first, then joined.
  const work = 1 - ease(1280.4, 1281.6, s); for (const [name, x, id] of [['surathaPrays', -172, 'king'], ['samadhiPrays', 172, 'merchant']] as const) row.put(x + Math.sign(x) * -30 * work, 1.5, 90, (q) => { const k = 1.02 * q.size, gift = id === 'king' ? ease(1289.4, 1290.6, s) * (1 - ease(1293, 1294, s)) : ease(1293.6, 1295, s); p.glow(q.x, q.y, 64 * k, '#4c3428', 0.45, 0.2, undefined, 0); p.glow(q.x, q.y - 120 * k, 210 * k, id === 'king' ? '#ffd070' : '#f4fbff', 0.16 + 0.55 * gift + answer(id) * 0.4, 1, undefined, 0); const bend = work * Math.sin(time * 2.6 + x) * 0.03; p.plate(name, { x: q.x, y: q.y + 3, sx: k * (x > 0 ? -1 : 1), sy: k * (1 - 0.06 * work + bend) }, { fog: [rgb('#141a40'), 0.4 * night] }); touchable(id, q.x, q.y - 120 * k, 54 * k);
    // The king gets his land back: a crown over his head. The merchant gets an open sky.
    if (id === 'king' && gift > 0) crownOf(p, q.x, q.y - 250 * k, k, gift); if (id === 'merchant' && gift > 0) for (let i = 0; i < 3; i++) { const u = (i / 3 + time * 0.18) % 1; p.ring(q.x, q.y - 190 * k, (20 + u * 130) * k, 3, '#f4fbff', gift * (1 - u) * 0.7); } });
  row.draw(); petals(p, time, 30, come * 0.9);
}
function crownOf(p: Painter, x: number, y: number, k: number, a: number): void { const c = rgb('#ffd870'), d = rgb('#fff6d0'), out: number[] = []; for (let i = 0; i <= 10; i++) { const u = i / 5 - 1; out.push(x + u * 30 * k, y - (i % 2 ? 34 : 14) * k, ...d, a, x + u * 27 * k, y + 8 * k, ...c, a); } p.strip('crown', out); p.glow(x, y - 10 * k, 90 * k, '#ffe08c', 0.5 * a, 1, undefined, 0); }

const SINK = colours('#3c3c78', '#a06c88', '#f09868', '#ffcf88', '#ffcf88');
/** 1803. The images of twenty villages go out on the river at evening, each on two boats, and a stranger writes it down. */
export function regatta(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, late = ease(1306, 1320, s), v: View = { x: 195 - look * 60, level: 400, high: 290, aside: mix(-190, 110, ease(1298, 1321, s)) }, haze = blend(rgb('#ffc894'), rgb('#6c4870'), late), dim = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#201c48'), 0.55 * late));
  const near = ease(1311, 1320, s); p.near(195, 520, 1 + 0.12 * near, near); p.sky(fade(SINK, colours('#141a48', '#3c3068', '#98506c', '#e88c68', '#e88c68'), late), [0.18, 0.34, 0.47]); starry(p, time, 220, ease(1312, 1319, s), look); clouds(p, 90, time, look, ['#ff9a78', '#ffd0a0'], 0.3); const sx = v.x - 70, sy = v.level - mix(70, -10, late); p.glow(sx, sy, 330, '#ffb060', 0.4, 1, undefined, 0); p.oval(sx, sy, 30, 30, rgb('#ff9a58'));
  level(p, v, 'water', dim(colours('#ffd8a0', '#b88c8c', '#34385c')), undefined, undefined, { near: 0.4 }); horizon(p, v, haze, dim([rgb('#806c70')])[0], 9); waves(p, v, { gone: time * 0.05, time, n: 120, light: '#ffe8b8', dark: '#403858', alpha: 0.5 }); road(p, sx, v.level + 6, 300, time, '#ffd088', 0.7, 44);
  // The far bank: a great house, trees, and people upon people.
  const row = new Row(p, v); level(p, v, 'shore', dim(colours('#e8b888', '#b88860', '#8c6450')), undefined, undefined, { near: 4.3, far: 5.6 });
  for (let i = -3; i <= 3; i++) row.put(i * 980 + 420, 5.5, 900, (q) => { const k = 2.3 * q.size; if (i % 2 === 0) { p.plate('mansion', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [haze, 0.2] }); touchable('house', q.x, q.y - 110 * k, 110 * k); } else for (let j = -2; j <= 2; j++) p.plate('palmTrees', { x: q.x + j * 190 * q.size, y: q.y, sx: 1, sy: 1 }, { part: [(j + 4) % 4, 4], size: 620 * q.size, fog: [haze, 0.3] }); });
  for (let i = 0; i < 130; i++) { const z = 4.5 + hash(i, 5) * 0.8, x = (hash(i, 6) - 0.5) * 2 * (p.wide + 60) * z; row.put(x + v.aside, z, 60, (q) => { const hop = Math.abs(Math.sin(time * 3 + i)) * 5 * q.size * (1 + answer('crowd') * 3); p.plate('crowd', { x: q.x, y: q.y - hop, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [i % CROWD, CROWD], size: 215 * q.size, fog: [haze, 0.14 + 0.1 * hash(i, 7)] }); if (i % 11 === 0) { p.glow(q.x, q.y - 230 * q.size, 60 * q.size, '#ffa848', 0.5 + 0.5 * late, 1); } if (i % 30 === 0) touchable('crowd', q.x, q.y - 100 * q.size, 34); }); }
  // The images on their boats, many at once.
  for (const [i, [x, z0]] of ([[-430, 3.7], [520, 3.4], [-820, 2.9], [90, 2.85], [960, 2.6], [-330, 2.15], [420, 1.92]] as const).entries()) { const z = z0 + Math.sin(s * 0.2 + i) * 0.06; row.put(x + (s - 1309) * (i % 2 ? -13 : 15), z, 300, (q) => { const k = 0.94 * q.size, y = q.y + Math.sin(time * 1.3 + i) * 5 * k, at = { x: q.x, y: y - 2 * k, sx: 0.84 * k, sy: 0.84 * k }; p.glow(q.x, y - 150 * k, 330 * k, '#ffb050', 0.26 + 0.2 * late + answer('image') * 0.3, 1, undefined, 0); p.glow(q.x, y + 24 * k, 250 * k, '#201c38', 0.4, 0.12, undefined, 0); p.plate('protima', at, { fog: [haze, (z - 1.9) * 0.16] }); p.plate('eyes', at); p.plate('lashed', { x: q.x, y, sx: k, sy: k }, { fog: [haze, (z - 1.9) * 0.16] }); for (const side of [-1, 1]) for (let j = 0; j < 4; j++) { const u = (hash(j, 41 + i) + time * 1.1) % 1; p.glow(q.x + side * 196 * k, y - (62 + u * 30) * k, (22 - u * 14) * k, u < 0.4 ? '#fff0b0' : '#ff8a30', 1 - u, 1.4, undefined, 0); } if (z < 3) touchable('image', q.x, y - 170 * k, 110 * k); }); }
  // The stranger in his boat, with a hat, and a book on his knee.
  const wx = mix(-330, 60, ease(1299, 1320, s)); row.put(wx, 1.22, 170, (q) => { const k = 1.02 * q.size, y = q.y + Math.sin(time * 1.5) * 4 * k; p.glow(q.x, y + 20 * k, 170 * k, '#181830', 0.4, 0.14, undefined, 0); p.plate('folk', { x: q.x + 62 * k, y: y - 2 * k, sx: 1, sy: 1 }, { part: [3, 8], size: 106 * k, fog: [rgb('#3c2c4c'), 0.2] }); p.plate('nouka', { x: q.x, y, sx: -k, sy: k }, { fog: [rgb('#3c2c4c'), 0.16] }); p.glow(q.x + 60 * k, y - 40 * k, 60 * k, '#ffc878', 0.34, 1, undefined, 0); touchable('ward', q.x + 62 * k, y - 66 * k, 44 * k); });
  row.draw();
}
