import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { VOICES } from './plates6.ts';
import { wrap } from './plain.ts';
import { colours } from './prayag.ts';
import { touchable, type Moving } from './things.ts';

/** Three stories of Kashi: a king who keeps his word, a boy on the dark steps, and a poet for whom she climbs. `s` is the second of the whole film. */

/** These scenes were drawn on a clock of their own. Each pair says which second of the film is which second there, so a story can be given more time where it needs it. */
type Clock = readonly (readonly [number, number])[];
const read = (clock: Clock, s: number): number => { const later = clock.findIndex(([x]) => x > s), k = later < 0 ? clock.length - 1 : Math.max(1, later), [a, b] = [clock[k - 1]!, clock[k]!]; return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0]); };
const STEPS: Clock = [[622, 556.6], [625.5, 558.6], [634, 566.3], [636.4, 568.4], [638.6, 570.2], [649, 570.2], [654.6, 575.6], [658, 578]];
const VERSES: Clock = [[680, 576.6], [687.6, 582.4], [700.6, 591.8], [705.4, 595.5], [709, 599.5], [712, 602]];

const BLACK = colours('#03050f', '#070c20', '#101a38', '#1a2444', '#1a2444'), PALE = colours('#25386a', '#6a6a9c', '#d89a94', '#ffd0a0', '#ffd0a0');
/** About five hundred years ago, before it is light. A boy lies on the steps where the teacher comes down to bathe. */
export function steps(p: Painter, m: Moving): void {
  const s = read(STEPS, m.s), { time, look, answer } = m, dawn = ease(635, 651, m.s), clasp = ease(643.1, 643.8, m.s) * (1 - ease(648, 648.6, m.s)), N = 6, W = 50, H = 31, X0 = 20 - look * 30, Y0 = 428;
  const top = (k: number) => Y0 + k * H, edge = (k: number) => X0 + k * W;
  const u = Math.min(5, ease(558.5, 562, s) * 2 + ease(561.5, 566.6, s) * 3), k0 = Math.floor(u), part = ease(0.35, 1, u - k0), at = k0 + part;
  const met = ease(566.3, 567, s), sits = ease(568.6, 570.6, s), spun = ease(570.2, 576, s), near = ease(561, 566, s) * (1 - ease(569.5, 575, s));
  p.near(236, 560, 1 + 0.34 * near, near);
  // The eye goes a little to the left, to those who come down the steps.
  p.camera.x += 74 * ease(636.6, 640, m.s) * (1 - ease(646, 651, m.s));
  p.sky(BLACK.map((c, i) => blend(c, PALE[i]!, dawn)), [0.25, 0.5, 0.72]);
  const n = Math.round(60 * Math.min(2, p.wide / 195));
  for (let i = 0; i < n; i++) p.glow(195 + (hash(i, 1) - 0.5) * p.wide * 2.1 - look * 10, hash(i, 2) * 600, 1.6 + hash(i, 3) * 2, '#e8eeff', (1 - dawn) * (0.25 + 0.75 * Math.sin(time * (0.8 + hash(i, 4)) + i) ** 2));
  p.glow(470, 600, 420, '#ffb070', 0.4 * dawn, 0.7, undefined, 0);
  // Her water, to the right and below, with the other bank far off.
  const w = p.wide + 20, deep = blend(rgb('#0a1230'), rgb('#4a6488'), dawn * 0.8), far = blend(rgb('#1a2a50'), rgb('#f0b898'), dawn * 0.9), wy = 664;
  p.strip('far', [195 - w, 606, ...blend(rgb('#0c1228'), rgb('#7a6484'), dawn), 1, 195 + w, 600, ...blend(rgb('#0c1228'), rgb('#7a6484'), dawn), 1, 195 - w, 622, ...far, 1, 195 + w, 622, ...far, 1]);
  p.strip('water', [195 - w, 618, ...far, 1, 195 + w, 618, ...far, 1, 195 - w, 760, ...deep, 1, 195 + w, 760, ...deep, 1, 195 - w, 1700, ...blend(deep, rgb('#050a1c'), 0.5), 1, 195 + w, 1700, ...blend(deep, rgb('#050a1c'), 0.5), 1]);
  for (let i = 0; i < 46 * Math.min(2, p.wide / 195); i++) { const d = hash(i, 5) ** 1.3, x = 195 - w + wrap(hash(i, 6) * 2 * w + time * (5 + 16 * d) - look * 50 * d, 2 * w); p.glow(x, 626 + d * 190, 14 + 30 * d, dawn > 0.5 ? '#ffe2b8' : '#9ab4e8', (0.25 + 0.3 * dawn) * Math.max(0, Math.sin(time * 1.5 + i * 2)), 0.12, undefined, 0); }
  // The steps, from the side. Each is lit by what comes near it.
  const lampX = edge(at) - W * 0.5 + 66 * 1.02, lampY = top(at) - 142, glow = 1 - 0.7 * dawn;
  const stone = (x: number, y: number): Rgb => { const d = Math.hypot(x - lampX, y - lampY - 60) / 210; return blend(blend(rgb('#151430'), rgb('#8a6a84'), dawn * 0.75), rgb('#d08a5c'), Math.exp(-d * d * 1.6) * 0.85 * glow); };
  const from = Math.min(-6, Math.floor((195 - w - X0) / W) - 1), flat = -4;
  for (let k = from; k <= N; k++) {
    const y = top(Math.max(flat, k)), a = edge(k - 1), b = edge(k), d = 900;
    p.strip('step', [a, y, ...stone(a, y), 1, b, y, ...stone(b, y), 1, a, y + 60, ...blend(stone(a, y + 60), rgb('#0a0a1e'), 0.6), 1, b, y + 60, ...blend(stone(b, y + 60), rgb('#0a0a1e'), 0.6), 1, a, y + d, ...rgb('#070819'), 1, b, y + d, ...rgb('#070819'), 1]);
    p.line([[a, y + 1], [b + 1, y + 1]], 2.6, '#ffcf98', 0.16 + 0.75 * Math.exp(-(((b - W / 2 - lampX) / 150) ** 2)) * glow + 0.4 * dawn); if (k > flat) p.line([[a + 1, y - H], [a + 1, y]], 1.6, '#ffcf98', 0.1 + 0.4 * Math.exp(-(((a - lampX) / 150) ** 2)) * glow + 0.2 * dawn);
  }
  // The gate that he comes out of.
  const gx = edge(-5) - 30, gy = top(flat); for (let i = 0; i < 1 + Math.ceil((p.wide - 195) / 260); i++) p.plate('gateway', { x: gx - i * 260, y: gy + 2, sx: 1, sy: 1 }, { fog: [blend(rgb('#0c0e26'), rgb('#9a7890'), dawn), 0.62 - 0.3 * (i ? 0 : ease(563, 557, s))] });
  p.glow(gx, gy - 130, 60, '#ffb860', 0.4 * glow, 1, undefined, 0);
  // Water laps at the lowest step.
  const lip = blend(far, deep, 0.45);
  p.strip('lap', Array.from({ length: 49 }, (_, i) => { const x = 195 - w + (i / 48) * 2 * w, y = wy + Math.sin(x * 0.05 + time * 1.7) * 2.6 + Math.sin(x * 0.017 - time) * 2; return [x, y, ...lip, 0.96, x, y + 70, ...deep, 1]; }).flat()); p.strip('lap2', [195 - w, wy + 66, ...deep, 1, 195 + w, wy + 66, ...deep, 1, 195 - w, wy + 500, ...rgb('#070c20'), 1, 195 + w, wy + 500, ...rgb('#070c20'), 1]);
  for (let i = 0; i < 26 * Math.min(2, p.wide / 195); i++) { const d = hash(i, 15), x = 195 - w + wrap(hash(i, 16) * 2 * w + time * (9 + 16 * d), 2 * w); p.glow(x, wy + 10 + d * 150, 24 + 30 * d, dawn > 0.5 ? '#ffe2b8' : '#9ab4e8', (0.2 + 0.3 * dawn) * Math.max(0, Math.sin(time * 1.5 + i * 2)), 0.12, undefined, 0); }
  for (let i = 0; i < 7; i++) p.glow(lampX + 40 + Math.sin(time * 2 + i) * 6, wy + 12 + i * 14, 40 - i * 3, '#ffb060', 0.32 * glow * ease(561, 566, s) * (1 - i / 8), 0.24, undefined, 0);
  // The boy lies on the fifth step. Then he sits, with his hands together.
  const bx = edge(5) - W * 0.5 + 6, by = top(5);
  p.plate('kabirLies', { x: bx, y: by + 1, sx: 0.92, sy: 0.92 * (1 + Math.sin(time * 1.5) * 0.015) }, { alpha: 1 - ease(0.3, 0.9, sits), fog: [rgb('#0c0e26'), 0.4 * (1 - ease(560, 565, s))] });
  if (sits > 0) { p.glow(bx, by - 60, 150, '#ffe2a0', 0.4 * sits * (1 + answer('kabir')), 1, undefined, 0); p.plate('kabirSits', { x: bx, y: by + 1, sx: 0.94, sy: 0.94 }, { alpha: ease(0.1, 0.7, sits) * (1 - clasp) }); }
  touchable('kabir', bx, by - 34, 50);
  // Ramananda comes down, one step at a time, and stands still when his foot meets somebody.
  const back = ease(567, 569, s) * (1 - ease(641.4, 643.4, m.s)) + ease(647.8, 650, m.s), rx = edge(at) - W * 0.5 - 6 - back * 40, ry = top(at) - Math.sin(part * 3.14) * 9 * (u < 5 ? 1 : 0) - back * H * 0.9;
  const ramX = rx, ramY = ry; p.plate('ramananda', { x: ramX, y: ramY, sx: 0.98, sy: 0.98 }, { alpha: 1 - clasp, fog: [blend(rgb('#0c0e26'), rgb('#c08a80'), dawn), 0.2 * (1 - near)] });
  // By the first light people have come, of both faiths, and none of them likes it. He takes the boy in his arms.
  const crowd = ease(637.6, 640.6, m.s) * (1 - ease(645.5, 649, m.s)); if (crowd > 0) for (let i = 0; i < 6; i++) { const k = 1 - Math.floor(i / 2) * 2 + (i % 2), x = edge(k) - W * 0.5 - (1 - crowd) * 210, talk = Math.max(0, Math.sin(time * 3 + i * 1.9)) * 3; if (x > 195 - p.wide - 60) p.plate('talkers', { x, y: top(Math.max(flat, k)) - talk - Math.abs(Math.sin(m.s * 4 + i)) * 4 * Math.sin(crowd * 3.14), sx: 1, sy: 1 }, { part: [[0, 2, 1, 3, 4, 5][i]!, VOICES], size: 186, alpha: Math.min(1, crowd * 3), fog: [blend(rgb('#141430'), rgb('#a87a80'), dawn), 0.2] }); if (i % 2 === 0) touchable('dismayed', x, top(k) - 100, 46); }
  if (clasp > 0) { const cx = bx - 16, cy = by + 1; p.glow(cx + 10, cy - 130, 260, '#ffe6b0', 0.55 * clasp, 1, undefined, 0); p.plate('embrace', { x: cx, y: cy, sx: 0.98, sy: 0.98 * (1 + Math.sin(time * 1.3) * 0.005) }, { alpha: clasp }); touchable('ramananda', cx, cy - 120, 50); }
  const lx = ramX + 68, ly = ramY - 148; p.glow(lx, ly, 190, '#ffb050', 0.42 * glow * (1 - clasp), 1, undefined, 0); p.glow(lx, ly - 3, 11 + Math.sin(time * 11) * 0.8, '#fff2c0', 1 - clasp, 1.7); touchable('ramananda', ramX, ramY - 120, 56);
  // The name goes out from where they touched.
  const said = Math.max(met * (1 - ease(573, 576, s)), answer('name')); if (said > 0) for (let i = 0; i < 5; i++) { const q = (i / 5 + time * 0.2) % 1; p.ring(bx, by - 30, 14 + q * 300, 2.2, '#ffe2a0', said * (1 - q) * 0.4); }
  if (met > 0) { p.glow(bx, by - 20, 120, '#fff0c0', (met - ease(567.2, 569, s)) * 0.8, 1, undefined, 0); touchable('name', bx + 70, by - 110, 40); }
  // And he goes home and weaves. Threads of light run out from him over her water: first the long ones, then the one that goes to and fro.
  if (spun > 0) {
    const L = Math.min(330, p.wide + 195 - bx), a0 = spun, pt = (i: number, q: number): [number, number] => [bx + 12 + q * L, by - 46 + (i - 6) * mix(2, 15, q) + Math.sin(q * 5 + time * 1.3 + i * 0.25) * 9 * q - q * 90];
    for (let i = 0; i <= 12; i++) { const to = Math.min(1, spun * 1.7 - hash(i, 9) * 0.3); if (to > 0.02) p.line(Array.from({ length: 15 }, (_, k) => pt(i, (k / 14) * to)), 1.3, i % 3 ? '#ffe2a0' : '#ff9a6a', 0.75 * a0, true); }
    const rows = Math.floor(ease(0.3, 1, spun) * 26); for (let k = 0; k < rows; k++) { const q = 0.16 + (k / 26) * 0.8; p.line(Array.from({ length: 7 }, (_, i) => pt(i * 2, q)), 1.3, k % 4 ? '#9ac0ff' : '#fff0c0', 0.5 * a0, true); }
    if (rows > 0 && rows < 26) { const g = pt(6 + 6 * Math.sin(time * 6), 0.16 + (rows / 26) * 0.8); p.glow(g[0], g[1], 15, '#ffffff', 1); }
    const c = pt(6, 0.6); touchable('threads', c[0], c[1], 50);
  }
}

