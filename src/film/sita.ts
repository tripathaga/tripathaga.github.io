import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import { path, type Painter } from './painter.ts';
import { FOLK } from './plates2.ts';
import { bird } from './jahnu.ts';
import { pool } from './ghat.ts';
import { actor, play, PRAY, STAND, thing, type Look, type Pose } from './act.ts';
import { edge as fore } from './fore.ts';
import { touchable, type Moving } from './things.ts';

/** The crossing at Shringaverapura: the boat, and what Sita asks in the middle of the river. `s` is the second of the whole film. */
const MORNING = ['#7fa6b8', '#bcd0c4', '#f6dcae', '#fbe6c0', '#fbe6c0'].map(rgb), NEAR = ['#8a9cae', '#d9bfa0', '#f6cf94', '#fbe0ae', '#f0cf98'].map(rgb), STARS = ['#050920', '#0e1a40', '#2c3566', '#8a5a78', '#e09a6a'].map(rgb);
const AT = 0.8, LEVEL = 664;

/** Where the forest stands on the far side, as often as the width asks. */
function shore(p: Painter, x: number, fog: readonly [Rgb, number], y = 0): void { p.plate('forest', { x, y, sx: 1, sy: 1 }, { fog }); }

export function ferry(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, gone = ease(345.5, 354, s), x = mix(120, 214, ease(345, 356, s)) - look * 40, bob = Math.sin(time * 1.5) * 3 + answer('ferry') * Math.sin(time * 6) * 5, y = LEVEL + bob;
  p.near(x - 20 * AT, y - 86 * AT, mix(1, 3, ease(353.4, 357, s)), ease(353.4, 356.6, s));
  p.sky(MORNING, [0.24, 0.44, 0.58]);
  p.glow(260 - look * 10, 250, 300, '#fff4d0', 0.32); p.glow(260 - look * 10, 250, 36, '#fffbe8', 1);
  for (let i = 0; i < 6; i++) bird(p, 80 + i * 26 + time * 5 % 60, 190 + Math.abs(i - 3) * 9, 7, time * 5 + i, '#4a5458', 0.8);
  shore(p, -look * 20 - (s - 350) * 3, [rgb('#f0deb6'), 0.3]);
  pool(p, m, 0, 1, 560);
  // Small waves far off, towards the forest.
  for (let i = 0; i < 40 * (p.wide / 195); i++) { const v = hash(i, 11), w = p.wide + 20, qx = 195 - w + ((hash(i, 12) * 2 * w - (s - 345) * 14 * (0.4 + v) + time * 5 + 40 * w) % (2 * w)), qy = 566 + v * 54; p.line([[qx, qy], [qx + 14 + v * 30, qy]], 1 + v, i % 2 ? '#fff6d8' : '#4f8f90', 0.34); }
  // The river's own people swim beside them.
  const u = (time * 0.3) % 1.6;
  if (u < 1) { const pose = u < 0.34 ? 0 : u < 0.7 ? 1 : 2; p.plate('dolphin', { x: 330 - look * 46 - u * 20, y: 640, sx: 1, sy: 0.9 }, { part: [pose, 4], size: 76, alpha: Math.min(1, u * 9, (1 - u) * 9), fog: [rgb('#e9dcb4'), 0.2] }); p.ring(330 - look * 46, 640, 20 + u * 50, 3, '#ffffff', 0.3 * (1 - u)); }
  touchable('dolphin', 320 - look * 46, 632, 40);
  p.glow(x, y + 10, 190, '#fff0c8', 0.3, 0.3, undefined, 0);
  p.plate('ferry', { x, y, sx: AT, sy: AT * (1 + Math.sin(time * 1.5) * 0.004) });
  // The oars, and the water that she lifts against the boat.
  for (const k of [0, 1]) { const a = time * 2.1 + k * 0.5, hx = x + (70 + k * 38) * AT, hy = y - 32 * AT; p.line([[hx, hy], [hx - 46 + Math.cos(a) * 20, y + 26 + Math.sin(a) * 7]], 3, '#3a1c18'); p.line([[hx - 40 + Math.cos(a) * 18, y + 20 + Math.sin(a) * 6], [hx - 52 + Math.cos(a) * 22, y + 32 + Math.sin(a) * 8]], 7, '#5a2c24'); p.glow(hx - 48 + Math.cos(a) * 20, y + 30, 26, '#ffffff', 0.5 * Math.max(0, Math.sin(a)), 0.3, undefined, 0); }
  const w = p.wide + 20;
  p.strip('before', Array.from({ length: 41 }, (_, i) => { const qx = 195 - w + (i / 40) * 2 * w, qy = y + 14 + Math.sin(qx * 0.05 + time * 2) * 2.4; return [qx, qy, ...rgb('#4f8f90'), 0.55, qx, qy + 70, ...rgb('#1f5f68'), 0]; }).flat());
  for (let i = 0; i < 9; i++) { const v = (i / 9 + time * 0.16) % 1; p.line([[x - 160 * AT - v * 190, y + 16 + v * 22], [x - 120 * AT - v * 150, y + 15 + v * 20]], 2, '#ffffff', 0.5 * (1 - v)); }
  touchable('ferry', x + 90 * AT, y - 30, 56); touchable('sita', x - 22 * AT, y - 80, 36);
  // Guha and his people stay on the bank.
  const left = 195 - p.wide - 30, edge = mix(250, -460, gone) - look * 60, out: number[] = [];
  if (edge > left - 200) {
    for (let i = 0; i <= 22; i++) { const q = i / 22, qx = mix(left - 260, edge, q), h = (1 - q ** 3) ** 0.5; out.push(qx, 764 - 26 * h, ...rgb('#dcb880'), 1, qx, 756 + 130 * h, ...rgb('#7a5438'), 1); }
    p.strip('spit', out);
    for (let i = 0; i < 7; i++) p.plate('folk', { x: edge - 44 - i * 34, y: 772 + (i % 3) * 14, sx: 1, sy: 1 }, { part: [[1, 4, 7, 2, 5, 0, 7][i]!, FOLK], size: i === 1 ? 132 : 112 });
    touchable('guha', edge - 80, 720, 50);
  }
  fore(p, 'reeds', { side: 1, size: 1, time, aside: -look * 110, colour: '#1c2c24' });
}

