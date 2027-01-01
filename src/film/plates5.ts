import { mix } from './numbers.ts';
import { dice, person, through, type Brush } from './brush.ts';
import { crown, curve, figure, oval, soft } from './plates3.ts';
import { temple } from './plates2.ts';
import type { Plate } from './plates.ts';

/** The still drawings of Kashi. */

/** What stands above the steps, four on one plate: a palace with round towers, a tall temple, houses with balconies, a red palace. */
export const HOUSES = 4;
function houses(b: Brush): void {
  const { g } = b, r = dice(301), foot = 500;
  const arch = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w, y - h * 0.55); g.quadraticCurveTo(x - w, y - h * 0.9, x, y - h); g.quadraticCurveTo(x + w, y - h * 0.9, x + w, y - h * 0.55); g.lineTo(x + w, y); g.fill(); };
  const kiosk = (x: number, y: number, w: number, c: string, dark: string) => { b.shape([[x - w, y], [x + w, y], [x + w, y - 4], [x - w, y - 4]], c); for (const k of [-0.75, 0, 0.75]) b.line([[x + k * w, y - 4], [x + k * w, y - w * 1.25]], dark, 2.4); b.shape([[x - w * 1.25, y - w * 1.2], [x + w * 1.25, y - w * 1.2], [x + w, y - w * 1.4], [x - w, y - w * 1.4]], c); g.fillStyle = c; g.beginPath(); g.ellipse(x, y - w * 1.35, w * 0.95, w * 0.95, 0, Math.PI, 0); g.fill(); b.line([[x, y - w * 2.2], [x, y - w * 2.9]], '#ffe6b0', 2); };
  /** A wall with rows of windows. Most are dark by day, and a few are lit. */
  const wall = (x0: number, x1: number, top: number, c: readonly [string, string, string], rows: number, each: number) => {
    b.shape([[x0, foot + 12], [x0, top], [x1, top], [x1, foot + 12]], b.grad(0, top, 0, foot, [[0, c[0]], [1, c[1]]]));
    for (let j = 0; j < rows; j++) { const y = top + 44 + j * 58; if (y > foot - 50) break; b.line([[x0, y + 9], [x1, y + 9]], c[0], 3.4, 0.9); b.line([[x0, y + 12], [x1, y + 12]], c[2], 1.6, 0.6); for (let x = x0 + each * 0.6; x < x1 - 8; x += each) arch(x, y, each * 0.24, 30, r.next() < 0.22 ? '#ffc46a' : c[2]); }
    b.line([[x0, top], [x1, top]], '#ffe6c0', 2.4, 0.9); b.line([[x1 - 1, top], [x1 - 1, foot]], '#ffe6c0', 2, 0.7);
    for (let i = 0; i < 60; i++) { const x = r.in(x0, x1), y = r.in(top, foot); b.line([[x, y], [x + r.in(8, 26), y]], i % 2 ? c[2] : '#ffe8c8', 1, 0.22); }
  };
  const tower = (x: number, w: number, top: number, c: readonly [string, string, string]) => {
    b.shape([[x - w * 1.16, foot + 12], [x - w, top], [x + w, top], [x + w * 1.16, foot + 12]], b.grad(x - w, 0, x + w, 0, [[0, c[1]], [0.65, c[0]], [1, '#ffe0b4']]));
    for (let k = 0; k < 3; k++) b.line([[x - w, top + 30 + k * 90], [x, top + 36 + k * 90], [x + w, top + 30 + k * 90]], '#ffe6c0', 2, 0.55);
    arch(x, top + 76, w * 0.26, 34, c[2]); for (let i = -2; i <= 2; i++) b.shape([[x + i * w * 0.42 - 5, top], [x + i * w * 0.42 - 5, top - 11], [x + i * w * 0.42 + 5, top - 11], [x + i * w * 0.42 + 5, top]], c[0]);
  };
  const sand = ['#e6bd90', '#b17a62', '#6b3f48'] as const, red = ['#d98a66', '#9a4f48', '#5a2c38'] as const, pale = ['#f0d8b0', '#c29a80', '#76505a'] as const, blue = ['#c8c0b8', '#8f8496', '#54445e'] as const;
  // A palace.
  wall(34, 222, 214, sand, 3, 32); tower(34, 24, 176, sand); tower(222, 24, 176, sand); kiosk(34, 166, 20, '#f0d0a0', sand[2]); kiosk(222, 166, 20, '#f0d0a0', sand[2]); kiosk(128, 214, 26, '#f4dcb0', sand[2]);
  // A tall temple, and two smaller ones beside it.
  wall(262, 506, 400, red, 1, 34); temple(b, 318, 404, 210, '#9c5a50', { line: '#ffcf9c', lit: '#ffc66c' }); temple(b, 462, 404, 176, '#8a4c4c', { line: '#f2b88a', lit: '#ffc66c' }); temple(b, 388, 404, 350, '#b06a54', { line: '#ffe0b0', lit: '#ffd27a' });
  b.line([[388, 36], [388, 10]], '#7a4a40', 2.4); b.shape([[388, 10], [424, 20], [388, 31]], '#f08a3a');
  // Houses that lean on each other.
  wall(522, 590, 250, pale, 4, 24); wall(586, 662, 188, blue, 5, 26); wall(656, 712, 290, red, 3, 24); wall(706, 762, 232, pale, 4, 22);
  for (const [x, y, c] of [[548, 318, '#4a8a86'], [624, 304, '#c8683e'], [733, 346, '#4a8a86']] as const) { b.shape([[x - 24, y], [x + 24, y], [x + 24, y + 7], [x - 24, y + 7]], '#ffe6c0'); for (let k = -3; k <= 3; k++) b.line([[x + k * 7, y], [x + k * 7, y - 17]], c, 2.4); b.line([[x - 24, y - 17], [x + 24, y - 17]], c, 3); }
  b.line([[610, 188], [610, 150]], '#6a4a52', 2); b.line([[530, 262], [556, 272], [584, 260]], '#6a4a52', 1.2); for (let k = 0; k < 4; k++) b.shape([[534 + k * 12, 265 + (k % 2) * 3], [543 + k * 12, 267], [542 + k * 12, 288], [533 + k * 12, 286]], ['#e0583a', '#f4c64a', '#5aa0a0', '#f0e0c0'][k]!);
  // A red palace on a high blind wall.
  wall(790, 1000, 300, red, 1, 36); wall(806, 984, 206, ['#e69a70', '#b05f50', '#5a2c38'], 2, 30); tower(790, 22, 262, red); tower(1000, 22, 262, red); kiosk(790, 250, 18, '#f0b080', red[2]); kiosk(1000, 250, 18, '#f0b080', red[2]); for (const x of [834, 895, 956]) kiosk(x, 206, 19, '#f4c090', red[2]);
}

