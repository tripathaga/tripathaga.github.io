import { mix } from './numbers.ts';
import { dice, person, through, type Brush } from './brush.ts';
import { crown, curve, figure, oval, soft } from './plates3.ts';
import type { Plate } from './plates.ts';

/** The still drawings of Prayag. */

/** Akbar's fort on the point of land: a long wall of red stone with round towers, and kiosks on them. */
function fort(b: Brush): void {
  const { g } = b, r = dice(201), line = '#ffd9a8';
  const dome = (x: number, y: number, w: number) => { b.shape([[x - w, y], [x + w, y], [x + w, y - 3], [x - w, y - 3]], '#e8b488'); for (const k of [-0.8, 0, 0.8]) b.line([[x + k * w, y - 3], [x + k * w, y - 15]], '#8a4a3c', 2.2); g.fillStyle = '#e9c49a'; g.beginPath(); g.ellipse(x, y - 15, w * 1.1, w * 0.95, 0, Math.PI, 0); g.fill(); b.line([[x, y - 15 - w * 0.9], [x, y - 22 - w]], line, 1.6); };
  // Halls behind the wall.
  for (const [x, w, h] of [[-120, 70, 92], [-20, 90, 108], [90, 60, 96], [170, 50, 88]] as const) { b.shape([[x - w / 2, 0], [x - w / 2, -h], [x + w / 2, -h], [x + w / 2, 0]], b.grad(0, -h, 0, 0, [[0, '#c98a68'], [1, '#8a5248']])); b.line([[x - w / 2, -h], [x + w / 2, -h]], line, 1.3, 0.8); for (let k = -1; k <= 1; k++) { g.fillStyle = '#5c3038'; g.beginPath(); g.ellipse(x + k * w * 0.28, -h + 16, 4.4, 7, 0, 0, 7); g.fill(); } dome(x, -h, 11); }
  b.shape([[-250, 6], [-250, -62], [250, -62], [250, 6]], b.grad(0, -62, 0, 6, [[0, '#c87a5a'], [1, '#7c4240']]));
  for (let i = 0; i < 50; i++) { g.fillStyle = '#c87a5a'; g.fillRect(-250 + i * 10, -68, 6, 8); }
  for (let j = 0; j < 7; j++) for (let i = 0; i < 34; i++) b.line([[-250 + i * 15 + (j % 2) * 7, -54 + j * 9], [-250 + i * 15 + 11 + (j % 2) * 7, -54 + j * 9]], '#6e383a', 0.9, r.in(0.2, 0.5));
  b.line([[-250, -61], [250, -61]], line, 1.4, 0.8);
  for (const x of [-232, -140, -48, 48, 140, 232]) {
    b.shape([[x - 24, 8], [x - 19, -76], [x + 19, -76], [x + 24, 8]], b.grad(x - 24, 0, x + 24, 0, [[0, '#dc9470'], [0.5, '#b86a52'], [1, '#75403e']]));
    for (let i = -2; i <= 2; i++) { g.fillStyle = '#e0a07c'; g.fillRect(x + i * 8 - 3, -84, 5, 9); }
    b.line([[x - 19, -76], [x + 19, -76]], line, 1.4, 0.9); b.line([[x - 22, -34], [x + 22, -34]], line, 1, 0.5); dome(x, -76, 12);
  }
}

