import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type At, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { CITY, CUT } from './plates3.ts';
import { bird } from './jahnu.ts';
import { pool, turning } from './ghat.ts';
import { HASTINAPURA } from './times.ts';
import { actor, inPicture, play, PRAY, STAND, thing, type Look, type Pose } from './act.ts';
import { role } from './cast.ts';
import { edge, frame } from './fore.ts';
import { touchable, type Moving } from './things.ts';
import { shadow } from './troupe.ts';

/** Hastinapura. One place, and three times of it. `s` is the second of the whole film. */
export const LATE = ['#6f9ab4', '#bccfc4', '#f2dcaa', '#fbe3b0', '#fbe3b0'].map(rgb);
const STORM = ['#070a1a', '#141a34', '#2a2c4a', '#45405e', '#45405e'].map(rgb), TODAY = ['#6fa4c8', '#a9cbd8', '#dbe4d4', '#f0ead0', '#f0ead0'].map(rgb);
const BANK = 592, EDGE = 606;
type Fog = readonly [Rgb, number];

export function hastina(p: Painter, m: Moving): void {
  const { s } = m;
  turning(p, m, HASTINAPURA, (which) => {
    const g: At = { x: -m.look * 30, y: 0, sx: 1, sy: 1 };
    if (which === 0) { p.near(...frame(s, [[302, 195, 422, 1], [304.4, 160, 500, 1.3], [306.6, 195, 440, 1.04], [310, 195, 430, 1], [312, 250, 540, 1.7], [314.6, 240, 530, 1.6], [317, 195, 422, 1]])); p.lit = { x: 210, y: 330, colour: '#ffe8b0', much: 1 }; p.sky(LATE, [0.24, 0.44, 0.58]); ploughed(p, m, g); } else if (which === 1) { p.near(...frame(s, [[314, 195, 422, 1], [318.4, 195, 440, 1.04], [321.4, 200, 640, 1.7], [324.6, 170, 640, 1.5], [328, 195, 422, 1]])); p.sky(STORM, [0.24, 0.44, 0.6]); flood(p, m, g); } else {
      // First near to the cut, then the whole mound, and at the end into the far line of light.
      const into = ease(339.6, 345, s);
      if (into > 0) p.near(118 + g.x * 0.2, 473, 26 ** into, ease(339.6, 342.6, s)); else p.near(CUT[0] + g.x, CUT[1] - 40, 1 + 0.5 * ease(329.4, 331.6, s) * (1 - ease(333.4, 336.6, s)), ease(329.4, 331.6, s) * (1 - ease(333.4, 336.6, s)));
      p.sky(TODAY, [0.24, 0.44, 0.56]); today(p, m, g);
    }
  });
  p.camera = { x: 0, y: 0, size: 1 };
}

/** The city in upright slices, each of which can move by itself. */
function city(p: Painter, x: number, y: number, k: number, fog: Fog, alpha: number, moved?: (x: number, i: number) => readonly [number, number]): void {
  if (!moved) { p.plate('city', { x, y, sx: k, sy: k }, { fog, alpha }); return; }
  for (let i = 0; i < CITY.slices; i++) { const [dx, dy] = moved(x + (((i + 0.5) / CITY.slices) - 0.5) * CITY.wide * k, i); if (dy < 420) p.plate('city', { x: x + dx, y: y + dy, sx: k, sy: k }, { slice: [i, CITY.slices, 16], fog, alpha }); }
}
function bank(p: Painter, top: number, low: number, a: Rgb, b: Rgb, alpha: number): void {
  const w = p.wide + 30, out: number[] = [];
  for (let i = 0; i <= 60; i++) { const x = 195 - w + (i / 60) * 2 * w; out.push(x, top + Math.sin(x * 0.021) * 3, ...a, alpha, x, low + Math.sin(x * 0.034) * 2, ...b, alpha); }
  p.strip('bank', out);
}
/** Trees on both sides of the city, where the picture is wide. */
function groves(p: Painter, g: At, time: number, fog: Fog, k: number, base: number, alpha: number): void {
  for (let i = 0; i < 22; i++) { const side = i % 2 ? 1 : -1, x = 195 + g.x + side * (CITY.wide / 2 - 30 + Math.floor(i / 2) * 46 + hash(i, 5) * 20) * k; if (Math.abs(x - 195) > p.wide + 70) continue; p.plate('broad', { x, y: base + 4, sx: side * (1 + Math.sin(time + i) * 0.012), sy: 1 }, { part: [i % 4, 4], size: (120 + hash(i, 6) * 60) * k, fog, alpha }); }
}

