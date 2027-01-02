import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { TREES } from './plates2.ts';
import { KEEPERS } from './plates7.ts';
import { bird } from './jahnu.ts';
import { wrap } from './plain.ts';
import { colours, horizon, level, Row, seen, soft, waves, type View } from './prayag.ts';
import { PRAY, play, type Pose } from './act.ts';
import { role } from './cast.ts';
import { frame } from './fore.ts';
import { touchable, type Moving } from './things.ts';

/** Patna today: the wide river in the morning, and the evening, the night and the dawn of Chhath. `s` is the second of the whole film. */
/** The road of light that Sun or Moon lays on the water, `long` units down from where the water begins. */
export function road(p: Painter, x: number, y: number, long: number, time: number, c: string, much: number, n = 44): void {
  if (much > 0.25) p.lit = { x, y: y - 90, colour: c, much: 1 };
  for (let i = 0; i < n; i++) { const d = hash(i, 2) ** 1.5, k = 0.3 + d * 1.5; p.glow(x + (hash(i, 3) - 0.5) * (26 + d * 130) + Math.sin(time + i) * 7, y + 5 + d * long, 18 * k, c, much * Math.max(0, Math.sin(time * 1.5 + i * 2)), 0.2, undefined, 0); }
}
export function clouds(p: Painter, y: number, time: number, look: number, c: readonly [string, string], much = 0.28): void {
  for (let i = 0; i < 6; i++) p.glow(195 - p.wide - 120 + wrap(hash(i, 1) * 1400 + time * 5, p.wide * 2 + 240) - look * 20, y + i * 46, 170, c[i % 2]!, much, 0.13, undefined, 0);
}
export const starry = (p: Painter, time: number, to: number, much: number, look = 0): void => { if (much > 0) for (let i = 0; i < 56; i++) p.glow(195 + (hash(i, 1) - 0.5) * p.wide * 2 - look * 12, hash(i, 2) * to, 1.6 + hash(i, 3) * 1.7, '#eef0ff', much * (0.35 + 0.65 * Math.sin(time * (0.8 + hash(i, 4)) + i) ** 2)); };