/** A great tree of the forest, seen from near: its trunk, and its crown far above. */
function trunk(b: Brush): void {
  const r = dice(211), dark = '#21161c';
  b.taper([[6, 24], [-4, -120], [8, -330], [-6, -660]], [96, 62, 54, 60], dark);
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) b.taper([[s * 12, -40], [s * (44 + k * 12), 2], [s * (74 + k * 22), 22]], [28, 13, 1], dark);
  b.taper([[0, -400], [64, -490], [124, -570]], [34, 22, 12], dark); b.taper([[0, -480], [-66, -550], [-128, -620]], [30, 20, 12], dark);
  for (let i = 0; i < 30; i++) { const x = r.in(-26, 26); curve(b, i % 3 ? '#3c2830' : '#e0a070', r.in(0.8, 2), r.in(0.25, 0.6), [x * 1.3, 10], [x - 3, -160], [x + 5, -330], [x - 4, -560]); }
  curve(b, '#ffc890', 2.4, 0.75, [44, 6], [27, -120], [34, -330], [26, -420]);
  // Leaves in heaps, dark behind and lit at the edges.
  for (const [n, c, wide] of [[70, '#1c1a24', 1], [60, '#33302e', 0.92], [46, '#5a4630', 0.8]] as const) for (let i = 0; i < n; i++) { const a = r.in(0, 6.28), d = r.next() ** 0.5 * wide; oval(b, Math.cos(a) * d * 186, -668 + Math.sin(a) * d * 120, r.in(18, 40), r.in(12, 25), c); }
  for (let i = 0; i < 300; i++) { const a = r.in(0, 6.28), d = r.next() ** 0.4, x = Math.cos(a) * d * 200, y = -668 + Math.sin(a) * d * 132, l = r.in(5, 12); b.line([[x, y], [x + r.in(-l, l), y + l * 0.6]], i % 3 ? '#8a6438' : '#e8a25c', r.in(1, 2.4), r.in(0.25, 0.7)); }
}

/** Four who go on foot, one in each part: Lakshmana, Sita, Rama, and the monk Xuanzang with his books on his back. */
export const WALKERS = 4;
function walkers(b: Brush): void {
  const dark = '#2a141c', rim = '#ffe2ac', cx = (i: number) => 64 + i * 128, foot = 250, h = 226;
  const bow = (x: number) => { curve(b, rim, 4.4, 0.9, [x, 34], [x + 20, 110], [x + 6, 214]); curve(b, '#4a2420', 2.8, 1, [x, 34], [x + 19, 110], [x + 6, 214]); b.line([[x, 34], [x + 6, 214]], '#fff0cc', 0.9, 0.7); };
  bow(cx(0) + 32); person(b, cx(0), foot, h, 'man', dark, { arms: 'down', top: 'knot', rim });
  person(b, cx(1), foot, h * 0.9, 'veil', '#5a1f2c', { arms: 'pray', rim: '#fff0c8' });
  for (const k of [-6, 0, 6]) curve(b, '#f0b060', 1.4, 0.7, [cx(1) + k * 0.6, 150], [cx(1) + k, 200], [cx(1) + k * 1.6, 246]);
  bow(cx(2) + 34); person(b, cx(2), foot, h * 1.04, 'man', '#1c2c4a', { arms: 'down', top: 'knot', rim: '#fff0c8' });
  // His frame of bamboo, full of rolled books.
  const x = cx(3); b.shape([[x - 42, 214], [x - 42, 62], [x + 20, 50], [x + 20, 206]], '#6e4426'); for (let k = 0; k < 7; k++) { oval(b, x - 30 + (k % 4) * 15, 80 + Math.floor(k / 4) * 18, 7, 8, k % 2 ? '#f0dcae' : '#d9b070'); } for (const k of [70, 122, 168]) b.line([[x - 42, k], [x + 20, k - 9]], '#ffe2ac', 1.8, 0.8);
  curve(b, '#6e4426', 4, 1, [x - 20, 60], [x - 8, 22], [x + 34, 14]); person(b, x + 8, foot, h * 0.94, 'woman', '#7a3420', { arms: 'pray', rim: '#ffe6b8' });
  for (const k of [0, 1, 2]) curve(b, '#f0b070', 1.6, 0.8, [x - 14 + k * 7, 78], [x + 14, 110 + k * 12], [x + 24, 150 + k * 12]);
}