/** From the river's bend the city comes near, until it stands on its high bank in front of the eye. */
export function approach(p: Painter, m: Moving, g: At, haze: Rgb): void {
  const { s, time } = m, u = ease(296.5, 303, s), k = mix(0.26, 1, u), base = mix(506, BANK, u), alpha = ease(296.5, 298.4, s), fog: Fog = [haze, 0.55 * (1 - u) + 0.05], tilt = reel(s, time);
  bank(p, base - 6 * k, mix(516, 860, u), blend(rgb('#c9a070'), haze, 0.5 * (1 - u)), blend(rgb('#8a6444'), haze, 0.5 * (1 - u)), alpha);
  if (tilt > 0) {
    // Under it the earth is torn open.
    const out: number[] = [];
    for (let i = 0; i <= 30; i++) { const dark = [...rgb('#3a1e18'), Math.min(1, i / 4, (30 - i) / 4)], x = 195 + g.x + (i / 30 - 0.5) * CITY.wide; out.push(x, base + 6 + Math.min(0, sway(x, tilt, time)[1]) - 3, ...dark, x, base + 12, ...dark); }
    p.strip('torn', out);
    for (let i = 0; i < 26; i++) { const v = (hash(i, 11) + time * 0.6) % 1, x = 195 + g.x + (hash(i, 12) - 0.7) * 420, y = base + 4 + sway(x, tilt, time)[1]; p.oval(x + (hash(i, 13) - 0.5) * 20 * v, mix(y, base + 24, v * v), 2 + hash(i, 14) * 4, 2 + hash(i, 15) * 3, rgb(i % 3 ? '#5a3424' : '#a07048'), (1 - v) * Math.min(1, tilt * 12)); }
  }
  city(p, 195 + g.x, base, k, fog, alpha, tilt > 0 ? (x) => sway(x, tilt, time) : undefined);
  groves(p, g, time, fog, k, base, alpha);
  pool(p, m, 1, ease(296.8, 298.6, s), mix(516, EDGE, u));
}
/** Generations go by: twice the night passes over the city, and its lamps are lit and put out. */
export function ages(p: Painter, { s, time, look }: Moving): void {
  if (s <= 298.6 || s >= 302.6) return;
  const turn = (s - 298.6) / 2, night = Math.sin(turn * Math.PI) ** 2, day = (turn + 0.5) % 1, u = ease(296.5, 303, s), k = mix(0.26, 1, u), base = mix(506, BANK, u), w = p.wide;
  p.veil(rgb('#0a1233'), night * 0.66);
  for (let i = 0; i < 70; i++) p.glow(195 + (hash(i, 81) - 0.5) * w * 2.1, hash(i, 82) ** 1.2 * 320, 1.4 + hash(i, 83) * 1.8, '#e6ecff', night * (0.4 + 0.4 * Math.sin(time * 2 + i)));
  for (let i = 0; i < 34; i++) { const x = 195 - look * 30 + (hash(i, 84) - 0.5) * CITY.wide * 0.9 * k; p.glow(x, base - (26 + hash(i, 85) * 120) * k, 15 * k + 3, '#ffb860', night * (0.45 + 0.3 * hash(i, 86))); }
  // The Sun and the Moon cross the sky in turn.
  for (const [moon, v] of [[false, day], [true, turn % 1]] as const) { const x = 195 + (v - 0.5) * Math.min(w, 420) * 2.1, y = 330 - Math.sin(v * Math.PI) * 190, a = Math.sin(v * Math.PI) ** 1.5 * (moon ? night : 1 - night) * ease(298.6, 299, s) * (1 - ease(302.2, 302.6, s)); p.glow(x, y, moon ? 110 : 190, moon ? '#cfdcff' : '#ffe6a8', 0.55 * a); p.glow(x, y, moon ? 20 : 30, '#fffbe8', a); }
}
const reel = (s: number, time: number): number => ease(304.6, 307, s) * (0.14 + 0.085 * Math.sin(time * 1.25)) * (1 - 0.72 * ease(311.4, 314, s));
const sway = (x: number, a: number, time: number): readonly [number, number] => [0, a * (x - 430) + Math.sin(time * 1.9 + x * 0.016) * 42 * a];

