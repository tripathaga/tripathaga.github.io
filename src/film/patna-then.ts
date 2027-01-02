import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { TREES } from './plates2.ts';
import { LABOUR, MONKS, STORE } from './plates7.ts';
import { bird } from './jahnu.ts';
import { arches } from './kashi-before.ts';
import { clouds, road, starry } from './patna.ts';
import { wrap } from './plain.ts';
import { colours, horizon, level, Row, soft, waves, type Seen, type View } from './prayag.ts';
import { actor, KNEEL, LAID, play, PRAY, walks, type Pose } from './act.ts';
import { role, stage } from './cast.ts';
import { edge as fore, frame } from './fore.ts';
import { touchable, type Moving } from './things.ts';

/** Three old stories of Patna: the Buddha crosses her, Ashoka sends his daughter and the tree down her, and opium goes the same way. `s` is the second of the whole film. */
type Fog = readonly [Rgb, number];
const under = (p: Painter, q: Seen, k: number, alpha = 1): void => { p.oval(q.x, q.y, 44 * k, 8 * k, rgb('#20101c'), 0.4 * alpha); };
const monkAt = (p: Painter, q: Seen, i: number, k: number, time: number, fog: Fog, alpha = 1): void => { under(p, q, k * 0.8, alpha); p.plate('monks', { x: q.x, y: q.y, sx: 1, sy: 1 + Math.sin(time * 1.2 + i) * 0.005 }, { part: [i % MONKS, MONKS], size: 262 * k, fog, alpha }); touchable('monks', q.x, q.y - 110 * k, 44 * k); };

const LOW = colours('#48609c', '#a890b0', '#f0a880', '#ffd498', '#ffd498'), LATE = colours('#0a1030', '#1c2250', '#4a3c68', '#8a5868', '#8a5868');
/** He comes on foot along her bank, old, with those who go with him, to a village. In the rest house a lamp has been lit for him. */
export function village(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, night = ease(773, 781, s), walk = (s - 764) * 0.05, gone = -walk;
  const v: View = { x: 195 - look * 60, level: 408, high: 300, aside: Math.sin(s * 0.4) * 22 };
  // The road by her; the old man and his slow step; the lamp; his face beside it.
  p.near(...frame(s, [[765, 195, 422, 1], [768, 175, 470, 1.1], [771, 165, 505, 1.5], [774.4, 262, 520, 1.7], [777.4, 222, 480, 1.9], [782, 200, 450, 1.1]])); p.lit = s < 776 ? { x: v.x - 96, y: 380, colour: '#ffc080', much: 1 } : { x: v.x + 86, y: 520, colour: '#ffbc68', much: 1 }; p.sky(LOW.map((c, i) => blend(c, LATE[i]!, night)), [0.2, 0.36, 0.48]); starry(p, time, 320, night, look);
  const sx = v.x - 96, sy = v.level - 40 + 70 * night; p.glow(sx, sy, 300, '#ffb060', 0.36 * (1 - night * 0.7), 1, undefined, 0); p.glow(sx, sy, 28, '#fff2c8', 1 - night); clouds(p, 110, time, look, ['#ffc4a4', '#ffe8cc'], 0.26 * (1 - 0.7 * night));
  const haze = blend(rgb('#f6c094'), rgb('#3a3058'), night), dusk = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#1a1838'), 0.55 * night)), fog = (z: number): Fog => [haze, Math.min(0.8, 0.02 + z / 12 + night * 0.16)];
  level(p, v, 'water', dusk(colours('#ffe0b0', '#a89ca0', '#4c6478')), undefined, undefined, { near: 0.4 }); horizon(p, v, blend(rgb('#ffe0b0'), rgb('#6a4860'), night), blend(rgb('#a88c80'), rgb('#2c2444'), night), 8); waves(p, v, { gone: -gone, time, n: 50, light: '#fff0cc', dark: '#50506c', alpha: 0.5 });
  const edge = (z: number) => -230 + Math.sin((z + gone) * 0.9) * 44 + Math.sin((z + gone) * 2.4) * 14 + Math.max(0, z - 3) * 20;
  level(p, v, 'land', dusk(colours('#dcc890', '#a89060', '#5a4c34')), edge, undefined, { near: 0.4 }); level(p, v, 'path', dusk(colours('#f4cc98', '#d8a070', '#8a5c44')), (z) => -110 + Math.sin((z + gone) * 2.1) * 14, (z) => 122 + Math.sin((z + gone) * 1.7 + 1) * 16, { near: 0.4 }); for (const side of [-1, 1]) level(p, v, 'verge', dusk(colours('#f4cc98', '#d8a070', '#8a5c44')), (z) => (side < 0 ? -110 + Math.sin((z + gone) * 2.1) * 14 : 122 + Math.sin((z + gone) * 1.7 + 1) * 16), (z) => (side < 0 ? -110 + Math.sin((z + gone) * 2.1) * 14 : 122 + Math.sin((z + gone) * 1.7 + 1) * 16) + side * 60, { near: 0.4, fade: [1, 0] });
  p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 900, gone, far: 9, near: 0.5, dark: rgb('#5a3a2c'), light: rgb('#ffe2b0'), alpha: 0.24 });
  const row = new Row(p, v);
  for (let i = 0; i < 14; i++) { const z = 1 + wrap(i * 0.85 - gone, 11.9), side = i % 3 === 0 ? -1 : 1; if (side < 0) continue; row.put(430 + hash(i, 2) * 560, z, 240, (q) => { p.plate('broad', { x: q.x, y: q.y, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [i % TREES, TREES], size: (400 + hash(i, 4) * 130) * q.size, fog: fog(z), alpha: soft(z, 12.4, 1) }); }); }
  for (let i = 0; i < 9; i++) { const z = 1.5 + wrap(i * 1.2 - gone, 10.8), x = 300 + (i % 3) * 230; row.put(x, z, 130, (q) => { const k = 1.45 * q.size, glad = answer('village') * 0.3; p.plate('cottage', { x: q.x, y: q.y, sx: k, sy: k }, { fog: fog(z), alpha: soft(z, 11.8, 1.3) }); p.glow(q.x, q.y - 26 * k, 90 * k, '#ffb050', (0.14 + 0.4 * night + glad) * soft(z, 11.8, 1.3), 0.8, undefined, 0); if (z < 5) touchable('village', q.x, q.y - 60 * k, 70 * k); }); }
  for (let i = 0; i < 8; i++) { const z = 1 + wrap(i * 1.4 - gone, 11); row.put(edge(z) + 8, z, 50, (q) => { const k = 1.2 * q.size; p.plate('reeds', { x: q.x, y: q.y + 6 * k, sx: k * (1 + Math.sin(time * 1.3 + i) * 0.03), sy: k }, { fog: fog(z), alpha: soft(z, 11.4, 0.9) }); }); }
  // He comes slowly from the west, a little bent, and the others go at his pace. He stops where a woman has lit the lamp for him, and she bows down.
  const put = stage(p, v, row, answer), bx = mix(-330, -8, ease(765, 775.4, s) * 0.5 + 0.5 * Math.min(1, Math.max(0, (s - 765) / 10.4))), goes = s < 775.3, TIRED: Pose = { curl: 0.16, lean: 0.06, head: 0.14, near: [30, -112], far: [20, -100] };
  for (const [i, dx, z] of [[0, -112, 1.56], [1, -196, 1.5], [2, -268, 1.66], [3, -60, 1.84], [0, -350, 1.56]] as const) put('xuanzang', bx + dx, z, { k: 1.34, look: { cloth: ['#b8641c', '#a04c1c', '#c88030', '#944424'][i]!, over: ['#b8641c', '#a04c1c', '#c88030', '#944424'][i]! }, fog: [haze, 0.1 + 0.12 * night], id: 'monks', pose: goes ? walks(bx + dx, 0.6, { near: [26, -112], head: 0.16 }) : { near: [24, -112], far: [26, -110], head: 0.16 } });
  put('buddha', bx, 1.42, { k: 1.4, id: 'buddha', pose: goes ? walks(bx, 0.5, TIRED) : play([[775.3, TIRED], [777, { near: [24, -110], far: [20, -102], head: 0.1 }], [778.6, { near: [46, -146], far: [20, -102], head: 0.14, open: 0.9 }], [782.4, { near: [46, -146], far: [20, -102], head: 0.14, open: 0.9 }]], s), before: (at) => { p.glow(at.x, at.y - 150 * at.sy, 210 * at.sy, '#ffdc90', 0.3, 1, undefined, 0); } });
  const LIGHTS: Pose = { near: [34, -148], far: [20, -120], head: -0.06, open: 0.3 }, DOWN: Pose = { ...KNEEL, near: [40, -62], far: [44, -60], lean: 0.5, curl: 0.4, head: 0.3, open: 0.4 };
  put('lamplit', 196, 1.38, { k: 1.26, left: true, bare: true, id: 'village', pose: play([[766, { near: [24, -110], far: [26, -108] }], [772.6, { near: [24, -110], far: [26, -108] }], [774, LIGHTS], [775.4, LIGHTS], [776.2, PRAY], [777.4, DOWN], [781, DOWN]], s) });
  // The oil lamp that the people of the village set up for him.
  const lamp = ease(774.5, 777, s); if (lamp > 0) row.put(122, 1.36, 50, (q) => { const k = q.size; p.line([[q.x, q.y], [q.x, q.y - 120 * k]], 6 * k, '#6a4430', lamp); p.oval(q.x, q.y, 22 * k, 6 * k, rgb('#4a2c24'), lamp); p.oval(q.x, q.y - 122 * k, 20 * k, 7 * k, rgb('#b06a3c'), lamp); const f = 1 + 0.1 * Math.sin(time * 9); p.glow(q.x, q.y - 134 * k, 190 * k, '#ffae50', (0.5 + answer('lamp') * 0.3) * lamp, 1, undefined, 0); p.glow(q.x, q.y - 138 * k, 17 * k * f, '#fff0b0', lamp, 1.7); touchable('lamp', q.x, q.y - 130 * k, 40); });
  row.draw();
  fore(p, 'reeds', { side: -1, size: 1, time, aside: -look * 110, colour: '#2a1c24' });
  for (let i = 0; i < 10; i++) bird(p, 90 + i * 24 - look * 30 + Math.sin(time * 0.2) * 40, 210 + Math.abs(i - 5) * 9 + Math.sin(time + i) * 4, 7, time * 6 + i, '#4a3a58', 0.7 * (1 - night));
}

