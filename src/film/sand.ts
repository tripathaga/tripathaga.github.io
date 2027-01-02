import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import { path, type Painter } from './painter.ts';
import { FOLK } from './plates2.ts';
import { BATHERS, TENTS } from './plates4.ts';
import { bird } from './jahnu.ts';
import { wrap } from './plain.ts';
import { BROWN, colours, GREEN, horizon, level, Row, seen, soft, waves, type View } from './prayag.ts';
import { KNEEL, play, STAND, thing, walks, type Look, type Pose } from './act.ts';
import { HARSHA, stage } from './cast.ts';
import { edge, frame } from './fore.ts';
import { circlet } from './harishchandra.ts';
import { touchable, type Moving } from './things.ts';

/** The sand that she leaves dry at Prayag: a king gives everything away, a city of tents stands for one month, and people bathe at dawn. */
const CLEAR = colours('#5c9ac6', '#a4cbd8', '#ecdfbc', '#f9e4b0', '#f9e4b0');

/** Those of the old crowd who wear no European hat. */
const OLD = [0, 1, 2, 4, 5, 6, 7] as const;
export function gives(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, near = ease(450, 457, s), gone = (s - 447) * 0.34 * (1 - near * 0.5);
  const v: View = { x: 195 - look * 60, level: mix(430, 404, near), high: mix(330, 250, near), aside: mix(-230, 10, ease(447, 458, s)) + Math.sin(s * 0.5) * 16 };
  // First all the people, then his hands, his bare head, the old cloth; and at the end the one who writes it down.
  p.near(...frame(s, [[447, 195, 422, 1], [451, 195, 430, 1], [454.6, 232, 490, 1.46], [457.6, 232, 490, 1.4], [460.2, 205, 430, 1.9], [461.6, 226, 490, 1.44], [462.6, 150, 500, 1.5], [464.6, 165, 500, 1.56], [466.4, 300, 480, 1.9], [469.2, 290, 475, 1.7]])); p.lit = { x: 255, y: 250, colour: '#fff0c8', much: 1 };
  p.sky(CLEAR, [0.22, 0.4, 0.52]);
  p.glow(v.x + 60, 250, 300, '#fff0c0', 0.3, 1, undefined, 0); p.glow(v.x + 60, 250, 30, '#fffdf0', 1);
  for (let i = 0; i < 6; i++) bird(p, 195 + Math.cos(time * 0.3 + i * 1.3) * (90 + i * 34) - look * 20, 220 + i * 15 + Math.sin(time * 0.35 + i) * 18, 8, time * 4 + i * 2, '#5a5a50', 0.8);
  const fogOf = (z: number): readonly [Rgb, number] => [rgb('#f4e2b8'), Math.min(0.7, Math.max(0, z - 1.5) / 12)];
  // One river on each side, and sand between them.
  level(p, v, 'green', GREEN); level(p, v, 'brown', BROWN, undefined, () => 0);
  p.marks('flow', { x: v.x, y: v.level, eye: v.high, half: 2600, gone: time * 0.2, far: 11, near: 0.5, dark: rgb('#4f8f86'), light: rgb('#ffffff'), alpha: 0.4 });
  horizon(p, v, rgb('#faecc4'), rgb('#a9b08c'));
  level(p, v, 'sand', colours('#f4e6c0', '#efd8a0', '#c9a264'), (z) => -1500 + 90 * Math.sin(z * 1.3) + Math.max(0, z - 4) * 150, (z) => 1500 + 80 * Math.sin(z * 1.1 + 1) - Math.max(0, z - 4) * 150, { far: 13 });
  p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 1400, gone: gone + 2, far: 9, near: 0.5, dark: rgb('#a87c48'), light: rgb('#fff6d8'), alpha: 0.32 });
  const row = new Row(p, v), glad = Math.max(answer('crowd'), ease(463.5, 465, s) * 0.5);
  for (let i = 0; i < 12; i++) { const z = 6.6 - Math.floor(i / 6) * 1.5 - gone * 0.6, x = ((i % 6) - 2.5) * 540 + Math.floor(i / 6) * 120; row.put(x, z, 300, (q) => { const k = 1.5 * q.size; p.plate('hall', { x: q.x, y: q.y, sx: k, sy: k }, { fog: fogOf(z) }); if (z < 5) touchable('halls', q.x, q.y - 40 * k, 60 * k); }); }
  // Half a million people, as his guest was told.
  for (let i = 0; i < 96; i++) {
    const side = i % 2 ? 1 : -1, z = 1.25 + (i / 96) ** 1.2 * 7.5 - gone * 0.35, x = side * (mix(330, 210, ease(1.2, 3.4, z)) + hash(i, 2) * 640 + (z > 3 ? hash(i, 3) * 500 : 0)); if (z < 0.8) continue;
    row.put(x, z, 70, (q) => { const hop = glad * Math.abs(Math.sin(time * 5 + i)) * 12 * q.size; p.plate('folk', { x: q.x, y: q.y - hop, sx: side * -1, sy: 1 + Math.sin(time * 1.5 + i) * 0.008 }, { part: [OLD[Math.floor(hash(i, 4) * OLD.length)]!, FOLK], size: (150 + hash(i, 5) * 22) * q.size, fog: fogOf(z), alpha: soft(z, 99, 0.8) }); if (i % 9 === 4 && z < 4) touchable('crowd', q.x, q.y - 70 * q.size, 50 * q.size); });
  }
  const kz = mix(2.3, 1.22, near), P = 1.5;
  // What was heaped up grows less and less.
  const left = 1 - ease(453, 461, s);
  for (let i = 0; i < 6; i++) { const side = i % 2 ? 1 : -1, x = side * (150 + (i >> 1) * 92), z = kz + 0.35 + (i >> 1) * 0.36; const k0 = Math.max(0, Math.min(1, left * 6 - (5 - i) * 0.9)); if (k0 > 0) row.put(x, z, 70, (q) => { const k = 1.5 * q.size * k0; p.glow(q.x, q.y - 20 * k, 90 * k, '#ffe07a', 0.5, 0.7, undefined, 0); p.plate('heap', { x: q.x, y: q.y, sx: side * k, sy: k }); if (k0 > 0.5) touchable('heap', q.x, q.y - 26 * k, 46 * k + 8); }); }
  for (let i = 0; i < 3; i++) row.put(mix(360, 330, near) + i * 78, kz + 0.45 + i * 0.3, 40, (q) => { const k = 1.7 * q.size, hop = answer('monkeys') * Math.abs(Math.sin(time * 7 + i)) * 30 * k; p.plate('monkey', { x: q.x, y: q.y - hop, sx: -k, sy: k * (1 + Math.sin(time * 2 + i) * 0.02) }, { fog: fogOf(2) }); touchable('monkeys', q.x, q.y - 24 * k, 26 * k + 8); });
  // One after another they come to him with empty hands. To each he gives with both of his. When nothing else is left he takes the crown from his own head.
  const put = stage(p, v, row, answer), OFFER: Pose = { near: [66, -122], far: [60, -118], lean: 0.16, head: 0.16, open: 0.7 }, TAKES: Pose = { near: [30, -96], far: [34, -94], head: 0.24 }, EMPTY: Pose = { near: [42, -112], far: [-34, -106], head: 0.24, open: 1, brow: -0.3 }, LIFTS: Pose = { near: [15, -194], far: [3, -194], head: 0.1, open: 0.6 }, LOWER: Pose = { near: [42, -142], far: [44, -140], head: 0.3, curl: 0.1, open: 0.6 }, GIVE: Pose = { near: [66, -116], far: [64, -112], lean: 0.24, curl: 0.14, head: 0.22, open: 0.7 }, BEGS: Pose = { near: [60, -116], far: [56, -112], lean: 0.12, curl: 0.14, head: 0.34, open: 1, brow: -0.4 }, WEARS: Pose = { near: [22, -150], far: [18, -146], head: 0.1, lean: -0.02 };
  const bare = s > 459.7, has = ease(460.9, 461.2, s), turn = mix(1, -1, ease(461.7, 462.3, s)), old = ease(463.5, 464.3, s);
  const dress: Look = { ...(bare ? { style: 'long' } : {}), ...(s > 456.6 ? { gold: false } : {}), ...(s > 463.9 ? { over: '#6c6458', top: 'covered' } : {}) };
  const first = (i: number) => 452.2 + i * 2.5, who = [['poorWoman', 0], ['poorMan', 1], ['poorWoman', 2]] as const;
  for (const [name, i] of who) {
    const a = first(i), last = i === 2, come = ease(a - 0.4, a + 1, s), go = last ? ease(461.4, 463.6, s) : ease(a + 2, a + 3.6, s), x = mix(470, 128, come) + 420 * go; if (s < a - 0.5 || go >= 1) continue;
    const gift = last ? s > 461.1 : s > a + 1.6, hands: Pose = last ? { ...KNEEL, near: [50, -116], far: [46, -112], head: -0.16, open: 1 } : { near: [44, -116], far: [40, -112], head: -0.06, open: 1 }, keep: Pose = { near: [18, -136], far: [20, -130], head: 0.5, curl: 0.2 };
    put(name, x, kz + (go > 0 ? 0.03 : 0), { k: P * (i === 2 ? 0.94 : 1), face: go > 0 ? 1 - 2 * (1 - ease(0, 0.14, go)) : -1, ...(last ? { look: { cloth: '#8c5c3c', hem: '#c89868' } } : {}), pose: go > 0.02 ? walks(x, 0.8, keep) : come < 1 ? walks(-x, 0.8, { near: [30, -104] }) : last ? play([[a + 1, { near: [44, -112], far: [40, -108], head: -0.06, open: 1 }], [459.2, { near: [44, -112], far: [40, -108], head: -0.06, open: 1 }], [460.4, hands], [461, hands], [461.4, { ...KNEEL, near: [22, -92], far: [24, -90], head: 0.5, curl: 0.24 }]], s) : play([[a + 1, hands], [a + 1.6, hands], [a + 2, keep]], s),
      after: (at, j) => { if (gift) { if (last) circlet(p, { x: at.x + j.near[0] * at.sx, y: at.y + (j.near[1] - 8) * at.sy, sx: at.sy, sy: at.sy }, p.lit, 1); else p.glow(at.x + j.near[0] * at.sx, at.y + j.near[1] * at.sy, 34 * at.sy, '#ffe48a', 0.8, 1.2); } } });
  }
  const acts: (readonly [number, Pose])[] = [[449, STAND], [452.4, { near: [62, -140], far: [-44, -128], open: 1, head: -0.06 }]]; for (const i of [0, 1]) { const a = first(i); acts.push([a + 0.9, TAKES], [a + 1.5, OFFER], [a + 2, OFFER]); }
  acts.push([457.2, TAKES], [458, EMPTY], [458.8, EMPTY], [459.5, LIFTS], [459.9, LIFTS], [460.4, LOWER], [460.9, GIVE], [461.3, GIVE], [461.9, STAND], [462.5, BEGS], [463.2, BEGS], [464, WEARS], [465, WEARS], [466.4, { head: 0.14 }]);
  put('harsha', 0, kz, { k: P, id: 'harsha', face: turn, pose: play(acts, s), look: { ...HARSHA, ...dress }, before: (at) => { p.glow(at.x, at.y - 120 * at.sy, 200 * at.sy, '#fff0b8', 0.28, 1, undefined, 0); }, after: (at, j) => {
    const x = at.x + ((j.near[0] + j.far[0]) / 2 + 3) * at.sx, y = at.y + (j.near[1] - 6) * at.sy; if (bare && has < 0.5) { p.glow(x, y - 8, 60 * at.sy, '#ffe48a', 0.6, 0.8, undefined, 0); circlet(p, { x, y, sx: at.sy, sy: at.sy }, p.lit, 1); }
    for (const i of [0, 1]) { const a = first(i), on = ease(a + 0.9, a + 1.3, s) * (1 - ease(a + 1.6, a + 1.9, s)); if (on > 0) { p.glow(x, y, 40 * at.sy, '#ffe48a', on, 1.2); for (let q = 0; q < 7; q++) p.glow(x + (hash(q, 41) - 0.5) * 22 * at.sy, y - hash(q, 42) * 12 * at.sy, 7 * at.sy, ['#ffe07a', '#ffffff', '#ff9a8a'][q % 3]!, on); } } } });
  // His sister brings an old cloth, and he draws it round himself.
  const comes = ease(460.9, 462.6, s); if (comes > 0) { const x = mix(-420, -104, comes); put('rajyashri', x, kz + 0.02, { k: P * 0.95, pose: comes < 1 ? walks(x, 0.8, { near: [36, -112], far: [40, -108], head: 0.14 }) : play([[462.6, { near: [36, -112], far: [40, -108], head: 0.14 }], [463.2, { near: [62, -118], far: [58, -114], lean: 0.12, head: 0.2, open: 0.8 }], [463.9, { near: [58, -124], far: [54, -120], lean: 0.1, head: 0.2, open: 0.8 }], [465, { near: [26, -122], far: [24, -118], head: 0.4, curl: 0.16 }]], s), after: (at, j) => { if (old < 0.9) { const up = ease(463.2, 463.9, s), cx = at.x + (mix(j.near[0], 92, up) - 8) * at.sx, cy = at.y + mix(j.near[1], -150, up) * at.sy; thing(p, { x: cx, y: cy, sx: at.sx, sy: at.sy }, p.lit, (q) => { q.loft([[-20, -5], [-2, -8], [18, -5]], [[-16, 34], [0, 40 + 3 * Math.sin(time * 2)], [14, 32]], [0.42, 0.39, 0.34]); q.line([[-14, 26], [0, 31], [13, 25]], 1.4, [0.62, 0.56, 0.48], 0.7); }, 1 - old); } } }); }
  // His guest from China stands by, and writes it down.
  put('xuanzang', 214, kz + 0.66, { k: P * 1.02, left: true, id: 'xuanzang', pose: play([[449, { near: [22, -122], far: [26, -118], head: 0.06 }], [464.6, { near: [22, -122], far: [26, -118], head: 0.06 }], [465.8, { near: [34, -112], far: [44, -104], head: 0.42, curl: 0.12, open: 0.1 }], [467.8, { near: [44, -110], far: [44, -104], head: 0.42, curl: 0.12, open: 0.1 }], [468.6, { near: [40, -106], far: [44, -104], head: 0.02, open: 0.1 }]], s), after: (at, j) => { if (s > 464.8) thing(p, { x: at.x + 46 * at.sx, y: at.y - 102 * at.sy, sx: at.sx, sy: at.sy }, p.lit, (q) => { q.loft([[-14, -12], [20, -20]], [[-10, 2], [23, -5]], [0.9, 0.82, 0.62]); for (const u of [0, 1, 2]) q.line([[-9, -8 + u * 3.4], [17, -15 + u * 3.4]], 0.9, [0.3, 0.2, 0.16], 0.7); q.line([[j.near[0] - 46, j.near[1] + 102], [j.near[0] - 40, j.near[1] + 88]], 1.6, [0.3, 0.16, 0.1], 1); }, ease(464.8, 465.4, s)); } });
  row.draw();
  edge(p, 'backs', { side: 1, size: 1, time, aside: -look * 110 + 330 * ease(451, 453, s), colour: '#3c2418' }); edge(p, 'grass', { side: -1, size: 0.9, time, aside: -look * 110 - 240 * ease(461, 462, s), colour: '#4c3820' });
}

