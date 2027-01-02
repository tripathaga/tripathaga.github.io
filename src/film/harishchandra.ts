import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type At, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { TREES } from './plates2.ts';
import { HOUSES } from './plates5.ts';
import { thing, actor, HEELS, inPicture, KNEEL, LAID, play, PRAY, STAND, towards, walks, type Lit, type Look, type Pose } from './act.ts';
import { blades, logs, pot, slab, staff } from './fore.ts';
import { bird } from './jahnu.ts';
import { shadow } from './troupe.ts';
import { arches } from './kashi-before.ts';
import { wrap } from './plain.ts';
import { colours, horizon, level, Row, waves, type Seen, type View } from './prayag.ts';
import { touchable, type Moving } from './things.ts';

/**
 * King Harishchandra, played by people who can bend. In each scene one thing is done, and there is time to feel it:
 * he lays his crown at the sage's feet, he looks into his empty hand, the boy is drawn away with his mother, the staff falls and he folds over his child.
 * What the book tells is in the record. How they stand, hold and fall is ours. `s` is the second of the whole film.
 */
const KING: Look = { dress: 'dhoti', cloth: '#9a3a34', hem: '#f0c070', over: '#b8503c', top: 'band', style: 'crown', beard: 'short', gold: true },
  BARK: Look = { dress: 'dhoti', cloth: '#6e5542', hem: '#b08a62', over: '#7c6048', top: 'band', style: 'long', beard: 'short' },
  GAUNT: Look = { ...BARK, beard: 'long', girth: 0.92, cloth: '#57443c', over: '#665044' },
  QUEEN: Look = { dress: 'sari', cloth: '#7c2a44', hem: '#f0b868', over: '#8c3450', style: 'veil', gold: true },
  POOR: Look = { dress: 'sari', cloth: '#5a2338', hem: '#a87850', over: '#68293e', style: 'veil', girth: 0.94 },
  BOY: Look = { child: true, dress: 'dhoti', cloth: '#dccab0', hem: '#f0dcb8', style: 'knot' },
  SAGE: Look = { dress: 'dhoti', cloth: '#a85a2c', hem: '#e09848', over: '#b8683a', top: 'band', style: 'knot', beard: 'long', grey: true, mark: '#f0e0c0' },
  OLD: Look = { dress: 'dhoti', cloth: '#a09484', hem: '#c8b898', over: '#b0a490', top: 'covered', style: 'tuft', beard: 'short', grey: true },
  KEEPER: Look = { dress: 'dhoti', cloth: '#3c2c34', hem: '#8a5a40', over: '#4a3038', top: 'band', style: 'locks', beard: 'short', girth: 1.14, skin: '#22100f' };
/** A child's own size beside a grown person. */
const SMALL = 0.64;
const put = (q: Seen, k: number, left = false): At => ({ x: q.x, y: q.y, sx: (left ? -k : k) * q.size, sy: k * q.size });
const shade = (p: Painter, at: At, wide = 46, dark = '#1a0c18', much = 0.4): void => { p.oval(at.x, at.y, wide * Math.abs(at.sx), 7 * at.sy, rgb(dark), much); };