const MORN = colours('#5a90c0', '#a8c8d4', '#f4dcb0', '#fff0c4', '#fff0c4'), GOLDEN = colours('#4a5a98', '#b898b0', '#ffc888', '#ffe8a8', '#ffe8a8');
/** Ministers of the king of Magadha build a fort of wood here. He looks at it and sees what will come: over the raw posts stands a city of light. */
export function builders(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, sees = ease(786, 791.5, s), near = ease(781, 797, s);
  const v: View = { x: 195 - look * 60, level: 416, high: 300, aside: mix(-70, 40, near) + Math.sin(s * 0.5) * 8 };
  // Those who dig and hammer; his hand; and the city that is not there yet.
  p.near(...frame(s, [[781, 195, 422, 1.02], [783.6, 110, 500, 1.6], [786.6, 130, 500, 1.56], [789, 215, 470, 1.8], [791.4, 215, 440, 1.5], [794, 200, 340, 1.05], [797.5, 195, 400, 1.15]])); p.lit = { x: 250, y: 300, colour: '#ffe8b8', much: 1 }; p.sky(MORN.map((c, i) => blend(c, GOLDEN[i]!, sees)), [0.2, 0.36, 0.48]); clouds(p, 100, time, look, ['#ffe8d0', '#ffffff']);
  const haze = rgb('#f4dcb4');
  // What is not there yet: three rows of towers, one over the other, as thin as light.
  const shine = Math.min(1, sees + answer('city') * 0.3), pulse = 0.85 + 0.15 * Math.sin(time * 1.4); p.glow(v.x, v.level - 130, 420, '#ffe090', 0.4 * shine, 0.8, undefined, 0);
  for (const [r, z] of [[0, 9], [1, 7], [2, 5.4]] as const) for (let i = -7; i <= 7; i++) { const q = { x: v.x + ((i + (r % 2) * 0.5) * 620 - v.aside) / z, y: v.level + 6 }, k = (3.4 - r * 0.1 + hash(i + 9, r) * 1.1) / z * ease(0, 0.9, Math.min(1, Math.max(0, shine * 1.5 - hash(i + 9, r + 5) * 0.5))); if (k > 0.02) p.plate('tower', { x: q.x, y: q.y - (2 - r) * 24, sx: k, sy: k }, { fog: [rgb('#fff0b8'), 0.7 - r * 0.07], alpha: shine * pulse * (0.5 + r * 0.14) }); } if (shine > 0.4) touchable('city', v.x, v.level - 150, 90);
  level(p, v, 'ground', colours('#ecd8a4', '#c8a06c', '#6e4c38'), undefined, undefined, { near: 0.4 }); horizon(p, v, rgb('#fff0c8'), undefined); p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 1200, gone: 1.3, far: 9, near: 0.5, dark: rgb('#5a3828'), light: rgb('#ffe6b4'), alpha: 0.28 });
  const row = new Row(p, v), fog = (z: number): Fog => [haze, Math.min(0.6, z / 11)];
  // Post after post goes up.
  for (let i = -6; i <= 6; i++) { const up = ease(780 + (i + 6) * 0.9, 783.4 + (i + 6) * 0.9, s) * 0.84 + 0.16; row.put(i * 430, 3.5, 260, (q) => { const k = 1.42 * q.size; p.plate('stakes', { x: q.x, y: q.y + 2, sx: k, sy: k * up }, { fog: fog(3.2) }); if (Math.abs(i) < 2) touchable('posts', q.x, q.y - 70 * k, 60 * k); }); }
  for (let i = 0; i < 24; i++) { const z = 2.1 + hash(i, 1) * 1.2, x = (hash(i, 2) - 0.5) * 2300, moves = i % 3 === 0 ? wrap(time * 24 * (i % 2 ? 1 : -1) + x, 2300) - 1150 : x; row.put(moves, z, 60, (q) => { const part = [0, 1, 5, 2, 4][i % 5]!, hit = part === 1 ? Math.abs(Math.sin(time * 3 + i)) * 0.03 : 0; p.plate('labour', { x: q.x, y: q.y - (i % 3 === 0 ? Math.abs(Math.sin(time * 4 + i)) * 4 * q.size : 0), sx: i % 2 ? 1 : -1, sy: 1 - hit }, { part: [part, LABOUR], size: 232 * q.size, fog: fog(z) }); if (i % 4 === 0) touchable('builders', q.x, q.y - 90 * q.size, 40 * q.size); }); }
  for (const [i, x, z] of [[1, -190, 1.6], [3, -262, 1.74], [0, -330, 1.6], [2, 330, 1.9]] as const) row.put(x, z, 60, (q) => { monkAt(p, q, i, 1.14 * q.size, time, [haze, 0.05]); });
  // He looks at the raw posts, lifts his hand over them, and lets it sink again.
  const SHOWS: Pose = { near: [68, -164], far: [18, -100], head: -0.1, lean: -0.02, open: 0.8 };
  stage(p, v, row, answer)('buddha', -56, 1.36, { k: 1.36, id: 'buddha', pose: play([[781, { near: [26, -110], far: [22, -104], head: 0.06 }], [786.6, { near: [26, -110], far: [22, -104], head: 0.02 }], [788.4, SHOWS], [792.6, SHOWS], [794.4, { near: [26, -112], far: [22, -104], head: 0.34, curl: 0.1 }]], s), before: (at) => { p.glow(at.x, at.y - 150 * at.sy, 210 * at.sy, '#ffdc90', 0.3 + 0.2 * sees, 1, undefined, 0); } });
  for (const [part, x, z] of [[1, 236, 1.5], [2, -520, 1.3]] as const) row.put(x, z, 70, (q) => { p.plate('labour', { x: q.x, y: q.y, sx: -1, sy: 1 }, { part: [part, LABOUR], size: 300 * q.size }); });
  row.draw();
  for (let i = 0; i < 26; i++) { const u = (hash(i, 7) + time * 0.09) % 1; p.glow(195 + (hash(i, 8) - 0.5) * p.wide * 2, v.level + 20 - u * 260, 4, '#fff0b0', shine * Math.sin(u * 3.14)); }
}