/** The sage's home: two huts of leaves, his fire, himself and those who learn from him. */
function ashram(b: Brush): void {
  const r = dice(221);
  const hut = (x: number, w: number, h: number) => {
    b.shape([[x - w * 0.42, 0], [x - w * 0.42, -h * 0.5], [x + w * 0.42, -h * 0.5], [x + w * 0.42, 0]], b.grad(0, -h * 0.5, 0, 0, [[0, '#8a5a3a'], [1, '#4a2a24']]));
    b.shape([[x - 9, 0], [x - 9, -h * 0.34], [x + 9, -h * 0.34], [x + 9, 0]], '#ffcf80');
    b.shape(through([[x - w * 0.62, -h * 0.36], [x - w * 0.3, -h * 0.76], [x, -h], [x + w * 0.3, -h * 0.76], [x + w * 0.62, -h * 0.36], [x, -h * 0.46]], 6), b.grad(0, -h, 0, -h * 0.36, [[0, '#d8a860'], [1, '#6e4a30']]));
    for (let i = 0; i < 40; i++) { const u = r.in(-1, 1); b.line([[x + u * 3, -h * 0.98], [x + u * w * 0.36, -h * 0.7], [x + u * w * 0.58, -h * 0.39 + r.in(-3, 4)]], i % 2 ? '#ffe2a0' : '#5a3826', 1, 0.5); }
  };
  hut(-92, 104, 104); hut(98, 120, 122);
  for (const [x, h] of [[-46, 74], [48, 74]] as const) person(b, x, 0, h, 'sit', '#3a1c18', { top: 'knot', rim: '#ffd9a0', arms: 'teach', flip: x > 0 });
  person(b, 0, -4, 132, 'sit', '#3a1c18', { top: 'knot', beard: true, arms: 'teach', rim: '#ffe9b0', flip: true });
}

/** The flying chariot from behind: a hall with a roof in tiers, and those who ride home in it. */
function pushpaka(b: Brush): void {
  const { g } = b, gold = '#f0bc62', light = '#fff0c0';
  // A roof like those painted on old walls: a long bulging dome, ribbed, with little shrines along its edge.
  soft(b, '#9a4a3c', [-118, -140], [-116, -176, -74, -192, -46, -214], [-30, -226, -18, -232, 0, -234], [18, -232, 30, -226, 46, -214], [74, -192, 116, -176, 118, -140], [60, -132, -60, -132, -118, -140]);
  for (let i = -4; i <= 4; i++) curve(b, i % 2 ? gold : light, 1.6, 0.8, [i * 26, -138], [i * 23, -186], [i * 4, -233]);
  for (let i = -4; i <= 4; i++) { const x = i * 27; b.shape(through([[x - 11, -136], [x - 9, -150], [x, -161], [x + 9, -150], [x + 11, -136]], 6), i % 2 ? '#e08a5a' : gold); oval(b, x, -143, 4, 6, '#6a2a30'); oval(b, x, -163, 2, 3, light); }
  curve(b, light, 3, 1, [-122, -136], [0, -128], [122, -136]); for (let i = -9; i <= 9; i++) oval(b, i * 13, -127 + Math.abs(i) * -0.5, 2.3, 3.6, light);
  oval(b, 0, -236, 15, 5, gold); oval(b, 0, -245, 9, 7, gold); soft(b, gold, [-5, -249], [-5, -256, -2, -260, 0, -269], [2, -260, 5, -256, 5, -249], [2, -247, -2, -247, -5, -249]);
  // Inside it is lit.
  b.shape([[-104, -124], [104, -124], [112, -22], [-112, -22]], b.grad(0, -124, 0, -22, [[0, '#ffdf9a'], [1, '#f2a860']]));
  for (const x of [-104, -66, 66, 104]) { b.taper([[x, -122], [x * 1.02, -74], [x * 1.05, -20]], [9, 7, 10], '#a85c40'); b.line([[x - 2, -120], [x * 1.05 - 3, -24]], light, 1.5, 0.8); }
  for (const [x, h] of [[-86, 66], [84, 68]] as const) person(b, x, -18, h, 'man', '#4a2a30', { arms: 'down', top: 'turban', rim: light });
  person(b, -48, -18, 88, 'man', '#2a141c', { arms: 'down', top: 'knot', rim: light });
  person(b, 24, -18, 84, 'veil', '#6a2232', { arms: 'pray', rim: light }); person(b, -8, -18, 94, 'man', '#1c2c4a', { arms: 'down', top: 'knot', rim: light });
  // The floor of it is a lotus.
  for (const [n, w, y, c] of [[9, 128, -22, '#e08a7a'], [7, 112, -12, '#f0a890']] as const) for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1, x = u * w * 0.86; soft(b, c, [x - w / n, y], [x - w / n, y + 18, x + u * 10 - 4, y + 30, x + u * 14, y + 34], [x + u * 10 + 4, y + 30, x + w / n, y + 18, x + w / n, y], [x, y - 5, x, y - 5, x - w / n, y]); curve(b, light, 1.2, 0.7, [x - w / n, y + 4], [x + u * 8 - 3, y + 24], [x + u * 14, y + 34]); }
  b.shape([[-124, -30], [124, -30], [128, -16], [-128, -16]], gold); b.line([[-124, -30], [124, -30]], light, 2);
  g.globalAlpha = 1;
}