/** A parasol of palm leaf, as they stand on the steps by the water. */
function parasol(b: Brush): void {
  b.line([[0, 0], [3, -74]], '#5a3a2c', 4);
  soft(b, '#c98a4a', [-52, -58], [-40, -84, -18, -98, 3, -100], [24, -98, 46, -84, 58, -58], [40, -66, -34, -66, -52, -58]);
  for (let i = -5; i <= 5; i++) curve(b, i % 2 ? '#ffe2a0' : '#7a4a2c', 1.5, 0.75, [3, -100], [3 + i * 7, -84], [3 + i * 10.4, -60 - Math.abs(5 - Math.abs(i)) * 0.9]);
  curve(b, '#fff0c0', 1.8, 0.9, [3, -100], [30, -92], [57, -59]);
}

/** King Harishchandra as the burning ground has made him: an old cloth, a long staff. */
function harishchandra(b: Brush): void {
  const rim = '#ffc07a', dark = '#2c1420';
  curve(b, rim, 5.6, 0.8, [50, 4], [54, -120], [50, -232]); curve(b, '#4a2a22', 4, 1, [51, 4], [55, -120], [51, -232]);
  figure(b, dark, rim, (c) => {
    soft(b, c, [-19, -116], [-30, -76, -31, -40, -27, -10], [-20, -3, -10, -5, -4, -10], [0, -40, 2, -50, 4, -10], [12, -3, 24, -3, 28, -10], [31, -46, 28, -82, 19, -116]);
    oval(b, -16, -3, 12, 4, c); oval(b, 17, -3, 12, 4, c);
    soft(b, c, [-32, -160], [-27, -171, -12, -172, -6, -176], [-2, -178, 2, -178, 6, -176], [12, -172, 27, -171, 32, -160], [29, -142, 22, -128, 19, -110], [6, -106, -8, -106, -19, -110], [-22, -128, -29, -142, -32, -160]);
    oval(b, 0, -190, 11.5, 15, c); soft(b, c, [-12, -192], [-22, -176, -19, -160, -13, -152], [-4, -160, 4, -160, 13, -152], [19, -160, 22, -176, 12, -192], [8, -212, -8, -212, -12, -192]);
    b.taper([[30, -160], [50, -140], [53, -152]], [12, 9, 6], c); b.taper([[-30, -160], [-40, -132], [-34, -100]], [12, 9, 6], c);
  }, 1.6, -1.1);
  // One rough cloth, and ash on him.
  b.shape(through([[-21, -118], [0, -111], [21, -118], [30, -70], [25, -24], [0, -30], [-25, -24], [-29, -70], [-21, -118]], 8), '#7a5a4a');
  for (let i = -3; i <= 3; i++) curve(b, i % 2 ? '#4a302c' : '#c8a080', 1.3, 0.7, [i * 5, -114], [i * 7.4, -70], [i * 7.6, -27]);
  b.taper([[-27, -160], [0, -138], [20, -114]], [11, 13, 9], '#7a5a4a'); curve(b, '#d8b088', 1.2, 0.8, [-28, -164], [0, -144], [22, -118]);
  for (const k of [0, 5, 10]) curve(b, '#d8c8c0', 1.4, 0.5, [-7, -196 - k * 0.5], [0, -195 - k * 0.5], [7, -196 - k * 0.5]);
}
/** The queen on the ground, and her son asleep in her lap. So she thinks of him, and so we drew him. */
const queen = (holds: boolean) => (b: Brush): void => {
  const rim = '#ffd0a0', dark = '#4a1a30';
  figure(b, dark, rim, (c) => {
    soft(b, c, [-62, 2], [-66, -26, -42, -44, -22, -50], [-30, -84, -26, -104, -14, -112], [-18, -142, -6, -156, 10, -152], [28, -148, 30, -126, 24, -112], [36, -98, 40, -70, 36, -48], [56, -40, 72, -22, 70, 2]);
  }, -1.5, -1.1);
  oval(b, 12, -128, 10, 13, '#2a1020'); curve(b, '#ffcf90', 2, 0.9, [-12, -112], [-14, -140], [8, -152], [26, -138], [24, -114]);
  for (let i = 0; i < 7; i++) curve(b, i % 2 ? '#8a3a50' : '#ffb080', 1.3, 0.6, [-12 + i * 3, -108], [-20 + i * 5, -60], [-46 + i * 14, -4]);
  if (!holds) {
    b.taper([[26, -98], [46, -84], [30, -104], [24, -122]], [12, 10, 8, 4], '#6a2a40'); b.taper([[-12, -98], [-6, -82], [14, -100], [20, -122]], [12, 10, 8, 4], '#6a2a40'); curve(b, rim, 1.4, 0.9, [28, -102], [49, -84], [33, -104], [26, -122]);
    return;
  }
  // The boy: a pale cloth over him, his head on her arm.
  figure(b, '#e8d0b0', '#fff0d0', (c) => { soft(b, c, [-46, -34], [-30, -54, 14, -58, 40, -50], [44, -42, 40, -34, 30, -32], [0, -26, -26, -24, -46, -26]); }, -1, -1);
  oval(b, 48, -53, 11, 11.5, '#3a1c20'); oval(b, 50, -60, 10, 7, '#1a0c14'); b.taper([[-44, -30], [-58, -22], [-70, -20]], [9, 7, 5], '#3a1c20');
  for (let i = 0; i < 4; i++) curve(b, '#b08a70', 1.1, 0.7, [-34 + i * 16, -42], [-28 + i * 16, -34], [-34 + i * 16, -28]);
  b.taper([[24, -98], [50, -74], [48, -46]], [13, 11, 8], dark); curve(b, rim, 1.3, 0.8, [26, -102], [54, -78], [53, -48]);
};
/** The boy on his feet again. */
function rohita(b: Brush): void {
  person(b, 0, 0, 118, 'man', '#5a2430', { arms: 'up', top: 'knot', rim: '#fff0c0' });
  b.shape([[-13, -58], [13, -58], [17, -18], [-16, -18]], '#f0c060'); for (const k of [-8, 0, 8]) b.line([[k * 0.8, -56], [k, -20]], '#a8582c', 1.3, 0.8);
  curve(b, '#ffe6a0', 2, 0.9, [-8, -92], [0, -84], [8, -92]);
}
/** Those who come down in light: Dharma in the middle, Indra and another of the gods beside him. */
function gods(b: Brush): void {
  const gold = '#ffe29a';
  for (const [x, k, c] of [[-92, 0.86, '#7a4a6a'], [92, 0.86, '#3f5a86'], [0, 1, '#9a5638']] as const) {
    b.g.save(); b.g.translate(x, 0); b.g.scale(k, k); b.glow(0, -150, 84, '#fff0c0', 0.75);
    b.g.strokeStyle = gold; b.g.lineWidth = 2.4; b.g.beginPath(); b.g.arc(0, -152, 40, 0, 7); b.g.stroke(); for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.283; b.line([[Math.cos(a) * 44, -152 + Math.sin(a) * 44], [Math.cos(a) * 52, -152 + Math.sin(a) * 52]], gold, 1.8, 0.8); }
    figure(b, c, '#fff4d0', (q) => {
      soft(b, q, [-34, -116], [-26, -130, -10, -130, -6, -136], [-2, -138, 2, -138, 6, -136], [10, -130, 26, -130, 34, -116], [30, -92, 24, -74, 26, -50], [34, -20, 40, 0, 20, 14], [6, 22, -8, 22, -22, 12], [-40, 0, -34, -20, -26, -50], [-24, -74, -30, -92, -34, -116]);
      oval(b, 0, -152, 12.5, 16, q); for (const s of [-1, 1]) b.taper([[s * 30, -116], [s * 50, -88], [s * 42, -56]], [13, 10, 7], q);
    });
    crown(b, 0, -158, 14, 34, '#f4c058', '#9a4a30'); for (const s of [10, 17, 24]) curve(b, gold, 1.8, 0.85, [-s, -126], [0, -126 + s], [s, -126]);
    curve(b, gold, 2.4, 0.9, [-24, -72], [0, -64], [24, -72]); for (let i = -3; i <= 3; i++) curve(b, gold, 1.3, 0.6, [i * 6, -66], [i * 8, -28], [i * 6, 10]);
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) oval(b, s * 42 + ((i * 5) % 14) - 7, -50 + ((i * 7) % 12), 4, 3.4, ['#ff9a8a', '#fff6e0', '#ffc24a'][i % 3]!);
    b.g.restore();
  }
}

