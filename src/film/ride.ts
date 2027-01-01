import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type At, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { CROWD, LOOK } from './plates.ts';
import { TREES } from './plates2.ts';
import { bird } from './jahnu.ts';
import { morning, pool } from './ghat.ts';
import { touchable, type Moving } from './things.ts';

/** Down the gorge to where the two rivers meet, and later out of the hills. `s` is the second of the whole film. */
const EYE = 240, LEVEL = 500;
const SKY = ['#5f93b8', '#a3c6cf', '#e6ecd8', '#f8eccc', '#e6e6cf'].map(rgb), PLAIN = ['#7fa3bd', '#c9cdb8', '#f6dcae', '#fbe6c0', '#e8d9b0'].map(rgb);
/** The point of land between the rivers comes by now. */
const POINT = 125.6;

export function ride(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, t = s - 107, gone = t * 2.1, open = ease(146, 152, s), plain = s > 140, slow = ease(154, 158, s);
  const bob = Math.sin(time * 1.1) * 2.5 + Math.sin(t * 1.9) * 2, level = LEVEL + bob * (1 - slow), vx = 200 + Math.sin(t * 0.5) * 26 * (1 - open) - look * 80 * (1 - slow), w = p.wide + 10;
  const sky = SKY.map((c, i) => blend(c, PLAIN[i]!, open)), haze: Rgb = blend(rgb('#d3e2d6'), rgb('#f6dcae'), open);
  p.sky(sky, [mix(0.3, 0.17, slow), mix(0.46, 0.34, slow), mix(0.6, 0.5, slow)]);
  const back: At = { x: -look * LOOK * 0.4, y: bob * 0.3 + 20, sx: 1, sy: 1 };
  p.glow(230, 330, 330, '#fff2c8', 0.7 * (1 - ease(153, 157.6, s)), 1, back);
  if (!plain) p.plate('peaks', { ...back, y: back.y - 30 }, { fog: [haze, 0.25] });
  for (let i = 0; i < 6; i++) p.glow(((i * 177 + time * (5 + i)) % (w * 2 + 400)) - w, 380 + (i % 3) * 36, 170, '#f4f8ee', 0.34 * (1 - open * 0.6), 0.28);

  // Banks, and her between them.
  const near: Rgb = blend(rgb('#3f5a3a'), rgb('#8a7c48'), open), mid: Rgb = blend(rgb('#7c9a70'), rgb('#b9b276'), open);
  p.strip('soil', [195 - w, level - 3, ...haze, 1, 195 + w, level - 3, ...haze, 1, 195 - w, level + 70, ...mid, 1, 195 + w, level + 70, ...mid, 1, 195 - w, 1000, ...near, 1, 195 + w, 1000, ...near, 1]);
  p.marks('cracks', { x: vx, y: level, eye: EYE, half: 1250, gone, far: 11, near: 0.55, dark: blend(rgb('#2c4630'), rgb('#6a6a3a'), open), light: rgb('#dfe0a0'), alpha: 0.35 });
  const joined = ease(POINT - 0.4, POINT + 2, s), half = mix(mix(255, 360, joined), 1100, ease(146.5, 153, s));
  const point = 1 + (POINT - s) * 1.7, meets = s > 116 && s < 131;
  const edge = (z: number, side: number) => vx + side * (half + Math.sin((z + gone) * 1.3 + side) * 16 + Math.sin((z + gone) * 3.1 + side * 2) * 9) / z;
  const water: number[] = [], other: number[] = [], shores: [number, number][][] = [[], []];
  const far = blend(haze, rgb('#a9d2cf'), 0.6), middle = blend(rgb('#3f94a0'), rgb('#6fa7a0'), open), deep = rgb('#12505c'), earth = rgb('#8f8a6a'), pale = rgb('#cfd0b8');
  const mixed = ease(126.5, 131, s);
  for (let i = 0; i <= 30; i++) {
    const z = 16 * (0.5 / 16) ** (i / 30), y = level + EYE / z, c = y < 620 ? blend(far, middle, (y - 500) / 120) : blend(middle, deep, Math.min(1, (y - 620) / 260));
    water.push(edge(z, -1), y, ...c, 1, edge(z, 1), y, ...c, 1);
    shores[0]!.push([edge(z, -1), y]); shores[1]!.push([edge(z, 1), y]);
    // Beyond the point the other river comes in from the left, in a colour of its own, and they run side by side.
    if (meets && z > point) { const k = blend(pale, earth, Math.min(1, (y - 500) / 90)), a = 1 - mixed; other.push(vx - (mix(820, 360, mixed) + Math.sin((z + gone) * 1.7) * 24) / z, y, ...k, a, vx + (-30 + Math.sin((z + gone) * 2) * 22 + Math.sin((z + gone) * 5 + time) * 9) / z, y, ...k, a * 0.9); }
  }
  p.strip('water', water);
  if (other.length > 12) { p.strip('other', other); const line = other.length / 12; p.line(Array.from({ length: line }, (_, i) => [other[i * 12 + 6]!, other[i * 12 + 7]!] as [number, number]), 3, '#fdf6e0', 0.6 * (1 - mixed)); }
  if (other.length > 12) p.line(Array.from({ length: other.length / 12 }, (_, i) => [other[i * 12]!, other[i * 12 + 1]!] as [number, number]), 3, '#f4fbf2', 0.6 * (1 - mixed));
  p.marks('flow', { x: vx, y: level, eye: EYE, half: half * (meets ? 1.5 * joined * (1 - mixed) + 1 : 1), gone, far: 10, near: 0.5, dark: rgb('#0f4654'), light: rgb('#f2fffa'), alpha: 0.6 });
  p.marks('flow', { x: vx, y: level, eye: EYE, half: half * 0.8, gone: gone * 1.35 + time * 0.5, far: 9, near: 0.5, dark: rgb('#ffe9b0'), light: rgb('#ffffff'), alpha: 0.4 });
  for (const q of shores) p.line(q, 3, '#f4fbf2', 0.6 * (1 - open));

  const row: { z: number; draw: (z: number) => void }[] = [];
  const DEPTH = 15;
  const wrap = (v: number, n: number) => ((v % n) + n) % n;
  if (open < 1) for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1, z = 0.36 + wrap(i * 1.25 - gone, DEPTH);
    if (meets && side < 0 && z > point - 1 && z < point + 5) continue;
    row.push({ z, draw: () => {
      const size = 1 / z, at: At = { x: vx + side * (half * 1.05 + 40 + hash(i, 2) * 90 + open * 2600) * size, y: level + (EYE + 6) * size, sx: side * size, sy: size * (0.72 + hash(i, 6) * 0.3) * (1 - open * 0.5) };
      if (Math.abs(at.x - 195) > p.wide + 12 && Math.sign(at.x - 195) === side) return;
      p.spur(i, at, blend(rgb('#4f8068'), haze, Math.min(1, z / 13)), Math.min(0.94, 0.56 + z * 0.032), Math.min(1, (DEPTH - z) * 0.9));
    } });
  }
  for (let i = 0; i < 30; i++) {
    const side = hash(i, 11) < 0.5 ? -1 : 1, z = 0.55 + wrap((i / 30) * 13 + hash(i, 12) - gone, 13);
    if (meets && side < 0 && z > point - 0.5) continue;
    row.push({ z, draw: () => {
      const x = vx + side * (half + 40 + hash(i, 13) ** 1.5 * 520) / z, y = level + EYE / z, tall = (plain ? 190 : 330) * (0.75 + hash(i, 14) * 0.5) / z, fog: readonly [Rgb, number] = [haze, Math.min(0.85, z / 15)], alpha = Math.min(1, (13 - z) * 0.7) * Math.min(1, (z - 0.55) * 5) * (1 - ease(151, 153.5, s));
      if (Math.abs(x - 195) > p.wide + tall) return;
      p.plate(plain ? 'broad' : 'deodar', { x, y: y + 4, sx: side * (1 + Math.sin(time * 0.9 + i) * 0.012), sy: 1 }, { part: [i % TREES, TREES], size: tall, fog, alpha });
      if (!plain && i % 3 === 0) p.plate('rocks', { x: vx + side * (half + 10) / z, y: y + 8 / z, sx: side, sy: 1 }, { part: [i % 4, 4], size: 90 / z, fog: [haze, Math.min(0.7, z / 12)], alpha });
    } });
  }
  // A rope bridge, and someone on it.
  const over = (118.4 - s) * 2.1;
  if (over > 0.34 && over < 13) row.push({ z: over, draw: (z) => { bridge(p, vx, level, z, time, haze, answer('bridge')); if (z < 7 && z > 0.9) touchable('bridge', vx - 40 / z, level - 190 / z, 70); } });
  if (meets && point > 0.5) row.push({ z: point, draw: (z) => {
    const k = 1.55 / z, tip = vx - 120 / z;
    p.plate('sangam', { x: tip - 128 * k, y: level + (EYE + 10) / z, sx: k, sy: k }, { fog: [haze, Math.min(0.7, z / 15)], alpha: Math.min(1, (16 - z) * 0.5) * Math.min(1, (z - 0.5) * 4) });
    // The flag of the temple.
    flag(p, tip - 186 * k, level + (EYE + 10) / z - 337 * k, 30 * k, time, '#d8502c');
    if (z < 6 && z > 1) touchable('town', tip - 170 * k, level + EYE / z - 200 * k, 60);
  } });
  if (plain) for (let i = 0; i < 4; i++) {
    const z = 1.2 + wrap(i * 3.1 - (s - 147) * 1.5, 12), side = i % 2 ? 1 : -1;
    if (slow < 1 && s > 145) row.push({ z, draw: () => {
      const x = vx + side * (170 + hash(i, 21) * 260) / z, k = 1.5 / z, hop = answer('boat') * Math.sin(time * 5) * 7;
      p.plate('boat', { x, y: level + EYE / z + Math.sin(time * 1.6 + i) * 3 / z, sx: -side * k, sy: k * (1 + hop * 0.004) }, { fog: [haze, Math.min(0.7, z / 13)], alpha: Math.min(1, (13 - z) * 0.6) * Math.min(1, (z - 1.2) * 3) * (1 - slow) });
      if (z < 7 && z > 1.4) touchable('boat', x, level + EYE / z - 30 * k, 70 * k);
    } });
  }
  row.sort((a, b) => b.z - a.z);
  for (const { z, draw } of row) draw(z);
  if (meets) touchable('waters', vx + 20, 690, 90);
  for (let i = 0; i < 5; i++) bird(p, 230 + Math.cos(time * 0.3 + i * 1.3) * (100 + i * 24) - look * 50, 190 + i * 16 + Math.sin(time * 0.3 + i) * 20, 7 + i, time * 4 + i * 2, '#33463f');

  // The bank where the town will stand comes nearer, and she turns along it.
  if (s > 149.5) {
    const k = 1 / mix(26, 1, ease(149, 158, s) ** 0.5);
    if (s > 155) pool(p, m, 0, ease(155, 157.6, s), 495 + 100 * k);
    morning(p, m, { x: 195 * (1 - k), y: 500 + 100 * k - 600 * k, sx: k, sy: k }, ease(149.5, 151, s), haze);
  }
  p.wave(time + t * 0.35, mix(mix(960, 800, ease(107.5, 110, s)), 1010, ease(151, 157, s)) + bob * 1.4 + (s < 147 && plain ? -930 * (1 - ease(144.9, 146.9, s)) : 0), 196 - look * 30, 0.8);
  p.veil(rgb('#eef3ea'), 1 - ease(108.6, 111.6, s));
}