const DIM = colours('#3a5488', '#8c8cae', '#eeb08c', '#ffd898', '#ffd898'), DAY = colours('#5c9ac8', '#a8d0dc', '#f2e6c0', '#fff0c8', '#fff0c8');
/** On from Kashi, towards the morning. She is wide here, with islands of sand, and a bridge goes over. */
export function east(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, light = ease(746, 759, s), gone = (s - 744) * 0.5 + time * 0.012;
  const v: View = { x: 195 - look * 60, level: mix(452, 424, ease(745, 758, s)), high: mix(190, 270, ease(744, 762, s)), aside: Math.sin(s * 0.33) * 50 };
  p.sky(DIM.map((c, i) => blend(c, DAY[i]!, light)), [0.2, 0.38, 0.52]);
  const sx = v.x - 60, sy = v.level + 20 - 130 * ease(744, 764, s); p.glow(sx, sy, 320, '#ffd088', 0.32, 1, undefined, 0); p.glow(sx, sy, 30, '#fffbe6', 1); clouds(p, 120, time, look, ['#ffd0b0', '#fff4e0']);
  const haze = blend(rgb('#f4c49c'), rgb('#f2e8c8'), light), fog = (z: number): readonly [Rgb, number] => [haze, Math.min(0.82, z / 12.5)];
  level(p, v, 'water', colours('#f4dcb0', '#96b8ac', '#2f6a6c'), undefined, undefined, { near: 0.4 });
  p.marks('flow', { x: v.x, y: v.level, eye: v.high, half: 1700, gone: gone - time * 0.1, far: 11, near: 0.5, dark: rgb('#3c7472'), light: rgb('#fff6d4'), alpha: 0.18 });
  waves(p, v, { gone, time, n: 90, light: '#fff6d8', dark: '#3a6a68', alpha: 0.5 }); horizon(p, v, rgb('#ffeec4'), rgb('#a8b498'), 7); road(p, sx, v.level, 290, time, '#fff0c0', 0.7);
  // Islands of sand that every flood makes anew, and the high bank on the right, where the city is.
  const isle = (z: number) => Math.sin((z + gone) * 0.9 - 0.9); level(p, v, 'isle', colours('#f4e4bc', '#e8cc94', '#c8a068'), (z) => -560 - Math.max(0, isle(z)) * 420 - z * 20, (z) => -560 + Math.max(0, isle(z)) * 210, { near: 0.5 });
  const bank = (z: number) => 560 + Math.sin((z + gone) * 0.7) * 50 + Math.sin((z + gone) * 2) * 16 - 120 * ease(752, 764, s); level(p, v, 'bank', colours('#dcd4a8', '#a8a46c', '#5c6a3c'), bank, undefined, { near: 0.4 });
  const row = new Row(p, v);
  for (let i = 0; i < 20; i++) { const z = 0.7 + wrap(i * 0.6 - gone, 12); row.put(bank(z) + 130 + hash(i, 5) * 300, z, 220, (q) => { p.plate('broad', { x: q.x, y: q.y, sx: 1 + Math.sin(time + i) * 0.01, sy: 1 }, { part: [i % TREES, TREES], size: (220 + hash(i, 6) * 120) * q.size, fog: fog(z), alpha: soft(z, 12.3, 0.8) * (1 - 0.6 * ease(755, 762, s)) }); }); }
  const come = ease(751, 757, s); for (let i = 0; i < 4; i++) { const z = 2.4 + i * 2.2 + 5 * (1 - ease(748, 767, s)); row.put(bank(z) + 620, z, 1000, (q) => { const k = 2.4 * q.size; p.plate(i === 1 ? 'skyline' : 'roofs', { x: q.x, y: q.y + 4 * k, sx: i % 2 ? -k : k, sy: k }, { fog: fog(z), alpha: come * soft(z, 99, 0.9) }); if (come > 0.5) touchable('patna', q.x - 40 * k, q.y - 50 * k, 70 * k); }); }
  for (let i = 0; i < 10; i++) { const z = 1 + wrap(i * 1.1 + 0.8 - gone * 1.3, 11); row.put(-210 + (i % 3) * 210 + hash(i, 8) * 90, z, 130, (q) => { const k = 1.2 * q.size, rock = Math.sin(time * 1.5 + i) * 3 * k + answer('boats') * Math.sin(time * 6 + i) * 6 * k; p.plate('boat', { x: q.x, y: q.y + rock, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: fog(z), alpha: soft(z, 11.4, 1.05) }); if (z < 5.5) touchable('boats', q.x, q.y - 20 * k, 50 * k + 10); }); }
  for (let i = 0; i < 5; i++) {
    const turn = time * 0.3 + hash(i, 62) * 5 + answer('dolphin') * 1.3, u = (turn % 1) / 0.4, z = 1.5 + hash(i, 63) * 2.6, x = (i / 4 - 0.4) * 300; if (i < 2) { const q = seen(v, x, z); touchable('dolphin', q.x, q.y, 42); } if (u > 1) continue;
    row.put(x + u * 70, z, 100, (q) => { const size = 180 * q.size, a = Math.min(1, u * 9, (1 - u) * 9); p.plate('dolphin', { x: q.x, y: q.y, sx: 1, sy: 1 - (1 - Math.sin(u * 3.14)) * 0.25 }, { part: [u < 0.34 ? 0 : u < 0.7 ? 1 : 2, 4], size, fog: [haze, fog(z)[1] * 0.5], alpha: a }); p.ring(q.x, q.y, size * (0.3 + u * 0.5), 3, '#ffffff', 0.16 * (1 - u) * a); });
  }
  // The bridge comes nearer, and goes over the visitor's head.
  const bz = 10.4 - (s - 745) * 0.62; if (bz > 0.34) row.put(0, bz, 9999, (q) => {
    const a = soft(bz, 10.2, 0.8) * ease(746, 749, s), c = blend(rgb('#8a8a90'), haze, Math.min(0.8, bz / 12)), dark = blend(rgb('#5a5a68'), haze, Math.min(0.8, bz / 12)), h = 620, w = p.wide + 20, y = q.y - h * q.size, n = Math.ceil((w * bz) / 330) + 1;
    for (let i = -n; i <= n; i++) { const x = v.x + (i * 330 + 165 - v.aside) * q.size, t = 15 * q.size, f = 54 * q.size; if (Math.abs(x - 195) > w + f) continue; p.strip(`pier${i & 7}`, [x - f, y, ...c, a, x + f, y, ...dark, a, x - t, y + 74 * q.size, ...c, a, x + t, y + 74 * q.size, ...dark, a, x - t, q.y + 2, ...c, a, x + t, q.y + 2, ...dark, a]); }
    p.strip('deck', [195 - w, y - 26 * q.size, ...c, a, 195 + w, y - 26 * q.size, ...c, a, 195 - w, y + 8 * q.size, ...dark, a, 195 + w, y + 8 * q.size, ...dark, a]); p.line([[195 - w, y - 27 * q.size], [195 + w, y - 27 * q.size]], 2.4, '#fff2d0', 0.7 * a);
    if (bz > 1.6) for (let i = 0; i < 14; i++) { const x = 195 - w + wrap(hash(i, 30) * 2 * w + time * (i % 2 ? 26 : -22) * q.size, 2 * w), k = q.size; p.oval(x, y - 34 * k, (i % 3 ? 9 : 17) * k, 8 * k, rgb(['#c8483a', '#f0c050', '#3a6a9a', '#e8e0d0'][i % 4]!), a); } if (bz > 0.8) touchable('bridge', v.x, y, 60); });
  row.draw();
  for (let i = 0; i < 12; i++) { const u = time * 0.22 + hash(i, 9) * 6; bird(p, 195 + Math.sin(u) * (60 + hash(i, 10) * p.wide * 0.8) - look * 40, 230 + hash(i, 11) * 170 + Math.cos(u * 1.3) * 26, 7 + hash(i, 12) * 7, time * 5 + i * 1.7, '#fdfdf6', 0.9); }
}