const BALARAMA: Look = { dress: 'dhoti', cloth: '#243c84', hem: '#f0c868', over: '#2c4c9c', top: 'band', style: 'crown', gold: true, skin: '#a8b4cc', girth: 1.1 };
/** Balarama has set his plough under the wall, and the city reels like a boat. */
function ploughed(p: Painter, m: Moving, g: At): void {
  const { s, time, answer } = m, pulls = ease(304.4, 306, s) * (1 - ease(311.2, 312.6, s)) + answer('plough');
  p.glow(195 + g.x, 330, 300, '#fff0c0', 0.55 * ease(302, 304.5, s));
  for (let i = 0; i < 9; i++) bird(p, 195 + Math.cos(time * 0.5 + i * 0.9) * (90 + i * 22), 170 + i * 16 + Math.sin(time * 0.7 + i) * 24, 8 + (i % 3), time * 7 + i * 2, '#4a3a3c', ease(304, 306, s) * 0.85);
  approach(p, m, g, rgb('#f2dcaa'));
  ages(p, m);
  // Her water rises against the bank.
  swell(p, time, EDGE + 12, 5 + pulls * 9, ['#dff0e4', '#3f8f9c'], 0.55 * ease(302, 304.5, s));
  touchable('city', 268 + g.x, 470, 72);
  const come = ease(302.4, 304.6, s), x = mix(195 - p.wide - 320, 96, come) + g.x * 1.15 - pulls * (7 + Math.sin(time * 2.6) * 6), out: number[] = [];
  for (let i = 0; i <= 20; i++) { const u = i / 20, xx = mix(195 - p.wide - 30, x + 190, u), h = (1 - u ** 4) ** 0.5; out.push(xx, 650 - 22 * h, ...rgb('#d0a878'), 1, xx, 654 + 40 * h, ...rgb('#7c573a'), 1); }
  p.strip('spit', out);
  p.glow(x + 20, 500, 220, '#fff2d0', 0.45 * come);
  // He leans back with his whole weight, his feet against the ground.
  const at: At = { x: x + 14, y: 650, sx: 1.5, sy: 1.5 }, heave = ease(304.4, 306, s) * (1 - ease(311.6, 312.8, s)), b = Math.sin(time * 2.6), SETS: Pose = { near: [62, -96], far: [54, -84], lean: 0.3, curl: 0.1, head: 0.06, open: 0, foot: [30, -5], foot2: [-20, -5] }, HAULS: Pose = { near: [66, -112 + 4 * b], far: [56, -98 + 4 * b], hip: [-18, -84 + 2 * b], lean: -0.26 - 0.07 * b, head: 0.16, open: 0, foot: [40, -5], foot2: [-16, -5], brow: -0.5 }, EASES: Pose = { near: [52, -104], far: [26, -96], lean: 0.02, head: 0.16, open: 0.2 };
  shadow(p, at, p.lit); const pose = heave > 0.9 ? HAULS : play([[302.4, { ...STAND, near: [58, -104], far: [30, -96] }], [304, SETS], [304.6, SETS], [305.8, HAULS], [311.4, HAULS], [312.8, EASES]], s), plough = (j: { near: readonly [number, number] }) => { const [hx, hy] = inPicture(at, j.near), tx = x + 214, ty = 604; thing(p, { x: 0, y: 0, sx: 1, sy: 1 }, p.lit, (d) => { d.limb([[hx - 34, hy - 58], [hx, hy], [mix(hx, tx, 0.5), mix(hy, ty, 0.72)], [tx - 20, ty - 4]], [6, 8, 11, 9], [0.36, 0.2, 0.1], { steps: 8 }); d.limb([[tx - 30, ty - 12], [tx, ty - 2], [tx + 26, ty + 4]], [9, 7, 1], [0.8, 0.84, 0.9], { steps: 4 }); }); };
  const j = actor(p, at, BALARAMA, pose, p.lit, { time }); plough(j);
  if (pulls > 0) for (let i = 0; i < 10; i++) { const v = (hash(i, 21) + time * 1.1) % 1; p.glow(x + 214 + (hash(i, 22) - 0.5) * 60 * v, 606 - Math.sin(v * 3.14) * 46, 9 * (1 - v) + 3, '#e8c48c', 0.75 * pulls * (1 - v), 1, undefined, 0); }
  if (come > 0.6) touchable('plough', x + 30, 480, 90);
  // Those of the city come out with folded hands.
  const ask = ease(310.4, 312, s);
  for (let i = 0; i < 5; i++) { const fx = 262 + i * 27 + g.x + (1 - ask) * 60, at2: At = { x: fx, y: 607 + (i % 2) * 5, sx: -0.36, sy: 0.36 }; role(p, i % 2 ? 'samadhiPrays' : 'surathaPrays', at2, { alpha: ask, pose: i % 2 ? { ...PRAY, head: 0.4 } : { ...PRAY, lean: 0.34, curl: 0.3, near: [44, -112], far: [46, -112] } }); }
  edge(p, 'grass', { side: 1, size: 1, time, aside: -m.look * 110, colour: '#2c3020' });
}
/** Lines of waves, one before the other. */
function swell(p: Painter, time: number, top: number, high: number, colours: readonly [string, string], alpha: number, rows = 4): void {
  const w = p.wide + 20, n = Math.round(w / 5), [a, b] = colours.map(rgb) as [Rgb, Rgb];
  for (let r = 0; r < rows; r++) {
    const out: number[] = [], k = 1 + r * 0.7, y = top + r * r * 9 + r * 12;
    for (let i = 0; i <= n; i++) { const x = 195 - w + (i / n) * 2 * w, c = Math.sin(x * (0.034 / k) + time * (1.5 + r * 0.2) + r * 2) * 0.6 + Math.sin(x * (0.077 / k) - time * 1.1 + r) * 0.4; out.push(x, y - c * high * k, ...a, alpha, x, y - c * high * k + 9 * k + high * k, ...b, 0); }
    p.strip('swell', out);
  }
}

