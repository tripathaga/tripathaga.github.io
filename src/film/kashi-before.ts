import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { COURT } from './plates6.ts';
import { HOUSES } from './plates5.ts';
import { bird } from './jahnu.ts';
import { wrap } from './plain.ts';
import { colours, horizon, level, Row, type Seen, type View } from './prayag.ts';
import { actor, inPicture, KNEEL, play, PRAY, SIT, STAND, walks, type Pose } from './act.ts';
import { BYSTANDERS, KABIR, role, stage } from './cast.ts';
import { edge, frame } from './fore.ts';
import { touchable, type Moving } from './things.ts';

/** Where the three old stories of Kashi begin: (the king's is in harishchandra.ts) a boy sits at his loom, a poet stands before an emperor. `s` is the second of the whole film. */

/** Halls are seen through one arch after another, each further off, with more of them to both sides. */
export function arches(p: Painter, row: Row, name: 'bay' | 'arch', wide: number, big: number, haze: Rgb, least: number, each: (q: Seen, k: number, z: number) => void): void {
  for (const z of [6.6, 4.7, 3.3, 2.3]) for (let i = -4; i <= 4; i++) row.put(i * wide * big, z, wide * big, (q) => { const k = big * q.size; p.plate(name, { x: q.x, y: q.y, sx: k, sy: k }, { fog: [haze, Math.min(0.8, least + (z - 2.3) * 0.11)] }); each(q, k, z); });
}
const DAY = colours('#7ab0d0', '#b8d4d4', '#f4e0b4', '#ffe8b8', '#ffe8b8'), LAST = colours('#070b20', '#101a3c', '#1c2a50', '#2c3a60', '#2c3a60');
/** About five hundred years ago: a weaver's room. The boy sits at his loom, people laugh at him from the door, and then it is night. */
export function loom(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, night = ease(615.5, 621, s), x0 = 195 - look * 24, y0 = 654, K = 0.98;
  // The room; the threads and his hands; his face, with those who laugh behind him; the small lamp that goes by outside.
  p.near(...frame(s, [[606, 195, 422, 1], [608.4, 195, 440, 1.03], [611, 250, 560, 2], [613.6, 205, 540, 1.3], [616, 262, 545, 1.9], [618.4, 215, 520, 1.3], [622.6, 240, 530, 1.56]]));
  const day = { x: x0 - 10, y: 430, colour: '#fff0cc', much: 1 }, lamp = { x: x0 + 196, y: 540, colour: '#ffb868', much: 1 }; p.lit = night > 0.5 ? lamp : day;
  // Outside the wide door: the street, her water, and whoever stands there.
  p.sky(DAY.map((c, i) => blend(c, LAST[i]!, night)), [0.34, 0.48, 0.58]);
  const w = p.wide + 30, dim = (c: string, much = 0.72) => blend(rgb(c), rgb('#120f2a'), much * night), wy = 470;
  for (let i = 0; i < 30; i++) p.glow(x0 - 130 + hash(i, 1) * 260, 300 + hash(i, 2) * 160, 2 + hash(i, 3) * 1.6, '#eef2ff', night * (0.3 + 0.7 * Math.sin(time + i * 2) ** 2));
  p.strip('water', [195 - w, wy, ...dim('#e8dcb8'), 1, 195 + w, wy, ...dim('#e8dcb8'), 1, 195 - w, 560, ...dim('#5a98a0'), 1, 195 + w, 560, ...dim('#5a98a0'), 1]); p.strip('bank', [195 - w, 548, ...dim('#e8c090'), 1, 195 + w, 548, ...dim('#e8c090'), 1, 195 - w, 640, ...dim('#a87450'), 1, 195 + w, 640, ...dim('#a87450'), 1]);
  for (let i = 0; i < 24; i++) { const d = hash(i, 5); p.glow(x0 - 140 + wrap(hash(i, 6) * 280 + time * (4 + d * 6), 280), wy + 6 + d * 66, 10 + d * 16, night > 0.5 ? '#9ab4e8' : '#ffffff', 0.5 * Math.max(0, Math.sin(time * 1.5 + i * 2)), 0.14, undefined, 0); }
  // They come, have their laugh, and go.
  const come = ease(611.6, 613.4, s) * (1 - ease(616.4, 618.4, s)), laugh = ease(613, 614, s) * (1 - ease(616, 617, s)) + answer('mockers');
  if (come > 0) for (const [i, part, x] of [[0, 1, -112], [1, 5, -58], [2, 4, 58]] as const) {
    const side = x < 0 ? -1 : 1, px = x0 + x + side * (1 - come) * 190, shakes = Math.sin(time * 9 + i * 2) * laugh, k = 0.84, moves = come < 1;
    actor(p, { x: px, y: 602, sx: (moves && s > 616 ? side : side < 0 || !moves ? 1 : -1) * k, sy: k }, BYSTANDERS[part]!, moves ? walks(px * (side < 0 === s < 616 ? 1 : -1), 0.7) : i === 1 ? { near: [22, -98 + 2 * shakes], far: [18, -104], lean: 0.2 + 0.05 * shakes, curl: 0.14, head: -0.1, brow: 1 } : { near: [66, -150 + 3 * shakes], far: [14, -102], lean: -0.06 + 0.05 * shakes, head: -0.14 + 0.06 * shakes, open: 0.3, brow: 1 }, day, { time, fog: [rgb('#3a2030'), 0.18] });
    if (come > 0.6) touchable('mockers', px, 480, 44);
  }
  // At night one small lamp goes down to the water.
  const far = ease(617.6, 618.6, s), lx = x0 + mix(-96, 74, ease(617.6, 623, s)); if (far > 0) { const ly = 556 + Math.sin(s * 5) * 1.5; role(p, 'ramananda', { x: lx, y: ly, sx: 0.44, sy: 0.44 }, { alpha: far, fog: [rgb('#141430'), 0.3], light: { x: lx + 30, y: ly - 66, colour: '#ffb868' }, pose: walks(lx / 0.44, 0.7, { near: [58, -140], far: [14, -96], curl: 0.1 }) }); p.glow(lx + 28, ly - 62, 70, '#ffb050', 0.6 * far, 1, undefined, 0); p.glow(lx + 28, ly - 63, 6, '#fff2c0', far, 1.6); touchable('ramananda', lx, ly - 40, 46); }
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
  // He weaves. They laugh, and his hands sink. Then the lamp goes by, and he is up on his knees and reaches out after it.
  const pull = Math.sin(beat * 3.1416), WORKS: Pose = { ...SIT, near: [62 + 8 * pull, -60], far: [66 - 8 * pull, -72], lean: 0.1 + 0.03 * pull, head: 0.24, open: 0.2 }, HURT: Pose = { ...SIT, near: [34, -28], far: [38, -30], lean: 0.1, curl: 0.3, head: 0.6, brow: -1 }, LOOKS: Pose = { ...SIT, near: [44, -46], far: [46, -48], head: -0.1, brow: 0.4 }, AFTER: Pose = { ...KNEEL, near: [60, -142], far: [22, -124], lean: 0.16, head: -0.12, open: 1, brow: -0.5 }, ASKS: Pose = { ...KNEEL, near: [26, -128], far: [28, -128], head: -0.06, open: 0.2 };
  const sits = { x: at(140, 0)[0], y: y0 + 2, sx: -1.08, sy: 1.08 }; p.oval(sits.x, sits.y, 66, 8, rgb('#160a18'), 0.4);
  const jk = actor(p, sits, KABIR, play([[612.4, WORKS], [613.2, LOOKS], [614.2, LOOKS], [615.4, HURT], [618, HURT], [618.9, { ...LOOKS, head: -0.02 }], [620.2, AFTER], [621.6, AFTER], [622.4, ASKS]], s), p.lit, { time }), face = inPicture(sits, jk.head);
  // What he says to himself while he works.
  const love = Math.max(ease(612, 613.6, s) * (1 - ease(620, 622.5, s)) * 0.55, answer('kabir')); for (let i = 0; i < 4; i++) { const q = (i / 4 + time * 0.16) % 1; p.ring(...face, 12 + q * 110, 1.8, '#ffe2a0', love * (1 - q) * 0.7); }
  touchable('kabir', ...face, 50);
  edge(p, 'pots', { side: -1, size: 1, time, aside: -look * 110, colour: '#2a1418' });
}