const WEST = colours('#4a5a98', '#b08aa8', '#f4a880', '#ffd090', '#ffd090'), NIGHT = colours('#060c24', '#101a42', '#22285a', '#3a3468', '#3a3468');
/** Chhath, the evening: people come down the steps with their baskets and stand before the Sun, whose light is on their faces. Then it is night, and lamps burn under the cane. */
export function evening(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, night = ease(950, 956.5, s), low = ease(939, 952, s);
  const v: View = { x: 195 - look * 60, level: 396, high: 330, aside: mix(-50, 0, ease(939, 952, s)) + Math.sin(s * 0.4) * 16 };
  // Everybody by the water; the hands that hold the fruit; the lamps under the cane; and one who still stands there when the Sun is gone.
  p.near(...frame(s, [[939, 195, 422, 1], [944, 195, 430, 1.04], [948.4, 262, 560, 1.9], [951.6, 255, 550, 1.7], [955, 195, 480, 1.3], [958.6, 180, 480, 1.9], [961.4, 262, 560, 1.7], [965.6, 195, 470, 1.2]])); p.lit = night > 0.5 ? { x: 195, y: 520, colour: '#ffb460', much: 0.9 } : { x: -140, y: 520, colour: '#ffc878', much: 1 };
  p.sky(WEST.map((c, i) => blend(c, NIGHT[i]!, night)), [0.16, 0.3, 0.44]); starry(p, time, 330, night, look); clouds(p, 90, time, look, ['#ffc0a0', '#ffe4c0'], 0.24 * (1 - night));
  const haze = blend(rgb('#f4b890'), rgb('#2a2850'), night), dusk = (c: readonly Rgb[], much = 0.62) => c.map((x) => blend(x, rgb('#181638'), much * night));
  // Houses of the city behind the steps.
  const row0 = new Row(p, v); for (let i = -2; i <= 2; i++) row0.put(i * 1500 + 260, 5.6, 1100, (q) => { const k = 2.2 * q.size; p.plate(i ? 'roofs' : 'skyline', { x: q.x, y: v.level + 12, sx: k, sy: k }, { fog: [haze, 0.34 + night * 0.3] }); }); row0.draw();
  // The steps, from the highest to the water.
  const N = 9, zAt = (k: number) => 2 + k * 0.3, yAt = (k: number, z = zAt(k)) => v.level + v.high / z - (k * 26) / z, w = p.wide + 30, top = dusk(colours('#f0c090', '#e8b080', '#dca070')), face = dusk(colours('#c88a6c', '#b87860', '#a86a58'));
  for (let k = N - 1; k >= 0; k--) { const t = blend(top[k % 3]!, haze, k * 0.045), f = blend(face[k % 3]!, haze, k * 0.045), y0 = yAt(k + 1, zAt(k + 1)), y1 = v.level + v.high / zAt(k) - ((k + 1) * 26) / zAt(k), y2 = yAt(k); p.strip(`tread${k}`, [195 - w, Math.min(y0, y1) - 1, ...t, 1, 195 + w, Math.min(y0, y1) - 1, ...t, 1, 195 - w, y1, ...t, 1, 195 + w, y1, ...t, 1]); p.strip(`face${k}`, [195 - w, y1, ...f, 1, 195 + w, y1, ...f, 1, 195 - w, y2, ...f, 1, 195 + w, y2, ...f, 1]); }
  level(p, v, 'water', dusk(colours('#ffd8a0', '#e0a070', '#6a5068'), 0.7), undefined, undefined, { far: 2, near: 0.4 });
  waves(p, v, { gone: time * 0.05, time, n: 70, light: '#fff0c0', dark: '#5a3c50', alpha: 0.5, far: 1.4 });
  p.glow(-60 - look * 30, 700, 460, '#ffb050', 0.34 * (1 - night), 0.7, undefined, 0); road(p, 195 - look * 30, yAt(0), 330, time, '#ffe6a0', 0.75 * (1 - night), 40);
  const row = new Row(p, v), shade: readonly [Rgb, number] = [rgb('#241c40'), 0.42 * night];
  // They come down, each basket on somebody's head, and go in.
  for (let i = 0; i < 46; i++) {
    const k = i % N, x = (hash(i, 11) - 0.5) * 1900 * Math.max(1, p.wide / 260) + (k > 5 ? 60 : 0); if (night > 0.3 && k > 0 && k < 6 && Math.abs(x) < 120) continue;
    row.put(x, zAt(k) + 0.15 + hash(i, 12) * 0.1, 60, (q) => { p.plate('keepers', { x: q.x, y: q.y - (k + 1) * 26 * q.size + 3, sx: night > 0.5 && x < 0 ? 1 : -1, sy: 1 + Math.sin(time * 1.4 + i) * 0.008 }, { part: [[2, 3, 4, 1, 5, 0][i % 6]!, KEEPERS], size: 250 * q.size, fog: [blend(haze, shade[0], night), 0.06 + k * 0.03 + shade[1]] }); if (i % 6 === 2 && night < 0.5) touchable('baskets', q.x, q.y - (k * 26 + 190) * q.size, 30); });
  }
  // Those who fast stand in the water, one beside the other.
  for (let i = 0; i < 17; i++) { const z = 1.34 + (i % 3) * 0.2, x = (i - 8) * 122 + hash(i, 13) * 30, go = night * 300; row.put(x + Math.sign(x + 1) * go * (1 - Math.min(1, Math.abs(x) / 900)), z, 70, (q) => { const part = [0, 1, 5][i % 3]!, lift = answer('keepers') * 8 * Math.sin(time * 5 + i); p.over(q.y + 3); p.plate('keepers', { x: q.x, y: q.y + 62 * q.size + Math.sin(time * 1.2 + i) * 2 - lift, sx: -1, sy: 1 }, { part: [part, KEEPERS], size: 262 * q.size, fog: shade }); p.clip(); p.glow(q.x, q.y + 4, (56 + 6 * Math.sin(time * 2 + i)) * q.size, '#ffe8b8', 0.4, 0.14, undefined, 0); if (i % 3 === 0) { p.glow(q.x - 40 * q.size, q.y - 88 * q.size, 50 * q.size, '#ffc060', 0.4 + 0.3 * night, 1, undefined, 0); } if (Math.abs(x) < 260 && night < 0.6) touchable('keepers', q.x, q.y - 80 * q.size, 44 * q.size); }); }
  // The canopy of cane, and the lamps below it.
  const lit = ease(951, 955, s); if (lit > 0) for (const [i, x, k] of [[0, 0, 1], [1, -430, 2], [2, 400, 2], [3, -820, 3], [4, 800, 1], [5, -1250, 2], [6, 1260, 3]] as const) row.put(x, zAt(k) + 0.1, 130, (q) => { const g = (i ? 0.95 : 1.2) * q.size, y = q.y - (k + 1) * 26 * q.size + 4, glad = answer('kosi') * 0.25; p.glow(q.x, y - 40 * g, 230 * g, '#ffa040', (0.3 + glad) * lit, 0.8, undefined, 0); p.plate('cane', { x: q.x, y, sx: g, sy: g }, { alpha: lit }); for (let j = 0; j < 9; j++) { const u = (hash(j, i + 20) + time * (0.5 + hash(j, 21) * 0.4)) % 1; p.glow(q.x + (hash(j, 22) - 0.5) * 120 * g, y - (20 + u * 200) * g, 2.4, '#ffe0a0', (1 - u) * lit); } if (i < 3) touchable('kosi', q.x, y - 60 * g, 70 * g); });
  row.draw();
  // One of them, near by: she holds the fruit out to the Sun, and when he has gone down she stays and folds her hands.
  const stays = 1 - ease(964, 965.6, s), x = 300 - look * 90, y = 812; if (stays > 0) { const k = 1.5, tray = 1 - ease(953, 954.6, s), GIVES: Pose = { near: [48, -146], far: [52, -142], head: 0.02, open: 0.7 }; p.over(y - 130); role(p, 'faster', { x, y: y + 26, sx: -k, sy: k }, { bare: tray < 0.5, pose: play([[940, { near: [34, -112], far: [38, -110], head: 0.24 }], [945, { near: [34, -112], far: [38, -110], head: 0.24 }], [948, GIVES], [952, GIVES], [954.4, { near: [30, -110], far: [34, -108], head: 0.3 }], [956, PRAY], [958.6, { ...PRAY, head: 0.42 }], [961, { ...PRAY, head: -0.02 }]], s) }); p.clip(); for (const u of [0, 0.33, 0.66]) { const w = (u + time * 0.2) % 1; p.glow(x, y - 130, 70 + w * 170, '#ffe8b8', 0.4 * (1 - w), 0.13, undefined, 0); } touchable('keepers', x, y - 230, 60); }
  if (low > 0 && night > 0) for (let i = 0; i < 40; i++) { const x = 195 + (hash(i, 14) - 0.5) * p.wide * 2, y = yAt(0) + 8 + hash(i, 15) * 200; p.glow(x + Math.sin(time + i) * 4, y, 14, '#ffb050', night * 0.5 * Math.max(0, Math.sin(time * 1.3 + i)), 0.3, undefined, 0); }
}