const RAIN = colours('#3c6888', '#88a8b4', '#dcd4b8', '#f4e4b8', '#f4e4b8'), CLEAR = colours('#4a80b4', '#a8c4cc', '#ffdca4', '#fff0c0', '#fff0c0');
/** She is brimful. People look for boats, for logs, and tie rafts of basketwork. As quickly as a strong man stretches out his arm, he stands on the other side. */
export function crosses(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, over = ease(809.5, 817.5, s), gone = over * 6.1, calm = ease(808, 820, s), leaves = ease(808.6, 810.4, s);
  const v: View = { x: 195 - look * 60, level: mix(384, 410, over), high: mix(286, 340, Math.sin(over * 3.14)), aside: mix(-70, 0, ease(797, 808, s)) + Math.sin(s * 0.36) * 24 };
  // The full river; hands that tie a raft; one arm stretched out; the far bank; he looks back; and they are still tying.
  p.near(...frame(s, [[796.5, 195, 422, 1], [800, 120, 540, 1.7], [803, 130, 545, 1.6], [805.4, 218, 450, 1.9], [808.2, 200, 470, 1.3], [812, 195, 440, 1.06], [815.6, 200, 490, 1.9], [820, 200, 480, 2], [823.6, 130, 610, 1.6], [826.6, 150, 600, 1.4], [830.1, 195, 440, 1.1]])); p.lit = { x: 255, y: 300, colour: '#ffe8b8', much: 1 }; p.sky(RAIN.map((c, i) => blend(c, CLEAR[i]!, calm)), [0.2, 0.36, 0.49]); clouds(p, 90, time, look, ['#e8e4d8', '#ffffff'], 0.36); p.glow(v.x + 70, 300, 330, '#ffe4a8', 0.34 * calm, 1, undefined, 0);
  const haze = blend(rgb('#dcd8bc'), rgb('#ffe6b4'), calm), fog = (z: number): Fog => [haze, Math.min(0.72, z / 11)], far = 7.9 - gone, mine = 1.95 - gone;
  level(p, v, 'water', colours('#e8d8b0', '#a89a78', '#50604e'), undefined, undefined, { near: 0.4 }); for (const k of [0, 1]) p.marks('flow', { x: v.x + k * 30, y: v.level, eye: v.high, half: 1700, gone: gone + time * 0.05 * k, far: 11, near: 0.5, dark: rgb('#5a5a40'), light: rgb('#fff8dc'), alpha: 0.2 });
  waves(p, v, { gone, time: time * 2, n: 120, light: '#fff8dc', dark: '#5a6450', alpha: 0.6 }); horizon(p, v, rgb('#fff0cc'), blend(rgb('#90a088'), rgb('#a0a478'), calm), 9);
  if (far > 0.5) level(p, v, 'beyond', colours('#dcd4a0', '#a8a468', '#5c6438'), undefined, undefined, { near: far + 0.001 }); if (far > 0.5) level(p, v, 'lip', colours('#fff4d4', '#f4e0b0', '#e0c088'), undefined, undefined, { near: far, far: far + 0.22, alpha: 0.6 });
  const row = new Row(p, v);
  for (let i = 0; i < 18; i++) { const z = far + 0.7 + hash(i, 1) * 3; if (z > 0.9) row.put((i - 8.5) * 300 + hash(i, 2) * 120 + (Math.abs(i - 8.5) < 1 ? 340 : 0), z, 260, (q) => { p.plate('broad', { x: q.x, y: q.y, sx: i % 2 ? 1 : -1, sy: 1 + Math.sin(time + i) * 0.008 }, { part: [i % TREES, TREES], size: (400 + hash(i, 3) * 160) * q.size, fog: fog(z), alpha: soft(z, 99, 0.9) }); }); }
  // On the water: boats, and rafts that are not finished.
  const raft = (x: number, z: number, i: number) => { if (z > 0.9 && z < far - 0.15) row.put(x, z, 90, (q) => { const k = q.size, a = time * 1.6 + i, y = q.y + Math.sin(a) * 4 * k; p.oval(q.x, y, 74 * k, 15 * k, rgb('#5c3c28'), soft(z, 99, 0.95)); p.oval(q.x, y - 4 * k, 70 * k, 12 * k, rgb('#d8a860'), soft(z, 99, 0.95)); for (let j = -3; j <= 3; j++) p.line([[q.x + j * 18 * k, y - 14 * k], [q.x + j * 20 * k, y + 5 * k]], 1.6 * k + 0.4, '#7a5030', 0.8 * soft(z, 99, 0.95)); p.plate('labour', { x: q.x + 6 * k, y: y - 4 * k, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [[4, 5, 1][i % 3]!, LABOUR], size: 160 * k, fog: fog(z), alpha: soft(z, 99, 0.95) }); touchable('rafts', q.x, y - 30 * k, 60 * k); }); };
  for (let i = 0; i < 9; i++) raft((i - 4) * 260 + Math.sin(time * 0.1 + i) * 60 + (i === 4 ? 130 : 0), 2.9 + i * 0.47 % 2.6 - gone * 0.98 + (i % 3) * 1.1, i);
  for (let i = 0; i < 6; i++) { const z = 3 + i * 0.62 - gone; if (z > 1 && z < far - 0.1) row.put((i % 2 ? 1 : -1) * (190 + i * 90) + Math.sin(time * 0.2 + i) * 50, z, 130, (q) => { const k = 1.25 * q.size; p.plate('boat', { x: q.x, y: q.y + Math.sin(time * 1.5 + i) * 4 * k, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: fog(z), alpha: soft(z, 99, 1.05) }); touchable('boats', q.x, q.y - 20 * k, 50 * k + 10); }); }
  row.draw();
  // The near bank, which the eye soon leaves behind.
  if (mine > 0.42) { level(p, v, 'foam', colours('#fff8e0', '#fff8e0', '#fff0d0'), undefined, undefined, { far: mine * 1.05, alpha: 0.6 }); level(p, v, 'here', colours('#d8c08a', '#b08c58', '#6a4c34'), undefined, undefined, { far: mine + Math.sin(time * 0.9) * 0.02 }); }
  const front = new Row(p, v), a = (z: number) => soft(z, 99, 0.6);
  for (const [i, x, z, part] of [[0, -250, 1.72, 0], [1, 270, 1.66, 3], [2, -330, 1.44, 3], [3, 350, 1.4, 5], [4, 180, 1.8, 4], [5, -480, 1.7, 2], [6, 520, 1.72, 1], [7, -640, 1.5, 0], [8, 700, 1.5, 5], [9, 860, 1.66, 3], [10, -880, 1.66, 4]] as const) { const z1 = z - gone; if (z1 > 0.55) front.put(x + (part === 0 ? Math.sin(time * 0.5) * 30 : 0), z1, 60, (q) => { p.plate('labour', { x: q.x, y: q.y, sx: x > 0 ? -1 : 1, sy: 1 + Math.sin(time * 2 + i) * 0.01 }, { part: [part, LABOUR], size: 232 * q.size, fog: [haze, 0.06], alpha: a(z1) }); touchable('rafts', q.x, q.y - 70 * q.size, 50 * q.size); }); }
  // First they stand here. Then, in one breath, they stand there.
  const group = (z0: number, alpha: number, there: boolean) => {
    if (alpha <= 0 || z0 < 0.6) return; for (const [i, x, d] of [[0, -150, 0.24], [1, -226, 0.3], [2, 210, 0.5], [3, -300, 0.52]] as const) front.put(x, z0 + d, 60, (q) => { monkAt(p, q, i, 1.14 * q.size, time, [haze, 0.05], alpha); });
    if (alpha <= 0.5) { front.put(0, z0, 90, (q) => { p.glow(q.x, q.y - 130 * q.size, 220 * q.size, '#fff0c0', alpha, 1, undefined, 0); }); return; }
    // Here he stretches out one arm. There he turns round to those on their rafts, and his hand points to nothing but them.
    const CALM: Pose = { near: [26, -110], far: [22, -104], head: 0.06 }, ARM: Pose = { near: [70, -150], far: [22, -104], head: -0.04, open: 1 }, SPEAKS: Pose = { near: [48, -128], far: [20, -102], head: 0.26, curl: 0.08, open: 0.9 }, turn = there ? mix(1, -1, ease(812.4, 814, s)) : 1;
    stage(p, v, front, answer)('buddha', 0, z0, { k: 1.38, id: 'buddha', face: turn, pose: there ? play([[811, ARM], [812.4, CALM], [815.4, { ...CALM, head: 0.22 }], [816.6, SPEAKS], [821.8, SPEAKS], [823.4, { ...CALM, head: 0.28 }]], s) : play([[797, CALM], [804.2, CALM], [805.6, ARM], [810, ARM]], s), before: (at) => { p.glow(at.x, at.y - 150 * at.sy, 210 * at.sy, '#ffdc90', 0.34, 1, undefined, 0); } });
  };
  group(1.3 - gone, 1 - leaves, false); group(7.9 - gone - 0.12 + 0.2, leaves * ease(7.5, 6.9, Math.max(0.6, far)), true);
  // In front, on the water, the same people are still at their knots.
  const ties = ease(812, 814, s); if (ties > 0) for (const [x, z, i] of [[-108, 1.12, 0], [250, 1.3, 1], [-420, 1.2, 1]] as const) front.put(x - 300 * (1 - ties) * Math.sign(-x), z, 120, (q) => { const k = 1.3 * q.size, y = q.y + Math.sin(time * 1.5 + i) * 3; p.oval(q.x, y, 104 * k, 17 * k, rgb('#4c3020')); p.oval(q.x, y - 5 * k, 100 * k, 13 * k, rgb('#c89850')); for (let j = -5; j <= 5; j++) p.line([[q.x + j * 17 * k, y - 17 * k], [q.x + j * 19 * k, y + 6 * k]], 1.8 * k + 0.4, '#6a4428', 0.9); p.plate('labour', { x: q.x - 22 * k, y: y - 5 * k, sx: 1, sy: 1 }, { part: [i ? 1 : 3, LABOUR], size: 250 * k }); touchable('rafts', q.x, y - 40 * k, 60 * k); });
  front.draw();
  const flash = Math.sin(Math.min(1, Math.max(0, (s - 808.2) / 3)) * 3.1416); if (flash > 0) for (let i = 0; i < 40; i++) { const u = (i / 40 + (s - 808.2) * 0.3) % 1, x = v.x + (hash(i, 9) - 0.5) * 90 * (1 - u * 0.7), y = mix(600, v.level - 20, u); p.glow(x, y, 14 * (1 - u * 0.7), '#fff2c0', flash * 0.9); }
}

