import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, within, type At, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { ARCHES, FLAGS, FOLK, STEPS, TREE_X } from './plates2.ts';
import { bird, crossing } from './jahnu.ts';
import { flag } from './ride.ts';
import { HARIDWAR, type Place } from './times.ts';
import { actor, KNEEL, play, PRAY, SIT, walks, type Look, type Pose } from './act.ts';
import { edge, frame } from './fore.ts';
import { things, touchable, type Moving } from './things.ts';

/** Haridwar. One place, and four times of it. `s` is the second of the whole film. */
const SKIES = [
  ['#7fa3bd', '#c9cdb8', '#f6dcae', '#fbe6c0', '#e8d9b0'],
  ['#5f9fc4', '#93c3d6', '#cfe3dc', '#f2ead0', '#f2ead0'],
  ['#141a3a', '#4a3560', '#c5614a', '#f6b562', '#f6b562'],
  ['#0c1030', '#2e2552', '#8a4560', '#e08a55', '#e0a060'],
].map((x) => x.map(rgb));
const WATERS = [['#e9dcb4', '#6fa7a0', '#12505c'], ['#dcebe2', '#4f9dab', '#115064'], ['#e88a52', '#5a3a5c', '#141a3c'], ['#c9705a', '#3a2c5a', '#0c1030'], ['#54639a', '#24315f', '#0a1030']].map((x) => x.map(rgb));
type Fog = readonly [Rgb, number];
const NOON: Fog = [rgb('#f4dcb4'), 0.4], DUSK: Fog = [rgb('#3a1c3a'), 0.06], NIGHT: Fog = [rgb('#1c1438'), 0.34];

/** Shows a place at the time where the film is. In a change a line of light goes across, and behind it stands the next time. */
export function turning(p: Painter, m: Moving, { wipes }: Place, draw: (which: number) => void): void {
  const k = wipes.findIndex(([, b]) => m.s < b), now = k < 0 ? wipes.length : k, wipe = wipes[now], left = 195 - p.wide, right = 195 + p.wide;
  if (!wipe || m.s <= wipe[0]) { draw(now); return; }
  const u = (m.s - wipe[0]) / (wipe[1] - wipe[0]), x = mix(right + 24, left - 24, u);
  p.clip(left, x); draw(now);
  const before = things.splice(0).filter((q) => q.x < x);
  p.clip(x, right); draw(now + 1);
  const after = things.splice(0).filter((q) => q.x > x);
  p.clip();
  things.push(...before, ...after);
  crossing(p, x, m.time);
}
export function ghat(p: Painter, m: Moving): void { turning(p, m, HARIDWAR, (which) => { show(p, m, which); }); }

function show(p: Painter, m: Moving, which: number): void {
  p.sky(SKIES[which]!, [0.17, 0.34, 0.5]);
  const g: At = { x: -m.look * 28, y: Math.sin(m.time * 0.9) * 1.6, sx: 1, sy: 1 };
  if (which === 0) {
    // The tree by the water; the two under it; his face while he asks.
    if (m.s > 157 && m.s < 170.4) p.near(...frame(m.s, [[157, 195, 422, 1], [160.6, 165, 505, 1.5], [163.4, 190, 505, 2], [166.6, 188, 505, 1.9], [169.8, 195, 422, 1]]));
    water(p, 0); morning(p, m, g, 1, rgb('#f6dcae')); if (m.s > 156) edge(p, 'reeds', { side: -1, size: 0.9, time: m.time, aside: -m.look * 110 - 260 * (1 - ease(157, 159, m.s)) - 260 * ease(168.4, 170, m.s), colour: '#3a3420', lit: { x: 260, y: 300, colour: '#ffe8b0' } });
  } else if (which === 1) noon(p, m, g); else if (which === 2) evening(p, m, g); else all(p, m, g);
  ripples(p, m, which);
}