const MORNING = colours('#7fa6c8', '#c4cfd0', '#f6d9a8', '#ffe9b8', '#ffe9b8'), EMPTY = colours('#4a5878', '#8a8496', '#c8a090', '#e8c0a0', '#e8c0a0');
/** Treta yuga. The sage holds out his hand. The king takes off his crown and lays it at his feet, and all the lamps go out. Then the hand is held out once more, and there is nothing left to give. */
export function gift(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, near = ease(531, 540, s), gives = ease(540.4, 544, s), bare = ease(540.6, 542.2, s), close = ease(537.6, 541.4, s);
  const v: View = { x: 195 - look * 60, level: 438, high: mix(300, 262, near), aside: mix(-60, 0, near) + Math.sin(s * 0.5) * 8 };
  p.near(mix(195, 204, close), mix(540, 566, close), 1 + 0.12 * near + 0.24 * close, Math.max(near, close));
  p.sky(MORNING.map((c, i) => blend(c, EMPTY[i]!, gives)), [0.2, 0.38, 0.52]);
  p.glow(v.x, v.level - 40, 300, '#fff0c0', 0.5 * (1 - gives * 0.6), 1, undefined, 0);
  for (let i = 0; i < 6; i++) bird(p, v.x + Math.cos(time * 0.3 + i) * (40 + i * 12), v.level - 110 + Math.sin(time * 0.4 + i * 2) * 16, 5, time * 5 + i, '#6a5a60', 0.7);
  const grey = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#4a4460'), 0.55 * gives));
  level(p, v, 'land', grey(colours('#e8d0a0', '#b0a878', '#8a8a60')), undefined, undefined, { near: 5 });
  horizon(p, v, rgb('#ffeec0'), rgb('#a8a88c'));
  level(p, v, 'ground', grey(colours('#c88a68', '#8a4c40', '#3c1c28')), undefined, undefined, { far: 7 });
  level(p, v, 'sand', grey(colours('#c85848', '#8c2a3c', '#4a1426')), () => -96, () => 96, { far: 7 }); for (const x of [-96, 96]) level(p, v, 'seam', grey(colours('#ffe0a0', '#f0b860', '#c8843c')), () => x - 5, () => x + 5, { far: 7 });
  p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 1500, gone: 1, far: 6, near: 0.5, dark: rgb('#3a1c28'), light: rgb('#ffd8a0'), alpha: 0.12 });
  const row = new Row(p, v), haze = blend(rgb('#f4cc98'), rgb('#5a5470'), gives);
  arches(p, row, 'bay', 264, 2.5, haze, 0.04 + 0.34 * gives, (q, k, z) => { const on = 1 - ease(540.6 + (6.6 - z) * 0.5, 542 + (6.6 - z) * 0.5, s); p.glow(q.x, q.y - 276 * k, 90 * k, '#ffc060', 0.6 * on, 1, undefined, 0); p.glow(q.x, q.y - 280 * k, 9 * k, '#fff4c8', on, 1.7); if (z < 5) touchable('hall', q.x, q.y - 250 * k, 50 * k); });
  const sun: Lit = { x: v.x + 20, y: v.level - 120, colour: gives > 0.5 ? '#f0c0a0' : '#ffe0a0', much: 1 - 0.3 * gives };
  // The king: still, then both hands go up to the crown, and he goes down with it.
  const LIFT: Pose = { near: [16, -192], far: [4, -192], head: 0.12, open: 0.7, brow: 0.2 }, HOLD: Pose = { near: [40, -140], far: [44, -140], head: 0.34, curl: 0.16, open: 0.8 }, GIVE: Pose = { hip: [-10, -58], knee: [22, -8], foot: [-26, -5], knee2: [24, -52], foot2: [26, -5], lean: 0.62, curl: 0.42, head: 0.2, near: [74, -16], far: [78, -16], open: 0.9 };
  const OPEN: Pose = { near: [30, -96], far: [34, -100], head: 0.42, open: 1, brow: -0.6, curl: 0.16 }, BEG: Pose = { ...PRAY, head: 0.46, lean: 0.1, curl: 0.26, brow: -0.4 };
  const king = play([[537.6, STAND], [538.8, LIFT], [539.4, LIFT], [540.2, HOLD], [540.7, HOLD], [541.9, GIVE], [542.3, GIVE], [543.5, STAND], [543.9, STAND], [544.5, OPEN], [545, OPEN], [545.7, BEG]], s);
  const kAt = put({ x: v.x + (-70 - v.aside) / 1.18, y: v.level + v.high / 1.18, size: 1 / 1.18 }, 1.36), crown = ease(538.7, 539.3, s);
  // The queen and the boy stand behind him. When his hands are empty she draws the child to herself.
  row.put(mix(-250, -206, ease(542, 544.5, s)), 1.5, 120, (q) => {
    const at = put(q, 1.3), hold = ease(543.4, 544.6, s); shade(p, at);
    const b: At = { x: at.x + 34 * at.sx, y: at.y, sx: at.sx * SMALL, sy: at.sy * SMALL };
    shade(p, b); actor(p, b, BOY, { head: 0.06 - 0.3 * hold, near: [6, -74] }, sun, { time, fog: [haze, 0.14] });
    actor(p, at, { ...QUEEN, gold: bare < 0.5 }, towards({ head: 0.1, near: [22, -92], far: [26, -90] }, { head: 0.36, near: [36, -84], far: [40, -96], lean: 0.08 }, hold), sun, { time, fog: [haze, 0.14] });
    touchable('queen', at.x, at.y - 120 * at.sy, 44 * at.sy); touchable('rohita', b.x, b.y - 90 * b.sy, 60 * b.sy);
  });
  // The sage.
  row.put(96, 1.2, 90, (q) => {
    const at = put(q, 1.38, true), ASK: Pose = { near: [58, -124], far: [10, -76], open: 1, head: 0.04, brow: 0.6 }, TAKEN: Pose = { near: [26, -90], far: [10, -76], head: 0.3, open: 0.5 };
    shade(p, at); p.glow(at.x, at.y - 150 * at.sy, 170 * at.sy, '#ffb060', 0.2, 1, undefined, 0);
    actor(p, at, SAGE, play([[535.6, { ...TAKEN, head: 0.02 }], [537, ASK], [541.2, ASK], [542.2, TAKEN], [542.8, TAKEN], [543.6, ASK]], s), sun, { time }); staff(p, { ...at, x: at.x - 17 * at.sx, y: at.y - 92 * at.sy }, sun, -0.04, { up: 118, down: 92 });
    touchable('vishvamitra', at.x, at.y - 130 * at.sy, 50 * at.sy);
  });
  row.put(-70, 1.18, 90, () => {
    shade(p, kAt); p.glow(kAt.x, kAt.y - 130 * kAt.sy, 190 * kAt.sy, '#ffe0a0', 0.26 * (1 - gives), 1, undefined, 0);
    const wears: Look = bare > 0.5 ? BARK : crown > 0.5 ? { ...KING, style: 'long' } : KING, j = actor(p, kAt, wears, king, sun, { time });
    p.glow(kAt.x + 12 * kAt.sx, kAt.y - 90 * kAt.sy, 170 * kAt.sy, '#fff0c0', 0.75 * Math.sin(bare * Math.PI), 1, undefined, 0);
    // The crown in his hands, and then on the floor between them.
    if (crown > 0.5) { const down = ease(541.8, 542.2, s), [hx, hy] = inPicture(kAt, [(j.near[0] + j.far[0]) / 2 + 4, j.near[1] - 2]), gx = kAt.x + 82 * kAt.sx, gy = kAt.y - 1; circlet(p, { x: mix(hx, gx, down), y: mix(hy, gy, down), sx: kAt.sx, sy: kAt.sy }, sun, 1); p.glow(mix(hx, gx, down), mix(hy, gy, down) - 8, 50, '#ffe08a', 0.4, 0.8, undefined, 0); }
    touchable('harishchandra', kAt.x, kAt.y - 130 * kAt.sy, 50 * kAt.sy);
  });
  row.draw();
  const call = answer('harishchandra') * (1 - bare) + answer('vishvamitra') * 0.5; if (call > 0) for (let i = 0; i < 30; i++) { const u = (hash(i, 6) + time * (0.34 + hash(i, 7) * 0.2)) % 1; p.glow(mix(140, 262, u), 486 - Math.sin(u * 3.14) * (70 + hash(i, 9) * 60), 5 + hash(i, 10) * 5, '#ffe07a', call * Math.sin(u * 3.14)); }
  // A pillar of the hall, close to the eye.
  p.camera = { x: 0, y: 0, size: 1 };
  const px = 195 + p.wide * 0.83 + 50 * close - look * 90, stone = (c: string) => blend(rgb(c), rgb('#2a2440'), 0.4 * gives);
  thing(p, { x: px, y: 0, sx: 1, sy: 1 }, sun, (b) => {
    b.loft([[4, -30], [0, 300], [2, 640], [-2, 900]], [[130, -30], [126, 300], [128, 640], [130, 900]], stone('#54242e'));
    for (let i = 0; i < 4; i++) b.line([[12 + i * 13, 96], [9 + i * 13, 300], [11 + i * 13, 700]], 1.6, stone('#8c4a44'), 0.6 - i * 0.1);
    for (const y of [66, 716]) { b.loft([[-9, y], [-9, y + 18]], [[130, y], [130, y + 18]], stone('#6c3434')); for (let i = 0; i < 6; i++) b.line([[2 + i * 11, y + 9], [6 + i * 11, y + 9]], 4, stone('#e0a860'), 0.7); }
  });
}
/** The king's crown by itself. */
export function circlet(p: Painter, at: At, lit: Lit, alpha: number): void { p.oval(at.x, at.y, 12 * Math.abs(at.sx), 3 * at.sy, rgb('#6a3418'), alpha); for (let i = 0; i < 5; i++) { const x = (i - 2) * 5.4, h = 22 - Math.abs(i - 2) * 3.4; p.strip('circlet', [at.x + (x - 3) * at.sx, at.y, ...rgb('#b87830'), alpha, at.x + (x + 3) * at.sx, at.y, ...rgb('#b87830'), alpha, at.x + x * at.sx, at.y - h * at.sy, ...rgb(i > 2 && lit.x > at.x ? '#fff0b0' : '#f0c060'), alpha]); } p.line([[at.x - 13 * at.sx, at.y - 3 * at.sy], [at.x + 13 * at.sx, at.y - 3 * at.sy]], 5 * at.sy, '#e8b04c', alpha); }