const SITA: Look = { dress: 'sari', cloth: '#7c2034', hem: '#f8c878', over: '#8c2c40', style: 'veil', gold: true, skin: '#3c1c18' }, RAMA: Look = { dress: 'dhoti', cloth: '#a8742c', hem: '#ffe0a0', top: 'bare', style: 'knot', skin: '#1c2c4c' };
/** Near to her: folded hands, and the light of the water on her face. */
export function prays(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, k = mix(2.8, 3.5, ease(357, 365, s)), bob = Math.sin(time * 1.1) * 5, x = 150 - look * 28, y = 300 + 170 * k + bob;
  p.sky(NEAR, [0.25, 0.45, 0.62]);
  p.glow(255 - look * 12, 250, 380, '#ffe6b0', 0.85); p.lit = { x: 300, y: 250, colour: '#ffe0a0', much: 1 };
  p.plate('forest', { x: -look * 18 - (s - 357) * 5, y: 60, sx: 1, sy: 1 }, { fog: [rgb('#f6d8a4'), 0.62] });
  pool(p, m, 0, 1, 610);
  // Rama stands behind her and looks at the water. She looks out, her hands come up and lie together, her head goes down.
  actor(p, { x: x - 168, y: y + 30, sx: k * 1.02, sy: k * 1.02 }, RAMA, { near: [22, -104], far: [10, -92], head: 0.06 }, p.lit, { time, fog: [rgb('#e8c090'), 0.34] });
  p.glow(x + 60, 330, 240, '#fff0c8', 0.2 + 0.4 * answer('sita'), 1, undefined, 0);
  const LOOKS: Pose = { ...STAND, near: [18, -100], far: [22, -98], head: -0.08 }, RISES: Pose = { near: [34, -116], far: [32, -118], head: -0.02, open: 0.7 }, FOLDS: Pose = { ...PRAY, near: [28, -138], far: [30, -138], head: 0.04, curl: 0.04 }, BOWS: Pose = { ...PRAY, near: [28, -142], far: [30, -142], head: 0.46, curl: 0.2, lean: 0.04 };
  actor(p, { x, y, sx: k, sy: k }, SITA, play([[356.4, LOOKS], [358.4, LOOKS], [359.6, RISES], [360.6, FOLDS], [361.6, FOLDS], [363, BOWS], [367.6, BOWS]], s), p.lit, { time });
  // The side of the boat, and the river's light on her.
  thing(p, { x: 195, y: 760 + bob * 0.6, sx: 1, sy: 1 }, p.lit, (d) => { const w = p.wide + 60; d.loft([[-w, -6], [0, 6], [w, -14]], [[-w, 200], [0, 200], [w, 200]], [0.24, 0.1, 0.07]); d.line([[-w, -8], [0, 4], [w, -16]], 7, [0.8, 0.52, 0.26], 0.9); }); for (let i = -3; i <= 3; i++) p.oval(195 + i * 110 - look * 30, 792 + bob * 0.6, 12, 10, rgb('#d8a860'), 0.8);
  for (let i = 0; i < 16; i++) { const a = time * (0.7 + hash(i, 21) * 0.6) + i * 2; p.glow(x + 30 + Math.sin(a) * 90 + (hash(i, 22) - 0.5) * 60, 420 + hash(i, 23) * 260 + Math.cos(a * 0.8) * 20, 34, '#fff2c4', 0.1 + 0.08 * Math.sin(a * 2), 0.28, undefined, 0); }
  for (let i = 0; i < 22; i++) { const v = (hash(i, 24) + time * 0.1) % 1; p.glow(195 + (hash(i, 25) - 0.5) * p.wide * 2 + Math.sin(time * 0.8 + i) * 18, 860 - v * 860, 3 + hash(i, 26) * 4, '#fff4cf', Math.sin(v * 3.14) * 0.8); }
  touchable('sita', x + 20, 320, 90);
}

