import { dice, person, through, type Brush } from './brush.ts';
import { crown, curve, figure, oval, soft } from './plates3.ts';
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

/** A man on his feet, seen from the front: legs, cloth and shoulders, as all of these are built. */
const stands = (b: Brush, c: string): void => {
  soft(b, c, [-19, -116], [-30, -76, -31, -40, -27, -10], [-20, -3, -10, -5, -4, -10], [0, -40, 2, -50, 4, -10], [12, -3, 24, -3, 28, -10], [31, -46, 28, -82, 19, -116]);
  oval(b, -16, -3, 12, 4, c); oval(b, 17, -3, 12, 4, c);
  soft(b, c, [-32, -160], [-27, -171, -12, -172, -6, -176], [-2, -178, 2, -178, 6, -176], [12, -172, 27, -171, 32, -160], [29, -142, 22, -128, 19, -110], [6, -106, -8, -106, -19, -110], [-22, -128, -29, -142, -32, -160]);
  oval(b, 0, -190, 11.5, 15, c);
};
const cloth = (b: Brush, c: string, dark: string, light: string): void => {
  b.shape(through([[-21, -118], [0, -111], [21, -118], [30, -70], [26, -18], [3, -26], [-26, -18], [-29, -70], [-21, -118]], 8), c);
  for (let i = -3; i <= 3; i++) curve(b, i % 2 ? dark : light, 1.3, 0.7, [i * 5, -114], [i * 7.4, -68], [i * 7.6, -22]);
};
/** King Harishchandra: first with crown and jewels, then in bark cloth, as the sage has told him to go. Both stand with their hands joined. */
const raja = (royal: boolean) => (b: Brush): void => {
  const gold = '#ffd27a', dark = royal ? '#3a1638' : '#2c1420';
  figure(b, dark, royal ? '#ffe2a8' : '#ffc890', (c) => {
    stands(b, c);
    for (const s of [-1, 1]) b.taper([[s * 29, -160], [s * 40, -132], [s * 3, -136]], [12, 9, 6], c);
    b.taper([[0, -128], [0, -140], [1, -152]], [9, 8, 4], c);
    if (!royal) soft(b, c, [-12, -192], [-20, -178, -17, -164, -12, -158], [-4, -162, 4, -162, 12, -158], [17, -164, 20, -178, 12, -192], [8, -212, -8, -212, -12, -192]);
  }, 1.6, -1.1);
  if (!royal) { cloth(b, '#8a6a4a', '#4a3428', '#d8b488'); return; }
  cloth(b, '#a83a4a', '#6a1c34', gold); curve(b, gold, 4, 1, [-21, -116], [0, -110], [21, -116]); curve(b, gold, 3, 0.95, [-26, -22], [2, -30], [26, -22]);
  for (const k of [12, 19, 27]) curve(b, k === 19 ? '#fff4d8' : gold, 2, 0.95, [-k, -166], [0, -164 + k], [k, -166]);
  for (const s of [-1, 1]) { oval(b, s * 12, -184, 2.6, 4, gold); b.line([[s * 33, -152], [s * 41, -148]], gold, 3.4); }
  crown(b, 0, -197, 13, 32, '#f0b850', '#8a3a2a');
};
/** The sage Vishvamitra, with his staff, one hand held out. */
function asks(b: Brush): void {
  const rim = '#ffdca0', dark = '#3a1c1a';
  curve(b, rim, 5, 0.8, [-50, 2], [-53, -110], [-50, -224]); curve(b, '#5a3424', 3.6, 1, [-50, 2], [-53, -110], [-50, -224]);
  figure(b, dark, rim, (c) => {
    stands(b, c); b.taper([[-29, -160], [-46, -142], [-51, -150]], [12, 9, 6], c);
    b.taper([[29, -160], [54, -146], [84, -154]], [12, 10, 6], c); b.taper([[84, -154], [92, -157], [97, -155]], [6, 5, 2], c);
    oval(b, 0, -211, 10, 9, c); soft(b, c, [-11, -190], [-22, -170, -20, -150, -16, -138], [-8, -150, 8, -150, 16, -138], [20, -150, 22, -170, 11, -190]);
  }, -1.6, -1.1);
  cloth(b, '#c8702e', '#7a3420', '#ffcf8a'); b.taper([[27, -160], [0, -138], [-20, -114]], [11, 13, 9], '#c8702e');
  soft(b, '#d8c8b8', [-8, -184], [-11, -166, -5, -146, 0, -134], [5, -146, 11, -166, 8, -184], [4, -177, -4, -177, -8, -184]); for (const k of [-4, 0, 4]) curve(b, '#8a7468', 1, 0.7, [k, -178], [k * 0.9, -160], [k * 0.3, -142]);
  for (const k of [0, 4.5, 9]) curve(b, '#ffe8c8', 1.5, 0.8, [-7, -197 - k * 0.5], [0, -196 - k * 0.5], [7, -197 - k * 0.5]);
}
/** The queen on foot, and the boy who holds on to her. */
function mother(b: Brush): void {
  const rim = '#ffd0a0';
  figure(b, '#6a2238', rim, (c) => {
    soft(b, c, [-20, -112], [-30, -70, -34, -30, -34, -4], [-14, 2, 14, 2, 34, -4], [34, -30, 28, -72, 20, -112], [30, -128, 28, -148, 15, -156], [17, -184, 8, -194, 0, -194], [-8, -194, -17, -184, -15, -156], [-28, -148, -30, -128, -20, -112]);
    b.taper([[22, -140], [34, -112], [44, -92]], [11, 9, 5], c);
  }, -1.5, -1.1);
  oval(b, 0, -173, 9, 12, '#34141e'); curve(b, '#ffd890', 1.8, 0.9, [-13, -152], [-14, -178], [0, -190], [14, -178], [13, -152]);
  for (let i = -4; i <= 4; i++) curve(b, i % 2 ? '#a8485c' : '#ffb888', 1.3, 0.65, [i * 3.4, -140], [i * 5, -72], [i * 7.6, -4]); b.taper([[-20, -146], [2, -124], [24, -96]], [7, 9, 5], '#8a3048');
  person(b, 56, 0, 112, 'man', '#4a2028', { arms: 'down', top: 'bun', rim }); b.shape([[45, -54], [67, -54], [70, -16], [43, -16]], '#d8a048'); for (const k of [-6, 0, 6]) b.line([[56 + k * 0.8, -52], [56 + k, -18]], '#8a4c28', 1.2, 0.8);
  b.taper([[48, -84], [42, -90], [36, -92]], [5, 5, 4], '#4a2028');
}