const MAUVE = colours('#101436', '#3a2c60', '#90507a', '#e88a78', '#e88a78'), STAR = colours('#060a22', '#131a48', '#2c3270', '#5a5490', '#5a5490');
/** About three hundred and fifty years ago. The poet sings to her from the highest step, and with each verse she climbs one. */
export function verses(p: Painter, m: Moving): void {
  const s = read(VERSES, m.s), { time, look, answer } = m, night = ease(577, 590, s), N = 13, TOP = 430, H = 20;
  // Each verse is one step, and between two of them she waits.
  const t = Math.min(N, Math.max(0, (s - 582.4) / 0.72)), step = Math.floor(t), climb = Math.min(N, step + ease(0.25, 0.9, t - step)), takes = ease(591.4, 595.5, s), on = ease(595, 599, s);
  const near = ease(578, 590, s), ly = TOP + N * H - climb * H + 4 - takes * 26;
  p.near(195, 470, 1 + 0.16 * near, near);
  p.sky(MAUVE.map((c, i) => blend(c, STAR[i]!, night)), [0.16, 0.32, 0.5]);
  const n = Math.round(60 * Math.min(2, p.wide / 195)); for (let i = 0; i < n; i++) p.glow(195 + (hash(i, 1) - 0.5) * p.wide * 2.1 - look * 10, hash(i, 2) * 400, 1.6 + hash(i, 3) * 1.8, '#eef0ff', night * (0.3 + 0.7 * Math.sin(time * (0.8 + hash(i, 4)) + i) ** 2));
  const mx = 300 - look * 14 - (s - 577) * 1.6, my = 210 - (s - 577) * 2; p.glow(mx, my, 130, '#dfe4ff', 0.5); p.oval(mx, my, 17, 17, rgb('#fbf6e2'));
  const g = { x: 195 - look * 30, y: TOP }, w = p.wide + 50, dark = (c: string) => blend(rgb(c), rgb('#1a1a48'), 0.3 + 0.35 * night);
  // Houses on both sides of a gate, and the steps down to her.
  for (let i = 0; i < 8; i++) { const side = i % 2 ? 1 : -1, x = g.x + side * (222 + (i >> 1) * 168); if (Math.abs(x - 195) < p.wide + 130) p.plate('houses', { x, y: TOP + 6, sx: side, sy: 1 }, { part: [[0, 2, 1, 3, 3, 0, 2, 1][i]!, 4], size: 330, fog: [dark('#5a3a68'), 0.62] }); }
  p.plate('gateway', { x: g.x, y: TOP + 3, sx: 1, sy: 1 }, { fog: [dark('#7a4a68'), 0.3] }); p.glow(g.x, TOP - 74, 110, '#ffb860', 0.5, 1.1, undefined, 0);
  for (let k = 0; k < N + 9; k++) { const y = TOP + k * H, c = blend(dark('#c08a80'), rgb('#ffc890'), Math.max(0, 0.4 - k * 0.06)), d = blend(dark('#7a4a5c'), rgb('#1a1638'), Math.min(0.6, k * 0.04)); p.strip('tread', [195 - w, y, ...c, 1, 195 + w, y, ...c, 1, 195 - w, y + 6, ...c, 1, 195 + w, y + 6, ...c, 1, 195 - w, y + 6, ...d, 1, 195 + w, y + 6, ...d, 1, 195 - w, y + H + 1, ...blend(d, rgb('#14122e'), 0.4), 1, 195 + w, y + H + 1, ...blend(d, rgb('#14122e'), 0.4), 1]);
    for (let i = 0; i < 7; i++) { const x = 195 - w + ((i + hash(i, k + 60)) / 7) * 2 * w; p.line([[x, y + 7], [x, y + H]], 1, '#1a1434', 0.5); } }
  // She herself. Under each verse the water stands one step higher.
  const surge = ease(0.1, 0.4, t - step) * (1 - ease(0.5, 1, t - step)) * (climb < N && t > 0 ? 1 : 0), glad = answer('water');
  const edge = (x: number) => ly + Math.sin(x * 0.03 + time * 1.5) * 3 + Math.sin(x * 0.011 - time) * 3 - surge * 5 * Math.exp(-(((x - 195) / 160) ** 2)) - takes * 14 * Math.exp(-(((x - g.x) / 120) ** 2));
  const shallow = blend(rgb('#7a8ac8'), rgb('#9ac8d8'), 0.5 + 0.3 * takes), deep = blend(rgb('#1a2860'), rgb('#1c5a78'), 0.3 + 0.4 * takes), bed = rgb('#0a1234');
  const wave = (from: number, to: number, a: Rgb, b: Rgb, x0: number, x1: number) => { p.strip('pool', Array.from({ length: 49 }, (_, i) => { const x = 195 - w + (i / 48) * 2 * w, y = edge(x); return [x, y + from, ...a, x0, x, y + to, ...b, x1]; }).flat()); };
  // What she does not yet take with her is behind her.
  const seats = () => {
    const lift = ease(0.2, 1, takes) * 16, a = 1 - ease(593.6, 595.8, s), call = answer('poet');
    p.glow(g.x, TOP - 60, 170, '#ffe0a0', 0.34 + 0.2 * call, 1, undefined, 0);
    p.plate('poet', { x: g.x, y: TOP + 5 - lift, sx: 1.02, sy: 1.02 * (1 + Math.sin(time * 1.6) * 0.006) }, { alpha: a }); touchable('poet', g.x - 32, TOP - 60, 46); touchable('lavangi', g.x + 48, TOP - 44, 38);
  };
  // She rises behind them, as a mother would bend over a child.
  if (takes > 0) { const k = 0.86, a = ease(0, 0.6, takes) * (1 - on); p.glow(g.x, TOP - 130, 260, '#bff0f0', 0.4 * a, 1, undefined, 0); p.plate('devi', { x: g.x, y: TOP + 46 - ease(0, 1, takes) * 22, sx: k, sy: k }, { alpha: a * 0.94 }); touchable('ganga', g.x, TOP - 250, 60); }
  seats();
  wave(0, 30, shallow, blend(shallow, deep, 0.5), 0.9, 0.93); wave(29, 130, blend(shallow, deep, 0.5), deep, 0.93, 0.98); wave(129, 900, deep, bed, 0.98, 1);
  p.line(Array.from({ length: 49 }, (_, i) => { const x = 195 - w + (i / 48) * 2 * w; return [x, edge(x)] as const; }), 2.4, '#f0fbff', 0.75 + 0.25 * surge);
  for (let i = 0; i < 44 * Math.min(2, p.wide / 195); i++) { const d = hash(i, 5) ** 1.3, x = 195 - w + wrap(hash(i, 6) * 2 * w + time * (4 + 14 * d), 2 * w), y = edge(x) + 9 + d * 230; p.glow(x, y, 14 + 30 * d, i % 3 ? '#cfe4ff' : '#ffc890', 0.42 * Math.max(0, Math.sin(time * 1.5 + i * 2)) * (1 + glad), 0.12, undefined, 0); }
  p.glow(mx, ly + 60, 60, '#eef0ff', 0.3, 1.4, undefined, 0); touchable('water', 195, Math.min(690, ly + 34), 54);
  // Each verse goes down to her as light.
  const sing = ease(580, 582.4, s) * (1 - ease(592, 594, s)) + answer('poet'); for (let i = 0; i < 26; i++) { const u = (i / 26 + time * 0.32) % 1, x = g.x - 84 + Math.sin(u * 9 + i) * 22 * u + (hash(i, 7) - 0.3) * 150 * u, y = mix(TOP - 104, ly + 8, u ** 1.3) - Math.sin(u * 3.14) * 46; p.glow(x, y, 9 - u * 3, i % 3 ? '#ffe6a8' : '#ffffff', Math.min(1, sing) * Math.sin(u * 3.14)); }
  if (surge > 0) for (const q of [0, 0.3]) p.ring(195, ly + 8, (t - step + q) * 110, 2, '#e8fbff', surge * 0.35);
  if (takes > 0) {
    // Foam, like many small hands, and two lights that go on with her.
    for (let i = 0; i < 34; i++) { const u = (hash(i, 8) + time * 0.45) % 1, x = g.x + (hash(i, 9) - 0.5) * 330; p.glow(x, edge(x) - Math.sin(u * 3.14) * (26 + hash(i, 10) * 50), 8, '#e8ffff', takes * (1 - on) * (1 - u) * 0.8); }
    for (let i = 0; i < 2; i++) { const go = ease(594.4, 600, s), x = g.x + (i ? 48 : -34) + Math.sin(time + i * 3) * 6 + go * 60, y = mix(TOP - 60, 560, go) + Math.sin(time * 1.3 + i) * 5; p.glow(x, y, 40, i ? '#a8fff0' : '#ffdc90', ease(593.4, 595, s) * 0.7, 1, undefined, 0); p.glow(x, y, 11, '#fffbe8', ease(593.4, 595, s)); }
  }
}