/** Cloth in the wind. */
export function flag(p: Painter, x: number, y: number, size: number, time: number, colour: string, alpha = 1): void {
  const c = [...rgb(colour), alpha];
  p.strip('flag', Array.from({ length: 9 }, (_, i) => { const u = i / 8, sway = Math.sin(time * 5 - u * 5) * size * 0.16 * u; return [x + u * size, y + sway + u * size * 0.1, ...c, x + u * size, y + sway + size * 0.62 * (1 - u * 0.9) + u * size * 0.1, ...c]; }).flat());
}

function bridge(p: Painter, vx: number, level: number, z: number, time: number, haze: Rgb, joy: number): void {
  const hex = '#4a3026', sway = Math.sin(time * 1.3) * 7 + joy * Math.sin(time * 7) * 16, much = Math.min(1, (12.5 - z) * 0.5), at = (u: number, up: number): [number, number] => [vx + (u * 700) / z, level + (-330 + 150 * (1 - u * u) - up + sway * (1 - u * u)) / z];
  const rope = (up: number, w: number) => { p.line(Array.from({ length: 25 }, (_, i) => at(i / 12 - 1, up)), w / z + 0.6, hex, much); };
  const posts: number[] = [], c = [...rgb(hex), 1];
  for (let i = 0; i <= 44; i++) { const u = i / 22 - 1, [x, y] = at(u, 0), [a, b] = at(u, 62), k = 1.4 / z + 0.2; const v = [[x - k, y], [a - k, b], [x + k, y], [a + k, b]]; if (posts.length) posts.push(...posts.slice(-6), ...v[0]!, ...c); for (const q of v) posts.push(...q, ...c); }
  p.strip('posts', posts, much * 0.75);
  rope(0, 9); rope(62, 4); rope(34, 2);
  for (const [i, u0] of [-0.2, 0.05, 0.5].entries()) { const u = Math.sin(time * 0.09 + u0 * 3) * 0.5 + u0 * 0.4, [x, y] = at(u, -2); p.plate('crowd', { x, y, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [(i * 3 + 1) % CROWD, CROWD], size: 118 / z, fog: [haze, Math.min(0.6, z / 14)], alpha: much }); }
}
