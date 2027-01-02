import { dice, person, type Brush } from './brush.ts';
import { curve, oval, soft } from './plates3.ts';
import type { Plate } from './plates.ts';

/** The still drawings of Nabadwip: Chaitanya as a boy, a young teacher and a monk, his mother and his friends, the proud scholar with his elephant, and those who sing. */
const GOLD = '#ffd684';
/** A temple of Bengal: curved roofs, and one spire. Both banks get the same one. */
function mandir(b: Brush): void {
  b.shape([[-104, 0], [-104, -112], [104, -112], [104, 0]], b.grad(-104, 0, 104, 0, [[0, '#fff0dc'], [0.5, '#f4d8b8'], [1, '#b88870']])); for (const x of [-64, 0, 64]) { soft(b, '#6c2c34', [x - 21, 0], [x - 22, -52, x - 12, -72, x, -76], [x + 12, -72, x + 22, -52, x + 21, 0]); b.glow(x, -30, 34, '#ffb050', 0.8); curve(b, '#d8503c', 3.4, 1, [x - 24, -2], [x - 23, -56], [x, -81], [x + 23, -56], [x + 24, -2]); }
  const roof = (y: number, w: number, h: number, up: number): void => { soft(b, b.grad(-w, 0, w, 0, [[0, '#f0785c'], [0.6, '#c84438'], [1, '#7c2434']]), [-w, y], [-w * 0.5, y - 18, w * 0.5, y - 18, w, y], [w * 0.8, y - h * 0.5, up + 16, y - h, up, y - h], [up * 0.4, y - h - 6, -up * 0.4, y - h - 6, -up, y - h], [-up - 16, y - h, -w * 0.8, y - h * 0.5, -w, y]); curve(b, GOLD, 4, 1, [-w, y], [0, y - 14], [w, y]); }; roof(-96, 128, 62, 58);
  b.shape([[-48, -154], [-48, -208], [48, -208], [48, -154]], '#f8e0c0'); for (const x of [-24, 24]) soft(b, '#6c2c34', [x - 9, -160], [x - 9, -186, x - 5, -192, x, -194], [x + 5, -192, x + 9, -186, x + 9, -160]); roof(-198, 66, 70, 8); b.line([[0, -266], [0, -304]], GOLD, 4); oval(b, 0, -276, 7, 6, GOLD); oval(b, 0, -290, 5, 4, GOLD); b.shape([[1, -304], [34, -297], [1, -286]], '#f09030'); for (let k = 0; k < 2; k++) b.shape([[-118 - k * 14, k * 9], [-118 - k * 14, k * 9 + 9], [118 + k * 14, k * 9 + 9], [118 + k * 14, k * 9]], k ? '#a87868' : '#e8c0a0');
}
/** The ferry: a long open boat under an awning, full of people. */
function launch(b: Brush): void {
  const r = dice(1131), c = ['#7c3038', '#2c4c68', '#9c6c34', '#34583c', '#54345c', '#a09484']; for (let i = 0; i < 13; i++) { const x = -150 + i * 25 + r.in(-5, 5); person(b, x, -18, 78 + r.in(-6, 8), i % 3 ? 'man' : 'woman', c[i % 6]!, { rim: '#fff0cc' }); oval(b, x, -18 - 72, 6, 7.4, '#2e1610'); }
  for (const x of [-166, -56, 56, 166]) b.line([[x, -14], [x, -118]], '#5c4438', 4); soft(b, '#f0a850', [-186, -112], [-120, -134, 120, -134, 186, -112], [120, -120, -120, -120, -186, -112]); for (let i = 0; i < 12; i++) b.line([[-176 + i * 32, -113 - Math.sin((i / 11) * 3.14) * 8], [-174 + i * 31, -104 - Math.sin((i / 11) * 3.14) * 8]], i % 2 ? '#d83c44' : '#fff4dc', 9);
  soft(b, b.grad(0, -30, 0, 26, [[0, '#246470'], [1, '#143c54']]), [-226, -44], [-180, -18, -100, -16, 0, -16], [110, -16, 184, -20, 232, -50], [214, 2, 170, 24, 60, 26], [-80, 26, -190, 18, -226, -44]); curve(b, '#ffe08c', 5, 1, [-226, -44], [-150, -18], [0, -15], [160, -20], [232, -50]); curve(b, '#d8404c', 4, 1, [-204, -12], [-100, 8], [60, 9], [206, -14]);
}
/** A litter on two poles, with its curtain open. */
function dola(b: Brush): void { b.line([[-190, -66], [190, -66]], '#8c5a30', 9); b.shape([[-82, -10], [-82, -112], [82, -112], [82, -10]], '#a83848'); b.shape([[-50, -16], [-50, -104], [50, -104], [50, -16]], '#3c1424'); for (const s of [-1, 1]) soft(b, '#e8a040', [s * 52, -108], [s * 20, -96, s * 28, -50, s * 50, -18], [s * 58, -40, s * 58, -80, s * 52, -108]); soft(b, '#d85040', [-96, -108], [-60, -146, 60, -146, 96, -108], [40, -118, -40, -118, -96, -108]); curve(b, GOLD, 4, 1, [-96, -108], [0, -118], [96, -108]); for (let i = 0; i < 11; i++) oval(b, -85 + i * 17, -103 - Math.sin((i / 10) * 3.14) * 6, 3, 5, GOLD); b.shape([[-90, -12], [90, -12], [84, 2], [-84, 2]], '#6c3424'); }
/** What is laid out for Vishnu on a leaf: sweets, fruit, flowers, a lamp. */
function offerings(b: Brush): void { soft(b, '#3c8c4c', [-64, 0], [-40, -12, 40, -12, 64, 0], [40, 13, -40, 13, -64, 0]); curve(b, '#a8d880', 2, 0.9, [-60, 0], [0, -2], [60, 0]); for (let i = 0; i < 10; i++) oval(b, -30 + (i % 4) * 11 + Math.floor(i / 4) * 5, -7 - Math.floor(i / 4) * 9, 7, 6.4, i % 3 ? '#fff0d8' : '#f4d8a0'); for (const [x, y, c] of [[24, -7, '#f0b03c'], [37, -6, '#e8803c'], [30, -15, '#f4c85c']] as const) oval(b, x, y, 8, 7, c); for (let i = 0; i < 6; i++) oval(b, -50 + i * 20, 4, 5, 4, i % 2 ? '#f0506c' : '#ffffff'); }

/** People who sing, eight on one plate: two with lifted arms, two with the clay drum, two with cymbals, a woman with lifted arms, a boy. */
export const SINGERS = 8;
/** Three who listen, sitting. */
export const PUPILS = 3;

export const NADIA = {
  mandir: { box: () => [-150, -312, 300, 336], paint: mandir },
  launch: { box: () => [-236, -142, 476, 176], paint: launch },
  dola: { box: () => [-200, -152, 400, 162], paint: dola },
  offerings: { box: () => [-70, -36, 140, 54], paint: offerings },
} as const satisfies Record<string, Plate>;
export const NADIA_EVEN = {} as const;
export const NADIA_LARGER = { gaura: 1.6, victor: 1.4, offerings: 1.6 } as const;