/** Her face here: wide and slow, with the colours of that hour. */
function water(p: Painter, which: number, alpha = 1, top = 590): void {
  const w = p.wide + 10, [far, mid, deep] = WATERS[which]!, c = (x: Rgb) => [...x, alpha];
  p.strip('pool', ([[top, far], [660, mid], [800, deep], [1700, deep]] as const).flatMap(([y, x]) => [195 - w, y, ...c(x!), 195 + w, y, ...c(x!)]));
}
export function pool(p: Painter, m: Moving, which: number, alpha: number, top: number): void { water(p, which, alpha, top); ripples(p, m, which, alpha); }
const DASH = ['#fff6d8', '#f4fbf0', '#ffc27a', '#d9a0c8', '#aebce6'];
/** Small waves, near ones wide and far ones narrow, going by. */
function ripples(p: Painter, { time, look }: Moving, which: number, alpha = 1): void {
  for (const light of [false, true]) {
    const out: number[] = [], c = [...(light ? rgb(DASH[which]!) : WATERS[which]![2]!), 1];
    const n = Math.round(70 * Math.min(2.4, p.wide / 195));
    for (let i = 0; i < n; i++) {
      const d = ((i + 0.5) / n) ** 1.5, y = 608 + d * 240, k = 0.25 + d * 1.5, span = p.wide * 2 + 200;
      const x = 195 - span / 2 + ((hash(i, light ? 3 : 4) * span + time * (16 + 46 * d) - look * 60 * d) % span + span) % span, half = (16 + hash(i, 5) * 46) * k, tall = (0.7 + hash(i, 6) * 1.5) * k, glint = 0.35 + 0.65 * Math.max(0, Math.sin(time * (1.4 + hash(i, 7)) + i)), q = y + Math.sin(time * 1.7 + i) * 2.4 * k;
      const c2 = [c[0]!, c[1]!, c[2]!, glint * (light ? 0.75 : 0.45)];
      const four = [[x - half, q], [x, q - tall], [x, q + tall], [x + half, q]];
      if (out.length) out.push(...out.slice(-6), ...four[0]!, ...c2);
      for (const v of four) out.push(...v, ...c2);
    }
    p.strip(`dash${light ? 1 : 0}`, out, alpha);
  }
}
/** Light that stands on the water below a lamp. */
const below = (p: Painter, x: number, y: number, size: number, colour: string, alpha: number, time: number): void => {
  for (let k = 0; k < 4; k++) p.glow(x + Math.sin(time * 2.2 + k * 1.7 + x) * (2 + k * 2), y + k * size * 0.9, size * (1 - k * 0.12), colour, alpha * (1 - k * 0.22), 0.36, undefined, 0);
};

const VIDURA: Look = { dress: 'dhoti', cloth: '#a89878', hem: '#e0cca0', over: '#8c7c5c', top: 'band', style: 'long', beard: 'short', grey: true, hair: '#b8b0ac', skin: '#4a2a1a' }, MAITREYA: Look = { dress: 'dhoti', cloth: '#b85c20', hem: '#f0b868', over: '#c87830', top: 'band', style: 'knot', beard: 'long', grey: true, hair: '#d8d0c8', skin: '#5a3420' }, MORNING = { x: 300, y: 340, colour: '#ffe8b0', much: 1 };
interface Seen { alpha: number; fog: Fog }
/** The sage under his tree listens, and then lifts one hand. */
function sits(p: Painter, at: At, time: number, s: number, teach: number, on: Seen): void {
  const HEARS: Pose = { ...SIT, near: [34, -28], far: [24, -40], head: 0.2 }, TELLS: Pose = { ...SIT, near: [48, -84 - 6 * teach], far: [24, -40], head: 0.04, open: 0.7 };
  actor(p, { ...at, sx: -at.sx }, MAITREYA, play([[161, { ...HEARS, head: 0.06 }], [163, HEARS], [167.4, HEARS], [168.6, TELLS]], s), MORNING, { time, alpha: on.alpha, fog: on.fog });
}
/** Vidura has lost everybody he could not stop. He comes along the bank, goes down on his knees, and asks. */
function asks(p: Painter, at: At, way: number, time: number, s: number, more: number, on: Seen): void {
  const TIRED: Pose = { near: [26, -110], far: [18, -94], head: 0.3, curl: 0.2, lean: 0.06 }, GREETS: Pose = { ...KNEEL, near: [28, -96], far: [30, -96], head: 0.44, curl: 0.3, lean: 0.14, open: 0.1 }, ASKS: Pose = { ...KNEEL, near: [56, -104 - 6 * more], far: [24, -66], lean: 0.1, head: -0.1, open: 1, brow: -1 };
  actor(p, at, VIDURA, s < 160.3 ? walks(way / 0.8, 0.7, TIRED) : play([[160.3, TIRED], [160.9, PRAY], [161.8, GREETS], [162.8, GREETS], [164, ASKS], [168, ASKS], [169, { ...KNEEL, near: [24, -66], head: 0.06 }]], s), MORNING, { time, alpha: on.alpha, fog: on.fog });
}