/** Those who have something to say about it, six on one plate: learned men of the city, people of the mosque, and neighbours. */
export const VOICES = 6;
function talkers(b: Brush): void {
  const at = (i: number) => 64 + i * 128, rim = '#ffd0a0', cap = (x: number, y: number) => { soft(b, '#f4e8d8', [x - 15, y], [x - 15, y - 15, x + 15, y - 15, x + 15, y], [x + 8, y + 3, x - 8, y + 3, x - 15, y]); };
  const shawl = (x: number, c: string) => { b.taper([[x - 24, 92], [x, 116], [x + 20, 142]], [11, 14, 9], c); };
  person(b, at(0), 250, 200, 'man', '#3a1a20', { arms: 'staff', top: 'bun', rim }); shawl(at(0), '#e8b060');
  person(b, at(1), 250, 192, 'man', '#3a1a20', { arms: 'offer', top: 'bun', beard: true, rim }); shawl(at(1), '#e0784a');
  person(b, at(2), 250, 198, 'trousers', '#1c3440', { arms: 'down', beard: true, rim }); cap(at(2), 62);
  person(b, at(3), 250, 194, 'trousers', '#284a44', { arms: 'offer', beard: true, rim, flip: true }); cap(at(3), 65);
  person(b, at(4), 250, 184, 'veil', '#5a2444', { arms: 'down', rim }); person(b, at(5), 250, 196, 'man', '#33203a', { arms: 'down', top: 'turban', rim, flip: true });
}
/** An old man of the city with a purse, and the keeper of the burning ground with his staff. */
function buyer(b: Brush): void {
  person(b, 0, 0, 196, 'man', '#3a2024', { arms: 'staff', top: 'bun', beard: true, rim: '#ffd8a0', flip: true }); b.taper([[-24, -156], [0, -132], [20, -108]], [12, 14, 9], '#f0e0c0'); curve(b, '#a88a68', 1.2, 0.8, [-25, -160], [0, -138], [21, -112]);
  soft(b, '#d8a040', [16, -96], [10, -84, 12, -72, 22, -72], [32, -72, 34, -84, 27, -96], [24, -98, 19, -98, 16, -96]); b.line([[16, -95], [27, -95]], '#7a4420', 2);
}
function keeper(b: Brush): void {
  person(b, 0, 0, 210, 'man', '#1c1018', { arms: 'staff', top: 'turban', beard: true, rim: '#e0885a' });
  b.taper([[-25, -166], [0, -140], [22, -114]], [13, 16, 10], '#6a3234'); curve(b, '#e0a070', 1.2, 0.7, [-26, -171], [0, -146], [23, -118]);
}