const SMOKE = colours('#2a1a30', '#6a2c38', '#c85a3c', '#f09a50', '#f09a50'), PEACE = colours('#4a74ac', '#a8b8c8', '#f8d4a0', '#ffe8b0', '#ffe8b0');
/** The same village, now the greatest city of the land, with its wall of timber. The smoke of his war still lies over the king. */
export function remorse(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, peace = ease(837, 844.5, s), near = ease(829, 845, s);
  const v: View = { x: 195 - look * 60, level: 424, high: 290, aside: mix(220, -40, near) };
  // The smoke over the city; the king; his hand before his eyes; and his face when it is over.
  p.near(...frame(s, [[829, 195, 422, 1], [831.6, 195, 440, 1.04], [834.4, 250, 545, 1.5], [836.6, 212, 480, 1.9], [840.6, 222, 550, 1.66], [845.5, 205, 490, 1.2]])); p.lit = { x: v.x - 30, y: v.level - 80, colour: peace > 0.5 ? '#ffe0a0' : '#ff9858', much: 1 }; p.sky(SMOKE.map((c, i) => blend(c, PEACE[i]!, peace)), [0.2, 0.36, 0.5]); p.glow(v.x - 30, v.level - 90, 330, '#ffb060', 0.36, 1, undefined, 0);
  for (let i = 0; i < 9; i++) p.glow(195 - p.wide - 100 + wrap(hash(i, 1) * 1400 + time * 9, p.wide * 2 + 240), 110 + i * 32, 190, '#2c1420', 0.4 * (1 - peace), 0.3, undefined, 0);
  const haze = blend(rgb('#d8705a'), rgb('#ffe0b0'), peace), fog = (z: number): Fog => [haze, Math.min(0.66, z / 11)];
  for (let i = -9; i <= 9; i++) { const z = 7, k = (2.6 + hash(i + 9, 1)) / z; p.plate('tower', { x: v.x + (i * 520 - v.aside) / z, y: v.level + 8, sx: k, sy: k }, { fog: [haze, 0.66] }); }
  level(p, v, 'ground', colours('#ecc08c', '#c08a60', '#6e4438'), undefined, undefined, { near: 3.5 }); horizon(p, v, haze, undefined);
  const row = new Row(p, v);
  for (let i = -9; i <= 9; i++) row.put(i * 470, 3.9, 260, (q) => { const k = 1.56 * q.size; p.plate('stakes', { x: q.x, y: q.y, sx: k, sy: k }, { fog: fog(3.4) }); if (i % 2) return; p.plate('tower', { x: q.x + 235 * q.size, y: q.y + 3, sx: k * 1.25, sy: k * 1.25 }, { fog: fog(3) }); p.glow(q.x + 235 * q.size, q.y - 30 * k, 60 * k, '#ffb050', 0.4, 1, undefined, 0); touchable('towers', q.x + 235 * q.size, q.y - 240 * k, 60 * k); });
  for (let i = 0; i < 10; i++) row.put((i - 5) * 330 + wrap(time * 14, 330), 3.6, 50, (q) => { p.plate('labour', { x: q.x, y: q.y, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [[5, 4, 0][i % 3]!, LABOUR], size: 210 * q.size, fog: fog(3.6) }); }); row.draw();
  // Her water stands close under the wall, and the city stands in it once more.
  level(p, v, 'water', colours('#f0b080', '#a8766c', '#3c4460').map((c, i) => blend(c, colours('#ffe0ac', '#a8b0a8', '#3c6474')[i]!, peace)), undefined, undefined, { far: 3.4, near: 0.4 });
  waves(p, v, { gone: time * 0.05, time, n: 80, light: '#ffeec4', dark: '#4a3c54', alpha: 0.55, far: 2.8 }); road(p, v.x - 30, v.level + 84, 240, time, '#ffdc98', 0.6);
  for (let i = 0; i < 4; i++) { const r = new Row(p, v); r.put((i - 1.5) * 520 + Math.sin(time * 0.1 + i) * 90, 2.5 + (i % 2) * 0.5, 130, (q) => { const k = 1.2 * q.size; p.plate('boat', { x: q.x, y: q.y + Math.sin(time * 1.5 + i) * 3 * k, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: [haze, 0.24] }); touchable('boats', q.x, q.y - 20 * k, 50 * k + 10); }); r.draw(); }
  // He stands on his terrace.
  const y0 = v.level + v.high / 1.42 - 18, w = p.wide + 30; p.strip('terrace', [195 - w, y0, ...rgb('#e0a878'), 1, 195 + w, y0, ...rgb('#e0a878'), 1, 195 - w, 940, ...rgb('#5a3038'), 1, 195 + w, 940, ...rgb('#5a3038'), 1]); p.line([[195 - w, y0], [195 + w, y0]], 4, '#ffe0a8', 0.9);
  const front = new Row(p, { ...v, aside: v.aside * 0.3 }); for (const x of [-620, -420, 420, 620, -820, 820, 1020, -1020]) front.put(x, 1.4, 60, (q) => { p.plate('store', { x: q.x, y: q.y, sx: x > 0 ? -1 : 1, sy: 1 }, { part: [2, STORE], size: 250 * q.size, fog: [haze, 0.1] }); });
  // What he cannot stop seeing lies there before him, made of smoke: one who is dead, and one who bends over him.
  const ghosts = ease(831, 833.2, s) * (1 - ease(839.6, 842.4, s)); if (ghosts > 0) front.put(150, 1.4, 200, (q) => { const k = 1.3 * q.size, o = { time, alpha: ghosts * 0.8, fog: [rgb('#3c101c'), 0.8] as const }, dim = { ...p.lit, much: 0.45 }; p.glow(q.x + 10, q.y - 40 * k, 190 * k, '#1c0812', 0.5 * ghosts, 0.5, undefined, 0); actor(p, { x: q.x - 46 * k, y: q.y - 8 * k, sx: k, sy: k }, { dress: 'sari', style: 'veil', over: '#5c2030', cloth: '#4c1828' }, { ...KNEEL, near: [46, -44], far: [60, -40], lean: 0.56 + 0.03 * Math.sin(time * 1.7), curl: 0.44, head: 0.4, brow: -1 }, dim, o); actor(p, { x: q.x + 30 * k, y: q.y + 6 * k, sx: k * 0.96, sy: k * 0.96 }, { dress: 'dhoti', top: 'bare', cloth: '#4c2820' }, { ...LAID, near: [-34, -2], far: [-60, -3] }, dim, o); for (let i = 0; i < 7; i++) { const u = (i / 7 + time * 0.13) % 1; p.glow(q.x + (hash(i, 31) - 0.4) * 190 * k + Math.sin(u * 5 + i) * 14, q.y - u * 210 * k, (30 + u * 50) * k, '#2c0c18', ghosts * 0.4 * (1 - u), 0.4, undefined, 0); } });
  // He sees it, and covers his eyes, and goes down. When the smoke has gone he lifts his head.
  const COVERS: Pose = { near: [18, -184], far: [14, -110], head: 0.44, curl: 0.3, lean: 0.08, brow: -1, open: 0.8 }, SINKS: Pose = { ...KNEEL, near: [24, -124], far: [34, -58], lean: 0.24, curl: 0.5, head: 0.5, brow: -1, open: 0.8 }, shake = Math.sin(time * 7) * ease(836, 838, s) * (1 - ease(841, 842.6, s));
  stage(p, { ...v, aside: v.aside * 0.3 }, front, answer)('ashoka', 0, 1.26, { k: 1.38, id: 'ashoka', pose: play([[829, { head: -0.06 }], [833.6, { head: -0.06 }], [834.6, { near: [36, -128], far: [-20, -96], head: -0.06, lean: -0.08, open: 1, brow: -1 }], [835.8, COVERS], [837.4, COVERS], [838.8, { ...SINKS, curl: 0.5 + shake * 0.014 }], [841.4, { ...SINKS, curl: 0.5 + shake * 0.014 }], [843, { ...KNEEL, near: [38, -92], far: [42, -90], head: -0.14, open: 1, brow: -0.4 }], [845.6, { ...KNEEL, near: [26, -128], far: [28, -128], head: -0.1 }]], s), before: (at) => { p.glow(at.x, at.y - 130 * at.sy, 200 * at.sy, '#ffe0a0', 0.14 + 0.2 * peace, 1, undefined, 0); } }); front.draw();
  for (let i = 0; i < 40; i++) { const u = (hash(i, 5) + time * (0.06 + hash(i, 6) * 0.06)) % 1; p.glow(195 + (hash(i, 7) - 0.5) * p.wide * 2 + Math.sin(u * 8 + i) * 18, 690 - u * 560, 2.6, '#ff9a50', (1 - peace) * 0.9 * Math.sin(u * 3.14)); }
}