/** A swan from behind, its neck stretched out ahead. The film beats its wings. */
function swan(b: Brush): void {
  figure(b, '#dfe8f2', '#ffffff', (c) => { b.taper([[0, 12], [0, -4], [1, -18], [0, -30]], [26, 27, 14, 6], c); b.taper([[0, -24], [2, -42], [0, -52]], [7, 5, 7], c); b.shape([[-12, 10], [0, 26], [12, 10]], c); }, -1, -0.8);
  b.shape([[-2.4, -54], [2.4, -54], [0, -63]], '#f0924a');
  for (const k of [-6, 0, 6]) curve(b, '#9fb0c8', 1, 0.7, [k, -12], [k * 1.2, 4], [k * 0.8, 20]);
}

/** King Harsha. First with all that he has on him, then in an old cloth, with his hands together. */
const harsha = (plain: boolean) => (b: Brush): void => {
  const gold = '#ffd27a', dark = plain ? '#3a2018' : '#4a1a2c';
  figure(b, dark, '#ffe6b0', (c) => {
    soft(b, c, [-20, -116], [-32, -76, -34, -40, -31, -10], [-22, -3, -10, -5, -4, -10], [0, -40, 2, -50, 4, -10], [12, -3, 26, -3, 32, -10], [34, -46, 30, -82, 20, -116]);
    oval(b, -17, -3, 12, 4, c); oval(b, 18, -3, 12, 4, c);
    soft(b, c, [-34, -160], [-28, -172, -12, -172, -6, -176], [-2, -178, 2, -178, 6, -176], [12, -172, 28, -172, 34, -160], [31, -142, 24, -128, 21, -110], [6, -106, -8, -106, -21, -110], [-24, -128, -31, -142, -34, -160]);
    oval(b, 0, -190, 11.5, 15, c); if (plain) { oval(b, 0, -208, 7, 6, c); }
    if (plain) for (const s of [-1, 1]) b.taper([[s * 31, -160], [s * 38, -134], [s * 3, -140]], [13, 10, 6], c);
    else for (const s of [-1, 1]) b.taper([[s * 32, -160], [s * 54, -138], [s * 76, -142]], [13, 10, 6], c);
  });
  if (plain) {
    b.taper([[1, -132], [0, -146], [0, -158]], [9, 8, 3], dark); b.line([[0, -134], [0, -157]], '#ffe6b0', 1, 0.8);
    // One old cloth, pale and mended.
    b.shape(through([[-22, -118], [0, -112], [22, -118], [31, -60], [34, -12], [0, -6], [-33, -12], [-31, -60], [-22, -118]], 8), '#cdb48c');
    b.taper([[-24, -118], [0, -140], [30, -164]], [16, 15, 12], '#cdb48c');
    for (const k of [-2, -1, 0, 1, 2]) curve(b, '#8a6c4c', 1.1, 0.7, [k * 8, -114], [k * 10, -66], [k * 13, -12]);
    b.shape([[8, -66], [22, -68], [23, -50], [9, -48]], '#a98a60'); for (let i = 0; i < 4; i++) b.line([[9 + i * 4, -69], [9 + i * 4, -65]], '#5a4030', 1);
    return;
  }
  for (const k of [-2, -1, 0, 1, 2]) curve(b, gold, 1.2, 0.7, [k * 7, -110], [k * 9, -66], [k * 12, -14]);
  curve(b, gold, 4, 0.95, [-22, -115], [0, -109], [22, -115]); curve(b, gold, 2.4, 0.9, [-30, -18], [0, -10], [31, -18]);
  for (const q of [9, 15, 22, 29]) curve(b, q % 2 ? gold : '#fff6dc', 1.8, 0.9, [-q, -169 + q * 0.1], [0, -169 + q * 1.1], [q, -169 + q * 0.1]);
  for (const s of [-1, 1]) { b.line([[s * 39, -158], [s * 45, -145]], gold, 3); b.line([[s * 66, -147], [s * 67, -136]], gold, 3); oval(b, s * 12, -184, 2.4, 4, gold); }
};
/** His crown by itself, because it goes another way than he. */
function diadem(b: Brush): void { crown(b, 0, 0, 14, 36, '#f0b850', '#8a3a20'); oval(b, 0, -9, 3, 3.6, '#e04a4a'); }
/** A hall of thatch for what is to be given. */
function hall(b: Brush): void {
  const r = dice(231), { g } = b;
  b.shape([[-118, 0], [-118, -40], [118, -40], [118, 0]], '#5a3428');
  for (let i = 0; i < 9; i++) { const x = -108 + i * 27; g.fillStyle = '#ffc468'; g.globalAlpha = 0.85; g.fillRect(x - 9, -32, 18, 32); g.globalAlpha = 1; for (let k = 0; k < 5; k++) oval(b, x + r.in(-7, 7), -r.in(2, 14), r.in(2, 4), r.in(2, 4), ['#fff0b0', '#e08a40', '#c8505a', '#7fb0c0'][k % 4]!); b.line([[x - 13, 0], [x - 13, -42]], '#8a5a3a', 4); }
  b.shape([[-132, -36], [-96, -84], [96, -84], [132, -36]], b.grad(0, -84, 0, -36, [[0, '#e6bc74'], [1, '#94683e']]));
  for (let i = 0; i < 90; i++) { const u = r.in(-1, 1); b.line([[u * 95, -83], [u * 130, -36 + r.in(-3, 4)]], i % 2 ? '#fff0b8' : '#7a5230', 1, 0.5); }
}
/** Gold, pearls, pots and folded silk. */
function heap(b: Brush): void {
  const r = dice(241);
  for (let i = 0; i < 9; i++) { const y = -i * 5; b.shape([[-54 + i * 3, y], [-14 + i, y], [-14 + i, y - 5], [-54 + i * 3, y - 5]], ['#c8505a', '#e9a04a', '#4f8f9a', '#f0dcae'][i % 4]!); }
  for (let i = 0; i < 260; i++) { const u = r.in(-1, 1), x = 20 + u * 46, h = 52 * (1 - Math.abs(u)) ** 0.8; oval(b, x, -r.next() * h - 1, 3.4, 2.2, ['#ffd25e', '#f0a83a', '#fff0a8', '#d98a2c'][i % 4]!); }
  for (const [x, y, s] of [[-4, -2, 13], [56, -2, 15], [24, -40, 9]] as const) { oval(b, x, y - s, s, s * 0.95, '#e0a040'); oval(b, x, y - s * 2, s * 0.6, s * 0.25, '#ffe9a0'); curve(b, '#fff6cc', 1.6, 0.8, [x - s * 0.7, y - s * 1.3], [x - s * 0.8, y - s], [x - s * 0.5, y - s * 0.4]); }
  for (let i = 0; i < 22; i++) { const u = i / 21; oval(b, mix(-30, 50, u), -20 - Math.sin(u * 3.14) * 28 + Math.sin(u * 9) * 5, 2.2, 2.2, '#ffffff'); }
}
/** One of the monkeys that, as Xuanzang writes, also come to the river. */
function monkey(b: Brush): void {
  figure(b, '#6a4a34', '#ffe6b4', (c) => { oval(b, 0, -15, 11, 15, c); oval(b, 4, -37, 8.5, 8, c); oval(b, 10, -35, 4.6, 4, c); b.taper([[-2, -24], [12, -18], [14, -4]], [7, 5, 4], c); b.taper([[-4, -6], [10, -10], [16, -1]], [11, 7, 4], c); b.taper([[-9, -4], [-24, -2], [-30, -18], [-24, -30]], [4, 3, 3, 2], c); }, -0.8, -0.8);
  oval(b, 8.5, -36.5, 4.2, 4.4, '#d99a78'); oval(b, 8, -38.5, 1.1, 1.1, '#1a1010'); oval(b, -1, -38, 2.6, 3, '#a87454');
}