/** A loom over a pit in the floor, seen from the side: its posts, its beams, and the boy who sits at it. The film draws the threads. */
function loom(b: Brush): void {
  const wood = '#6a4028', light = '#e8a868';
  for (const [x, h] of [[-176, 96], [-52, 190], [34, 190]] as const) { b.taper([[x, 2], [x, -h]], [11, 9], wood); b.line([[x - 4, 0], [x - 4, -h]], light, 1.8, 0.8); }
  b.taper([[-66, -186], [48, -186]], [9, 9], wood); b.line([[-66, -190], [48, -190]], light, 1.8, 0.8);
  oval(b, -176, -74, 12, 12, '#8a5636'); oval(b, -176, -74, 6, 6, light); oval(b, 62, -66, 11, 11, '#8a5636'); oval(b, 62, -66, 5, 5, light);
  const rim = '#ffd09a', dark = '#2a1c38';
  figure(b, dark, rim, (c) => {
    soft(b, c, [88, 0], [84, -26, 88, -40, 100, -50], [94, -84, 98, -106, 108, -114], [120, -122, 138, -120, 146, -108], [154, -84, 152, -54, 152, -40], [164, -26, 166, -10, 162, 0]);
    oval(b, 116, -137, 13, 15.5, c); b.taper([[112, -104], [88, -84], [62, -88]], [13, 10, 6], c); b.taper([[118, -98], [92, -68], [50, -76]], [12, 10, 6], c); b.taper([[104, -24], [76, -12], [58, 0]], [20, 16, 10], c);
  }, -1.6, -1.1);
  soft(b, '#4a5a80', [90, -2], [86, -24, 92, -40, 102, -48], [118, -42, 140, -42, 152, -40], [164, -26, 165, -10, 161, -2]); for (let i = 0; i < 6; i++) curve(b, i % 2 ? '#9ab0d8' : '#2a3454', 1.2, 0.7, [102 + i * 9, -46], [98 + i * 11, -22], [94 + i * 12, -3]);
  soft(b, '#f0e0c8', [103, -144], [103, -158, 131, -158, 131, -142], [122, -148, 112, -149, 103, -144]);
  for (let i = 0; i < 5; i++) { oval(b, -128 + i * 15, -7 - (i % 2) * 2, 8, 7, ['#d8604a', '#f0c060', '#5a8ac0', '#f4ead8', '#c87aa0'][i]!); curve(b, '#5a3444', 1, 0.5, [-134 + i * 15, -8], [-128 + i * 15, -12], [-122 + i * 15, -7]); }
}
/** The teacher holds him in his arms. */
function embrace(b: Brush): void {
  const rim = '#ffe0a0';
  // Kabir, with his back to us.
  figure(b, '#4a2030', rim, (c) => { stands(b, c); oval(b, 0, -208, 6.5, 6.5, c); }, 1.6, -1);
  cloth(b, '#e0783a', '#8a3a28', '#ffd090'); soft(b, '#f0e6dc', [-9, -186], [-11, -168, -3, -154, 3, -148], [10, -156, 12, -170, 9, -186], [5, -179, -5, -179, -9, -186]);
  figure(b, '#241a34', rim, (c) => { soft(b, c, [8, -100], [4, -60, 2, -30, 6, -4], [20, 0, 40, 0, 50, -4], [54, -36, 52, -70, 46, -100], [56, -124, 52, -140, 40, -146], [30, -152, 18, -150, 12, -142], [2, -130, 2, -114, 8, -100]); oval(b, 22, -162, 11.5, 14, c); b.taper([[14, -136], [-10, -130], [-26, -136]], [11, 9, 5], c); }, 1.6, -1);
  b.shape(through([[6, -98], [28, -92], [47, -98], [52, -56], [49, -12], [28, -8], [6, -12], [3, -56], [6, -98]], 6), '#4a5a80'); for (let i = 0; i < 5; i++) curve(b, i % 2 ? '#9ab0d8' : '#2a3454', 1.2, 0.7, [12 + i * 8, -93], [9 + i * 10, -52], [10 + i * 9, -11]); oval(b, 23, -171, 12, 7, '#f0e0c8', -0.15);
  figure(b, '#4a2030', rim, (c) => { b.taper([[-27, -158], [-16, -128], [28, -118]], [13, 11, 8], c); b.taper([[28, -160], [52, -146], [44, -128]], [13, 11, 7], c); }, -1, -1);
}