const SKYBLUE = colours('#5a9cc8', '#9accd8', '#dcecdc', '#fff4d0', '#fff4d0');
/** About three hundred and fifty years ago: the white hall of the emperor, and the poet who speaks there. */
export function court(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, near = ease(656, 668, s);
  const v: View = { x: 195 - look * 60, level: mix(430, 446, near), high: mix(320, 258, near), aside: mix(60, 0, near) + Math.sin(s * 0.5) * 12 };
  p.near(...frame(s, [[656, 195, 440, 1], [658.6, 190, 470, 1.06], [661, 118, 520, 1.7], [664, 190, 510, 1.5], [666.4, 205, 500, 1.56], [669, 195, 470, 1.1]])); p.lit = { x: v.x, y: v.level - 130, colour: '#fff0c8', much: 1 };
  p.sky(SKYBLUE, [0.24, 0.42, 0.54]); p.glow(v.x, v.level - 60, 280, '#fff4d0', 0.45, 1, undefined, 0);
  for (let i = 0; i < 8; i++) bird(p, v.x + Math.cos(time * 0.35 + i) * (30 + i * 13), v.level - 120 + Math.sin(time * 0.4 + i * 2) * 20, 5, time * 6 + i, '#ffffff', 0.9);
  level(p, v, 'land', colours('#c8e0b0', '#7ab080', '#5a9a70'), undefined, undefined, { near: 5 }); horizon(p, v, rgb('#fff4d4'), rgb('#7aa890'), 16);
  level(p, v, 'ground', colours('#fff0d8', '#e8c8ac', '#a87c78'), undefined, undefined, { far: 7 });
  level(p, v, 'sand', colours('#e08a70', '#c0484a', '#7a2038'), () => -150, () => 150, { far: 7 }); for (const x of [-150, 150]) level(p, v, 'seam', colours('#ffe8b0', '#f0c060', '#c88a40'), () => x - 7, () => x + 7, { far: 7 });
  // A runnel of water through the floor of the hall.
  level(p, v, 'runnel', colours('#d0f0f0', '#6ac0cc', '#2a7a90'), () => -26, () => 26, { far: 7 }); for (let i = 0; i < 20; i++) { const z = 0.9 + wrap(hash(i, 1) * 5.6 - time * 0.3, 5.6); p.glow(v.x + ((hash(i, 2) - 0.5) * 40 - v.aside) / z, v.level + v.high / z, 24 / z + 2, '#ffffff', 0.7 * Math.max(0, Math.sin(time * 2 + i)), 0.16, undefined, 0); }
  const row = new Row(p, v), haze = rgb('#fff0d8');
  arches(p, row, 'arch', 300, 2.3, haze, 0.02, (q, k, z) => { if (z < 5) touchable('hall', q.x - 124 * k, q.y - 190 * k, 30 * k + 8); });
  row.put(0, 2.9, 200, (q) => { const k = 2.1 * q.size; p.glow(q.x, q.y - 130 * k, 220 * k, '#ffe08a', 0.4, 1, undefined, 0); p.oval(q.x, q.y + 4, 110 * k, 16 * k, rgb('#8a3040'), 0.8); p.plate('emperor', { x: q.x, y: q.y, sx: k, sy: k }); role(p, 'shahjahan', { x: q.x + 6 * k, y: q.y - 32 * k, sx: -0.64 * k, sy: 0.64 * k }, { pose: play([[656, { ...SIT, near: [34, -62], far: [24, -30], head: 0.06 }], [662.6, { ...SIT, near: [34, -62], far: [24, -30], head: 0.16 }], [664, { ...SIT, near: [56, -116], far: [24, -30], head: 0.1, lean: 0.08, open: 1 }], [667, { ...SIT, near: [56, -116], far: [24, -30], head: 0.1, lean: 0.08, open: 1 }], [668, { ...SIT, near: [34, -62], far: [24, -30], head: 0.1 }]], s) }); touchable('shahjahan', q.x, q.y - 120 * k, 70 * k); });
  const nod = ease(662, 664, s);
  for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1, z = 1.75 + (i >> 1) * 0.5; row.put(side * (214 + (i % 3) * 40 + (i >> 1) * 22), z, 70, (q) => { const bow = nod * Math.max(0, Math.sin(time * 1.6 + i)) * 4 * q.size; p.plate('courtiers', { x: q.x, y: q.y + bow, sx: side, sy: 1 - bow * 0.002 }, { part: [(i + (i >> 2)) % COURT, COURT], size: 218 * q.size, fog: [haze, 0.05 + z * 0.06] }); if (z < 2.5) touchable('courtiers', q.x, q.y - 120 * q.size, 50 * q.size); }); }
  // He speaks with his whole arm. When the emperor lifts a hand, he bows low.
  const roll = Math.sin(s * 1.9), SPEAKS: Pose = { near: [60, -150 + 16 * roll], far: [10, -98], lean: 0.02 + 0.04 * roll, head: -0.14, open: 0.9, foot: [18, -5], foot2: [-16, -5] }, LOW: Pose = { lean: 0.5, curl: 0.34, head: 0.2, hip: [-10, -100], near: [44, -122], far: [47, -122], open: 0.2 };
  stage(p, v, row, answer)('jagannatha', -104, 1.2, { k: 1.42, id: 'poet', pose: play([[656, STAND], [657.6, STAND], [658.6, SPEAKS], [663.4, SPEAKS], [664.2, PRAY], [665, LOW], [666.8, LOW], [668, { near: [26, -130], far: [28, -130], head: 0.1 }]], s), before: (at) => { p.glow(at.x, at.y - 130 * at.sy, 180 * at.sy, '#fff0c0', 0.28, 1, undefined, 0); } });
  row.draw();
  // His words go up through the hall as gold leaf.
  const sing = ease(658, 660, s); for (let i = 0; i < 44; i++) { const u = (i / 44 + time * 0.14) % 1, a = u * 7 + i, x = mix(152, v.x, u) + Math.sin(a) * (20 + 60 * u), y = mix(430, 250, u) - Math.sin(u * 3.14) * 50 + Math.cos(a * 1.3) * 14; p.glow(x, y, 8 - u * 3, i % 4 ? '#ffd870' : '#ffffff', sing * Math.sin(u * 3.14) * 0.95); }
  edge(p, 'backs', { side: 1, size: 1, time, aside: -look * 110 + 240 * (1 - ease(657, 658.4, s)) + 240 * ease(663, 664.4, s), colour: '#3c1420' });
}