const LATE = colours('#4a6a9c', '#a89cb0', '#f0b080', '#ffd898', '#ffd898'), LOW = colours('#2c3466', '#7a5a80', '#e0785c', '#ffb468', '#ffb468');
/** How far they have gone by now. At the end of the month they stand still. */
const way = (s: number): number => { const t = Math.min(s, 553.6) - 546, r = Math.min(2.2, Math.max(0, s - 553.6)); return 74 * (t + r - (r * r) / 4.4); };
/** The three go on foot, along her bank, small under a great sky. Kashi comes up before them. Then he stands still and looks into his hand. */
export function exile(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, late = ease(547, 559, s), gone = way(s), close = ease(546, 560, s), halt = ease(553.8, 555.6, s);
  const v: View = { x: 195 - look * 60, level: 470, high: 230, aside: gone };
  p.near(mix(195, 214, halt), mix(422, 566, halt), 1 + 0.5 * halt, halt);
  p.sky(LATE.map((c, i) => blend(c, LOW[i]!, late)), [0.22, 0.4, 0.56]);
  const sx = v.x + 76 - gone * 0.02, sy = v.level - mix(120, 30, late); p.glow(sx, sy, 320, '#ffb060', 0.42, 1, undefined, 0); p.glow(sx, sy, 30, '#fff4d0', 1);
  for (let i = 0; i < 5; i++) p.glow(195 - p.wide - 100 + wrap(hash(i, 1) * 1400 + time * 5 - gone * 0.1, p.wide * 2 + 200) - look * 20, 130 + i * 50, 170, i % 2 ? '#ffc0a0' : '#ffe0c0', 0.26, 0.13, undefined, 0);
  for (let i = 0; i < 5; i++) bird(p, 90 + i * 22 + Math.sin(time * 0.2 + i) * 20, 250 - i * 9, 5, time * 6 + i, '#5a3a50', 0.8);
  // She flows behind them, and the city stands on her far bend.
  level(p, v, 'water', colours('#ffd8a0', '#b08c8c', '#4c5470'), undefined, undefined, { near: 2.2 });
  waves(p, v, { gone: 0, time, n: 80, light: '#fff0c8', dark: '#4a5068', alpha: 0.5, from: () => -9999, to: () => 9999 });
  const haze = rgb('#f8bc88'), tall = mix(40, 112, close);
  for (let i = 0; i < 9; i++) { const x = v.x + mix(330, 118, ease(546, 557, s)) + (i - 2.4) * tall * 0.66; p.plate('houses', { x, y: v.level + 4, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [[3, 2, 0, 1, 1, 2, 3, 0, 2][i]!, HOUSES], size: tall * (0.84 + hash(i, 3) * 0.4 + (i === 3 ? 0.3 : 0)), fog: [haze, mix(0.72, 0.4, close)], alpha: ease(546.4, 549, s) }); } if (close > 0.3) touchable('city', v.x + 130, v.level - tall * 0.5, tall * 0.5 + 14);
  horizon(p, v, rgb('#ffd8a0'), rgb('#b08878'), 6);
  p.glow(sx, v.level + 20, 200, '#ffe0a8', 0.4, 0.2, undefined, 0);
  level(p, v, 'sand', colours('#e8b080', '#a8684c', '#3c2030'), undefined, undefined, { far: 2.3 }); level(p, v, 'lip', colours('#fff0cc', '#ffe0b0', '#e8b890'), undefined, undefined, { far: 2.34, near: 2.24, alpha: 0.6 });
  p.marks('cracks', { x: v.x - gone / 2, y: v.level, eye: v.high, half: 1400, gone: 1, far: 2.2, near: 0.5, dark: rgb('#4a2428'), light: rgb('#d89878'), alpha: 0.14 });
  const sun: Lit = { x: sx, y: sy, colour: '#ffcf8c' }, row = new Row(p, v), K = 0.98, Z = 1.22;
  for (let i = 0; i < 4; i++) { const x = gone - 900 + wrap(i * 820 + 260 - gone, 3280); row.put(x, 2.16, 420, (q) => { p.plate('broad', { x: q.x, y: q.y, sx: i % 2 ? 1 : -1, sy: 1 }, { part: [i % TREES, TREES], size: (560 + hash(i, 4) * 130) * q.size, fog: [rgb('#8a5868'), 0.66] }); }); }
  // His people reach after him, and stay behind.
  for (let i = 0; i < 4; i++) { const x = -96 - i * 46 + Math.min(1, (s - 546) * 0.7) * 60; row.put(x, 1.5 + (i % 2) * 0.16, 60, (q) => { const at = put(q, K + 0.06), up = ease(546.6 + i * 0.3, 548 + i * 0.3, s); shade(p, at); actor(p, at, { dress: i % 2 ? 'sari' : 'dhoti', cloth: ['#8a5a48', '#6a3a50', '#9a7a58', '#5a4a60'][i]!, over: ['#9a6a50', '#7c4458', '#a88a60', '#6a5468'][i]!, hem: '#d8a870', top: 'band', style: i % 2 ? 'veil' : 'short' }, towards({ head: 0.1 }, { near: [58, -138 - i * 6], far: [54, -120], lean: 0.2, open: 1, brow: -0.8 }, up), sun, { time: time + i, fog: [haze, 0.2] }); if (q.x > 30) touchable('people', q.x, q.y - 100 * at.sy, 50); }); }
  row.draw();
  const at = (x: number, k = K): At => put({ x: v.x + x, y: v.level + v.high / Z, size: 1 / Z }, k), go = gone / K, slow = 1 - ease(554.4, 555.8, s), long = (a: At) => { p.strip('cast', [a.x - 14 * a.sy, a.y, ...rgb('#3a1c28'), 0.5, a.x + 16 * a.sy, a.y, ...rgb('#3a1c28'), 0.5, a.x - 120 * a.sy, a.y + 120 * a.sy, ...rgb('#3a1c28'), 0, a.x - 50 * a.sy, a.y + 120 * a.sy, ...rgb('#3a1c28'), 0]); };
  const dust = (a: At) => { for (let i = 0; i < 4; i++) { const u = (i / 4 + time * 0.5) % 1; p.glow(a.x - 20 - u * 26, a.y - u * 12, 12 + u * 24, '#ffd8a8', 0.24 * (1 - u) * slow, 0.5, undefined, 0); } };
  // The queen with the boy by the hand. He looks back to the people who call, and she draws him on.
  const qAt = at(-58), bAt = at(-26, K * SMALL), back = ease(549.4, 550.2, s) * (1 - ease(551.4, 552, s)), tired = ease(552.4, 554, s);
  long(qAt); long(bAt); dust(qAt);
  actor(p, bAt, { ...BOY }, { ...towards(STAND, walks(go / SMALL, 0.8 * slow), slow), head: 0.1 + 0.3 * tired - 0.5 * back, lean: 0.04 - 0.1 * back, far: [-22, -116], near: [6, -62] }, sun, { time });
  actor(p, qAt, { ...POOR, gold: false }, towards({ ...STAND, head: 0.3, near: [17, -72], far: [20, -74] }, { ...walks(go + 12, 0.9), near: [17, -72], head: 0.16 + 0.1 * back }, slow), sun, { time });
  touchable('queen', qAt.x, qAt.y - 120 * qAt.sy, 44); touchable('rohita', bAt.x, bAt.y - 60, 34);
  // He goes ahead. The month is over: he stops, turns up his hand, and there is nothing in it.
  const kAt = at(52), LOOKS: Pose = { near: [34, -112], far: [12, -74], open: 1, head: 0.5, curl: 0.22, brow: -0.7 }, SINKS: Pose = { near: [26, -66], far: [12, -70], open: 0.7, head: 0.62, curl: 0.32, lean: 0.06, brow: -1 };
  long(kAt); dust(kAt); actor(p, kAt, BARK, s < 554.8 ? towards(STAND, walks(go, 1), slow) : play([[555, STAND], [556, LOOKS], [557.2, LOOKS], [558.4, SINKS]], s), sun, { time }); touchable('harishchandra', kAt.x, kAt.y - 120 * kAt.sy, 46);
  p.camera = { x: 0, y: 0, size: 1 };
  // Thorn and stones of the road, close by.
  const road: Lit = { ...sun, x: 195, y: 420 }; for (let i = 0; i < 9; i++) { const x = 195 - p.wide - 160 + wrap(i * 170 + hash(i, 7) * 90 - gone * 1.5, p.wide * 2 + 340); p.oval(x, 846, 90 + hash(i, 8) * 60, 44 + hash(i, 9) * 30, rgb('#150a16'), 1); blades(p, { x, y: 824 - hash(i, 9) * 16, sx: 0.9, sy: 0.9 }, road, { n: 9, wide: 130, high: 60 + hash(i, 3) * 80, time, colour: '#180c18', seed: i }); }
  const call = answer('people'); if (call > 0) for (let i = 0; i < 20; i++) { const u = (hash(i, 7) + time * 0.5) % 1; p.glow(195 + (hash(i, 8) - 0.5) * 340, 700 - u * 200, 8, '#ffe2a0', call * (1 - u)); }
}