/** Tents of today, four on one plate, lit from inside. */
export const TENTS = 4;
function tents(b: Brush): void {
  const { g } = b;
  for (let i = 0; i < TENTS; i++) {
    const x = 64 + i * 128, [c, d, roof] = [['#f4c88c', '#b06a4a', '#fff0d0'], ['#f0a860', '#8a4a44', '#ffd8a0'], ['#e8d4b8', '#8a7078', '#fff6e4'], ['#f2b07a', '#9a5240', '#ffe2b8']][i]!;
    const y = 124, h = 62 + (i % 2) * 12;
    b.shape([[x - 52, y], [x - 46, y - h * 0.56], [x + 46, y - h * 0.56], [x + 52, y]], b.grad(0, y - h * 0.56, 0, y, [[0, c!], [1, d!]]));
    if (i % 2) b.shape(through([[x - 56, y - h * 0.5], [x - 30, y - h * 0.74], [x, y - h * 1.3], [x + 30, y - h * 0.74], [x + 56, y - h * 0.5]], 8), roof!); else b.shape([[x - 56, y - h * 0.52], [x - 34, y - h], [x + 34, y - h], [x + 56, y - h * 0.52]], roof!);
    for (let k = -3; k <= 3; k++) b.line([[x + k * 7, y - h * (i % 2 ? 1.05 - Math.abs(k) * 0.1 : 1)], [x + k * 15.5, y - h * 0.52]], d!, 1.1, 0.5);
    b.shape([[x - 12, y], [x - 9, y - h * 0.44], [x + 9, y - h * 0.44], [x + 12, y]], '#fff2c0'); b.glow(x, y - 12, 40, '#ffc060', 0.6);
    b.line([[x + 38, y - h * 0.7], [x + 38, y - h * 0.7 - 34]], '#4a2a30', 2); g.fillStyle = ['#ff8a3a', '#f05a4a', '#ffc24a', '#ff7a5a'][i]!; g.beginPath(); g.moveTo(x + 38, y - h * 0.7 - 34); g.lineTo(x + 58, y - h * 0.7 - 27); g.lineTo(x + 38, y - h * 0.7 - 20); g.fill();
  }
}

