import { mix } from './numbers.ts';
import { dice, person, through, type Brush } from './brush.ts';
import { curve, oval, soft } from './plates3.ts';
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
  pyre: { box: () => [-66, -44, 132, 52], paint: pyre },
  wood: { box: () => [-98, -106, 200, 110], paint: wood },
  tends: { box: () => [0, 0, 768, 256], paint: tends },
  gateway: { box: () => [-118, -352, 236, 362], paint: gateway },
} as const satisfies Record<string, Plate>;
export const KASHI_EVEN = { houses: 1, tends: 1 } as const;
export const KASHI_LARGER = {} as const;