const SOFT = colours('#5a7cae', '#b4bccc', '#f8d8b0', '#ffecc4', '#ffecc4');
/** His daughter has left the palace to live as a nun. Her brother calls her to an island far over the sea, and she asks to go. */
export function daughter(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, near = ease(844, 860, s);
  const v: View = { x: 195 - look * 60, level: 436, high: 280, aside: mix(60, 0, near) + Math.sin(s * 0.5) * 12 }; p.near(...frame(s, [[844, 195, 440, 1], [848, 200, 480, 1.2], [851, 250, 480, 1.9], [854, 150, 490, 1.8], [856.6, 195, 500, 1.5], [859, 215, 500, 1.56], [861, 205, 480, 1.3]])); p.lit = { x: v.x, y: v.level - 60, colour: '#fff0c8', much: 1 };
  p.sky(SOFT, [0.2, 0.38, 0.52]); p.glow(v.x, v.level - 50, 320, '#fff0c0', 0.4, 1, undefined, 0);
  level(p, v, 'her', colours('#ffe8bc', '#a8c0bc', '#5a8a8c'), undefined, undefined, { near: 5 }); horizon(p, v, rgb('#fff0cc'), rgb('#b0b89c'), 7); road(p, v.x, v.level, 30, time, '#ffffff', 0.7, 20);
  // Her water lies behind the hall, and a small sail goes by on it.
  for (const i of [0, 1]) { const x = v.x - 200 + wrap(time * 5 + i * 190, 400); p.plate('ship', { x, y: v.level + 24, sx: 0.085, sy: 0.085 }, { fog: [rgb('#ffe8c0'), 0.3] }); }
  level(p, v, 'floor', colours('#eab890', '#b87a5c', '#5e3038'), undefined, undefined, { far: 7 }); level(p, v, 'rug', colours('#d88a50', '#b85a3a', '#6e2a30'), () => -130, () => 130, { far: 7 });
  const row = new Row(p, v), haze = rgb('#f8d4a4'); arches(p, row, 'bay', 264, 2.5, haze, 0.04, (q, k) => { p.glow(q.x, q.y - 276 * k, 90 * k, '#ffc060', 0.5, 1, undefined, 0); p.glow(q.x, q.y - 280 * k, 9 * k, '#fff4c8', 1, 1.7); });
  for (const [i, x, z] of [[1, 232, 1.9], [3, -260, 2], [0, 320, 2.3]] as const) row.put(x, z, 60, (q) => { monkAt(p, q, i, 1.16 * q.size, time, [haze, 0.16]); });
  // He cannot hold her. He reaches out, then he is down on his knees before his own child. She goes, and his hand stays in the air.
  const put = stage(p, v, row, answer), off = ease(858.4, 861.4, s), nx = 92 + 120 * off, away = mix(-1, 1, ease(858, 858.7, s)), HOLDS: Pose = { near: [62, -136], far: [20, -138], lean: 0.1, head: 0.06, open: 1, brow: -1 }, PLEADS: Pose = { ...KNEEL, near: [56, -112], far: [52, -106], lean: 0.12, head: -0.3, open: 1, brow: -1 }, AIR: Pose = { ...KNEEL, near: [64, -118], far: [20, -62], lean: 0.2, head: -0.1, open: 1, brow: -1 };
  put('ashoka', -92, 1.24, { k: 1.34, id: 'ashoka', pose: play([[844, { near: [20, -92], head: 0.06 }], [850.6, { near: [20, -92], head: 0.1 }], [852, HOLDS], [854, HOLDS], [855.4, PLEADS], [858, PLEADS], [859, AIR], [860.4, AIR], [861.4, { ...KNEEL, near: [22, -60], head: 0.4, curl: 0.2, brow: -1 }]], s) });
  const LETTER: Pose = { near: [40, -128], far: [44, -126], head: 0.28, open: 0.2 }, STEADY: Pose = { near: [18, -140], far: [20, -100], head: 0.2, brow: -0.6 }, MUST: Pose = { near: [46, -116], far: [20, -102], head: 0.3, open: 0.8, brow: -0.8 };
  put('nun', nx, 1.24, { k: 1.28, id: 'sanghamitta', face: away, pose: off > 0.02 ? walks(nx, 0.6, { near: [24, -134], far: [26, -132], head: 0.4, curl: 0.16, brow: -1 }) : play([[844, PRAY], [846.6, PRAY], [847.6, LETTER], [851, LETTER], [852.4, STEADY], [856, STEADY], [857, MUST], [858, MUST], [858.5, { near: [24, -134], far: [26, -132], head: 0.4, brow: -1 }]], s), before: (at) => { p.glow(at.x, at.y - 130 * at.sy, 180 * at.sy, '#ffe8c0', 0.26, 1, undefined, 0); }, after: (at) => { if (s > 847 && s < 852.4) { const e = ease(847, 847.8, s) * (1 - ease(851.4, 852.2, s)), x = at.x + 46 * at.sx, y = at.y - 134 * at.sy, c = rgb('#ead8a8'); p.strip('leaf', [x - 18 * at.sy, y - 5 * at.sy, ...c, e, x + 18 * at.sy, y - 9 * at.sy, ...c, e, x - 17 * at.sy, y + 4 * at.sy, ...c, e, x + 19 * at.sy, y, ...c, e]); } } });
  row.draw();
  for (let i = 0; i < 20; i++) { const u = (hash(i, 7) + time * 0.07) % 1; p.glow(195 + (hash(i, 8) - 0.5) * p.wide * 1.6, 640 - u * 400, 3, '#ffe8b0', 0.6 * Math.sin(u * 3.14)); }
}