/** The last night: her flood takes the bank, and the city with it. */
function flood(p: Painter, m: Moving, g: At): void {
  const { s, time, answer } = m, up = ease(317, 324.5, s), level = mix(EDGE, 560, up), fog: Fog = [rgb('#141a38'), 0.42], flash = Math.max(0, Math.sin(time * 0.9) * Math.sin(time * 7.3) - 0.72) * 1.1;
  p.glow(250 + g.x * 0.5, 200, 420, '#9fb0e0', 0.16 + flash * 0.6);
  for (let i = 0; i < 12; i++) p.glow(195 - p.wide + ((hash(i, 31) * p.wide * 2.4 + time * 14) % (p.wide * 2.4)) - 40, 60 + hash(i, 32) * 190, 170, '#3a4066', 0.42, 0.42, undefined, 0);
  groves(p, g, time, fog, 1, BANK, 1);
  bank(p, BANK - 6, 860, rgb('#3c2c3c'), rgb('#1a1428'), 1);
  // What stands nearest to her goes first.
  const fell = (i: number): number => { const group = Math.floor(i / 3), t = s - (318.2 + (1 - group / 13) * 6.4 + hash(group, 33) * 0.5); return group < 4 ? 0 : Math.max(0, t); };
  city(p, 195 + g.x, BANK, 1, fog, 1, (_, i) => { const t = fell(i); return [t * 9 * Math.sin(i), t * t * 130 + Math.min(1, t * 3) * Math.sin(time * 20 + i) * 2]; });
  for (let i = 12; i < CITY.slices; i += 3) { const t = fell(i); if (t > 0.3 && t < 2.6) { const x = 195 + g.x + ((i + 1.5) / CITY.slices - 0.5) * CITY.wide; for (let k = 0; k < 6; k++) { const v = (t - 0.3) / 2.3; p.glow(x + (hash(k, i) - 0.5) * 120 * v, level - Math.sin(v * 3.14) * (50 + hash(k, i + 1) * 90), 24 * (1 - v) + 6, '#c8d4f0', 0.55 * (1 - v), 1, undefined, 0); } } }
  pool(p, m, 4, 1, level);
  swell(p, time * 1.5, level + 4, 11 + up * 8, ['#9fb0dc', '#1a2450'], 0.6, 5);
  for (let i = 0; i < 70 * Math.min(2.4, p.wide / 195); i++) { const v = (hash(i, 41) + time * 1.9) % 1, x = 195 + (hash(i, 42) - 0.5) * p.wide * 2.2; p.line([[x - v * 90, v * 900 - 40], [x - v * 90 - 7, v * 900 + 20]], 1.2, '#c4d0f4', 0.3); }
  // They go with their lamps, down the river.
  for (let i = 0; i < 3; i++) { const u = ease(317.5 + i * 0.8, 328 + i, s), x = mix(330 + i * 60, -60 - i * 40, u) + g.x * 1.3, y = 672 + i * 44 + Math.sin(time * 1.9 + i * 2) * 6, k = 0.78 + i * 0.2; p.plate('boat', { x, y, sx: -k, sy: k }, { fog: [rgb('#141a38'), 0.3] }); p.glow(x + 20 * k, y - 26 * k, 74 * k * (1 + answer('leaving') * 0.5), '#ffae50', 0.6); p.glow(x + 20 * k, y - 26 * k, 7 * k, '#fff0c0', 1, 1.5); touchable('leaving', x, y - 20, 46); }
  touchable('city', 130 + g.x, 490, 64);
}