/** Her three ways at once: above, on the earth, and below. */
export function crossed(p: Painter, { s, time, look, answer }: Moving): void {
  const on = ease(368, 372.5, s), glad = answer('ways');
  p.sky(STARS, [0.24, 0.44, 0.56]);
  p.glow(195, 560, 300, '#ffa868', 0.5);
  const n = Math.round(150 * Math.min(2.6, p.wide / 195));
  for (let i = 0; i < n; i++) p.glow(195 + (hash(i, 31) - 0.5) * p.wide * 2.1 - look * 10, hash(i, 32) ** 1.2 * 500, 1.2 + hash(i, 33) * 1.8, '#eef2ff', 0.35 + 0.5 * Math.sin(time * (1 + hash(i, 34)) + i) ** 2);
  const a = -look * 14, above = path([350 + a, -60, 130], [272 + a, 90, 92], [210 + a, 220, 66], [226 + a, 340, 40], [200 + a, 440, 18], [195 + a, 556, 3]);
  p.her(above, { time: time * 0.8, alpha: 0.42 * on * (1 + glad * 0.4), come: on, curl: 22, part: 0.6, width: 0.6 });
  const w = p.wide + 20, c = (x: string, al = 1) => [...rgb(x), al];
  p.strip('pool', ([['#f0b080', 560], ['#7a5a80', 590], ['#23356a', 660], ['#0a1434', 800], ['#050a1e', 1000]] as const).flatMap(([x, y]) => [195 - w, y, ...c(x), 195 + w, y, ...c(x)]));
  // The stars, and she among them, stand again in the water.
  p.her(above.map(([x, y, r]) => [x + Math.sin(y * 0.03 + time) * 6, 1120 - y, r * 1.1] as const), { time: time * 0.8, alpha: 0.16 * on, come: 1, curl: 26, part: 0.4, width: 0.6 });
  for (let i = 0; i < 64 * (p.wide / 195); i++) { const d = hash(i, 41) ** 1.4, y = 572 + d * 270, k = 0.3 + d * 1.6, x = 195 - w + ((hash(i, 42) * 2 * w + time * (5 + d * 22)) % (2 * w)); p.line([[x, y], [x + 26 * k, y + Math.sin(time + i)]], 1.4 * k, i % 3 ? '#c8d4ff' : '#ffc890', 0.14 + 0.3 * Math.max(0, Math.sin(time * 1.4 + i * 2))); }
  const dark: readonly [Rgb, number] = [blend(rgb('#131a3c'), rgb('#5a3a5c'), 0.3), 0.86];
  for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1, x = 195 + a + side * (76 + Math.floor(i / 2) * 42 + hash(i, 43) * 24); if (Math.abs(x - 195) < p.wide + 90) p.plate('broad', { x, y: 568 + Math.floor(i / 2) * 1.4, sx: side * (1 + Math.sin(time + i) * 0.01), sy: 1 }, { part: [i % 4, 4], size: 56 + Math.floor(i / 2) * 15, fog: dark }); }
  // The boat goes on.
  const x = mix(150, 236, ease(366, 380, s)) - look * 24, y = 650 + Math.sin(time * 1.3) * 2;
  p.glow(x, y - 6, 90, '#ffb870', 0.5); p.plate('ferry', { x, y, sx: 0.34, sy: 0.34 }, { fog: [rgb('#131a3c'), 0.5] }); p.plate('ferry', { x, y: y + 12, sx: 0.34, sy: -0.24 }, { fog: [rgb('#131a3c'), 0.7], alpha: 0.35 });
  p.glow(x - 26, y - 44, 6, '#ffe0a0', 1);
  touchable('ferry', x, y - 16, 50); touchable('ways', 224 + a, 300, 80);
}

