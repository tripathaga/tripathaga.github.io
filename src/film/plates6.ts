import { dice, through, type Brush } from './brush.ts';
import { curve, oval, soft } from './plates3.ts';
import type { Plate } from './plates.ts';

/** More still drawings for the three old stories of Kashi: where each of them begins. */

/** One bay of a king's hall: a carved pillar on each side, a beam, and a lamp that hangs from it. */
function bay(b: Brush): void {
  const gold = '#ffd08a', dark = '#6a3038';
  b.shape([[-150, -400], [150, -400], [150, -352], [-150, -352]], b.grad(0, -400, 0, -352, [[0, '#5a2834'], [1, '#a05a48']]));
  for (let i = -9; i <= 9; i++) { soft(b, i % 2 ? '#d88a5a' : '#8a4440', [i * 16 - 8, -352], [i * 16 - 8, -338, i * 16 - 3, -332, i * 16, -328], [i * 16 + 3, -332, i * 16 + 8, -338, i * 16 + 8, -352]); oval(b, i * 16, -372, 4.4, 4.4, gold); }
  for (const x of [-132, 132]) {
    b.shape(through([[x - 20, 4], [x - 20, -18], [x - 13, -30], [x - 15, -120], [x - 11, -250], [x - 15, -310], [x - 26, -334], [x - 30, -352], [x + 30, -352], [x + 26, -334], [x + 15, -310], [x + 11, -250], [x + 15, -120], [x + 13, -30], [x + 20, -18], [x + 20, 4]], 4), b.grad(x - 22, 0, x + 22, 0, [[0, '#7a3e40'], [0.6, '#c07a58'], [1, '#f0b078']]));
    for (const y of [-26, -38, -150, -162, -262, -274, -318]) curve(b, y % 4 ? dark : gold, 2, 0.8, [x - 14, y], [x, y + 4], [x + 14, y]);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283; oval(b, x + Math.cos(a) * 7, -96 + Math.sin(a) * 9, 3.6, 4.6, '#f0b070'); } oval(b, x, -96, 3.4, 4, '#fff0c0');
  }
  b.line([[0, -352], [0, -272]], gold, 1.6, 0.9); soft(b, '#e0a048', [-13, -270], [-10, -256, 10, -256, 13, -270], [6, -274, -6, -274, -13, -270]);
}
/** One bay of the emperor's hall: a pointed arch with many small curves, white stone with flowers set into it. */
function arch(b: Brush): void {
  const { g } = b, line = '#c8925a';
  b.shape([[-150, -400], [150, -400], [150, 4], [-150, 4]], b.grad(0, -400, 0, 0, [[0, '#f6e6d0'], [0.5, '#e6c8ae'], [1, '#b98a80']]));
  const cusps: [number, number][] = [[-96, -190]]; for (let i = 0; i < 9; i++) { const a = Math.PI * (1 - (i + 1) / 10), q = 1 + 0.16 * Math.sin(a) ** 6; cusps.push([Math.cos(a) * 98, -200 - Math.sin(a) * 112 * q]); } cusps.push([96, -190]);
  const open = () => { g.beginPath(); g.moveTo(-96, 8); g.lineTo(-96, -190); for (let i = 1; i < cusps.length; i++) { const [x0, y0] = cusps[i - 1]!, [x1, y1] = cusps[i]!, mx = (x0 + x1) / 2, my = (y0 + y1) / 2; g.quadraticCurveTo(mx * 1.16, my - 14, x1, y1); } g.lineTo(96, 8); };
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; open(); g.fill(); g.globalCompositeOperation = 'source-over';
  g.strokeStyle = line; g.lineWidth = 3; open(); g.stroke();
  for (const y of [-392, -380, -346]) b.line([[-150, y], [150, y]], line, 1.6, 0.8);
  for (const s of [-1, 1]) {
    b.line([[s * 104, 0], [s * 104, -330], [0, -336]], line, 1.5, 0.7);
    // A flowering plant on each pillar, and one in each corner over the arch.
    for (const [x, y, k] of [[s * 124, -60, 1], [s * 124, -190, 1], [s * 82, -306, 0.8]] as const) { curve(b, '#4a8a6a', 2.2 * k, 0.9, [x, y + 34 * k], [x + 3, y], [x, y - 20 * k]); for (const [u, v] of [[-10, 8], [10, 2], [0, -24]] as const) { oval(b, x + u * k, y + v * k, 6 * k, 6 * k, '#d8604a'); oval(b, x + u * k, y + v * k, 2.4 * k, 2.4 * k, '#ffe09a'); } for (const u of [-1, 1]) curve(b, '#4a8a6a', 2 * k, 0.9, [x, y + 22 * k], [x + u * 9 * k, y + 14 * k], [x + u * 14 * k, y + 22 * k]); }
  }
}

/** Those who have something to say about it, six on one plate: learned men of the city, people of the mosque, and neighbours. */
export const VOICES = 6;