const DEEP = colours('#050818', '#0c1434', '#1c2450', '#4a3a5c', '#4a3a5c'), BEFORE = colours('#1c2c5a', '#5a5486', '#c07a80', '#f4b078', '#f4b078');
/** Tonight: a city that stands only while the month of Magha lasts. */
export function tents(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, up = ease(472, 480, s) * (1 - 0.35 * ease(482, 488, s)), dawn = ease(481, 488.5, s), gone = (s - 467) * 0.95 + time * 0.03;
  const v: View = { x: 195 - look * 70 + Math.sin(s * 0.35) * 20, level: mix(452, 372, up), high: mix(190, 620, up), aside: Math.sin(s * 0.27) * 50 };
  p.sky(DEEP.map((c, i) => blend(c, BEFORE[i]!, dawn)), [0.2, 0.34, 0.46]);
  for (let i = 0; i < 56 * Math.min(1.7, p.wide / 195); i++) p.glow(195 + (hash(i, 1) - 0.5) * p.wide * 2.1 - look * 12, hash(i, 2) ** 1.1 * v.level, 1.3 + hash(i, 3) * 1.8, '#eef2ff', (1 - dawn) * (0.3 + 0.6 * Math.sin(time * (1 + hash(i, 4)) + i) ** 2));
  p.glow(mix(112, 70, ease(469, 488, s)) - look * 14, mix(170, 250, ease(469, 488, s)), 120, '#cfdcff', 0.5 * (1 - dawn)); p.oval(mix(112, 70, ease(469, 488, s)) - look * 14, mix(170, 250, ease(469, 488, s)), 17, 17, rgb('#f6f3e2'), 1 - 0.6 * dawn);
  p.glow(v.x, v.level, p.wide * 1.3, '#ff9a50', 0.6, 0.3, undefined, 0);
  const night = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#e0a888'), dawn * 0.22));
  level(p, v, 'sand', night(colours('#7a5a5c', '#4c3a4c', '#2c2136')));
  p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 2400, gone, far: 11, near: 0.5, dark: rgb('#1c1428'), light: rgb('#d99a64'), alpha: 0.32 });
  const street = (z: number) => (Math.sin((z + gone) * 0.42) * 170 - Math.sin((1 + gone) * 0.42) * 170) * Math.min(1, z / 4) + Math.sin((z + gone) * 1.3) * 18;
  for (const side of [-1, 1]) level(p, v, 'street', night(colours('#d09068', '#8a5c4c', '#523840')), street, (z) => street(z) + side * 150, { fade: [1, 0] });
  // She lies on the left, full of lights.
  const bank = (z: number) => -800 + Math.sin((z + gone) * 0.6) * 90;
  level(p, v, 'water', night(colours('#8a86a8', '#2f4a80', '#0e1c48')), undefined, bank);
  const row = new Row(p, v), haze = blend(rgb('#6a4450'), rgb('#e0a080'), dawn), glad = answer('lights');
  for (let i = 0; i < 44; i++) { const z = 0.7 + wrap(hash(i, 5) * 11 - gone, 11), q = seen(v, bank(z) - 40 - hash(i, 6) * 2200, z); if (Math.abs(q.x - 195) < p.wide + 20) for (let k = 0; k < (z < 4 ? 2 : 1); k++) p.glow(q.x, q.y + k * 9 * q.size, (34 - k * 8) * q.size + 2, '#ffb060', (0.6 - k * 0.25) * soft(z, 11.5), 0.5, undefined, 0); }
  // Bridges that lie on floating drums.
  for (let i = 0; i < 2; i++) { const z = 0.9 + wrap(4.4 + i * 5.6 - gone, 11.2), a = soft(z, 11.6, 0.95), q0 = seen(v, bank(z) + 60, z), l = Math.max(q0.x - 3200 * q0.size, 195 - p.wide - 60); if (q0.x < 195 - p.wide) continue;
    for (let k = 0; k < 30; k++) { const x = q0.x - k * 110 * q0.size; if (x > l) { p.oval(x, q0.y + 6 * q0.size, 38 * q0.size, 15 * q0.size, rgb('#1a1428'), a); p.glow(x, q0.y - 44 * q0.size, 26 * q0.size + 1, '#ffd890', 0.9 * a); p.line([[x, q0.y - 6 * q0.size], [x, q0.y - 44 * q0.size]], 3 * q0.size, '#3a2a34', a); } }
    p.line([[l, q0.y - 7 * q0.size], [q0.x, q0.y - 7 * q0.size]], 15 * q0.size, '#8a6a5c', a); touchable('bridge', Math.max(195 - p.wide + 50, q0.x - 130 * q0.size), q0.y - 10, 40); }
  // Tents, row behind row.
  for (let i = 0; i < 160; i++) {
    const col = i % 10, side = col % 2 ? 1 : -1, z = 0.7 + wrap(Math.floor(i / 10) * 0.66 + (col % 3) * 0.16 - gone, 10.56), x = street(z) + side * (210 + (col >> 1) * 222 + hash(i, 7) * 34) + (side < 0 ? 0 : (col >> 1) * 120);
    if (x < bank(z) + 130) continue;
    row.put(x, z, 110, (q) => { const k = 1.45 * q.size; if (z < 5) p.glow(q.x, q.y - 10 * k, 84 * k, '#ffa850', (0.34 + glad * 0.3) * Math.min(1, 5 - z), 0.6, undefined, 0); p.plate('tents', { x: q.x, y: q.y, sx: 1, sy: 1 }, { part: [Math.floor(hash(i, 18) * TENTS), TENTS], size: 128 * k, fog: [blend(rgb('#2c2450'), haze, Math.min(1, 0.1 + z / 9)), Math.min(0.7, 0.42 - 0.2 * dawn + z / 24)], alpha: soft(z, 11.1) }); if (z < 8) p.glow(q.x, q.y - 14 * k, 30 * k, '#ffc060', (0.75 + glad * 0.25) * Math.min(1, 8 - z, (z - 0.7) * 4), 0.9, undefined, 0); if (i % 11 === 3 && z < 5 && z > 1.2) touchable('tents', q.x, q.y - 40 * k, 44 * k + 8); });
  }
  // Lamps on poles along the way, and those who go by.
  for (let i = 0; i < 24; i++) { const side = i % 2 ? 1 : -1, z = 0.8 + wrap(i * 0.5 - gone, 12); row.put(street(z) + side * 128, z, 60, (q) => { const a = soft(z, 12.5, 0.85), h = 150 * q.size; p.line([[q.x, q.y], [q.x, q.y - h]], 3.4 * q.size, '#2a1c2a', a); p.glow(q.x, q.y - h, (80 + glad * 60) * q.size, '#ffd28a', 0.8 * a); p.glow(q.x, q.y - h, 15 * q.size + 1, '#fffbe6', a); if (z < 4 && i % 3 === 0) touchable('lights', q.x, q.y - h, 40); }); }
  for (let i = 0; i < 32; i++) { const go = time * (0.05 + hash(i, 8) * 0.06) * (i % 2 ? 1 : -1), z = 0.9 + wrap(hash(i, 9) * 11 - gone + go, 11); row.put(street(z) + (hash(i, 10) - 0.5) * 190, z, 50, (q) => { p.plate('today', { x: q.x + Math.sin(time * 3 + i) * q.size, y: q.y - Math.abs(Math.sin(time * 4 + i)) * 3 * q.size, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [Math.floor(hash(i, 11) * FOLK), FOLK], size: (98 + hash(i, 12) * 14) * q.size, fog: [rgb('#4a2c3c'), 0.35], alpha: soft(z, 11.5, 0.95) }); if (i % 8 === 2 && z < 4) touchable('pilgrims', q.x, q.y - 50 * q.size, 44 * q.size + 8); }); }
  row.draw();
  horizon(p, v, blend(rgb('#8a5058'), rgb('#f0b088'), dawn));
  // Beyond the last tents only lights are seen.
  for (let i = 0; i < 64 * Math.min(1.8, p.wide / 195); i++) { const q = 195 + (hash(i, 13) - 0.5) * p.wide * 2.1 + (v.x - 195) * 0.3, y = v.level + 3 + hash(i, 14) ** 2 * 40 * (0.5 + up); p.glow(q, y, 3 + hash(i, 15) * 5, i % 5 ? '#ffc070' : '#ffffff', (0.5 + 0.5 * Math.sin(time * (1 + hash(i, 16)) + i)) * (0.9 - 0.4 * dawn)); }
  for (let i = 0; i < 9; i++) { const u = (i / 9 + time * 0.03) % 1; p.glow(v.x + (hash(i, 17) - 0.5) * p.wide * 2, v.level + 90 - u * 190, 90 + u * 60, '#d8a088', 0.14 * Math.sin(u * 3.14), 0.5, undefined, 0); }
  edge(p, 'backs', { side: 0, size: 1, time, aside: -look * 110, y: 844 + 220 * (1 - ease(471, 474, s)) + 220 * ease(482, 485, s), lit: { x: 195, y: 480, colour: '#ffb870' }, colour: '#120e20' });
}

