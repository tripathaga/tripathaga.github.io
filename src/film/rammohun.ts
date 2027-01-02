import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { rgb, type At, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { colours, horizon, level, Row, waves, type View } from './prayag.ts';
import { fade, foot } from './puja-then.ts';
import { flame } from './kali-then.ts';
import { shore } from './nadia-then.ts';
import { front } from './dakshineswar.ts';
import { inPicture, play, SIT, thing, towards, walks, type Look, type Pose } from './act.ts';
import { role, stage } from './cast.ts';
import { edge, frame } from './fore.ts';
import { touchable, type Moving } from './things.ts';
import { puffs } from './plassey.ts';

/** The burning of widows, and Rammohun Roy, who fought it. No burning is shown: only her water, with the smoke in it. `s` counts from where this stretch begins. */
const MORN = colours('#6c94b4', '#b4c8cc', '#f0e0cc', '#fce4bc', '#fce4bc'), DULL = colours('#3c4454', '#6c6c78', '#a89890', '#d0b49c', '#d0b49c'), LATE = colours('#3c3858', '#7c5868', '#c4806c', '#eca87c', '#eca87c'), DARK = colours('#050818', '#0c1430', '#18244c', '#303860', '#303860');
const BRIDE: Look = { dress: 'sari', cloth: '#d8cdb8', hem: '#c8342c', over: '#d8cdb8', style: 'veil', skin: '#4c2a1a', girth: 0.86 }, WIDOW: Look = { dress: 'sari', cloth: '#d4d0c8', hem: '#e8e4dc', over: '#d4d0c8', style: 'veil', skin: '#4c2a1a', girth: 0.9 }, ROY: Look = { dress: 'robe', cloth: '#d8d0bc', hem: '#f0e0b0', over: '#3c4c6c', top: 'covered', style: 'turban', skin: '#4c2c1c', girth: 1.08 };
const KIN: readonly Look[] = (['#8c5c34', '#54603c', '#6c3c3c', '#4c4c64'] as const).map((over, i) => ({ dress: 'dhoti', cloth: ['#c8b898', '#b8ac98'][i % 2]!, hem: '#d8c8a8', over, top: 'band', style: i % 2 ? 'knot' : 'short', skin: '#2e1810', ...(i === 2 ? { beard: 'long' as const, grey: true, hair: '#a8a0a0' } : {}) }));

/** Logs laid across each other. Never lit in this film. */
function pile(p: Painter, x: number, y: number, k: number): void { thing(p, { x, y, sx: k, sy: k }, p.lit, (d) => { for (let r = 0; r < 4; r++) for (let i = 0; i < (r % 2 ? 3 : 5); i++) { const yy = -8 - r * 15; if (r % 2) d.limb([[-78 + i * 12, yy], [78 - (2 - i) * 6, yy + 1]], [7, 7], rgb(i % 2 ? '#6c4830' : '#5c3c28'), { steps: 1 }); else d.limb([[-62 + i * 31, yy - 1], [-61 + i * 31, yy + 1]], [8.6, 8.6], rgb(i % 2 ? '#8c6444' : '#7c5438'), { steps: 1 }); } }); touchable('wood', x, y - 30 * k, 50 * k); }
/** A drum of the road, hung before the body, with two sticks. `beat`: how high they go. */
function drums(p: Painter, at: At, look: Look, pose: Pose, time: number, beat: number): void { const a = Math.abs(Math.sin(time * 7)) * beat, j = role(p, 'gadai', at, { look, pose: { ...pose, near: [46, -102 - a * 34], far: [42, -92 - (beat ? 1 - a : 0) * 30 * beat], open: 0 } }); const [x, y] = inPicture(at, [j.chest[0] + 26, j.waist[1] + 16]); thing(p, { ...at, x, y }, p.lit, (d) => { d.limb([[-18, -3], [18, 3]], [18, 18], rgb('#7c3428'), { steps: 3 }); d.line([[-18, -20], [18, 20]], 1.6, rgb('#e0b880'), 0.8, 1); d.line([[-18, 20], [18, -18]], 1.6, rgb('#e0b880'), 0.8, 1); d.line([[-10, -18], [-34, -66]], 2, rgb('#e0b880'), 0.8, 1); }); const [nx, ny] = inPicture(at, j.near); p.line([[nx - 8 * at.sx, ny + 4 * at.sy], [nx + 12 * at.sx, ny + 18 * at.sy]], 2.4 * at.sy, '#d8b080'); }

/** Today, in the city: a quiet burning ghat on her bank, people, and the river going by. */
export function burningGhat(p: Painter, m: Moving): void {
  const { s, time, look } = m, f = front(p, m, { sky: fade(MORN, DULL, 0.25), haze: rgb('#e8dccc'), night: 0.06, aside: -140 + s * 24, cam: frame(s, [[-2, 195, 440, 1.04], [5, 190, 420, 1.3], [10, 200, 410, 1.6], [13, 200, 410, 1.6]]), bank: 2.6, level: 392, high: 310 }), { row, bank, fog } = f; p.lit = { x: 90, y: 200, colour: '#ffecd0', much: 0.9 };
  for (let i = -2; i <= 2; i++) row.put(i * 900 + 200, bank + 3.4, 600, (q) => { p.plate('skyline', { x: q.x, y: q.y, sx: 2.2 * q.size, sy: 2.2 * q.size }, { fog: fog(bank + 5) }); });
  for (let i = -2; i <= 2; i++) row.put(i * 980 + 90, bank + 0.6, 260, (q) => { const k = 1.9 * q.size; if (i) { p.plate('mansion', { x: q.x, y: q.y, sx: k, sy: k }, { fog: fog(bank + 0.4) }); return; } thing(p, { x: q.x, y: q.y, sx: k, sy: k }, p.lit, (d) => { for (const x of [-96, -32, 32, 96]) d.limb([[x, 0], [x, -96]], [6, 6], rgb('#d8ccb8'), { steps: 1 }); d.loft([[-124, -94], [-104, -128]], [[124, -94], [104, -128]], rgb('#a8705c')); d.loft([[-30, -128], [-26, -160]], [[30, -128], [26, -160]], rgb('#c8b8a8')); d.limb([[70, -128], [70, -232]], [9, 7], rgb('#a89888'), { steps: 1 }); d.loft([[-130, 0], [-130, 14]], [[130, 0], [130, 14]], rgb('#c8b8a0')); }); for (let j = 0; j < 7; j++) { const u = (j / 7 + time * 0.05) % 1; p.glow(q.x + (70 + u * 60) * k, q.y - (236 + u * 130) * k, (18 + u * 46) * k, '#a8a0a0', 0.34 * (1 - u), 0.9, undefined, 0); } touchable('ghat', q.x, q.y - 60 * k, 70 * k); });
  for (let i = 0; i < 24; i++) row.put(-700 + i * 62 + hash(i, 1) * 30, bank + 0.06 + hash(i, 2) * 0.16, 40, (q) => { const k = 1.14 * q.size; p.plate('folk', { x: q.x, y: q.y, sx: i % 2 ? k : -k, sy: k }, { part: [[0, 1, 2, 4, 5, 6, 7][i % 7]!, 8], fog: fog(bank) }); });
  for (let i = 0; i < 3; i++) row.put(-420 + i * 420 - s * 18, 1.75 + i * 0.28, 160, (q) => { const k = 1.05 * q.size; p.plate(i === 1 ? 'launch' : 'nouka', { x: q.x, y: q.y + Math.sin(time * 1.2 + i) * 4 * k, sx: k, sy: k }, { fog: fog(0.5) }); }); row.draw(); edge(p, 'steps', { side: 1, time, colour: '#241c20', aside: -look * 110 });
}

/** About 1818. Drums, a crowd, and in the middle a small woman whose husband has died. Then only her water, with smoke in it. */
export function procession(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, gone = ease(20, 24, s), { v } = shore(p, m, { cam: frame(s, [[8, 195, 460, 1.04], [13, 185, 480, 1.3], [16.4, 185, 440, 2], [19, 190, 440, 2], [22.4, 190, 480, 1.04], [25, 190, 400, 1.5], [30, 190, 395, 1.7]]), sky: LATE, haze: rgb('#d8a490'), night: 0.24, far: 1.86, level: 384, high: 300, aside: -1500 * gone }), row = new Row(p, v), put = stage(p, v, row, answer); p.lit = { x: 320, y: 330, colour: '#ffc8a0', much: 0.95 };
  const walk = (s - 9) * 30, still = ease(16.6, 17.4, s) * (1 - ease(19, 19.8, s)), way = Math.min(walk, 228) + Math.max(0, s - 19.4) * 96, WALK = (o: number): Pose => still > 0.5 ? { lean: 0.04 } : walks(way + o, 0.6);
  // The smoke is seen in the water only.
  const smoke = ease(23, 25.4, s); if (smoke > 0) puffs(p, 'smoke', Array.from({ length: 22 }, (_, i) => { const u = (i / 22 + time * 0.035) % 1; return [212 + Math.sin(u * 6 - time * 0.5) * (4 + u * 26) + u * 46, v.level + 6 + u * 146, 11 + u * 34, 10 + u * 15, 0.44 * smoke * (1 - u * 0.75) * Math.min(1, u * 9)] as const; }), rgb('#2c2028')); if (smoke > 0.5) touchable('smoke', 205, v.level + 70, 60);
  for (let i = 0; i < 3; i++) row.put(way - 30 + i * 96 - 228 + 210, 1.42 + (i % 2) * 0.12, 60, (q) => { const k = 1.34 * q.size; drums(p, { x: q.x, y: q.y, sx: k, sy: k }, { ...KIN[i]!, top: 'bare' }, WALK(i * 21), time + i * 0.14, 1); if (i === 1) touchable('drums', q.x, q.y - 100 * k, 56 * k); });
  const STOP: Pose = { near: [16, -98], far: [20, -98], head: play([[16.6, { head: 0.44 }], [17.6, { head: -0.06 }], [18.8, { head: -0.06 }], [19.6, { head: 0.56 }]], s).head ?? 0.44, curl: 0.14, brow: 1 };
  put('rani', way - 240, 1.4, { k: 1.16, id: 'woman', look: BRIDE, high: 130, pose: still > 0.02 ? towards(walks(way, 0.4, { near: [16, -98], far: [20, -98], head: 0.44, curl: 0.16 }), STOP, still) : walks(way, 0.4, { near: [16, -98], far: [20, -98], head: 0.5, curl: 0.18 }) });
  for (const [i, dx, z] of [[0, -292, 1.46], [1, -190, 1.5]] as const) put('gadai', way + dx, z, { k: 1.38, left: i === 1 && still > 0.5, look: KIN[i + 1]!, id: i ? 'kin' : '', pose: still > 0.5 ? { near: [44, -112], lean: 0.12 } : walks(way + i * 26, 0.6, { near: [42, -112] }) });
  for (let i = 0; i < 4; i++) put('gadai', way - 360 - i * 74, 1.5 + (i % 3) * 0.13, { k: 1.3, look: KIN[i % 4]!, pose: WALK(i * 17) });
  row.draw(); foot(p, '#1c1420', 690, 0.55); edge(p, 'backs', { side: 1, n: 2, time, colour: '#181018', aside: -look * 110 + 60, y: 874 + 260 * gone });
}

/** He goes to the burning ground himself, and begs the family. They insult him. */
export function pleads(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, { v } = shore(p, m, { cam: frame(s, [[26, 195, 460, 1.04], [30.4, 185, 470, 1.5], [33, 178, 450, 2], [35.4, 200, 450, 2], [37.4, 165, 470, 1.6], [40, 118, 460, 1.9], [44, 160, 460, 1.3]]), sky: fade(DULL, LATE, 0.4), haze: rgb('#ccb0a0'), night: 0.2, far: 2.3, level: 400, high: 300 }), row = new Row(p, v), put = stage(p, v, row, answer); p.lit = { x: 70, y: 320, colour: '#ffdcb8', much: 0.95 };
  row.put(330, 2, 150, (q) => { pile(p, q.x, q.y, 1.9 * q.size); });
  for (let i = 0; i < 5; i++) put('gadai', 210 + i * 84, 1.74 + (i % 2) * 0.16, { k: 1.26, left: true, look: KIN[(i + 1) % 4]!, pose: { near: [24, -106], far: [26, -104], head: 0.1 + 0.05 * Math.sin(time + i) } }); put('rani', 176, 1.96, { k: 1.08, left: true, id: 'woman', look: BRIDE, pose: { near: [16, -98], far: [18, -98], head: 0.5, curl: 0.2 } });
  const ASKS: Pose = { near: [56, -132], far: [46, -122], lean: 0.1, open: 1, head: 0.04, brow: 1 }, BEGS: Pose = { near: [34, -138], far: [36, -138], lean: 0.18, curl: 0.16, head: 0.24, open: 0.1, brow: 1 }, HIT: Pose = { near: [34, -170], far: [-44, -126], lean: -0.34, head: -0.16, foot: [26, -12], foot2: [-34, -5], open: 1 }, STAYS: Pose = { near: [12, -96], far: [16, -96], head: 0.26, lean: 0.02, brow: -0.6 }, UPRIGHT: Pose = { near: [12, -96], far: [16, -96], head: 0.02, brow: -0.6 };
  const NO: Pose = { near: [20, -104], far: [28, -108], head: 0.02, brow: -1 }, AWAY: Pose = { near: [72, -158], far: [14, -96], lean: 0.1, open: 0, brow: -1 }, PUSH: Pose = { near: [70, -136], far: [66, -130], lean: 0.34, open: 1, foot: [30, -5], foot2: [-24, -5], brow: -1 }, TURNS: Pose = { near: [20, -100], far: [24, -98], head: 0.1 };
  const walk = ease(27, 30, s), back = ease(36.4, 37, s) * 60; put('gadai', mix(-430 - p.wide, -96, walk) - back, 1.38, { k: 1.4, id: 'rammohun', look: ROY, pose: walk < 1 ? walks(walk * 620, 0.8) : play([[30, UPRIGHT], [31, ASKS], [32.4, ASKS], [33.2, BEGS], [36.3, BEGS], [36.7, HIT], [37.5, HIT], [39, STAYS], [41.4, STAYS], [42.6, UPRIGHT]], s) });
  put('gadai', 74, 1.4, { k: 1.4, left: s < 39.4, id: 'kin', look: KIN[2]!, pose: play([[30, NO], [34, NO], [34.8, AWAY], [36, AWAY], [36.5, PUSH], [37.2, PUSH], [38.4, AWAY], [39.2, TURNS]], s) });
  row.draw(); foot(p, '#1c1418', 690, 0.5); edge(p, 'grass', { side: -1, time, colour: '#1c1818', aside: -look * 110, seed: 6 });
}

/** In 1818 they were counted: 839. So many lights, no more and no less, go by on her. */
export const COUNTED = 839;
export function counted(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, out = ease(47, 50.4, s), v: View = { x: 195 - look * 60, level: mix(330, 300, out), high: 340, aside: 20 * Math.sin(s * 0.3) }; p.near(...frame(s, [[40, 195, 470, 1.1], [43.6, 150, 560, 1.7], [46, 160, 540, 1.7], [50, 195, 440, 1.04], [58, 195, 420, 1.14]])); p.sky(DARK, [0.16, 0.28, 0.36]);
  level(p, v, 'water', colours('#3c4878', '#1c2850', '#0a1028'), undefined, undefined, { near: 0.3 }); waves(p, v, { gone: s * 0.1, time, n: 140, light: '#8c9cd8', dark: '#0c1430', alpha: 0.4 });
  horizon(p, v, rgb('#1c2850'), rgb('#141c38'), 10);
  // One strip for all of them: each a small lozenge of light, and its streak on the water.
  const pts: number[] = [], put = (x: number, y: number, r: number, h: number, c: Rgb, a: number): void => { if (pts.length) pts.push(...pts.slice(-6), x - r, y, ...c, 0); pts.push(x - r, y, ...c, 0, x, y - h, ...c, a, x, y + h, ...c, a, x + r, y, ...c, 0); };
  const lit = ease(44, 51, s), gold = rgb('#ffd890'), deep = rgb('#ff9c50'); for (let i = 0; i < COUNTED; i++) { const born = hash(i, 1), a = Math.min(1, Math.max(0, (lit - born * 0.92) * 14)); if (a <= 0) continue; const deepness = 0.012 + 0.988 * (i / COUNTED) ** 1.5, across = ((i * 0.61803 + hash(i, 4) * 0.1) % 1 - 0.5) * 2, x = v.x + across * (p.wide + 20) + Math.sin(time * 0.4 + i) * 5 * deepness, y = v.level + 2 + 400 * deepness + Math.sin(time * 1.1 + i * 2) * 2 * deepness, tw = a * (0.75 + 0.25 * Math.sin(time * 3 + i * 1.7)) * (1 + answer('lights') * 0.3), r = 1.3 + 6.4 * deepness; put(x, y, r * 2.3, r * 1.5, deep, 0.42 * tw); put(x, y, r * 0.8, r, gold, Math.min(1, tw)); put(x, y + r * 2.8, r * 0.7, r * 2.2, deep, 0.2 * tw); } p.strip('839', pts); touchable('lights', 195, v.level + 110, 90);
  // He writes, in front of the open window.
  if (out < 1) { const y = 700 + out * 420, k = 1.9, at: At = { x: 118 - out * 60, y, sx: k, sy: k }; p.lit = { x: at.x + 130, y: y - 190, colour: '#ffc878', much: 1 }; p.glow(at.x + 130, y - 190, 330, '#ffb050', 0.34, 1, undefined, 0); const w = p.wide; p.strip('sill', [195 - w, y - 30, ...rgb('#3c2820'), 1, 195 + w, y - 30, ...rgb('#3c2820'), 1, 195 - w, y + 420, ...rgb('#140c10'), 1, 195 + w, y + 420, ...rgb('#140c10'), 1]); for (const side of [-1, 1]) { const x = 195 + side * Math.min(w - 10, 250); p.strip(`post${side}`, [x - 26, -60, ...rgb('#2c1c1c'), 1, x + 26, -60, ...rgb('#2c1c1c'), 1, x - 26, y - 20, ...rgb('#4c3028'), 1, x + 26, y - 20, ...rgb('#4c3028'), 1], 1 - out); }
    const dip = Math.sin(time * 4) * 3; role(p, 'gadai', { ...at, y: y + 30 }, { look: ROY, pose: { ...SIT, near: [52 + dip, -52 + dip * 0.3], far: [34, -46], head: 0.42, curl: 0.24, lean: 0.1, open: 0 } }); touchable('rammohun', at.x, y - 120, 70); thing(p, { ...at, y: y + 30 }, p.lit, (d) => { d.loft([[24, -40], [24, -52]], [[130, -40], [130, -52]], rgb('#6c4430')); d.loft([[36, -54], [40, -58]], [[74, -54], [72, -58]], rgb('#f0e4cc')); d.limb([[52 + dip, -54], [62 + dip, -86]], [0.8, 3], rgb('#f0ece0'), { steps: 2 }); d.limb([[104, -52], [104, -84]], [3, 2], rgb('#c89448'), { steps: 1 }); }); flame(p, at.x + 104 * k, y + 30 - 88 * k, 13 * k, time); }
  foot(p, '#060814', 760, 0.5);
}

/** 4 December 1829. The sticks sink, the torch goes out in the river, and she turns round and walks home. */
export function forbidden(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, { v } = shore(p, m, { cam: frame(s, [[54, 195, 460, 1.04], [58, 230, 460, 1.6], [60.4, 220, 460, 1.7], [62.4, 170, 500, 1.7], [64.6, 120, 480, 1.8], [67.4, 150, 460, 1.3], [72, 170, 450, 1.2]]), sky: fade(DULL, MORN, ease(58, 70, s)), haze: rgb('#e0ccb4'), night: 0.1, far: 1.94, level: 392, high: 300 }), row = new Row(p, v), put = stage(p, v, row, answer); p.lit = { x: 320, y: 260, colour: '#ffe8c8', much: 0.95 };
  row.put(-420, 1.94, 150, (q) => { pile(p, q.x, q.y, 1.7 * q.size); });
  const stop = 1 - ease(59.4, 60.8, s); for (let i = 0; i < 3; i++) row.put(196 + i * 92, 1.76 + (i % 2) * 0.1, 60, (q) => { const k = 1.28 * q.size; drums(p, { x: q.x, y: q.y, sx: -k, sy: k }, { ...KIN[i]!, top: 'bare' }, { head: 0.4 * (1 - stop) }, time + i * 0.1, stop); if (!i) touchable('drums', q.x, q.y - 100 * k, 56 * k); });
  // A man of the Company holds up the law. Whoever holds the torch looks at it, and puts it out in her water.
  put('officer', 120, 1.46, { k: 1.4, left: true, id: 'law', pose: towards({ near: [40, -120], far: [18, -96] }, { near: [52, -168], far: [18, -96], head: -0.04 }, ease(56.6, 58, s)) });
  const go = ease(60.6, 62, s), dips = ease(62, 63, s), HOLDS: Pose = { near: [40, -150], far: [14, -96], open: 0 }, LOW: Pose = { near: [50, -34], far: [20, -70], lean: 0.6, curl: 0.34, head: 0.24, foot: [18, -5], foot2: [-20, -5] }; put('gadai', mix(-30, -16, go), mix(1.42, 1.88, go), { k: 1.38, left: go > 0.02, id: 'torch', look: KIN[1]!, pose: go > 0 && go < 1 ? walks(go * 80, 0.6, HOLDS) : dips > 0 ? towards(HOLDS, LOW, dips * (1 - ease(64.6, 66, s))) : HOLDS, after: (at, j) => { const [x, y] = inPicture(at, j.near), k = at.sy, w = ease(62.7, 63.1, s), tip: [number, number] = [x + 22 * at.sx, y + mix(-52, 8, dips) * k]; if (s < 64.8) p.line([[x - 8 * at.sx, y + mix(14, -8, dips) * k], tip], 5 * k, '#4c3020'); flame(p, tip[0], tip[1], 15 * k, time, 1 - w); if (w > 0) for (let i = 0; i < 8; i++) { const u = (i / 8 + time * 0.3) % 1; p.glow(tip[0] + Math.sin(i * 2 + u * 4) * 12 * k, tip[1] - u * 130 * k, (14 + u * 44) * k, '#f0ece8', 0.5 * w * (1 - u) * (1 - ease(66, 68, s)), 0.9, undefined, 0); } } });
  // She was led here. Now she lifts her head, turns, and goes.
  const turns = ease(64.4, 65.4, s), home = Math.max(0, s - 65.6) * 46; put('rani', -142 - home, 1.5, { k: 1.16, left: turns > 0.5, id: 'woman', look: BRIDE, high: 130, pose: home > 0 ? walks(home, 0.5, { near: [18, -98], far: [20, -98], head: 0.02 }) : { near: [16, -98], far: [18, -98], head: mix(0.5, -0.06, ease(63.4, 64.6, s)), curl: 0.16 * (1 - turns), brow: 1 } });
  row.draw(); foot(p, '#241c1c', 690, 0.5); edge(p, 'backs', { side: 1, n: 1, time, colour: '#1c1418', aside: -look * 110 + 70, y: 880 });
}

/** Today. An old widow sits by the river in the sun, and a girl beside her laughs. */
export function lives(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, rise = ease(68, 80, s), { v } = shore(p, m, { cam: frame(s, [[68, 195, 450, 1.04], [73, 205, 490, 1.5], [76.4, 212, 500, 2], [79, 212, 495, 2], [84, 195, 450, 1.3]]), sky: fade(LATE, MORN, 0.5 + 0.5 * rise), haze: rgb('#f8dcc0'), night: 0.1 * (1 - rise), far: 1.72, level: 380, high: 300, homes: true }), row = new Row(p, v), put = stage(p, v, row, answer); p.lit = { x: 90, y: 300, colour: '#ffe4b0', much: 1 };
  p.glow(96, 352 - rise * 40, 300, '#ffdc98', 0.34, 1, undefined, 0); p.glow(96, 352 - rise * 40, 24, '#fff8dc', 1); for (let i = 0; i < 12; i++) p.glow(96 + Math.sin(time * 1.3 + i * 2) * (4 + i), v.level + 10 + i * 13, 30 + i * 3, '#ffe4a8', 0.34 * (1 - i / 14), 0.16, undefined, 0);
  const turn = ease(75.4, 76.6, s), laugh = Math.sin(time * 5) * 0.04 * turn; put('rani', 54, 1.4, { k: 1.7, left: true, id: 'widow', look: { ...WIDOW, hair: '#c8c0bc', grey: true }, pose: { ...SIT, near: [30, -40], far: [34, -36], head: mix(-0.1, 0.14, turn), curl: 0.16, brow: 0.5 } }); put('rani', -76, 1.38, { k: 1.52, id: 'girl', look: { dress: 'sari', cloth: '#d86848', hem: '#ffd890', over: '#e8a048', style: 'bun', child: true, skin: '#4c2c1c' }, pose: { ...SIT, near: [mix(34, 58, turn), mix(-30, -62, turn)], far: [30, -30], head: -0.16 + laugh, lean: 0.06, open: 0.9 } });
  row.put(160, 1.5, 30, (q) => { const k = q.size; p.oval(q.x, q.y - 8 * k, 19 * k, 9 * k, rgb('#c89040')); p.oval(q.x, q.y - 12 * k, 15 * k, 5 * k, rgb('#f0d890')); }); row.draw(); foot(p, '#2c2020', 700, 0.45); edge(p, 'leaf', { side: 1, time, colour: '#18241c', aside: -look * 110, size: 0.8 });
}