/** Those who stand in the water to the waist, seen from behind, eight on one plate. */
export const BATHERS = 8;
function bathers(b: Brush): void {
  const all = [['man', { arms: 'up', top: 'knot' }], ['woman', { arms: 'pray', top: 'bun' }], ['trousers', { arms: 'pray' }], ['veil', { arms: 'pray' }], ['trousers', { arms: 'up' }], ['woman', { arms: 'up', top: 'bun' }], ['man', { arms: 'pray', top: 'knot', beard: true }], ['veil', { arms: 'pray' }]] as const;
  all.forEach(([body, pose], i) => { const h = 296 + (i % 3) * 14; b.g.save(); b.g.beginPath(); b.g.rect(i * 128 + 2, 0, 124, 256); b.g.clip(); person(b, 64 + i * 128, 250 + h * 0.43, h, body, ['#2e1826', '#5a2430', '#2a2038', '#6a3424', '#24283e', '#4a1f3a', '#3a2018', '#7a3a34'][i]!, { ...pose, rim: '#ffdf9c' }); b.g.restore(); });
}
/** One of them from near: she has lifted a small brass pot, and pours the water out towards the sun. */
function pours(b: Brush): void {
  const rim = '#ffe2a8';
  figure(b, '#3c1a2c', rim, (c) => {
    soft(b, c, [-58, 10], [-62, -60, -50, -98, -46, -128], [-66, -150, -68, -186, -52, -204], [-36, -216, -18, -218, -12, -230], [-4, -234, 4, -234, 12, -230], [18, -218, 36, -216, 52, -204], [68, -186, 64, -150, 46, -128], [50, -98, 62, -60, 58, 10]);
    oval(b, 0, -262, 27, 33, c); oval(b, -3, -236, 20, 17, c);
    b.taper([[-48, -194], [-84, -250], [-40, -316], [-14, -340]], [30, 24, 18, 12], c); b.taper([[48, -194], [82, -250], [46, -316], [16, -340]], [30, 24, 18, 12], c);
  }, -2.2, -1.8);
  // Her plait, the border of her sari, flowers.
  b.taper([[0, -240], [6, -190], [-3, -130], [3, -70]], [17, 14, 11, 4], '#1c0e1a'); for (let i = 0; i < 9; i++) curve(b, '#7a4a58', 1.2, 0.8, [-5, -226 + i * 17], [1, -220 + i * 17], [7, -226 + i * 17]);
  for (const k of [0, 1]) curve(b, k ? '#ffe2a8' : '#e0703a', k ? 1.6 : 7, 0.95, [-46, -208 + k * 4], [-10, -160], [34, -110], [57, -50]);
  for (let i = 0; i < 12; i++) { const a = -2.9 + (i / 11) * 2.7; oval(b, Math.cos(a) * 17 - 3, -236 - Math.sin(a) * 14, 4.2, 4, i % 2 ? '#fff6e0' : '#ffb04a'); }
  for (const s of [-1, 1]) for (const k of [0, 6, 12]) b.line([[s * (47 - k * 0.8), -309 - k], [s * (34 - k * 0.8), -322 - k]], k === 6 ? '#e84a4a' : '#ffd070', 3);
  for (let i = 0; i < 14; i++) curve(b, '#8a4a54', 1, 0.5, [-40 + i * 6, -130], [-44 + i * 6.8, -70], [-52 + i * 8, 4]);
  // The pot, tipped.
  b.g.save(); b.g.translate(0, -352); b.g.rotate(0.5); oval(b, 0, 0, 19, 16, '#d08a34'); oval(b, 0, -17, 12, 5, '#ffe29a'); oval(b, 0, -17, 8.5, 3, '#7a4a1c'); curve(b, '#fff0b8', 2.4, 0.9, [-13, -8], [-15, 2], [-9, 10]); b.g.restore();
}