/** The place as it is now. */
function today(p: Painter, m: Moving, g: At): void {
  const { time, answer } = m, w = p.wide + 30, left = 195 - w, right = 195 + w, near: At = { x: g.x, y: 0, sx: 1, sy: 1 }, c = (x: string, a = 1) => [...rgb(x), a];
  p.glow(110, 250, 280, '#fff8e0', 0.3); p.glow(110, 250, 34, '#fffbe8', 1);
  for (let i = 0; i < 7; i++) p.glow(left + ((hash(i, 51) * w * 2.4 + time * 5) % (w * 2.4)) - 60, 130 + hash(i, 52) * 170, 120, '#ffffff', 0.42, 0.3, undefined, 0);
  // The plain behind, and in it, far off, she herself.
  p.strip('far', ([['#dfe4cc', 455], ['#c0cc98', 486], ['#a0b06c', 560]] as const).flatMap(([x, y]) => [left, y, ...c(x), right, y, ...c(x)]));
  const line = (x: number) => 472 + Math.sin(x * 0.012 + 1) * 3.4, glad = 1 + answer('far') * 1.5;
  for (const [h, a] of [[3.4, 0.5], [1.6, 1]] as const) p.strip('line', Array.from({ length: 61 }, (_, i) => { const x = left + (i / 60) * 2 * w; return [x, line(x) - h, ...c('#ffffff', a), x, line(x) + h * 0.8, ...c('#cfeef4', a)]; }).flat());
  for (let i = 0; i < 46 * (w / 200); i++) { const x = left + hash(i, 53) * 2 * w; p.glow(x + g.x * 0.2, line(x), 9 * glad, '#ffffff', 0.9 * Math.max(0, Math.sin(time * (1 + hash(i, 54)) + i * 3)) ** 3, 0.5); }
  for (let i = 0; i < 60 * (w / 200); i++) { const x = left + hash(i, 55) * 2 * w, y = i % 3 ? 463 : 486 + hash(i, 56) * 30; p.oval(x + g.x * 0.25, y, 7 + hash(i, 57) * 9, 3 + hash(i, 58) * 2.5, rgb(i % 2 ? '#8ea476' : '#a2b488'), 0.8); }
  touchable('far', 118 + g.x * 0.2, 472, 50);
  p.plate('mound', near);
  for (let i = 0; i < 3; i++) p.plate('today', { x: [196, 318, 420][i]! + g.x, y: [582, 590, 574][i]!, sx: i % 2 ? -1 : 1, sy: 1 }, { part: [i * 2, 8], size: 46 });
  if (answer('cut') > 0) for (let i = 0; i < 9; i++) p.glow(CUT[0] + g.x + (hash(i, 61) - 0.5) * 90, CUT[1] + 12 + (i - 4) * 11, 15, '#ffe0a0', answer('cut') * (0.5 + 0.5 * Math.sin(time * 5 + i)));
  touchable('cut', CUT[0] + g.x, CUT[1] + 10, 56);
  // The old bed in front of it: still water, and reeds.
  p.strip('bed', ([['#7f9a5c', 672], ['#c4d4b4', 690], ['#7ba29a', 706], ['#4f7f80', 748], ['#5d7440', 758], ['#76884a', 800], ['#3f5230', 900]] as const).flatMap(([x, y]) => [left, y, ...c(x), right, y, ...c(x)]));
  for (let i = 0; i < 18 * (w / 200); i++) { const x = left + ((hash(i, 62) * 2 * w + time * 3) % (2 * w)), y = 700 + hash(i, 63) * 42; p.line([[x, y], [x + 16 + hash(i, 64) * 26, y]], 1.2, '#f2f8e4', 0.3 + 0.3 * Math.sin(time * 1.4 + i)); }
  for (let i = 0; i < 9; i++) { const u = (i / 9 + time * 0.018) % 1, x = left + u * 2 * w; bird(p, x, 300 - Math.sin(u * 3.14) * 60 + i * 9, 7, time * 5 + i, '#fbfff6', 0.9); }
  const n = Math.round(w / 24);
  for (let i = 0; i < n; i++) for (const [row, y, k] of [[0, 704, 0.62], [1, 790, 1.15], [2, 890, 1.6]] as const) { const x = left + ((i + hash(i, 65 + row)) / n) * 2 * w; if (row === 0 ? i % 2 : hash(i, 72 + row) > 0.42) continue; p.plate('reeds', { x: x + g.x * (1.1 + row * 0.5), y: y + hash(i, 69) * 10, sx: (i % 2 ? 1 : -1) * k * (1 + Math.sin(time * 1.2 + i) * 0.04 + answer('oldbed') * 0.1 * Math.sin(time * 8 + i)), sy: k }, { fog: [rgb('#dfe6c0'), 0.24 - row * 0.1] }); }
  touchable('oldbed', 110 + g.x, 722, 54);
}