const WOOD = colours('#3c6a7c', '#88a890', '#f0dca0', '#ffeeb8', '#ffeeb8');
/** The great tree. He draws a line around its bough, and the branch parts by itself and comes down into the vase of gold. */
export function branch(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, drawn = ease(862.5, 865, s), falls = ease(865.2, 870, s), near = ease(860, 872, s);
  const v: View = { x: 195 - look * 60, level: 430, high: 290, aside: mix(-60, 20, near) }; p.near(...frame(s, [[860, 195, 410, 1], [862.6, 190, 330, 1.3], [865, 190, 320, 1.7], [869, 205, 500, 1.6], [873, 210, 480, 1.2]])); p.lit = { x: v.x + 20, y: 300, colour: '#fff0b0', much: 1 };
  p.sky(WOOD, [0.2, 0.38, 0.52]); p.glow(v.x, 260, 380, '#fff0b0', 0.4, 1, undefined, 0); horizon(p, v, rgb('#fff0c0'), rgb('#88a080'), 14);
  level(p, v, 'grass', colours('#d8dca0', '#98a060', '#465230'), undefined, undefined, { near: 0.4 }); p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 1100, gone: 1.3, far: 8, near: 0.5, dark: rgb('#3a4a28'), light: rgb('#fff4b8'), alpha: 0.24 });
  const row = new Row(p, v), haze = rgb('#f0e8b8');
  for (let i = 0; i < 18; i++) row.put((i - 8.5) * 480, 5 + hash(i, 1) * 2, 260, (q) => { p.plate('broad', { x: q.x, y: q.y, sx: 1, sy: 1 }, { part: [i % TREES, TREES], size: 480 * q.size, fog: [haze, 0.55] }); });
  row.put(0, 2.3, 600, (q) => { const k = 1.72 * q.size; p.oval(q.x, q.y, 300 * k, 24 * k, rgb('#26331f'), 0.4); p.plate('bodhi', { x: q.x, y: q.y, sx: k * (1 + Math.sin(time * 0.7) * 0.003), sy: k }, { fog: [haze, 0.06] }); touchable('tree', q.x - 90 * k, q.y - 380 * k, 110 * k); });
  for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1; row.put(side * (190 + (i >> 1) * 140), 2.1 + (i % 3) * 0.22, 60, (q) => { monkAt(p, q, i, 1.1 * q.size, time, [haze, 0.12]); }); }
  const put = stage(p, v, row, answer), TRACE: Pose = { near: [40, -222], far: [20, -110], lean: 0.02, head: -0.4, open: 0.1 }, UNDER: Pose = { near: [58, -152], far: [54, -146], head: -0.2, open: 1 };
  put('ashoka', -104, 1.3, { k: 1.3, id: 'ashoka', pose: play([[860, { head: -0.2 }], [861.6, { head: -0.3 }], [862.8, TRACE], [865, { ...TRACE, near: [48, -218] }], [866, { ...UNDER, near: [54, -184], far: [50, -178], head: -0.34 }], [869, UNDER], [870, { near: [56, -126], far: [54, -120], head: 0.1, open: 1 }], [871.4, PRAY]], s) });
  put('nun', 140, 1.34, { k: 1.24, left: true, id: 'sanghamitta', pose: play([[860, PRAY], [862, { ...PRAY, head: -0.3 }], [866, { ...PRAY, head: -0.3 }], [870, { ...PRAY, head: 0.3 }]], s) });
  // The vase stands between them, and the branch hangs over it.
  row.put(16, 1.22, 60, (q) => {
    const k = 0.92 * q.size, y = q.y - 50 * k, high = mix(-368, 0, falls), turn = (1 - falls) * falls * 60; p.strip('stand', [q.x - 50 * k, y - 4, ...rgb('#e8c088'), 1, q.x + 50 * k, y - 4, ...rgb('#e8c088'), 1, q.x - 58 * k, q.y + 4, ...rgb('#7a4c3c'), 1, q.x + 58 * k, q.y + 4, ...rgb('#7a4c3c'), 1]);
    const bx = q.x + turn * Math.sin(falls * 9) * 0.5, by = y + high * k; p.glow(q.x, y - 90 * k + high * k * 0.9, 200 * k, '#fff0a0', 0.34 + 0.2 * Math.sin(falls * 3.14) + answer('branch') * 0.2, 1, undefined, 0);
    p.plate('branch', { x: bx, y: by + 8 * k, sx: k, sy: k }, { alpha: ease(861, 863.5, s) }); p.ring(bx, by - 76 * k, 17 * k * (0.5 + drawn * 0.5), 3, '#ff6a3a', drawn * (1 - ease(867, 869, s))); p.plate('vase', { x: q.x, y, sx: k, sy: k }); touchable('branch', bx, by - 150 * k, 60 * k);
  });
  row.draw();
  for (let i = 0; i < 24; i++) { const u = (hash(i, 5) + time * 0.06) % 1, x = 195 + (hash(i, 6) - 0.5) * p.wide * 2 + Math.sin(u * 9 + i) * 24; p.oval(x, 190 + u * 480, 4 + 2 * Math.sin(time * 2 + i), 3, rgb(i % 2 ? '#c8d870' : '#78a858'), 0.8 * Math.sin(u * 3.14)); }
}

const NOON = colours('#4a90c4', '#98c8d8', '#f4ecc8', '#fff4cc', '#fff4cc');
/** A ship goes down Ganga with the tree and his daughter on it. */
export function ship(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, gone = (s - 870) * 0.5 + time * 0.01, v: View = { x: 195 - look * 60, level: 430, high: 290, aside: mix(-110, 60, ease(872, 888, s)) }, near = ease(872, 886, s);
  p.near(...frame(s, [[872, 190, 470, 1.5], [875, 195, 450, 1.06], [879.6, 245, 470, 2], [883, 240, 470, 1.9], [886.6, 195, 440, 1.04]])); p.lit = { x: v.x + 110, y: 270, colour: '#fff0c8', much: 1 }; p.sky(NOON, [0.2, 0.38, 0.52]); clouds(p, 110, time, look, ['#ffffff', '#fff0dc'], 0.36); p.glow(v.x + 110, 250, 300, '#fff0c0', 0.3, 1, undefined, 0);
  level(p, v, 'water', colours('#f0e4bc', '#98bcae', '#2c6a70'), undefined, undefined, { near: 0.4 }); waves(p, v, { gone: 0, time: time * 2.4, n: 110, light: '#fffbe4', dark: '#386c6c', alpha: 0.6 }); horizon(p, v, rgb('#fff4d4'), rgb('#98a884'), 10); road(p, v.x + 110, v.level, 250, time, '#fffbe0', 0.6);
  // The bank goes by.
  level(p, v, 'bank', colours('#e0d4a0', '#c8b070', '#a89050'), undefined, undefined, { far: 9, near: 5.4 }); const row = new Row(p, v), haze = rgb('#f4ecc8'), span = 7800;
  for (let i = 0; i < 20; i++) row.put(wrap(i * (span / 20) - gone * 420, span) - span / 2, 5.6 + (i % 3) * 0.5, 320, (q) => { if (i % 5 === 2) { const k = 1.9 * q.size; p.plate('cottage', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [haze, 0.4] }); } else p.plate('broad', { x: q.x, y: q.y, sx: 1, sy: 1 }, { part: [i % TREES, TREES], size: (620 + hash(i, 2) * 260) * q.size, fog: [haze, 0.42] }); });
  for (let i = 0; i < 4; i++) row.put(wrap(i * 900 - gone * 200, 3600) - 1800, 3.4 + (i % 2) * 0.4, 130, (q) => { const k = 1.3 * q.size; p.plate('boat', { x: q.x, y: q.y + Math.sin(time * 1.5 + i) * 3 * k, sx: k, sy: k }, { fog: [haze, 0.26] }); });
  row.put(mix(-170, 10, near), mix(2.5, 1.66, near), 300, (q) => {
    const k = 1.08 * q.size, y = q.y + Math.sin(time * 1.1) * 5 * k, tilt = Math.sin(time * 0.9) * 2;
    p.glow(q.x + 60 * k, y - 130 * k, 210 * k, '#fff0a0', 0.34 + answer('branch') * 0.2, 1, undefined, 0); p.plate('ship', { x: q.x, y, sx: k, sy: k });
    p.plate('vase', { x: q.x + 78 * k, y: y - 46 * k + tilt, sx: k * 0.56, sy: k * 0.56 }); p.plate('branch', { x: q.x + 78 * k, y: y - 46 * k + tilt, sx: k * 0.56 * (1 + Math.sin(time * 1.7) * 0.02), sy: k * 0.56 }); role(p, 'nun', { x: q.x + 128 * k, y: y - 46 * k + tilt, sx: -k * 0.56, sy: k * 0.56 }, { pose: play([[872, PRAY], [878.6, PRAY], [880, { near: [50, -150], far: [20, -110], head: 0.06, open: 0.8 }], [884, { near: [50, -150], far: [20, -110], head: 0.06, open: 0.8 }]], s) });
    for (const [i, x] of [[0, 20], [2, 0]] as const) p.plate('monks', { x: q.x + (x - 10) * k, y: y - 44 * k + tilt, sx: 1, sy: 1 }, { part: [i, MONKS], size: 128 * k, fog: [haze, 0.05] });
    touchable('ship', q.x - 70 * k, y - 210 * k, 90 * k); touchable('branch', q.x + 74 * k, y - 120 * k, 48 * k); touchable('sanghamitta', q.x + 142 * k, y - 100 * k, 34 * k);
    for (let i = 0; i < 16; i++) { const u = (i / 16 + time * 0.3) % 1; p.glow(q.x + (230 - u * 560) * k, q.y + 24 * k + Math.sin(i * 5) * 6, (16 + u * 26) * k, '#ffffff', 0.5 * (1 - u), 0.3, undefined, 0); }
  });
  row.draw(); for (let i = 0; i < 12; i++) bird(p, v.x + Math.cos(time * 0.3 + i) * (70 + i * 12), 250 + Math.sin(time * 0.5 + i * 2) * 40, 7, time * 5 + i, '#fdfdf6', 0.9);
}