/** Vidura asks Maitreya. The same drawing stands small on the horizon while the river still brings the visitor here. */
export function morning(p: Painter, { s, time, look, answer }: Moving, g: At, alpha: number, haze: Rgb): void {
  const here = Math.min(1, g.sx), much: Fog = [haze, 0.6 * (1 - here)], on = { alpha, fog: much }, full = here > 0.96;
  const w = p.wide * 1.16;
  if (!full) { 
    // While it is still far, the bank goes on to both sides.
    p.strip('shore', ([['#a8a468', 441], ['#c9a869', 490], ['#e8cd98', 606]] as const).flatMap(([c, y]) => [-1, 1].flatMap((side) => [195 + side * w * 2, g.y + y * g.sy, ...blend(rgb(c), haze, much[1]), alpha])));
    for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1, x = g.x + (195 + side * (w + 10 + (i >> 1) * 52)) * g.sx; if (Math.abs(x - 195) < p.wide + 60) p.plate('broad', { x, y: g.y + 452 * g.sy, sx: 1, sy: 1 }, { part: [i % 4, 4], size: (100 + hash(i, 8) * 30) * g.sx, ...on }); }
  }
  p.plate('low', within(g, { x: 0, y: 26, sx: 1, sy: 1 }), { alpha, fog: [blend(haze, rgb('#9fb2a8'), 0.5), 0.72] });
  p.plate('grove', g, on);
  // Light falls through the leaves.
  for (let i = 0; i < 5; i++) { const x = g.x + (TREE_X - 120 + i * 44) * g.sx, lean = 60 * g.sx, c = (a: number) => [...rgb('#fff0b8'), a], a = (0.1 + 0.07 * Math.sin(time * 0.7 + i * 2)) * here * alpha; p.light([x, g.y + 330 * g.sy, ...c(a), x + 22 * g.sx, g.y + 330 * g.sy, ...c(a), x - lean, g.y + 560 * g.sy, ...c(0), x + 40 * g.sx - lean, g.y + 560 * g.sy, ...c(0)]); }
  const teach = answer('maitreya'), ask = answer('vidura'), at = (x: number, y: number, k: number, kx = k): At => within(g, { x, y, sx: kx, sy: k });
  // Deer come out to graze, and look up.
  const shy = answer('deer');
  for (let i = 0; i < 3; i++) { const x = 40 + i * 42 + Math.sin(time * 0.16 + i * 2) * 14 - shy * (40 + i * 20), hop = shy * Math.abs(Math.sin(time * 9 + i)) * 16; p.plate('deer', at(x, 492 + i * 13 - hop, 0.62 + i * 0.1, (i === 1 ? -1 : 1) * (0.62 + i * 0.1)), on); }
  if (full) touchable('deer', g.x + 76, 480, 46);
  const vx = mix(-30, 140, Math.min(1, Math.max(0, (s - 153) / 7.4)));
  sits(p, at(238, 566, 0.8), time, s, teach, on);
  asks(p, at(vx, 574, 0.8), vx, time, s, ask, on);
  p.glow(g.x + 232 * g.sx, g.y + 480 * g.sy, (90 + 70 * teach) * g.sx, '#fff0b4', (0.16 + 0.4 * teach) * alpha);
  // Leaves come down.
  for (let i = 0; i < 9 + teach * 14; i++) { const v = (hash(i, 31) + time * (0.06 + hash(i, 32) * 0.05)) % 1; p.glow(g.x + (TREE_X - 150 + hash(i, 33) * 300 + Math.sin(time + i * 2) * 20) * g.sx, g.y + (330 + v * 240) * g.sy, 3.6 * g.sx, i % 2 ? '#d9c95a' : '#8fae4e', Math.sin(v * 3.14) * 0.9 * alpha); }
  if (full) { touchable('vidura', g.x + vx, 515, 44); touchable('maitreya', g.x + 236, 515, 52); for (let i = 0; i < 3; i++) bird(p, 90 + Math.cos(time * 0.35 + i * 1.4) * (80 + i * 30) - look * 20, 200 + i * 20 + Math.sin(time * 0.4 + i) * 16, 8 + i, time * 4.4 + i * 2, '#5a5a4a'); }
}