const SUNSET = colours('#2a2c5c', '#70507c', '#d8705c', '#ffb060', '#ffb060'), DARK = colours('#0c1030', '#221e48', '#54344e', '#8a4a4c', '#8a4a4c');
/** In a street of Kashi, while the Sun goes down. She gives herself, the boy hangs on to her and is drawn away too. He reaches after them. Then he holds out his own two hands. */
export function parting(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, night = ease(563, 573.5, s), away = ease(566, 571.4, s), close = ease(558.6, 562, s) * (1 - 0.5 * ease(565, 568, s)) + 0.34 * ease(569, 571.4, s);
  const v: View = { x: 195 - look * 60, level: 420, high: 262, aside: mix(-18, 46, away) };
  p.near(mix(190, 212, away), mix(566, 540, away), 1 + 0.62 * close, close);
  p.sky(SUNSET.map((c, i) => blend(c, DARK[i]!, night)), [0.18, 0.36, 0.5]);
  const sunX = v.x + 30, sunY = v.level - 22 + 70 * night; p.glow(sunX, v.level - 10 + 60 * night, 320, '#ff9a50', 0.5 * (1 - night * 0.7), 1, undefined, 0); p.glow(sunX, sunY, 30, '#fff0c0', 1 - ease(0.1, 0.6, night));
  const haze = blend(rgb('#f09a68'), rgb('#4a3050'), night), dusk = (c: readonly Rgb[]) => c.map((x) => blend(x, rgb('#1c1838'), 0.55 * night));
  horizon(p, v, blend(rgb('#ffc080'), rgb('#7a4450'), night));
  level(p, v, 'ground', dusk(colours('#f0b078', '#985a4c', '#341a28')), undefined, undefined, { near: 0.4 });
  p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 900, gone: 1.5, far: 9, near: 0.5, dark: rgb('#4a2430'), light: rgb('#d08c70'), alpha: 0.16 });
  const row = new Row(p, v);
  for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1, z = 2.1 + (i >> 1) * 1.15; for (const out of [0, 1, 2]) row.put(side * (640 + out * 620 + hash(i, 1) * 50), z + out * 0.02, 330, (q) => { p.plate('houses', { x: q.x, y: q.y, sx: side, sy: 1 }, { part: [(i + out + (i >> 2)) % HOUSES, HOUSES], size: 880 * q.size, fog: [haze, Math.min(0.85, 0.2 + z * 0.075)] }); }); }
  const sun: Lit = { x: sunX, y: v.level - 60, colour: night > 0.6 ? '#e88a68' : '#ffc080', much: 1 - 0.25 * night };
  const low: Lit = { ...sun, y: v.level - 10 };
  // Her hand on his arm: she says it. He turns his face away.
  const kAt = put({ x: v.x + (-76 - v.aside) / 1.2, y: v.level + v.high / 1.2, size: 1 / 1.2 }, 1.36), go = ease(566, 571.4, s), qz = mix(1.2, 2.2, go), qx = mix(18, 430, go);
  const qAt = put({ x: v.x + (qx - v.aside) / qz, y: v.level + v.high / qz, size: 1 / qz }, 1.34, s < 565.6), pulled = ease(564.8, 565.6, s), step = (go * 560) / 1.34;
  const fog = (z: number): readonly [Rgb, number] => [haze, Math.max(0, Math.min(0.5, (z - 1.25) * 0.4))];
  row.put(qx + 92, qz - 0.02, 120, (q) => {
    // The old man. His hand closes on her wrist.
    const come = ease(562.6, 564.6, s), leads = s > 565.6, at = put({ ...q, x: q.x + 190 * (1 - come) * q.size }, 1.26, !leads), pose = leads ? { ...walks(step + 8, 0.8 * Math.sin(go * Math.PI) ** 0.4), far: [-44, -96] as const, near: [10, -72] as const, curl: 0.34, head: 0 } : { ...(come < 1 ? walks(come * 140, 0.8) : STAND), curl: 0.34, lean: 0.1, near: [mix(20, 46, pulled), mix(-92, -98, pulled)] as const, far: [24, -84] as const, head: -0.1 };
    shadow(p, at, low); actor(p, at, OLD, pose, sun, { time, fog: fog(qz) }); touchable('buyer', at.x, at.y - 120 * at.sy, 46 * at.sy);
  });
  row.put(qx, qz, 120, () => {
    shadow(p, qAt, low);
    const SAYS: Pose = { near: [52, -126], far: [44, -108], head: 0.02, lean: 0.06, open: 0.8, brow: 0.5 }, DOWN: Pose = { near: [20, -84], far: [16, -78], head: 0.4, curl: 0.14 };
    const gone: Pose = { ...walks(step, 0.8 * Math.sin(go * Math.PI) ** 0.4), far: [46, -98], near: [-20, -92], head: -0.06, lean: -0.05, brow: -1 };
    actor(p, qAt, POOR, s < 565.6 ? play([[559.6, DOWN], [560.6, SAYS], [563.4, SAYS], [564.6, DOWN]], s) : gone, sun, { time, fog: fog(qz) }); touchable('queen', qAt.x, qAt.y - 130 * qAt.sy, 40 * qAt.sy);
  });
  // The boy has both arms round her. When she is taken he hangs on, and his feet drag.
  row.put(qx - mix(8, 34, pulled), qz - 0.04, 80, (q) => {
    const at = put({ ...q }, 1.34 * SMALL), hang = pulled * (1 - ease(570, 571.4, s)), HOLDS: Pose = { near: [34, -108], far: [36, -100], head: 0.3, lean: 0.12, curl: 0.1, open: 0.2, brow: -0.8 }, DRAGS: Pose = { hip: [-34, -76], knee: [-24, -36], foot: [-62, -8], knee2: [-42, -34], foot2: [-84, -7], lean: 0.5, curl: 0.1, head: -0.4, near: [46, -124], far: [50, -112], open: 0.1, brow: -1 };
    shadow(p, at, low); actor(p, at, BOY, towards(HOLDS, { ...DRAGS, hip: [-34 + Math.sin(s * 7) * 3 * hang, -76] }, hang), sun, { time, fog: fog(qz) }); touchable('rohita', at.x, at.y - 70 * at.sy, 50 * at.sy);
  });
  // The king.
  row.put(-76, 1.21, 90, () => {
    const TURNED: Pose = { head: 0.5, curl: 0.2, near: [8, -78], far: [14, -80], brow: -1 }, REACH: Pose = { lean: 0.28, curl: 0.12, near: [64, -132], far: [50, -112], foot: [26, -5], foot2: [-20, -5], hip: [6, -99], head: -0.16, open: 1, brow: -1 }, SINK: Pose = { ...KNEEL, head: 0.5, curl: 0.34, near: [16, -48], far: [22, -46], open: 0.6, brow: -1 }, SELLS: Pose = { ...KNEEL, head: 0.34, curl: 0.2, near: [48, -98], far: [52, -94], open: 0.9 };
    shadow(p, kAt, low); actor(p, kAt, BARK, play([[560.4, { head: 0.2, curl: 0.16 }], [562, TURNED], [565.8, TURNED], [566.8, REACH], [568.2, REACH], [569.6, SINK], [570.4, SINK], [571.4, SELLS]], s), sun, { time }); touchable('harishchandra', kAt.x, kAt.y - 110 * kAt.sy, 50 * kAt.sy);
  });
  // The keeper of the burning ground comes with his long staff, and lays a hand on the two that are held out.
  const sold = ease(568.8, 571.2, s);
  if (sold > 0) row.put(mix(330, 52, sold), 1.24, 90, (q) => { const at = put(q, 1.42, true), take = ease(571.6, 572.6, s); shadow(p, at, low); const pose: Pose = { ...(sold < 1 ? walks(sold * 200, 0.9) : STAND), near: [mix(20, 50, take), mix(-100, -92, take)], far: [22, -118], head: 0.16 }; staff(p, { ...at, x: at.x + 24 * at.sx, y: at.y - 118 * at.sy }, sun, 0.03, { up: 96, down: 116 }); actor(p, at, KEEPER, pose, sun, { time }); p.glow(at.x, at.y - 200 * at.sy, 60, '#ff8a4a', 0.2 + 0.5 * answer('keeper'), 1, undefined, 0); touchable('keeper', at.x, at.y - 130 * at.sy, 46 * at.sy); });
  row.draw();
  p.camera = { x: 0, y: 0, size: 1 };
  // The corner of a house, from where we see it.
  slab(p, 195 - p.wide - 20, 770 + 12 * close, 195 + p.wide + 20, 900, '#160a16', '#a86048'); for (const [x, k] of [[52, 1.7], [-38, 1.2]] as const) pot(p, { x: 195 - Math.min(p.wide, 420) + 52 + (x - 52) * 1.2 - look * 90, y: 792 + 12 * close, sx: k, sy: k }, { ...sun, x: 260, y: 300 }, '#2c141c');
}