/** A loom over a pit in the floor, seen from the side: its posts, its beams, and the boy who sits at it. The film draws the threads. */
function loom(b: Brush): void {
  const wood = '#6a4028', light = '#e8a868';
  for (const [x, h] of [[-176, 96], [-52, 190], [34, 190]] as const) { b.taper([[x, 2], [x, -h]], [11, 9], wood); b.line([[x - 4, 0], [x - 4, -h]], light, 1.8, 0.8); }
  b.taper([[-66, -186], [48, -186]], [9, 9], wood); b.line([[-66, -190], [48, -190]], light, 1.8, 0.8);
  oval(b, -176, -74, 12, 12, '#8a5636'); oval(b, -176, -74, 6, 6, light); oval(b, 62, -66, 11, 11, '#8a5636'); oval(b, 62, -66, 5, 5, light);
  for (let i = 0; i < 5; i++) { oval(b, -128 + i * 15, -7 - (i % 2) * 2, 8, 7, ['#d8604a', '#f0c060', '#5a8ac0', '#f4ead8', '#c87aa0'][i]!); curve(b, '#5a3444', 1, 0.5, [-134 + i * 15, -8], [-128 + i * 15, -12], [-122 + i * 15, -7]); }
}

/** Shah Jahan on his throne, under a round canopy. */
function emperor(b: Brush): void {
  const gold = '#ffd684', { g } = b;
  for (const x of [-74, 74]) { b.taper([[x, 0], [x, -196]], [8, 6], '#c8903c'); b.line([[x - 2, 0], [x - 2, -196]], '#fff0c0', 1.5, 0.9); }
  soft(b, '#c0383c', [-92, -194], [-80, -236, -34, -250, 0, -262], [34, -250, 80, -236, 92, -194], [50, -184, -50, -184, -92, -194]); for (let i = -5; i <= 5; i++) curve(b, gold, 1.5, 0.8, [i * 17, -190], [i * 13, -226], [0, -261]); for (let i = -8; i <= 8; i++) oval(b, i * 11, -185 + Math.abs(i) * -0.9, 3, 4.6, i % 2 ? '#fff4d8' : gold);
  b.shape([[-88, 4], [-82, -34], [82, -34], [88, 4]], b.grad(0, -34, 0, 4, [[0, '#f0bc5a'], [1, '#9a5a34']])); for (let i = -4; i <= 4; i++) { oval(b, i * 18, -16, 5, 7, i % 2 ? '#3a8a7a' : '#c84a4a'); oval(b, i * 18 - 1, -18, 1.8, 2.4, '#ffffff'); }
  soft(b, '#8a2c48', [-54, -32], [-62, -58, -58, -112, -40, -124], [-14, -134, 14, -134, 40, -124], [58, -112, 62, -58, 54, -32]); curve(b, gold, 2, 0.9, [-52, -36], [-54, -100], [-38, -121], [0, -129], [38, -121], [54, -100], [52, -36]);
  g.strokeStyle = gold; g.lineWidth = 2; g.beginPath(); g.arc(0, -134, 27, 0, 7); g.stroke(); b.glow(0, -134, 42, '#fff0b0', 0.9);
}
/** Men of the court in long coats, four on one plate. */
export const COURT = 4;
/** Two doors of a house in a lane, side by side: open with light behind it, and shut. */
function doors(b: Brush): void {
  const r = dice(401);
  for (const [x, shut] of [[80, false], [240, true]] as const) {
    b.shape([[x - 80, 256], [x - 80, 6], [x + 80, 6], [x + 80, 256]], b.grad(0, 0, 0, 256, [[0, '#b0785e'], [1, '#6a4048']])); b.line([[x - 80, 7], [x + 80, 7]], '#ffdcae', 3, 0.9); b.line([[x - 80, 24], [x + 80, 24]], '#5a3440', 3, 0.7);
    for (let i = 0; i < 70; i++) { const u = r.in(x - 76, x + 70), v = r.in(28, 250); b.line([[u, v], [u + r.in(6, 20), v]], i % 2 ? '#5a3440' : '#ffd8b0', 1, 0.2); }
    b.shape(through([[x - 42, 256], [x - 42, 110], [x - 30, 84], [x, 68], [x + 30, 84], [x + 42, 110], [x + 42, 256]], 4), '#4a2a30'); b.shape(through([[x - 33, 256], [x - 33, 114], [x - 22, 94], [x, 80], [x + 22, 94], [x + 33, 114], [x + 33, 256]], 4), shut ? '#3e2630' : '#ffc46e');
    if (shut) { b.line([[x, 84], [x, 256]], '#1e1018', 2.6); for (const s of [-1, 1]) { for (const y of [126, 166, 206]) b.shape([[x + s * 6, y], [x + s * 27, y], [x + s * 27, y + 30], [x + s * 6, y + 30]], '#5a3a3c'); oval(b, x + s * 6, 176, 2.6, 2.6, '#d8a060'); } } else { b.line([[x - 33, 130], [x - 24, 126], [x - 24, 256]], '#8a4a34', 3); b.line([[x + 33, 130], [x + 24, 126], [x + 24, 256]], '#8a4a34', 3); }
  }
}

export const STORIES = {
  bay: { box: () => [-170, -404, 340, 414], paint: bay },
  arch: { box: () => [-150, -400, 300, 404], paint: arch },
  loom: { box: () => [-194, -198, 366, 206], paint: loom },
  emperor: { box: () => [-98, -268, 196, 276], paint: emperor },
  doors: { box: () => [0, 0, 320, 256], paint: doors },
} as const satisfies Record<string, Plate>;
export const STORIES_EVEN = { doors: 1 } as const;
export const STORIES_LARGER = { loom: 1.3, emperor: 1.3, } as const;