const RISE = colours('#4a6a9c', '#b894a8', '#f8b488', '#ffe0a0', '#ffe0a0'), BRIGHT = colours('#6a9ac4', '#d8c4b8', '#fcd498', '#fff0c0', '#fff0c0');
/** Dawn: they stand where three meet, give water to the sun, and she goes on. */
export function bathe(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, light = ease(487, 499, s), three = ease(494.5, 499.5, s), glad = answer('third'), back = ease(487, 501, s), on = Math.max(0, s - 496) * ease(496, 500, s) * 0.16;
  p.near(195, 560, mix(1.34, 1, back), 1 - back);
  const v: View = { x: 195 - look * 60, level: 452, high: mix(250, 300, ease(498, 507, s)), aside: 0 }, w = p.wide;
  p.sky(RISE.map((c, i) => blend(c, BRIGHT[i]!, light)), [0.24, 0.42, 0.535]);
  const sx = v.x + 4, sun = mix(462, 352, ease(486, 503, s)); p.glow(sx, sun, 340, '#ffc880', 0.4, 1, undefined, 0); p.glow(sx, sun, 40, '#fffbe8', 1);
  for (let i = 0; i < 7; i++) p.glow(195 - w - 120 + wrap(hash(i, 1) * 1300 + time * 4, w * 2 + 240), 190 + i * 34, 170, i % 2 ? '#ffc0a0' : '#fff0d0', 0.34, 0.12, undefined, 0);
  // Brown from the left, green from the right.
  const seam = (z: number) => Math.sin(z * 1.2 + time * 0.5) * 26 + Math.sin(z * 3 - time * 0.8) * 10;
  const warm = (c: readonly Rgb[]) => c.map((x, i) => blend(x, rgb('#ffcf90'), [0.6, 0.28, 0.06][i]! + 0.1 * (1 - light)));
  level(p, v, 'green', warm(GREEN)); level(p, v, 'brown', warm(BROWN), undefined, seam); level(p, v, 'mingle', warm(BROWN), seam, (z) => seam(z) + 90, { fade: [1, 0] });
  for (const k of [0, 1]) p.marks('flow', { x: v.x, y: v.level, eye: v.high, half: 1700, gone: -time * (0.16 + k * 0.12) + 50, far: 11, near: 0.5, dark: rgb('#4a5a58'), light: rgb('#fff6d8'), alpha: 0.42 });
  waves(p, v, { gone: on, time, n: 80, light: '#fff6d4', dark: '#4a5048', alpha: 0.6 });
  horizon(p, v, rgb('#ffe8b4'), rgb('#b88a78'));
  p.glow(sx, v.level + 16, w, '#ffe6b0', 0.7, 0.1, undefined, 0);
  for (let i = 0; i < 70; i++) { const d = hash(i, 2) ** 1.5, y = v.level + 6 + d * 380, k = 0.3 + d * 1.5; p.glow(sx + (hash(i, 3) - 0.5) * (40 + d * 190) + Math.sin(time + i) * 8, y, 20 * k, '#fff4cc', 0.75 * Math.max(0, Math.sin(time * 1.6 + i * 2)), 0.2, undefined, 0); }
  // The third, whom nobody sees: here she is only light, from below.
  if (three > 0) {
    const a = 0.5 * three * (1 + glad * 0.6), o = { time, curl: 16, part: 0.55, width: 0.75, come: three };
    p.glow(195, 610, 220, '#eaf4ff', 0.3 * a, 0.5, undefined, 0);
    p.her(path([195 - w - 60, 690, 70], [195 - w * 0.55, 640, 50], [150, 596, 34], [190, 544, 20], [202, 500, 9], [sx, v.level, 2]), { ...o, alpha: a * 0.55 });
    p.her(path([195 + w + 60, 680, 70], [195 + w * 0.55, 632, 50], [244, 592, 34], [204, 544, 20], [192, 500, 9], [sx, v.level, 2]), { ...o, alpha: a * 0.55 });
    p.her(path([196, 676, 60], [188, 650, 50], [203, 612, 38], [194, 566, 26], [199, 510, 13], [sx, v.level, 2]), { ...o, alpha: a });
    for (let i = 0; i < 26; i++) { const u = (hash(i, 4) + time * 0.16) % 1; p.glow(195 + (hash(i, 5) - 0.5) * 120 * (1 - u) + Math.sin(time + i) * 8, 700 - u * 230, 5, '#ffffff', three * Math.sin(u * 3.14) * (0.8 + glad)); }
    touchable('third', 195, 610, 60);
  }
  for (let i = 0; i < 5; i++) { const q = wrap(hash(i, 6) * 900 + time * 5 * (i % 2 ? 1 : -1), w * 2 + 120), y = v.level + 14 + i * 7; p.plate('boat', { x: 195 - w - 60 + q, y: y + Math.sin(time * 1.4 + i), sx: (i % 2 ? 1 : -1) * 0.2, sy: 0.2 }, { fog: [rgb('#c98a70'), 0.45] }); }
  // Those who bathe stand to the waist in the water, and pour it out to the sun.
  const row = new Row(p, v), many = Math.round(38 * Math.min(2.6, w / 195));
  for (let i = 0; i < many; i++) {
    const z = 1.35 + ((i + hash(i, 7) * 0.7) / many) ** 1.3 * 7 - on * 0.5, x = (i % 2 ? 1 : -1) * ((70 + z * 20) + hash(i, 8) * (w * z + 30)), part = Math.floor(hash(i, 9) * BATHERS);
    row.put(x, z, 90, (q) => {
      const dip = Math.max(0, Math.sin(time * (0.35 + hash(i, 10) * 0.2) + i * 2.4) - 0.55) * 1.7, tall = 190 * q.size, y = q.y + Math.sin(time * 1.3 + i) * 2 * q.size;
      // What is under water is not seen.
      p.plate('bathers', { x: q.x, y: y + 3, sx: hash(i, 11) < 0.5 ? -1 : 1, sy: 1 - dip * 0.4 }, { part: [part, BATHERS], size: tall, fog: [rgb('#f0b080'), Math.min(0.62, z / 11)], alpha: soft(z, 99, 0.85) });
      p.oval(q.x, y + 3, tall * 0.3, tall * 0.035, x < 0 ? rgb('#b89a6a') : rgb('#5fa396'), 0.85);
      p.glow(q.x, y + 2 * q.size, tall * 0.55, '#ffe2b0', 0.7 + dip * 0.3, 0.12, undefined, 0);
      for (let k = 0; k < 2; k++) { const u = (time * 0.3 + hash(i, 12) + k * 0.5) % 1; p.glow(q.x, y + 3, tall * (0.3 + u * 0.7), '#ffffff', 0.18 * (1 - u), 0.14, undefined, 0); }
      if (part === 0 || part === 4 || part === 5) for (let k = 0; k < 5; k++) { const u = (k / 5 + time * 0.9) % 1; p.glow(q.x + (k - 2) * 2 * q.size, y - tall * (0.94 - u * 0.9), 7 * q.size, '#fff6d8', 0.9 * (1 - u * 0.4), 1.8); }
      if (i % 5 === 0 && z < 4) touchable('bathers', q.x, y - tall * 0.5, tall * 0.3 + 10);
    });
  }
  row.draw();
  // One of them from near, a little to the side.
  const px = mix(195, 92, ease(490, 498, s)) - 210 * ease(498, 508, s) - look * 84, py = 800, K = 0.92, tip = [px + 9, py - 358 * K] as const;
  p.plate('pours', { x: px, y: py + Math.sin(time * 1.2) * 2, sx: K, sy: K });
  const stream = 1 + answer('pours'); for (let i = 0; i < 30; i++) { const u = (i / 30 + time * 0.75) % 1; p.glow(tip[0] + 14 + u * 26 + Math.sin(i * 2.1) * 3 * u * stream, tip[1] + u * u * 330, 7 + u * 6, i % 3 ? '#fff8dc' : '#ffd890', 0.9 * (1 - u * 0.5), 2.2); }
  p.glow(px + 40, py - 6, 90, '#ffffff', 0.5, 0.2, undefined, 0);
  p.strip('before', Array.from({ length: 41 }, (_, i) => { const x = 195 - w - 20 + (i / 40) * 2 * (w + 20), y = py - 14 + Math.sin(x * 0.045 + time * 1.8) * 4; return [x, y, ...rgb('#a88a64'), 0.0, x, y + 34, ...rgb('#6e6248'), 0.96]; }).flat());
  p.strip('before2', [195 - w - 20, py + 18, ...rgb('#6e6248'), 0.96, 195 + w + 20, py + 18, ...rgb('#6e6248'), 0.96, 195 - w - 20, py + 400, ...rgb('#2a3a3c'), 1, 195 + w + 20, py + 400, ...rgb('#2a3a3c'), 1]);
  touchable('pours', px, py - 210 * K, 64);
  for (let i = 0; i < 9; i++) bird(p, 195 + Math.sin(time * 0.3 + i * 0.9) * w * 0.9, 300 + Math.cos(time * 0.4 + i * 1.7) * 60, 8 + (i % 3) * 3, time * 5 + i, '#fff6e4', 0.9);
}