/** The same bank today: a platform where, people say, Rama went into the boat, and boats that still cross. */
const TODAY = ['#6fa4c8', '#a9cbd8', '#e4e4cc', '#f6e6bc', '#f6e6bc'].map(rgb);
export function nowadays(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m, w = p.wide + 30, g = -look * 34, near = ease(379, 388, s), c = (x: string, a = 1) => [...rgb(x), a];
  p.near(195, 600, 1 + 0.12 * near, near); p.lit = { x: 96, y: 300, colour: '#fff0c8', much: 0.9 };
  p.sky(TODAY, [0.24, 0.44, 0.58]);
  p.glow(96 - look * 10, 300, 300, '#fff4d0', 0.5); p.glow(96 - look * 10, 300, 34, '#fffbe8', 1);
  for (let i = 0; i < 7; i++) bird(p, 195 - w + ((i * 61 + time * 9) % (2 * w)), 210 + Math.sin(i * 2.1) * 34, 7, time * 5 + i, '#56646a', 0.8);
  shore(p, g * 0.5, [rgb('#e6e2c4'), 0.42]);
  pool(p, m, 1, 1, 560);
  // The bank, and on it the platform with its three courses of stone.
  const px = 268 + g, out: number[] = [];
  for (let i = 0; i <= 40; i++) { const x = mix(40 + g, 195 + w + 40, i / 40), h = (1 - (1 - i / 40) ** 4) ** 0.5; out.push(x, 640 - 34 * h + Math.sin(x * 0.04) * 1.6, ...c('#d8c08c'), x, 642 + 26 * h + Math.sin(x * 0.06) * 2, ...c('#8a6a44')); }
  p.strip('spit', out);
  p.glow(px, 560, 150, '#fff2cc', 0.4 + 0.5 * answer('platform'));
  for (const [half, top, low, light, dark] of [[86, 612, 628, '#d9c9ae', '#9c8468'], [74, 597, 613, '#e6d8bf', '#ab9376'], [62, 582, 598, '#f1e6d0', '#baa386']] as const) p.strip('stone', [px - half, top, ...c(light), px + half, top, ...c(light), px - half, low, ...c(dark), px + half, low, ...c(dark)]);
  p.strip('floor', [px - 52, 575, ...c('#fbf3e0'), px + 52, 575, ...c('#fbf3e0'), px - 62, 583, ...c('#efe2c8'), px + 62, 583, ...c('#efe2c8')]);
  const folk = (x: number, y: number, part: number, size: number, flip = 1) => { p.plate('today', { x: x + g, y, sx: flip, sy: 1 + Math.sin(time * 1.3 + part) * 0.006 }, { part: [part, 8], size }); };
  folk(162, 630, 1, 66); folk(134, 636, 6, 66); folk(372, 626, 4, 66, -1);
  if (p.wide > 300) { folk(430, 620, 3, 66, -1); folk(478, 624, 7, 68); folk(540, 620, 5, 66, -1); }
  // A lamp or two stand on the stone.
  for (const dx of [-30, 0, 26]) { p.glow(px + dx, 574, 13, '#ffb65a', 0.7); p.glow(px + dx, 574, 3.4, '#fff6cf', 1, 1.8); }
  touchable('platform', px, 580, 66);
  // Today's boat comes across.
  const bx = mix(-60, 150, ease(376, 392, s)) + g * 1.4, by = 716 + Math.sin(time * 1.5) * 3 + answer('boat') * Math.sin(time * 6) * 5;
  p.glow(bx, by + 8, 150, '#ffffff', 0.25, 0.25, undefined, 0);
  p.plate('boat', { x: bx, y: by, sx: 1.15, sy: 1.15 }); p.plate('boat', { x: bx, y: by + 10, sx: 1.15, sy: -0.5 }, { alpha: 0.2 });
  for (let i = 0; i < 6; i++) { const v = (i / 6 + time * 0.18) % 1; p.line([[bx - 70 - v * 120, by + 8 + v * 16], [bx - 44 - v * 90, by + 7 + v * 14]], 1.8, '#ffffff', 0.5 * (1 - v)); }
  touchable('boat', bx, by - 20, 56); fore(p, 'grass', { side: 1, size: 1.1, time, aside: -look * 110, colour: '#24301c' });
}