/** Shah Jahan on his throne, under a round canopy. */
function emperor(b: Brush): void {
  const gold = '#ffd684', { g } = b;
  for (const x of [-74, 74]) { b.taper([[x, 0], [x, -196]], [8, 6], '#c8903c'); b.line([[x - 2, 0], [x - 2, -196]], '#fff0c0', 1.5, 0.9); }
  soft(b, '#c0383c', [-92, -194], [-80, -236, -34, -250, 0, -262], [34, -250, 80, -236, 92, -194], [50, -184, -50, -184, -92, -194]); for (let i = -5; i <= 5; i++) curve(b, gold, 1.5, 0.8, [i * 17, -190], [i * 13, -226], [0, -261]); for (let i = -8; i <= 8; i++) oval(b, i * 11, -185 + Math.abs(i) * -0.9, 3, 4.6, i % 2 ? '#fff4d8' : gold);
  b.shape([[-88, 4], [-82, -34], [82, -34], [88, 4]], b.grad(0, -34, 0, 4, [[0, '#f0bc5a'], [1, '#9a5a34']])); for (let i = -4; i <= 4; i++) { oval(b, i * 18, -16, 5, 7, i % 2 ? '#3a8a7a' : '#c84a4a'); oval(b, i * 18 - 1, -18, 1.8, 2.4, '#ffffff'); }
  soft(b, '#8a2c48', [-54, -32], [-62, -58, -58, -112, -40, -124], [-14, -134, 14, -134, 40, -124], [58, -112, 62, -58, 54, -32]); curve(b, gold, 2, 0.9, [-52, -36], [-54, -100], [-38, -121], [0, -129], [38, -121], [54, -100], [52, -36]);
  g.strokeStyle = gold; g.lineWidth = 2; g.beginPath(); g.arc(0, -134, 27, 0, 7); g.stroke(); b.glow(0, -134, 42, '#fff0b0', 0.9);
  figure(b, '#4a7a6a', '#fff0c8', (c) => { soft(b, c, [-50, -32], [-52, -46, -34, -52, -20, -54], [-24, -76, -28, -96, -24, -106], [-12, -114, 12, -114, 24, -106], [28, -96, 24, -76, 20, -54], [34, -52, 52, -46, 50, -32]); b.taper([[-24, -102], [-36, -78], [-22, -60]], [12, 9, 6], c); b.taper([[24, -102], [38, -88], [34, -112]], [12, 9, 6], c); });
  oval(b, 0, -128, 11, 14, '#6a3c34'); soft(b, '#2a1a24', [-10, -126], [-8, -112, -3, -106, 0, -104], [3, -106, 8, -112, 10, -126], [5, -119, -5, -119, -10, -126]);
  soft(b, '#f4ead8', [-15, -136], [-19, -152, 2, -158, 15, -148], [18, -142, 15, -138, 13, -135], [4, -139, -6, -139, -15, -136]); curve(b, '#c8843c', 2, 0.9, [-14, -140], [0, -146], [15, -142]); curve(b, '#fff8e0', 3, 0.95, [4, -151], [8, -168], [17, -170]); oval(b, 34, -117, 4, 4, '#e0506a');
  for (const k of [8, 14]) curve(b, k === 8 ? '#ffffff' : gold, 1.8, 0.95, [-k, -108], [0, -108 + k], [k, -108]); curve(b, gold, 3, 0.9, [-20, -58], [0, -53], [20, -58]);
}
/** Men of the court in long coats, four on one plate. */
export const COURT = 4;
function courtiers(b: Brush): void {
  const all = [['#7a2c4a', '#f0c070', 1], ['#2c5a5a', '#f4ead8', -1], ['#8a5a24', '#d8604a', 1], ['#3a3a6a', '#f4d89a', -1]] as const;
  for (const [i, [coat, turban, s]] of all.entries()) {
    const x = 64 + i * 128, f = 250;
    figure(b, coat, '#ffe8bc', (c) => {
      soft(b, c, [x - 18, f - 112], [x - 22, f - 80, x - 42, f - 44, x - 44, f - 30], [x - 20, f - 20, x + 20, f - 20, x + 44, f - 30], [x + 42, f - 44, x + 22, f - 80, x + 18, f - 112], [x + 26, f - 130, x + 28, f - 148, x + 22, f - 156], [x + 8, f - 164, x - 8, f - 164, x - 22, f - 156], [x - 28, f - 148, x - 26, f - 130, x - 18, f - 112]);
      for (const k of [-1, 1]) { b.taper([[x + k * 12, f - 32], [x + k * 11, f - 4]], [13, 9], c); b.taper([[x + k * 23, f - 150], [x + k * 32, f - 124], [x + s * 6, f - 112]], [11, 9, 6], c); } oval(b, x, f - 178, 11, 14, c);
    });
    oval(b, x, f - 177, 9.5, 12.5, '#5a3430'); soft(b, '#1e141c', [x - 9, f - 174], [x - 6, f - 160, x + 6, f - 160, x + 9, f - 174], [x + 4, f - 169, x - 4, f - 169, x - 9, f - 174]); soft(b, turban, [x - 15, f - 184], [x - 18, f - 200, x + 4, f - 205, x + 15, f - 194], [x + 17, f - 188, x + 14, f - 184, x + 12, f - 183]); b.taper([[x - 19, f - 114], [x, f - 109], [x + 19, f - 114]], [7, 9, 7], turban); for (const k of [-2, -1, 0, 1, 2]) curve(b, '#ffe8bc', 1.1, 0.5, [x + k * 6, f - 106], [x + k * 10, f - 70], [x + k * 16, f - 28]);
  }
}
/** The poet on his feet, a leaf of his book in one hand, the other raised. Beside him, when they go together, Lavangi. */
const jagannatha = (both: boolean) => (b: Brush): void => {
  const rim = '#ffe0ac';
  if (both) {
    figure(b, '#1f5a5c', rim, (c) => { soft(b, c, [36, -104], [28, -66, 22, -28, 22, -4], [40, 2, 62, 2, 82, -4], [82, -30, 78, -68, 70, -104], [80, -120, 78, -140, 66, -148], [68, -174, 60, -184, 53, -184], [46, -184, 38, -174, 40, -148], [28, -140, 26, -120, 36, -104]); });
    oval(b, 53, -163, 8.5, 11.5, '#3a2030'); curve(b, '#ffe2a0', 1.8, 0.9, [40, -144], [39, -168], [53, -181], [67, -168], [66, -144]); for (let i = -4; i <= 4; i++) curve(b, i % 2 ? '#8fd8c8' : '#123a42', 1.2, 0.7, [53 + i * 3.2, -134], [53 + i * 4.6, -70], [53 + i * 6.6, -4]); for (let i = 0; i < 10; i++) oval(b, 26 + i * 6, -6, 1.7, 1.7, '#ffe2a0');
  }
  figure(b, '#3a2034', rim, (c) => {
    stands(b, c); oval(b, -11, -198, 7, 7, c);
    if (both) { b.taper([[29, -160], [40, -130], [36, -102]], [12, 9, 6], c); b.taper([[-29, -160], [-39, -130], [-33, -102]], [12, 9, 6], c); } else { b.taper([[29, -160], [52, -146], [62, -178]], [12, 9, 6], c); b.taper([[-29, -160], [-44, -134], [-56, -142]], [12, 9, 6], c); }
  }, 1.6, -1.1);
  cloth(b, '#f0dcb8', '#b08a68', '#fffaf0'); b.taper([[-27, -160], [0, -138], [20, -112]], [11, 14, 9], '#e8a04a'); curve(b, '#fff0c0', 1.2, 0.8, [-28, -165], [0, -144], [22, -117]);
  if (!both) { soft(b, '#f4e2b8', [-92, -150], [-78, -158, -62, -152, -52, -146], [-54, -138, -54, -134, -54, -130], [-66, -138, -80, -142, -94, -136]); for (const k of [0, 5]) curve(b, '#6a4030', 1, 0.8, [-88, -147 + k], [-72, -150 + k], [-57, -142 + k]); }
};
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
  raja: { box: () => [-48, -236, 96, 244], paint: raja(true) },
  rajaPlain: { box: () => [-48, -216, 96, 224], paint: raja(false) },
  asks: { box: () => [-62, -230, 166, 238], paint: asks },
  mother: { box: () => [-42, -200, 124, 208], paint: mother },
  talkers: { box: () => [0, 0, 768, 256], paint: talkers },
  buyer: { box: () => [-64, -214, 128, 220], paint: buyer },
  keeper: { box: () => [-60, -232, 124, 238], paint: keeper },
  loom: { box: () => [-194, -198, 366, 206], paint: loom },
  embrace: { box: () => [-44, -222, 106, 230], paint: embrace },
  emperor: { box: () => [-98, -268, 196, 276], paint: emperor },
  courtiers: { box: () => [0, 0, 512, 256], paint: courtiers },
  reciter: { box: () => [-98, -216, 172, 224], paint: jagannatha(false) },
  pair: { box: () => [-46, -216, 136, 224], paint: jagannatha(true) },
  doors: { box: () => [0, 0, 320, 256], paint: doors },
} as const satisfies Record<string, Plate>;
export const STORIES_EVEN = { talkers: 1, courtiers: 1, doors: 1 } as const;
export const STORIES_LARGER = { raja: 1.6, rajaPlain: 1.6, asks: 1.5, mother: 1.5, buyer: 1.3, keeper: 1.3, loom: 1.3, embrace: 1.5, emperor: 1.3, reciter: 1.5, pair: 1.5 } as const;