interface Stand { plate: 'folk' | 'today'; i: number; x: number; row: number; flip?: boolean }
/** People on the steps, and a little beyond the edges of a narrow picture. */
const crowd = (plate: 'folk' | 'today', n: number, seed: number, wide: number, leave: readonly (readonly [number, number, number, number])[] = []): Stand[] => {
  const out: Stand[] = [];
  const many = Math.round(n * Math.min(3.4, wide / 195));
  for (let i = 0; i < many; i++) {
    const row = Math.floor(hash(i, seed) * 7), x = 195 + ((i + hash(i, seed + 1) * 0.8) / many * 2 - 1) * wide * 1.04;
    if (leave.some(([a, b, c, d]) => x > a && x < b && row >= c && row <= d)) continue;
    out.push({ plate, i: Math.floor(hash(i, seed + 2) * FOLK), x, row, flip: hash(i, seed + 3) < 0.5 });
  }
  return out.sort((a, b) => a.row - b.row);
};
function people(p: Painter, g: At, all: readonly Stand[], time: number, fog: Fog, o: { joy?: number; alpha?: number } = {}): void {
  for (const [k, q] of all.entries()) {
    const y = STEPS.top + (q.row + 0.55) * STEPS.each, tall = 54 + q.row * 5, hop = (o.joy ?? 0) * Math.abs(Math.sin(time * 6 + k)) * 9;
    p.plate(q.plate, { x: g.x + q.x + Math.sin(time * 0.7 + k * 1.9) * 1.6, y: g.y + y - hop, sx: q.flip ? -1 : 1, sy: 1 + Math.sin(time * 1.6 + k) * 0.008 }, { part: [q.i, FOLK], size: tall, fog, alpha: o.alpha ?? 1 });
  }
}
function place(p: Painter, g: At, time: number, fog: Fog, hills: Fog, cloth: string): void {
  p.plate('low', g, { fog: hills });
  p.plate('town', g, { fog });
  for (const [x, y] of FLAGS) flag(p, g.x + x, g.y + y, 30, time + x, cloth);
}

/** 1854: the gates of the canal. */
function noon(p: Painter, { s, time, answer }: Moving, g: At): void {
  const touched = answer('gates');
  p.glow(g.x + 52, 176, 90, '#fffbe6', 1); p.glow(g.x + 52, 176, 330, '#fff2c4', 0.55);
  place(p, g, time, NOON, [rgb('#9fc0b8'), 0.62], '#e0703a');
  p.plate('steps', g, { fog: [rgb('#f4d8ae'), 0.46] });
  people(p, g, crowd('folk', 15, 300, p.wide, [[190, 440, 4, 7]]), time, [rgb('#8a5a48'), 0.16], { joy: answer('steps') });
  touchable('steps', g.x + 110, 510, 70);
  water(p, 1);
  // Five gates lift, and she goes in.
  const open = Math.max(ease(173.4, 177, s), touched * 0.5) * 0.8 + 0.06 * Math.sin(time * 2) * touched, at = within(g, { x: 302, y: 640, sx: 0.84, sy: 0.84 });
  for (let i = 0; i < ARCHES; i++) {
    const x = at.x + (-112 + i * 56) * at.sx, lift = Math.min(1, open * (1.1 + 0.2 * hash(i, 9))), h = 74 * at.sy, top = at.y - h - lift * h * 0.72, w = 21 * at.sx, dark = [...rgb('#3a2a2c'), 1], wood = [...rgb('#8a5636'), 1];
    p.strip('hole', [x - w, at.y - h, ...dark, x + w, at.y - h, ...dark, x - w, at.y + 2, ...rgb('#175a68'), 1, x + w, at.y + 2, ...rgb('#175a68'), 1]);
    p.strip('gate', [x - w, Math.max(at.y - h, top), ...wood, x + w, Math.max(at.y - h, top), ...wood, x - w, top + h, ...rgb('#5a3424'), 1, x + w, top + h, ...rgb('#5a3424'), 1]);
    if (lift > 0.05) for (let j = 0; j < 7; j++) { const v = (hash(j, i + 20) + time * 1.3) % 1; p.glow(x + (hash(j, i + 30) - 0.5) * w * 1.7, at.y - 2 + v * 30, (5 + v * 11) * lift, '#ffffff', (1 - v) * 0.9 * lift, 0.6); }
  }
  p.plate('gates', at);
  p.plate('folk', { x: at.x - 60, y: at.y - 78, sx: 1, sy: 1 }, { part: [3, FOLK], size: 52 });
  p.plate('folk', { x: at.x + 20, y: at.y - 78, sx: -1, sy: 1 }, { part: [0, FOLK], size: 52 });
  touchable('gates', Math.min(at.x, 195 + p.wide - 60), at.y - 45, 84);
}