export const PRAYAG = {
  fort: { box: () => [-262, -140, 524, 150], paint: fort },
  trunk: { box: () => [-240, -830, 480, 860], paint: trunk },
  walkers: { box: () => [0, 0, 512, 256], paint: walkers },
  ashram: { box: () => [-180, -140, 360, 146], paint: ashram },
  pushpaka: { box: () => [-146, -272, 292, 300], paint: pushpaka },
  swan: { box: () => [-18, -66, 36, 96], paint: swan },
  harsha: { box: () => [-86, -214, 172, 220], paint: harsha(false) },
  harshaPlain: { box: () => [-50, -220, 100, 226], paint: harsha(true) },
  diadem: { box: () => [-20, -40, 40, 46], paint: diadem },
  hall: { box: () => [-138, -90, 276, 94], paint: hall },
  heap: { box: () => [-60, -64, 136, 68], paint: heap },
  monkey: { box: () => [-36, -50, 58, 54], paint: monkey },
  tents: { box: () => [0, 0, 512, 128], paint: tents },
  bathers: { box: () => [0, 0, 1024, 256], paint: bathers },
  pours: { box: () => [-108, -378, 216, 392], paint: pours },
} as const satisfies Record<string, Plate>;
export const PRAYAG_EVEN = { walkers: 1, tents: 1, bathers: 1 } as const;
export const PRAYAG_LARGER = { pushpaka: 1.4, harsha: 1.6, harshaPlain: 1.6, diadem: 1.6, heap: 1.3, swan: 1.3, pours: 1.1 } as const;