/** Flames over some wood, and the smoke that goes up from it. */
function fire(p: Painter, x: number, y: number, k: number, time: number, seed: number, alpha: number, leap = 1): void {
  p.glow(x, y - 20 * k, 190 * k, '#ff8a3a', 0.4 * alpha, 0.9, undefined, 0);
  // Tongues of fire, each from broad to nothing, and the brightest in the middle.
  for (let j = 0; j < 7; j++) { const u = (j - 3) / 3, h = (96 - 50 * Math.abs(u)) * leap * (0.8 + 0.3 * Math.sin(time * 7 + j * 1.9 + seed)), w = (13 - 4 * Math.abs(u)) * k, a = x + u * 34 * k, d = Math.sin(time * 5 + j + seed) * 9 * k, hot = rgb('#fff0b0'), red = rgb('#e8542a'), t = (q: number): [number, number] => [a + d * q * q, y - 8 * k - h * k * q]; for (const side of [-1, 1]) p.light([0, 0.25, 0.5, 0.75, 1].flatMap((q) => { const [cx, cy] = t(q), b = w * (1 - q) * (0.7 + 1.1 * q), c = blend(hot, red, q); return [cx + side * b * 1.3, cy, ...c, 0, cx, cy, ...c, 0.8 * alpha * (1 - q * 0.8)]; })); }
  for (let j = 0; j < 8; j++) { const u = (hash(j, seed) + time * (0.8 + hash(j, seed + 1) * 0.7)) % 1; p.glow(x + ((hash(j, seed + 2) - 0.5) * 66 * (1 - u * 0.8) + Math.sin(time * 5 + j) * 5 * u) * k, y - (14 + u * 84 * leap) * k, (27 - u * 17) * k, u < 0.3 ? '#fff0b0' : u < 0.65 ? '#ffae4a' : '#e8542a', 0.7 * (1 - u * 0.8) * alpha, 1.6, undefined, 0); }
  for (let j = 0; j < 5; j++) { const u = (j / 5 + time * 0.06 + seed * 0.1) % 1; p.glow(x + (Math.sin(u * 5 + seed) * 30 * u + u * 70) * k, y - (70 + u * 330) * k, (34 + u * 110) * k, '#a88a98', 0.13 * Math.sin(u * 3.14) * alpha, 1, undefined, 0); }
}
const ASH = colours('#0a0c22', '#251c44', '#7a3c50', '#b0604e', '#b0604e'), HEAVEN = colours('#5a86c0', '#b8b4cc', '#f8cf9c', '#ffebb8', '#ffebb8');
const CARRIES: Pose = { near: [34, -92], far: [40, -94], head: 0.44, lean: -0.04, curl: 0.1, open: 0.8, brow: -1 }, LAP: Pose = { ...HEELS, near: [44, -40], far: [30, -36], head: 0.42, curl: 0.34, lean: 0.16, open: 0.8, brow: -1 };
/** Treta yuga. He tends the fires. She comes out of the dark with their son in her arms. They are strangers, until she hears his voice. Then the staff falls. */
export function burning(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, open = ease(594, 599, s), rise = ease(596.6, 599, s), wide = ease(573, 579, s), peak = ease(585, 591.4, s) * (1 - ease(594, 598, s));
  const v: View = { x: 195 - look * 60, level: 452, high: 250, aside: mix(-70, 0, wide) + Math.sin(s * 0.4) * 8 };
  p.near(mix(mix(230, 195, wide), 176, peak), mix(560, 604, peak), 1 + 0.08 * wide + 0.74 * peak, Math.min(1, 0.3 * wide + peak));
  p.sky(ASH.map((c, i) => blend(c, HEAVEN[i]!, open)), [0.2, 0.38, 0.535]);
  for (let i = 0; i < 46; i++) p.glow(195 + (hash(i, 1) - 0.5) * p.wide * 2.1, hash(i, 2) * 400, 1.5 + hash(i, 3) * 1.6, '#eef0ff', (1 - open) * (0.3 + 0.6 * Math.sin(time + i * 2) ** 2));
  p.glow(v.x, 300, 420, '#fff0c0', 0.16 * open, 1, undefined, 0);
  const warm = (c: readonly Rgb[], to: string) => c.map((x) => blend(x, rgb(to), 0.5 * open));
  // She goes by behind the ground.
  level(p, v, 'her', warm(colours('#c87a62', '#6a4a6c', '#2a2c50'), '#a8d0cc'));
  p.marks('flow', { x: v.x, y: v.level, eye: v.high, half: 1700, gone: time * 0.14, far: 11, near: 0.5, dark: rgb('#2a2c50'), light: rgb('#ffd0a0'), alpha: 0.2 });
  waves(p, v, { gone: 0, time, n: 70, light: '#ffd8a8', dark: '#2a2848', alpha: 0.5 });
  horizon(p, v, blend(rgb('#d07a5c'), rgb('#fff0c8'), open), blend(rgb('#4a2c48'), rgb('#b0a084'), open), 11);
  level(p, v, 'ground', warm(colours('#6a4450', '#40283a', '#150c18'), '#d8b080'), undefined, undefined, { far: 2.9 });
  p.marks('cracks', { x: v.x, y: v.level, eye: v.high, half: 1200, gone: 2, far: 2.9, near: 0.5, dark: rgb('#1e1222'), light: rgb('#c07860'), alpha: 0.16 });
  const haze = blend(rgb('#7a4050'), rgb('#f8dcae'), open), row = new Row(p, v), fog = (z: number): readonly [Rgb, number] => [haze, Math.min(0.6, Math.max(0, z - 1.2) / 5)];
  for (const [i, x, z] of [[0, -560, 2.5], [1, 520, 2.7], [2, 250, 2.3], [3, -900, 2.2], [4, 980, 2.4], [5, -1400, 2.6], [6, 1500, 2.5]] as const) row.put(x, z, 140, (q) => { const k = 1.3 * q.size; p.plate('pyre', { x: q.x, y: q.y, sx: k, sy: k }, { fog: fog(z) }); fire(p, q.x, q.y, k, time, i * 5 + 3, 1 - open * 0.75, 1 + answer('fires') * 0.6); touchable('fires', q.x, q.y - 40 * k, 44 * k + 8); });
  for (let i = 0; i < 5; i++) row.put([-760, 700, -1180, 1240, 420][i]!, 2.1 + hash(i, 5) * 0.5, 130, (q) => { p.plate('wood', { x: q.x, y: q.y, sx: q.size, sy: q.size }, { fog: fog(2.4) }); });
  // The fire between them lights them both. Until she comes he stirs it, and sparks go up.
  const fx = v.x + (10 - v.aside) / 1.62, fy = v.level + v.high / 1.62, lit: Lit = { x: mix(fx, v.x, open), y: mix(fy - 30, 250, open), colour: open > 0.5 ? '#fff0c0' : '#ffbd72', much: 1 + 0.12 * Math.sin(time * 9) * (1 - open) };
  const arrive = ease(573, 576.4, s), stir = ease(576, 576.8, s) * (1 - ease(580.4, 581.4, s)) * (0.5 + 0.5 * Math.sin(s * 2.4)), step = ease(584.6, 586.4, s);
  p.glow(fx, fy + 30, 330, '#ff8a48', 0.34 * (1 - open) * (1 + 0.1 * Math.sin(time * 8)), 0.34, undefined, 0);
  row.put(10, 1.62, 120, (q) => { const k = 1.12 * q.size; p.plate('pyre', { x: q.x, y: q.y, sx: k, sy: k }, { fog: [haze, 0.1] }); fire(p, q.x, q.y, k, time, 50, 1 - open, 1 + answer('fires') * 0.6 + stir * 0.3);
    for (let i = 0; i < 18; i++) { const u = (hash(i, 60) + time * 0.5) % 1; p.glow(q.x + Math.sin(u * 7 + i) * 30 * u * k + (hash(i, 61) - 0.5) * 40 * k, q.y - (30 + u * 260) * k, 4.5 * k, '#ffc070', (0.3 + 0.7 * stir) * (1 - u) * (1 - open)); }
    for (let i = 0; i < 16; i++) p.glow(q.x + (hash(i, 30) - 0.5) * 130 * k, q.y - (8 + hash(i, 31) * 30) * k, 15 * k, ['#ff9a8a', '#fff6e0', '#ffc24a'][i % 3]!, open * 0.9); });
  // Him: he tends, he sees a stranger, he hears her, the staff falls, the knees give way, he folds over the child. Then he joins his hands.
  const kx = mix(mix(-240, -112, arrive), -84, step), kAt = put({ x: v.x + (kx - v.aside) / 1.16, y: v.level + v.high / 1.16, size: 1 / 1.16 }, 1.34);
  const sob = ease(590.6, 591.6, s) * (1 - ease(592, 592.8, s)) * Math.sin(s * 5.2), TEND: Pose = { near: [38, -98 - 5 * stir], far: [44, -74], lean: 0.16, curl: 0.22, head: 0.24, open: 0.05 }, SEES: Pose = { near: [34, -112], far: [14, -76], head: 0.06, open: 0.05 }, HEARS: Pose = { ...SEES, lean: 0.14, head: -0.1, brow: 0.9 }, KNOWS: Pose = { near: [40, -104], far: [34, -92], lean: 0.02, curl: 0.02, head: -0.14, open: 1, brow: -1 };
  const FOLD: Pose = { hip: [-32, -38], knee: [6, -7], foot: [-38, -5], knee2: [-2, -7], foot2: [-46, -5], lean: 1.02 + 0.03 * sob, curl: 0.7 + 0.05 * sob, head: 0.1, near: [76, -38], far: [62, -34], open: 0.8, brow: -1 }, ASKS: Pose = { ...KNEEL, near: [27, -96], far: [29, -96], head: -0.34, lean: -0.02, curl: 0, open: 0.1, brow: -0.6 }, HOLDS: Pose = { ...KNEEL, lean: 0.2, curl: 0.2, near: [54, -76], far: [50, -58], head: 0.2, open: 0.7, brow: 0.5 };
  const king = s < 576.4 ? { ...walks((arrive * 128) / 1.34, 1), near: [34, -112] as const } : play([[576.4, TEND], [580.6, TEND], [581.8, SEES], [585.9, SEES], [586.8, HEARS], [587.9, HEARS], [588.4, KNOWS], [589, KNOWS], [589.9, { ...KNEEL, near: [34, -60], far: [30, -56], open: 1, head: 0.1, brow: -1 }], [590.9, FOLD], [592.2, FOLD], [593.4, ASKS], [597.4, ASKS], [599, HOLDS]], s);
  const fell = Math.max(0, s - 588.3), fall = Math.min(1, (fell / 0.75) ** 2), bounce = fell > 0.75 && fell < 1.2 ? Math.sin(((fell - 0.75) / 0.45) * Math.PI) * 0.06 : 0;
  // Her: she comes with the child in her arms, sinks down with him, lifts her face at the voice, and bends again.
  const come = ease(579.4, 582.6, s), sink = ease(582.6, 583.8, s), qAt = put({ x: v.x + (mix(470, 96, come) - v.aside) / 1.14, y: v.level + v.high / 1.14, size: 1 / 1.14 }, 1.3, true);
  const rock = Math.sin(s * 1.7) * 0.05 * ease(588.6, 590, s), LIFTS: Pose = { ...LAP, head: -0.12, curl: 0.16, lean: 0.06, brow: 0.8 }, CRY: Pose = { ...LAP, lean: 0.26 + rock, curl: 0.42 + rock, head: 0.4 }, GLAD: Pose = { ...HEELS, near: [58, -70], far: [52, -56], head: -0.06, lean: 0.16, open: 0.8, brow: 0.7 };
  const queen = come < 1 ? { ...walks((come * 374) / 1.3, 0.8), ...CARRIES, hip: [0, -101] as const } : s < 585 ? towards(CARRIES, LAP, sink) : play([[585.6, LAP], [586.3, LIFTS], [588.4, LIFTS], [589.4, CRY], [596.8, CRY], [598.2, GLAD]], s);
  const bLocal: [number, number] = [mix(38, 52, sink), mix(-98, -32, sink) + 3 * Math.sin(s * 5) * (come < 1 ? 1 : 0)], [hx, hy] = inPicture(qAt, bLocal), gx = v.x + (8 - v.aside) / 1.1, gy = v.level + v.high / 1.1, bk = (1.3 * SMALL) / 1.14;
  const bAt: At = { x: mix(hx, gx, rise), y: mix(hy, gy, rise), sx: bk, sy: bk }, LIMP: Pose = { ...LAID, knee: [44, -14], foot: [66, mix(30, 4, sink)], knee2: [42, -10], foot2: [60, mix(32, 5, sink)], near: [mix(10, -6, sink), mix(40, 6, sink)], head: mix(-0.34, -0.16, sink) };
  const boy = () => { actor(p, bAt, BOY, play([[596.6, LIMP], [597.8, { ...KNEEL, hip: [-10, -30], lean: -0.3, near: [-26, -12], far: [-20, -8] }], [599, { near: [10, -66], far: [30, -96], head: -0.1, open: 0.8, brow: 0.8 }]], s), lit, { time, fog: [haze, 0] }); touchable('rohita', bAt.x, bAt.y - 50 * bk * rise, 46); };
  row.put(kx, 1.16, 200, () => {
    shadow(p, kAt, lit, { long: 190 * (1 - open) }); p.glow(kAt.x, kAt.y - 110 * kAt.sy, 170 * kAt.sy, '#ffe6a8', open * 0.3, 1, undefined, 0);
    if (fell <= 0) { const t = s < 581 ? TEND : SEES, h = actorHand(king, t); staff(p, { x: kAt.x + h[0] * kAt.sx, y: kAt.y + h[1] * kAt.sy, sx: kAt.sx, sy: kAt.sy }, lit, mix(0, -0.5, ease(576, 576.8, s) * (1 - ease(580.6, 581.8, s))) - 0.08 * stir, { up: 92, down: 110 }); }
    else staff(p, { x: kAt.x + mix(36, -6, fall) * kAt.sx, y: kAt.y - 3, sx: kAt.sx, sy: kAt.sy }, lit, -(Math.PI / 2 - 0.02) * (fall - bounce), { up: 202, down: 0 });
    actor(p, kAt, GAUNT, king, lit, { time }); touchable('harishchandra', kAt.x, kAt.y - 100 * kAt.sy, 54 * kAt.sy);
  });
  row.put(mix(470, 96, come), 1.14, 260, () => { shadow(p, qAt, lit, { wide: 58, long: 150 * (1 - open) }); actor(p, qAt, POOR, queen, lit, { time, between: rise < 0.02 ? boy : undefined }); touchable('queen', qAt.x, qAt.y - 90 * qAt.sy, 54 * qAt.sy); });
  if (rise >= 0.02) row.put(8, 1.1, 60, () => { p.glow(bAt.x, bAt.y - 70 * bk, 130, '#fff2c0', 0.5 * rise, 1, undefined, 0); boy(); });
  // The hard master comes once more with his staff. He grows light, and is Dharma.
  const god = ease(597.6, 600, s), shines = ease(599, 601.6, s);
  if (god > 0) row.put(mix(190, 168, god), 1.7, 120, (q) => { const at = put(q, 1.56, true); p.glow(at.x, at.y - 120 * at.sy, 260 * at.sy, '#fff0b8', (0.25 + answer('gods') * 0.3) * god + 0.3 * shines, 1.2, undefined, 0); staff(p, { ...at, x: at.x + 24 * at.sx, y: at.y - 118 * at.sy }, lit, 0.03, { up: 96, down: 116, colour: shines > 0.5 ? '#f0c060' : undefined }); actor(p, at, { ...KEEPER, style: 'locks' }, { near: [30, -128], far: [22, -118], head: 0.12, open: 0.9 }, { ...lit, x: at.x + 60 * (god - 1), y: at.y - 400 }, { time, alpha: god, fog: [rgb('#ffe6a8'), mix(0.06, 0.74, shines)] }); touchable('gods', at.x, at.y - 130 * at.sy, 60); });
  row.draw();
  if (open > 0) {
    // Heaven opens: light without a shape, and flowers.
    for (let i = 0; i < 9; i++) { const a = -2.7 + (i / 8) * 2.26, l = 620, c = (k: number) => [...rgb('#fff0b8'), k]; p.light([195 - look * 20 + Math.cos(a) * 240 - 40, -170, ...c(0), 195 - look * 20 + Math.cos(a) * 240 + 40, -170, ...c(0.16 * open), 195 - Math.cos(a) * l - 60, 60 - Math.sin(a) * l, ...c(0), 195 - Math.cos(a) * l + 110, 60 - Math.sin(a) * l, ...c(0)]); }
    for (let i = 0; i < 13; i++) p.glow(195 + (i - 6) * 40 + Math.sin(time * 0.5 + i) * 8, 176 + (i % 3) * 16 + Math.abs(i - 6) * 10, 96, '#fff6e4', 0.24 * open, 0.55, undefined, 0);
    touchable('gods', 195, 200, 70);
    const falls = ease(595, 597.4, s) * (1 + answer('gods')), n = Math.round(60 * Math.min(2, p.wide / 195));
    for (let i = 0; i < n; i++) { const u = (hash(i, 40) + time * (0.1 + hash(i, 41) * 0.08)) % 1; p.glow(195 + (hash(i, 42) - 0.5) * p.wide * 2 + Math.sin(time * 1.4 + i) * 16, 220 + u * 500, 6 + hash(i, 43) * 6, ['#ff8a7a', '#fff4dc', '#ffc24a', '#ffb0b8'][i % 4]!, falls * 0.9 * Math.min(1, u * 5, (1 - u) * 4)); }
  }
  p.camera = { x: 0, y: 0, size: 1 };
  // Wood for the next one, close to the eye.
  const nearLit: Lit = { ...lit, x: 195, y: 560, much: 0.9 }, low = 838 + 34 * peak; logs(p, { x: 195 - Math.min(p.wide, 460) + 34 - look * 90, y: low, sx: 1.7, sy: 1.5 }, nearLit, 4, '#1c0e16'); pot(p, { x: 195 + Math.min(p.wide, 460) - 46 - look * 90, y: low + 4, sx: 1.5, sy: 1.5 }, nearLit, '#241018');
}
/** Where the near hand of a pose is, or of another if it hangs. */
const actorHand = (a: Pose, b: Pose): readonly [number, number] => a.near ?? b.near ?? [20, -100];