const FIRST = colours('#141a48', '#4a4480', '#c87080', '#ffb070', '#ffb070'), RISEN = colours('#3a74b0', '#94b0cc', '#f8c890', '#ffdc94', '#ffdc94');
/** Chhath, the morning: everyone looks east, and the baskets go up to the rising Sun. Here the film rests for now. */
export function dawn(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, sun = ease(968.5, 982, s), near = ease(964, 984, s), lift = ease(969, 975, s);
  const v: View = { x: 195 - look * 60, level: 424, high: 300, aside: Math.sin(s * 0.35) * 26 };
  // They wait; the edge of the Sun; her arms, which are tired and still go up; and everybody.
  p.near(...frame(s, [[963, 195, 430, 1.02], [967.6, 165, 510, 1.34], [971, 160, 500, 1.6], [974.8, 165, 450, 1.56], [979, 195, 430, 1.1], [986, 195, 422, 1]])); void near; p.lit = { x: v.x + 60, y: v.level - 20, colour: '#ffc070', much: 0.4 + 0.6 * sun };
  p.sky(FIRST.map((c, i) => blend(c, RISEN[i]!, sun)), [0.2, 0.36, 0.5]); starry(p, time, 260, 1 - ease(963, 971, s), look); clouds(p, 130, time, look, ['#ff9a80', '#ffd0a0'], 0.3);
  const sx = v.x + 4, sy = v.level + 34 - 118 * sun; p.glow(sx, sy, 380, '#ffb050', 0.24 + 0.16 * sun, 1, undefined, 0); p.oval(sx, sy, 32, 32, blend(rgb('#ff7a3c'), rgb('#fffbe2'), sun), ease(0.02, 0.1, sun)); p.glow(sx, sy, 34, '#fffbe4', ease(0.3, 0.9, sun)); touchable('sun', sx, sy, 46);
  const grow = (a: readonly Rgb[], b: readonly Rgb[]) => a.map((c, i) => blend(c, b[i]!, sun)), haze = blend(rgb('#d87c70'), rgb('#ffe2a8'), sun);
  level(p, v, 'water', grow(colours('#f09a78', '#6a4a78', '#1e2048'), colours('#ffe2a0', '#c8a888', '#4a6a7c')), undefined, undefined, { near: 0.4 });
  p.marks('flow', { x: v.x, y: v.level, eye: v.high, half: 1700, gone: time * 0.1, far: 11, near: 0.5, dark: rgb('#3a3060'), light: rgb('#fff0c0'), alpha: 0.16 });
  waves(p, v, { gone: time * 0.06, time, n: 90, light: '#ffe8b0', dark: '#3a2c58', alpha: 0.5 }); horizon(p, v, blend(rgb('#ff9a70'), rgb('#fff0b8'), sun), blend(rgb('#5a3c60'), rgb('#b09878'), sun), 6);
  road(p, sx, v.level, 340, time, '#fff0b0', 0.8 * ease(0.05, 0.5, sun), 56);
  const row = new Row(p, v), dark = rgb('#3a1c3c'), n = Math.ceil(p.wide / 60) + 4;
  // Boats with people rest a little way out.
  for (let i = 0; i < 9; i++) { const z = 4 + hash(i, 5) * 4; row.put((i - 4) * 620 + hash(i, 6) * 200, z, 130, (q) => { const k = 1.3 * q.size; p.plate('boat', { x: q.x, y: q.y + Math.sin(time * 1.4 + i) * 2 * k, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: [haze, 0.3] }); }); }
  // Row behind row in the water, all with their backs to the visitor. The nearest stands a little to the side, so that the Sun is free.
  for (let r = 0; r < 4; r++) for (let i = -n; i <= n; i++) { const z = 3.5 - r * 0.62, x = (i + (r % 2) * 0.5) * 200 + hash(i + 20, r) * 46; if (Math.abs(x) < 70 * (1 + r * 0.25)) continue; row.put(x, z, 100, (q) => { woman(p, q.x, q.y, 0.92 * q.size, time, i * 2 + r, lift * (0.8 + 0.2 * hash(i + 30, r)) + answer('keepers') * 0.16, [haze, 0.24 - r * 0.05], [dark, 0.74 - 0.3 * sun]); if (r > 1 && Math.abs(i) < 3) touchable('keepers', q.x, q.y - 100 * q.size, 50 * q.size); }); }
  // The nearest one: two days without food or water. The tray goes up slowly, sinks a little, and goes on up.
  row.put(-96, 1.14, 140, (q) => {
    const k = 1.62 * q.size, shakes = Math.sin(time * 15) * ease(969.4, 971, s) * (1 - ease(977, 978.4, s)) * 1.1, LOW: Pose = { near: [38, -118], far: [42, -116], head: 0.3, curl: 0.12, open: 0.6 }, MID: Pose = { near: [44, -164 + shakes], far: [47, -161 - shakes], head: 0, lean: -0.02, open: 0.7, brow: -0.6 }, SAG: Pose = { near: [46, -152 + shakes], far: [49, -149 - shakes], head: 0.2, lean: 0.06, open: 0.7, brow: -1 }, HIGH: Pose = { near: [30, -214 + shakes], far: [32, -212 - shakes], head: -0.24, lean: -0.05, open: 0.7, brow: 0.4 };
    p.over(q.y + 3); role(p, 'faster', { x: q.x, y: q.y + 96 * k, sx: k, sy: k }, { fog: [dark, 0.3 * (1 - sun)], pose: play([[964, LOW], [969, LOW], [971, MID], [972, SAG], [972.8, SAG], [974.8, HIGH], [978, HIGH], [980, LOW], [982, { near: [32, -118], far: [36, -116], head: 0.06 }]], s) }); p.clip();
    for (const u of [0, 0.33, 0.66]) { const w = (u + time * 0.2) % 1; p.glow(q.x, q.y + 3, (60 + w * 170) * k * 0.7, '#ffe8b8', 0.4 * (1 - w), 0.14, undefined, 0); } touchable('soop', q.x + 30 * k, q.y - 90 * k, 60 * k);
  });
  row.draw();
  for (let i = 0; i < 46; i++) { const u = (hash(i, 15) + time * 0.05) % 1; p.glow(195 + (hash(i, 16) - 0.5) * p.wide * 2 + Math.sin(time * 0.5 + i) * 14, 690 - u * 470, 3 + hash(i, 17) * 3, '#ffe6a0', lift * 0.7 * Math.sin(u * 3.14)); }
  for (let i = 0; i < 15; i++) { const u = time * 0.2 + hash(i, 9) * 6; bird(p, 195 + Math.sin(u) * (70 + hash(i, 10) * p.wide * 0.8) - look * 40, 170 + hash(i, 11) * 170 + Math.cos(u * 1.3) * 26, 6 + hash(i, 12) * 7, time * 5 + i * 1.7, '#4a2c48', 0.8 * ease(969, 973, s)); }
}
/** She stands in the water to her waist; the ripples go out from her. */
function woman(p: Painter, x: number, y: number, k: number, time: number, i: number, lift: number, fog: readonly [Rgb, number], dark: readonly [Rgb, number]): void {
  const all: readonly [Rgb, number] = dark[1] > fog[1] ? dark : fog, at = { x, y: y + (1 - lift) * 26 * k + Math.sin(time * 1.3 + i) * 1.6 * k, sx: (i % 2 ? 1 : -1) * k, sy: k };
  p.glow(x, y - 300 * k, 110 * k, '#ffc868', 0.34 * lift, 1, undefined, 0); p.over(y + 3 * k); p.plate((['lifts', 'liftsRed', 'liftsGold'] as const)[Math.abs(i) % 3]!, at, { fog: all }); p.clip(); for (const u of [0, 0.5]) { const w = (u + time * 0.22 + i * 0.3) % 1; p.glow(x, y + 3 * k, (60 + w * 90) * k, '#ffe8b8', 0.3 * (1 - w), 0.16, undefined, 0); }
}