const SEA = colours('#3c5c98', '#a08cac', '#f4a478', '#ffd494', '#ffd494'), AFTER = colours('#1c2654', '#5a4a7c', '#e08068', '#ffbc78', '#ffbc78');
/** At the sea he goes into the water to his neck with the tree on his hands, gives it over, and looks after the ship until it is small. */
export function parts(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, late = ease(889, 901, s), given = ease(890.6, 892.2, s), sails = ease(892.5, 902.5, s);
  const v: View = { x: 195 - look * 60, level: 424, high: 300, aside: Math.sin(s * 0.5) * 12 }, near = ease(886, 892, s); void near; p.near(...frame(s, [[886, 195, 440, 1.04], [889, 190, 520, 1.7], [891.4, 200, 500, 1.4], [894, 205, 470, 1.24], [897, 186, 530, 2.1], [901.1, 195, 440, 1.1]])); p.lit = { x: v.x + 62, y: v.level - 30, colour: '#ffc070', much: 1 };
  p.sky(SEA.map((c, i) => blend(c, AFTER[i]!, late)), [0.2, 0.36, 0.5]); const sx = v.x + 62, sy = v.level - mix(74, 16, late); p.glow(sx, sy, 330, '#ffb060', 0.36, 1, undefined, 0); p.glow(sx, sy, 32, '#fff4d0', 1); clouds(p, 110, time, look, ['#ffb8a0', '#ffe0c0']);
  const haze = blend(rgb('#ffcfa0'), rgb('#f09a78'), late); level(p, v, 'sea', colours('#ffd8a4', '#8a94a8', '#2a4a70').map((c, i) => blend(c, colours('#ffb880', '#6a5c84', '#1e2a54')[i]!, late)), undefined, undefined, { near: 0.4 });
  waves(p, v, { gone: 0, time: time * 1.3, n: 120, light: '#fff0cc', dark: '#3c4468', alpha: 0.6 }); horizon(p, v, haze); road(p, sx, v.level, 330, time, '#ffecb0', 0.75);
  const z = mix(3.1, 15, sails), k = 1.15 / z, q = { x: v.x + mix(64, 30, sails), y: v.level + v.high / z - 10 + Math.sin(time * 1.1) * 3 * k };
  p.glow(q.x + 50 * k, q.y - 120 * k, 230 * k, '#fff0a0', 0.4 * given, 1, undefined, 0); p.plate('ship', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [haze, 0.12 + sails * 0.4] }); p.plate('vase', { x: q.x + 78 * k, y: q.y - 46 * k, sx: k * 0.56, sy: k * 0.56 }, { alpha: given }); p.plate('branch', { x: q.x + 78 * k, y: q.y - 46 * k, sx: k * 0.56, sy: k * 0.56 }, { alpha: given }); role(p, 'nun', { x: q.x - 40 * k, y: q.y - 46 * k, sx: -k * 0.56, sy: k * 0.56 }, { fog: [haze, sails * 0.4], pose: s < 892.4 ? { near: [58, -128], far: [54, -122], lean: 0.2, head: 0.3, open: 0.9 } : { ...PRAY, head: 0.34 } }); touchable('ship', q.x, q.y - 120 * k, Math.max(44, 110 * k));
  // The tree goes from his hands to the ship as light.
  const pass = Math.sin(given * 3.14); if (pass > 0) for (let i = 0; i < 30; i++) { const u = (hash(i, 6) + time * 0.5) % 1; p.glow(mix(180, q.x + 78 * k, u), mix(450, q.y - 90 * k, u) - Math.sin(u * 3.14) * 40, 9, '#fff2b0', pass * Math.sin(u * 3.14)); }
  const x = 176 - look * 90, y = 664 + Math.sin(time * 0.9) * 5, neck = 4 + 2 * Math.sin(time * 1.2);
  p.glow(x, y - 130, 200, '#ffe0a0', 0.2, 1, undefined, 0); p.over(y - 70 + neck); const sobs = Math.sin(time * 6.4) * ease(893.4, 894.4, s) * (1 - ease(898.6, 899.6, s)), LIFTS: Pose = { near: [36, -206], far: [26, -208], head: -0.16, lean: -0.02, open: 1 }, GIVES: Pose = { near: [62, -176], far: [58, -172], head: -0.12, lean: 0.14, open: 1 }, GONE: Pose = { near: [66, -160], far: [30, -120], head: -0.1, lean: 0.12, open: 1, brow: -1 }, WEEPS: Pose = { near: [25, -150], far: [27, -150], head: 0.5, curl: 0.26 + sobs * 0.02, lean: 0.06, open: 0.1, brow: -1 };
  const at = { x: x - 20, y: y + 96, sx: 1.3, sy: 1.3 }, j = role(p, 'ashoka', at, { pose: play([[886, LIFTS], [890.4, LIFTS], [891.4, GIVES], [892.2, GIVES], [892.9, GONE], [893.6, GONE], [894.8, WEEPS], [898.4, WEEPS], [900, { ...WEEPS, head: -0.06, curl: 0.1 }]], s) }); if (given < 1) { const up = { x: at.x + ((j.near[0] + j.far[0]) / 2) * at.sx, y: at.y + (j.near[1] - 2) * at.sy, sx: 0.7, sy: 0.7 }; p.plate('vase', up, { alpha: 1 - given }); p.plate('branch', up, { alpha: 1 - given }); } p.clip(); touchable('ashoka', x, y - 100, 70);
  // The water closes over his shoulders.
  for (let i = 0; i < 9; i++) p.glow(x + (i - 4) * 15, y - 70 + neck + Math.sin(time * 1.6 + i) * 2, 22, i % 2 ? '#ffe6c0' : '#8a90b0', 0.6, 0.24, undefined, 0);
  for (let i = 0; i < 3; i++) { const u = (i / 3 + time * 0.16) % 1; p.glow(x, y - 72 + u * 20, 90 + u * 170, '#ffe8c0', 0.34 * (1 - u), 0.12, undefined, 0); }
  const sad = answer('ashoka'); for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.4, d = 110 + (i % 3) * 36; if (sad > 0) p.glow(x + Math.cos(a) * d, y - 50 + Math.abs(Math.sin(a)) * 30, 16 * sad, '#ffb0c0', sad); }
}