const EVENING = colours('#2a2a60', '#6a4a80', '#c8688a', '#f0a080', '#f0a080'), DIMMED = colours('#121840', '#2c2a5c', '#5a3c6c', '#90587a', '#90587a');
/** A lane in Kashi. The two walk through it, people turn away, and one door after another is shut. */
export function lane(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, dark = ease(669, 681, s), gone = (Math.min(s, 677) - 668 + (s > 677 ? 1 - Math.exp(-(s - 677)) : 0)) * 46, x0 = 195 - look * 20, base = 604;
  p.near(...frame(s, [[668, 195, 430, 1], [671, 205, 480, 1.1], [674.2, 232, 530, 1.7], [676.8, 190, 560, 1.34], [679.4, 196, 530, 1.9], [681.4, 195, 500, 1.3]])); p.lit = { x: 250, y: 440, colour: '#ffc890', much: 1 - 0.3 * dark };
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
  for (let i = 0; i < 9; i++) { const x = 195 + 250 + i * 128 + hash(i, 5) * 40 - gone * 1.02; if (Math.abs(x - 195) > w + 60) continue; const turn = ease(128, 84, x - 195), back = mix(-1, 1, turn), y = base + 10 + (i % 2) * 8; p.plate('talkers', { x: x + turn * 14, y, sx: Math.abs(back) < 0.4 ? 0.4 * Math.sign(back || 1) : back, sy: 1 }, { part: [[0, 2, 1, 4, 3, 5][i % 6]!, 6], size: 250, fog: [cool('#2c1c3c'), 0.2 + 0.3 * turn] }); if (x > 30 && x < 360) touchable('pandits', x, y - 130, 44); }
  // He holds her by the hand. He greets a man at a door, who turns away; his hand sinks. When the lane is empty he turns round to her.
  const k = 1.3, y = 676, call = answer('pair'), halt = ease(677.4, 678.4, s), turned = mix(1, -1, ease(678, 678.8, s)), step = gone / k, hx = x0 + 34, wx = x0 - 52 - 4 * halt;
  p.oval(hx, y, 50, 8, rgb('#140a20'), 0.42); p.oval(wx, y, 50, 8, rgb('#140a20'), 0.42); p.glow(x0, y - 140, 230, '#ffe0b0', 0.3 + 0.3 * call, 1, undefined, 0);
  const GREETS: Pose = { near: [62, -138], head: -0.06, open: 1, brow: 0.4 }, SINKS: Pose = { near: [22, -88], head: 0.44, curl: 0.16, brow: -1 }, BOTH: Pose = { near: [34, -116], far: [30, -112], head: 0.18 };
  const his = play([[668, { near: [18, -92], head: 0 }], [672, { near: [18, -92], head: 0 }], [673, GREETS], [674.6, GREETS], [675.6, SINKS], [678, SINKS], [679, BOTH]], s), hers = play([[668, { far: [18, -92], head: 0.06 }], [674.4, { far: [18, -92], head: 0.06 }], [675.8, { far: [18, -94], head: 0.44, curl: 0.16, brow: -1 }], [679, { far: [32, -114], head: 0.34, brow: -0.6 }], [680.4, { far: [32, -114], head: -0.1, brow: 0 }]], s), held = (hx + wx) / 2;
  role(p, 'lavangi', { x: wx, y, sx: k * 0.96, sy: k * 0.96 }, { pose: { ...walks(step, 0.7 * (1 - halt) + 0.001, hers), near: [(held - wx) / k, -102 - 12 * ease(678.4, 679, s)] } });
  role(p, 'jagannatha', { x: hx, y, sx: k * (Math.abs(turned) < 0.36 ? 0.36 : turned), sy: k }, { look: { gold: false }, pose: { ...walks(step, 0.8 * (1 - halt) + 0.001, his), ...(s < 678.3 ? { far: [(held - hx) / k, -100] } : {}) } });
  touchable('poet', hx, y - 150, 46); touchable('lavangi', wx, y - 130, 42);
  for (let i = 0; i < 7; i++) { const u = (i / 7 + time * 0.35) % 1; p.glow(x0 - 20 - u * 70 + i * 5, y - u * 12, 14 + u * 22, '#ffd8b0', 0.2 * (1 - u) * (1 - halt), 0.5, undefined, 0); }
}