/** Priests in a row at the edge of the water, and each swings his lamps. */
function lamps(p: Painter, g: At, time: number, xs: readonly number[], swell: number): void {
  for (const [i, x] of xs.entries()) {
    const y = STEPS.water - 6, k = 0.98, turn = time * 2.1, dx = Math.cos(turn) * 15, dy = Math.sin(turn) * 11, hx = g.x + x + (14 + dx) * k, hy = g.y + y - (112 + dy) * k;
    p.plate('priest', { x: g.x + x + Math.sin(turn) * 1.5, y: g.y + y, sx: k, sy: k });
    p.line([[g.x + x + 14 * k, g.y + y - 99 * k], [hx, hy + 12]], 2.4, '#c98a3a');
    // A lamp in tiers: many flames, one above the other.
    for (let r = 0; r < 4; r++) for (let j = -2; j <= 2; j++) if (Math.abs(j) < 3 - r * 0.6) p.glow(hx + j * (6.4 - r * 1.2), hy + 8 - r * 8, 5.4 + swell * 2 + Math.sin(time * 13 + i * 3 + j * 2 + r) * 0.9, r % 2 ? '#fff3c0' : '#ffc25a', 1, 1.6);
    // The path of light that the hand leaves behind.
    for (let j = 1; j < 9; j++) { const a = turn - j * 0.2; p.glow(g.x + x + (14 + Math.cos(a) * 15) * k, g.y + y - (112 + Math.sin(a) * 11) * k - 8, 12 - j, '#ffb04a', 0.34 * (1 - j / 9)); }
    p.glow(hx, hy, 88 * (1 + swell * 0.5), '#ff9a3c', 0.5 + 0.06 * Math.sin(time * 9 + i), 1, undefined, 0.5);
    p.glow(hx - 10, hy - 26 - ((time * 20 + i * 17) % 60), 24, '#d9a08a', 0.2, 1.3, undefined, 0);
  }
}
const row = (wide: number, each: number): number[] => { const n = Math.floor(wide / each); return Array.from({ length: n * 2 + 1 }, (_, i) => 195 + (i - n) * each); };

/** Small lamps in cups of leaf, carried away by her. */
function floating(p: Painter, time: number, n: number, glad: number, look: number): void {
  const span = p.wide * 2 + 120, all = Math.round(n * Math.min(2.6, p.wide / 195));
  for (let i = 0; i < all; i++) {
    const d = (i + 0.5) / all, y = 626 + d ** 1.3 * 180 + Math.sin(time * 1.5 + i) * 2, k = 0.5 + d * 1.2, x = 195 - span / 2 + ((hash(i, 91) * span + time * (9 + 20 * d) - look * 50 * d) % span + span) % span;
    below(p, x, y + 7 * k, 15 * k, '#ffab50', 0.5 + glad * 0.4, time);
    p.oval(x, y + 3 * k, 11 * k, 4 * k, rgb('#3c5a34')); p.oval(x, y + 1.6 * k, 8 * k, 2.6 * k, rgb('#e07a8a'));
    p.glow(x, y - 5 * k, (20 + glad * 16) * k, '#ffb65a', 0.7); p.glow(x + Math.sin(time * 8 + i) * 0.5, y - 5 * k, 4.6 * k, '#fff6cf', 1, 1.8);
    if (i === Math.floor(all * 0.72)) touchable('diya', x, y, 52);
  }
}

/** This evening: the lamps are swung before her. */
function evening(p: Painter, m: Moving, g: At): void {
  const { time, look, answer } = m, swell = answer('aarti');
  p.glow(g.x + 200, 400, 360, '#ffb060', 0.55);
  place(p, g, time, DUSK, [rgb('#5a3050'), 0.25], '#ff8a3a');
  p.plate('steps', g);
  const seen = crowd('today', 24, 400, p.wide);
  people(p, g, seen, time, [rgb('#5a2c34'), 0.12], { joy: swell * 0.6 });
  // Telephones held up, small and blue.
  for (const q of seen) if (q.i === 0 || q.i === 5) p.glow(g.x + q.x + (q.flip ? -1 : 1) * 9, g.y + STEPS.top + (q.row + 0.55) * STEPS.each - 54 - q.row * 5, 8, '#cfeaff', 0.8);
  water(p, 2);
  const at = row(p.wide, 92);
  for (const x of at) below(p, g.x + x + 12, 622, 40, '#ff9a48', 0.55, time);
  lamps(p, g, time, at, swell);
  touchable('aarti', g.x + 195, 520, 84);
  floating(p, time, 9, answer('diya'), look);
  bells(p, time, swell, g);
}
/** What rises when the bells are rung. */
function bells(p: Painter, time: number, swell: number, g: At): void {
  if (swell > 0) for (let i = 0; i < 40; i++) { const v = (hash(i, 141) + time * 0.5) % 1; p.glow(g.x + 195 + (hash(i, 142) - 0.5) * p.wide * 2, 560 - v * 420, 5, '#ffd28a', swell * (1 - v)); }
}