/** Ramananda goes down to bathe before it is light, with a small lamp. */
function ramananda(b: Brush): void {
  const rim = '#ffd08a';
  figure(b, '#4a2030', rim, (c) => {
    soft(b, c, [-17, -116], [-28, -76, -30, -40, -28, -8], [-20, -2, -8, -4, -4, -10], [0, -46, 2, -52, 6, -14], [14, -6, 24, -8, 28, -16], [30, -50, 28, -84, 19, -116]);
    oval(b, -14, -3, 13, 4, c); oval(b, 21, -9, 13, 4, c);
    soft(b, c, [-30, -158], [-26, -170, -12, -172, -6, -176], [-2, -178, 2, -178, 6, -176], [12, -172, 27, -170, 32, -158], [30, -140, 22, -126, 19, -110], [6, -106, -8, -106, -18, -110], [-20, -128, -28, -140, -30, -158]);
    oval(b, 3, -190, 11.5, 15, c); oval(b, 0, -208, 6.5, 6.5, c);
    b.taper([[28, -156], [44, -136], [66, -142]], [12, 10, 6], c); b.taper([[-27, -156], [-38, -128], [-30, -104]], [12, 9, 6], c);
  }, 1.6, -0.9);
  soft(b, '#f0e6dc', [-6, -186], [-8, -166, 0, -152, 7, -146], [14, -152, 18, -168, 15, -186], [10, -178, 0, -178, -6, -186]);
  b.shape(through([[-19, -118], [0, -111], [20, -118], [29, -66], [25, -16], [4, -22], [-24, -12], [-28, -70], [-19, -118]], 8), '#e0783a');
  for (let i = -3; i <= 3; i++) curve(b, i % 2 ? '#8a3a28' : '#ffd090', 1.3, 0.7, [i * 5, -114], [i * 7.4, -66], [i * 7.6, -20]);
  b.taper([[-25, -160], [2, -140], [18, -116]], [13, 15, 9], '#e0783a'); curve(b, '#ffd8a0', 1.3, 0.8, [-26, -165], [2, -146], [22, -119]);
  for (const k of [-3, 3]) b.line([[3 + k, -203], [4 + k * 0.5, -194]], '#fff6e0', 1.6); b.line([[3, -203], [4, -194]], '#ff6a4a', 1.4);
  for (let i = 0; i < 11; i++) { const a = -0.1 + (i / 10) * 3.3; oval(b, 2 + Math.cos(a) * 15, -164 + Math.sin(a) * 18, 2, 2, '#7a3a24'); }
  soft(b, '#c8843c', [57, -146], [60, -136, 76, -136, 80, -148], [74, -144, 64, -144, 57, -146]);
}
/** The weaver’s boy, first lying on the step, then sitting up. */
const kabir = (sits: boolean) => (b: Brush): void => {
  const rim = '#ffc890', dark = '#241a34', cloth = '#4a5a80';
  if (sits) {
    figure(b, dark, rim, (c) => { soft(b, c, [-46, 0], [-50, -14, -30, -24, -18, -26], [-24, -52, -24, -66, -16, -72], [-8, -78, 8, -78, 16, -72], [24, -66, 24, -52, 18, -26], [30, -24, 50, -14, 46, 0]); oval(b, 0, -92, 12, 15, c); b.taper([[-18, -66], [-26, -44], [0, -50]], [10, 8, 5], c); b.taper([[18, -66], [26, -44], [0, -50]], [10, 8, 5], c); });
    b.taper([[0, -46], [0, -58], [1, -66]], [8, 7, 3], dark); soft(b, cloth, [-44, -2], [-46, -14, -26, -24, 0, -24], [26, -24, 46, -14, 44, -2]); for (let i = -4; i <= 4; i++) curve(b, i % 2 ? '#9ab0d8' : '#2a3454', 1.2, 0.7, [i * 5, -23], [i * 8, -13], [i * 10, -2]);
    oval(b, 0, -102, 12.5, 7, '#f0e0c8'); return;
  }
  figure(b, dark, rim, (c) => { soft(b, c, [-58, 0], [-62, -12, -46, -20, -28, -22], [-14, -36, 14, -36, 30, -26], [38, -22, 40, -6, 36, 0]); oval(b, 48, -12, 13, 11.5, c); b.taper([[24, -20], [40, -2], [58, -3]], [9, 7, 5], c); });
  soft(b, cloth, [-58, -1], [-60, -12, -44, -19, -28, -21], [-14, -33, 8, -34, 18, -30], [20, -18, 16, -6, 14, -1]); for (let i = 0; i < 6; i++) curve(b, i % 2 ? '#9ab0d8' : '#2a3454', 1.2, 0.7, [-46 + i * 11, -18 - i * 2], [-42 + i * 11, -10], [-46 + i * 11, -2]);
  oval(b, 53, -18, 11, 7, '#f0e0c8', 0.35);
};