/** The store of the East India Company at Patna: bay after bay of shelves, and on them nothing but opium. */
export function godown(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, gone = (s - 900) * 0.42 + time * 0.004, v: View = { x: 195 - look * 60, level: mix(390, 424, ease(900, 912, s)), high: mix(380, 250, ease(900, 914, s)), aside: Math.sin(s * 0.34) * 50 };
  p.sky(colours('#120a14', '#2a1820', '#5a3428', '#a8683c', '#a8683c'), [0.14, 0.32, 0.48]); const haze = rgb('#8a5232'), fog = (z: number): Fog => [haze, Math.min(0.78, z / 11)];
  p.glow(v.x, v.level - 20, 200, '#ffcf80', 0.5, 1.3, undefined, 0);
  level(p, v, 'floor', colours('#b87848', '#7a4834', '#34202a'), undefined, undefined, { near: 0.4 }); p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 900, gone, far: 9, near: 0.5, dark: rgb('#1c1018'), light: rgb('#ffc080'), alpha: 0.2 });
  const row = new Row(p, v);
  // The racks to both sides, and light that falls in between them.
  for (let i = 0; i < 22; i++) { const z = 0.7 + wrap(i * 0.56 - gone, 12.3); for (const side of [-1, 1]) for (const out of [0, 1, 2]) row.put(side * (400 + out * 440), z + out * 0.01, 240, (q) => { const k = 1.44 * q.size; p.plate('rack', { x: q.x, y: q.y, sx: side * k, sy: k }, { fog: fog(z), alpha: soft(z, 12.8, 0.75) }); if (out === 0 && z > 1 && z < 4) touchable('balls', q.x, q.y - 260 * k, 90 * k); }); if (i % 2) for (const side of [-1, 1]) row.put(side * 180, z - 0.03, 200, (q) => { const a = soft(z, 12.6, 0.9); p.glow(q.x, q.y - 330 * q.size, 250 * q.size, '#ffb050', 0.3 * a, 1, undefined, 0); p.glow(q.x, q.y - 330 * q.size, 15 * q.size, '#fff0c0', a, 1.5); }); }
  for (let i = 0; i < 8; i++) { const z = 1 + wrap(i * 1.5 - gone, 12); row.put(0, z - 0.02, 900, (q) => { const a = soft(z, 12.6, 1.3) * 0.17, y = q.y - 690 * q.size; for (const side of [-1, 1]) p.strip(`beam${side}`, [q.x + side * 250 * q.size, y, ...rgb('#ffd890'), a, q.x + side * 130 * q.size, y, ...rgb('#ffd890'), a, q.x + side * 60 * q.size, q.y, ...rgb('#ffd890'), 0, q.x - side * 90 * q.size, q.y, ...rgb('#ffd890'), 0]); const h = 26 * q.size, c = blend(rgb('#4a2c24'), haze, fog(z)[1]); p.strip('roof', [q.x - 900 * q.size, y - h, ...c, soft(z, 12.6, 1), q.x + 900 * q.size, y - h, ...c, soft(z, 12.6, 1), q.x - 900 * q.size, y, ...c, soft(z, 12.6, 1), q.x + 900 * q.size, y, ...c, soft(z, 12.6, 1)]); }); }
  // Small boys creep along the racks all day long.
  for (let i = 0; i < 16; i++) { const z = 0.95 + wrap(i * 0.72 + 0.2 - gone, 11.5), side = i % 2 ? 1 : -1, shelf = 2 + (i * 3) % 7, creep = Math.sin(time * 0.5 + i * 2) * 44, glad = answer('boys'); row.put(side * (262 + hash(i, 3) * 60) + creep, z - 0.06, 60, (q) => { const k = 1.5 * q.size, y = q.y - shelf * 60.5 * q.size - Math.abs(Math.sin(time * 2.4 + i)) * (4 + glad * 12) * k; p.plate('climber', { x: q.x, y, sx: side * k, sy: k }, { fog: [haze, 0.12 + fog(z)[1] * 0.7], alpha: soft(z, 11.9, 0.95) }); if (z < 5) touchable('boys', q.x, y - 60 * k, 50 * k + 8); }); }
  for (let i = 0; i < 14; i++) { const z = 1 + wrap(i * 0.82 + 0.5 - gone * 1.15, 11.5), part = [0, 1, 2, 0, 3, 0, 1][i % 7]!, side = i % 2 ? 1 : -1; row.put(side * (part === 0 ? 70 : 160 + hash(i, 4) * 40), z, 60, (q) => { p.plate('store', { x: q.x, y: q.y - (part === 0 ? Math.abs(Math.sin(time * 4 + i)) * 4 * q.size : 0), sx: -side, sy: 1 + Math.sin(time * 2 + i) * 0.01 }, { part: [part, STORE], size: 262 * q.size, fog: [haze, fog(z)[1] * 0.7], alpha: soft(z, 11.9, 1) }); if (z < 5) touchable(part === 3 || part === 2 ? 'company' : 'workers', q.x, q.y - 100 * q.size, 46 * q.size); }); }
  row.draw();
  for (let i = 0; i < 40; i++) { const u = (hash(i, 7) + time * 0.03) % 1; p.glow(195 + (hash(i, 8) - 0.5) * p.wide * 2 + Math.sin(time * 0.3 + i) * 20, 200 + u * 480, 2, '#ffdca0', 0.6 * Math.sin(u * 3.14)); }
}

const HEAVY = colours('#4c5c88', '#a894a0', '#f0b888', '#ffdca0', '#ffdca0'), SUNK = colours('#242a54', '#6a4c70', '#d87858', '#ffb068', '#ffb068');
/** The year's opium goes down to Calcutta in one fleet. A man in a small boat beats a drum, and everybody else gets out of the way. */
export function fleet(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, late = ease(922, 940, s), come = (s - 919) * 0.24, v: View = { x: 195 - look * 60, level: 436, high: 270, aside: mix(60, -60, ease(919, 941, s)) };
  p.sky(HEAVY.map((c, i) => blend(c, SUNK[i]!, late)), [0.2, 0.37, 0.52]); const sx = v.x + 90, sy = v.level - mix(120, 40, late), haze = blend(rgb('#f4c498'), rgb('#d08064'), late), fog = (z: number): Fog => [haze, Math.min(0.75, z / 12)];
  p.glow(sx, sy, 320, '#ffb868', 0.36, 1, undefined, 0); p.glow(sx, sy, 30, '#fff2cc', 1); clouds(p, 120, time, look, ['#ffc4a4', '#ffe4c4'], 0.3);
  // The hills of Monghyr.
  for (const [k, h, x] of [[0.3, 62, 0], [0.12, 34, 400]] as const) { const out: number[] = [], w = p.wide + 20, c = blend(rgb('#5a4a70'), haze, 0.3 + k); for (let i = 0; i <= 60; i++) { const u = 195 - w + (i / 60) * 2 * w, a = (u - v.x + x) * 0.012; out.push(u, v.level - h * (0.5 + 0.35 * Math.sin(a) + 0.2 * Math.sin(a * 2.3 + 1)) , ...c, 1, u, v.level + 4, ...c, 1); } p.strip('hills', out); }
  level(p, v, 'water', colours('#ffd8a4', '#a89490', '#40506c').map((c, i) => blend(c, colours('#ffb880', '#7a5870', '#2a2c50')[i]!, late)), undefined, undefined, { near: 0.4 }); horizon(p, v, haze, undefined);
  p.marks('flow', { x: v.x, y: v.level, eye: v.high, half: 1700, gone: -come + time * 0.06, far: 11, near: 0.5, dark: rgb('#4a4460'), light: rgb('#ffecc4'), alpha: 0.18 }); waves(p, v, { gone: -come, time: time * 1.4, n: 110, light: '#fff0cc', dark: '#4a4460', alpha: 0.55 }); road(p, sx, v.level, 260, time, '#ffe6ac', 0.6);
  const row = new Row(p, v), beat = Math.max(0, Math.sin(time * 5.4)) ** 6;
  for (let i = 0; i < 26; i++) { const z = 2.5 + (i % 9) * 1.15 + hash(i, 1) * 0.5 - come * 0.42, x = ((i * 7) % 13 - 6) * 300 + hash(i, 2) * 90; if (z > 1.3) row.put(x, z, 130, (q) => { const k = 1.34 * q.size, rock = Math.sin(time * 1.1 + i) * 4 * k; p.glow(q.x, q.y + 20 * k, 90 * k, '#2a1c30', 0.3, 0.2, undefined, 0); p.plate('patela', { x: q.x, y: q.y + rock, sx: k * (1 + Math.sin(time * 0.9 + i) * 0.014), sy: k }, { fog: fog(z), alpha: soft(z, 13, 1.3) }); for (let j = 0; j < 4; j++) p.glow(q.x + (j - 1.5) * 30 * k, q.y + 27 * k, 24 * k, '#ffffff', 0.34, 0.24, undefined, 0); if (z < 7) touchable('fleet', q.x, q.y - 170 * k, 70 * k); }); }
  for (const [i, x, z0] of [[0, -70, 1.9], [1, 230, 2.4], [2, -420, 2.5], [3, 560, 2], [4, -820, 2.1]] as const) { const z = z0 - come * 0.14; row.put(x + Math.sin(s * 0.4 + i) * 30, z, 130, (q) => { const k = 0.98 * q.size, hit = Math.max(beat, answer('drum')); p.plate('drum', { x: q.x, y: q.y + Math.sin(time * 1.7 + i) * 4 * k, sx: (i % 2 ? -1 : 1) * k, sy: k }, { fog: [haze, 0.05] }); for (const r of [0, 1]) p.ring(q.x + (i % 2 ? -66 : 66) * k, q.y - 34 * k, (24 + r * 26 + hit * 26) * k, 2, '#ffe6b0', 0.4 * hit * (1 - r * 0.4)); touchable('drum', q.x, q.y - 50 * k, 70 * k); }); }
  // Small boats of other people make room at the sides.
  for (let i = 0; i < 6; i++) { const side = i % 2 ? 1 : -1, z = 2 + i * 0.5; row.put(side * (330 + i * 60 + come * 50), z, 130, (q) => { const k = q.size; p.plate('boat', { x: q.x, y: q.y + Math.sin(time * 1.9 + i) * 4 * k, sx: -side * k, sy: k }, { fog: fog(z) }); touchable('boats', q.x, q.y - 20 * k, 50 * k + 8); }); }
  row.draw(); for (let i = 0; i < 9; i++) bird(p, v.x + Math.cos(time * 0.24 + i) * (80 + i * 14), 210 + Math.sin(time * 0.4 + i * 2) * 40, 7, time * 5 + i, '#3a2c44', 0.8);
}