/** Everybody who stood here, at one evening. And a place is free. */
export const FREE = 206;
function all(p: Painter, m: Moving, g: At): void {
  const { s, time, look, answer } = m, call = answer('empty'), on = ease(195, 199, s);
  for (let i = 0; i < 70; i++) { const tw = 0.5 + 0.5 * Math.sin(time * (1 + hash(i, 153)) + i); p.glow(195 + (hash(i, 151) - 0.5) * p.wide * 2.1 - look * 10, hash(i, 152) ** 1.4 * 280, 1.6 + hash(i, 154) * 1.8, '#fff6e0', (0.4 + 0.6 * tw) * 0.9); }
  p.glow(g.x + 200, 410, 340, '#e88a5a', 0.45);
  place(p, g, time, [rgb('#1c1438'), 0.2], [rgb('#241a44'), 0.4], '#ff9a50');
  p.plate('steps', g, { fog: NIGHT });
  const free: readonly [number, number, number, number] = [FREE - 34, FREE + 34, 2, 7];
  // Those of 1854, and those of now, side by side.
  people(p, g, crowd('folk', 11, 300, p.wide, [free, [70, 170, 4, 7], [268, 350, 4, 7]]), time, [rgb('#b06a3a'), 0.3]);
  const now = crowd('today', 13, 410, p.wide, [free, [70, 170, 4, 7], [268, 350, 4, 7]]);
  people(p, g, now, time, [rgb('#3a3a78'), 0.22]);
  for (const q of now) if (q.i === 0 || q.i === 5) p.glow(g.x + q.x + (q.flip ? -1 : 1) * 9, g.y + STEPS.top + (q.row + 0.55) * STEPS.each - 54 - q.row * 5, 8, '#cfeaff', 0.8);
  // Vidura still asks, and Maitreya still answers.
  p.glow(g.x + 310, 520, 84, '#ffe2a0', 0.5 * on);
  sits(p, within(g, { x: 326, y: 590, sx: 0.7, sy: 0.7 }), time, 200, 0, { alpha: 1, fog: [rgb('#e0a860'), 0.12] }); asks(p, within(g, { x: 248, y: 594, sx: 0.7, sy: 0.7 }), 0, time, 165, 0, { alpha: 1, fog: [rgb('#e0a860'), 0.12] });
  water(p, 3);
  const at = row(p.wide, 112).map((x) => x - 92).filter((x) => x < FREE - 40 || x > 380);
  for (const x of at) below(p, g.x + x + 12, 622, 36, '#ff9a48', 0.5, time);
  lamps(p, g, time, at, answer('aarti'));
  if (at.length) touchable('aarti', g.x + at.findLast((x) => x < FREE)!, 520, 50);
  touchable('vidura', g.x + 258, 535, 32); touchable('maitreya', g.x + 318, 535, 42);
  floating(p, time, 15, call, look);
  // One step by the water, where nobody stands.
  const breath = 0.5 + 0.5 * Math.sin(time * 1.5);
  p.glow(g.x + FREE, 594, 92 + 30 * call, '#ffe9b0', (0.75 + 0.25 * breath + call * 0.3) * on, 0.34);
  p.glow(g.x + FREE, 540, 46, '#ffe2a0', (0.16 + 0.1 * breath + call * 0.5) * on, 1.6, undefined, 0);
  for (let i = 0; i < 8; i++) { const v = (hash(i, 161) + time * 0.17) % 1; p.glow(g.x + FREE + (hash(i, 162) - 0.5) * 46, 592 - v * 110, 2.8, '#fff0c0', Math.sin(v * 3.14) * on); }
  touchable('empty', g.x + FREE, 556, 46);
  bells(p, time, call, g);
}