/** The poet and Lavangi, side by side on the highest step. */
function poet(b: Brush): void {
  const rim = '#ffe0ac';
  person(b, -34, 0, 150, 'sit', '#3a2034', { top: 'bun', rim, beard: false });
  // A leaf of his book in one hand, the other raised as he sings.
  figure(b, '#3a2034', rim, (c) => { b.taper([[-50, -56], [-76, -76], [-84, -104]], [11, 9, 6], c); });
  soft(b, '#f0dcb0', [-52, -24], [-40, -30, -16, -30, -6, -22], [-8, -16, -8, -12, -6, -10], [-18, -18, -40, -18, -54, -12], [-52, -16, -52, -20, -52, -24]); for (const k of [0, 4, 8]) curve(b, '#6a4030', 1, 0.8, [-49, -22 + k], [-30, -27 + k], [-9, -20 + k]);
  b.taper([[-52, -62], [-34, -44], [-18, -18]], [8, 10, 7], '#e8a04a'); curve(b, '#fff0c0', 1.1, 0.8, [-53, -66], [-32, -47], [-14, -19]);
  figure(b, '#1f5a5c', rim, (c) => { soft(b, c, [4, 0], [2, -18, 18, -26, 24, -32], [18, -56, 22, -70, 32, -74], [28, -98, 38, -110, 48, -108], [62, -106, 64, -86, 60, -74], [72, -64, 74, -44, 70, -28], [86, -20, 92, -8, 88, 0]); });
  oval(b, 45, -88, 8.5, 11.5, '#3a2030'); curve(b, '#ffe2a0', 1.8, 0.9, [32, -74], [32, -98], [46, -106], [60, -96], [60, -76]);
  for (let i = 0; i < 7; i++) curve(b, i % 2 ? '#8fd8c8' : '#123a42', 1.2, 0.7, [32 + i * 4, -70], [30 + i * 6, -36], [14 + i * 11, -3]); for (let i = 0; i < 9; i++) oval(b, 12 + i * 9, -5 - Math.sin(i / 2.6) * 2, 1.7, 1.7, '#ffe2a0');
}

/** Logs laid one over the other, and behind them the stack they are taken from. */
function pyre(b: Brush): void {
  const r = dice(331);
  for (let j = 0; j < 4; j++) { const y = -4 - j * 9; if (j % 2) for (let i = 0; i < 7; i++) { const x = -42 + i * 14; oval(b, x, y, 5.6, 5, '#7a4630'); oval(b, x, y, 3.4, 3, '#e0a468'); oval(b, x, y, 1.4, 1.2, '#7a4630'); } else { b.taper([[-58 + j * 3, y], [0, y + r.in(-1, 1)], [58 - j * 3, y]], [7, 9, 7], '#4a2a26'); curve(b, '#e89a5c', 1.4, 0.8, [-56 + j * 3, y - 3.4], [0, y - 3.8], [56 - j * 3, y - 3.4]); } }
}
function wood(b: Brush): void {
  const r = dice(341);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 13 - (j >> 1); i++) { const x = -86 + i * 14 + (j % 2) * 7 + (j >> 1) * 7 + r.in(-1.5, 1.5), y = -6 - j * 11, c = ['#8a5236', '#70402e', '#9c6442'][i % 3]!; oval(b, x, y, 7.4, 6.6, '#2c1620'); oval(b, x, y, 6.2, 5.4, c); oval(b, x - 0.6, y - 0.6, 3.2, 2.8, '#e8b078'); oval(b, x, y, 1.1, 1, c); }
}
/** The men who tend the fires, and those who have come with someone, six on one plate. */
export const TENDS = 6;
function tends(b: Brush): void {
  const at = (i: number) => 64 + i * 128, rim = '#ffb060';
  for (const i of [0, 1]) { b.line([[at(i) + 34, 246], [at(i) + 52, 40]], rim, 6, 0.7); b.line([[at(i) + 35, 246], [at(i) + 53, 40]], '#3a2018', 4.4); }
  person(b, at(0), 250, 190, 'trousers', '#22121e', { arms: 'reins', rim }); person(b, at(1), 250, 196, 'man', '#2a1420', { arms: 'reins', top: 'turban', rim });
  person(b, at(2), 250, 190, 'man', '#22121e', { arms: 'pot', rim }); b.shape([[at(2) - 34, 42], [at(2) + 36, 36], [at(2) + 38, 50], [at(2) - 32, 56]], '#6a3c28'); for (const k of [0, 5, 10]) b.line([[at(2) - 33, 43 + k], [at(2) + 37, 37 + k]], '#e0a068', 1.3, 0.8);
  person(b, at(3), 250, 196, 'man', '#e0d0c4', { arms: 'pray', rim: '#fff0d0' }); person(b, at(4), 250, 186, 'veil', '#d0c0bc', { arms: 'pray', rim: '#fff0d0' }); person(b, at(5), 250, 192, 'trousers', '#22121e', { arms: 'down', rim, flip: true });
}
/** A gateway on the top step, with a bell in it. */
function gateway(b: Brush): void {
  const { g } = b, c = '#5a3450', line = '#d08a78';
  b.shape([[-112, 6], [-104, -210], [104, -210], [112, 6]], b.grad(0, -210, 0, 0, [[0, '#7a4a60'], [1, '#3e2240']]));
  g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(-54, 8); g.lineTo(-54, -92); g.quadraticCurveTo(-54, -148, 0, -166); g.quadraticCurveTo(54, -148, 54, -92); g.lineTo(54, 8); g.fill(); g.globalCompositeOperation = 'source-over';
  curve(b, line, 2.6, 0.9, [-55, 4], [-55, -92], [-40, -140], [0, -167], [40, -140], [55, -92], [55, 4]);
  for (const y of [-198, -186]) b.line([[-104, y], [104, y]], line, 1.8, 0.8); for (const s of [-1, 1]) { for (let k = 0; k < 3; k++) { const y = -36 - k * 50; b.line(through([[s * 92, y], [s * 92, y - 26], [s * 82, y - 36], [s * 72, y - 26], [s * 72, y]], 5), line, 1.5, 0.6); } b.shape([[s * 82 - 18, -210], [s * 82 - 18, -215], [s * 82 + 18, -215], [s * 82 + 18, -210]], c); g.fillStyle = c; g.beginPath(); g.ellipse(s * 82, -214, 16, 20, 0, Math.PI, 0); g.fill(); b.line([[s * 82, -234], [s * 82, -246]], line, 2); }
  temple(b, 0, -206, 130, '#6a3e5a', { line }); b.line([[0, -166], [0, -138]], line, 1.4); soft(b, '#e0a850', [-9, -122], [-7, -138, -4, -140, 0, -140], [4, -140, 7, -138, 9, -122]); oval(b, 0, -120, 2.4, 3, '#ffe2a0');
  for (let i = 0; i < 40; i++) { const r = mix(-180, -10, (i * 0.37) % 1), s = i % 2 ? 1 : -1; b.line([[s * (60 + (i * 7) % 34), r], [s * (66 + (i * 7) % 34), r]], i % 3 ? '#2a1630' : line, 1.2, 0.4); }
}

export const KASHI = {
  houses: { box: () => [0, 0, 1024, 512], paint: houses },
  parasol: { box: () => [-58, -106, 122, 112], paint: parasol },
  harishchandra: { box: () => [-48, -238, 110, 246], paint: harishchandra },
  queen: { box: () => [-76, -160, 152, 166], paint: queen(true) },
  queenGlad: { box: () => [-76, -160, 152, 166], paint: queen(false) },
  rohita: { box: () => [-34, -138, 68, 142], paint: rohita },
  gods: { box: () => [-156, -214, 312, 240], paint: gods },
  ramananda: { box: () => [-46, -220, 132, 226], paint: ramananda },
  kabirLies: { box: () => [-66, -42, 132, 46], paint: kabir(false) },
  kabirSits: { box: () => [-54, -114, 108, 118], paint: kabir(true) },
  poet: { box: () => [-94, -116, 190, 122], paint: poet },
  pyre: { box: () => [-66, -44, 132, 52], paint: pyre },
  wood: { box: () => [-98, -106, 200, 110], paint: wood },
  tends: { box: () => [0, 0, 768, 256], paint: tends },
  gateway: { box: () => [-118, -352, 236, 362], paint: gateway },
} as const satisfies Record<string, Plate>;
export const KASHI_EVEN = { houses: 1, tends: 1 } as const;
export const KASHI_LARGER = { harishchandra: 1.5, queen: 1.6, queenGlad: 1.6, rohita: 1.4, gods: 1.2, ramananda: 1.4, kabirLies: 1.6, kabirSits: 1.6, poet: 1.5 } as const;
