import { mix } from './numbers.ts';
import { dice, hash, person, through, type Brush, type P } from './brush.ts';
import { temple } from './plates2.ts';
import type { Plate } from './plates.ts';

/** The still drawings of the way from Haridwar down the plain to the boat. */

/** A figure made of parts: first its rim of light, then the dark shape over it. */
export const figure = (b: Brush, dark: string, rim: string, draw: (c: string) => void, dx = -1.5, dy = -1.1): void => {
  for (const s of [1, -0.5]) { b.g.save(); b.g.translate(dx * s, dy * Math.abs(s)); b.g.globalAlpha = s > 0 ? 0.95 : 0.5; draw(rim); b.g.restore(); }
  draw(dark);
};
export const oval = (b: Brush, x: number, y: number, rx: number, ry: number, c: string, turn = 0): void => { b.g.fillStyle = c; b.g.beginPath(); b.g.ellipse(x, y, rx, ry, turn, 0, 7); b.g.fill(); };
export const soft = (b: Brush, c: string | CanvasGradient, from: P, ...rest: readonly (readonly [number, number, number, number, number, number])[]): void => { const { g } = b; g.fillStyle = c; g.beginPath(); g.moveTo(...from); for (const q of rest) g.bezierCurveTo(...q); g.closePath(); g.fill(); };
export const curve = (b: Brush, c: string, w: number, a: number, ...p: P[]): void => { b.line(through(p), c, w, a); };

/** A high crown, tier on tier, as the old sculptors cut them. `y` is the brow. */
export const crown = (b: Brush, x: number, y: number, w: number, h: number, c: string, line: string): void => {
  soft(b, c, [x - w, y], [x - w * 1.15, y - h * 0.3, x - w * 0.85, y - h * 0.5, x - w * 0.5, y - h * 0.74], [x - w * 0.3, y - h * 0.86, x - w * 0.2, y - h * 0.9, x, y - h], [x + w * 0.2, y - h * 0.9, x + w * 0.3, y - h * 0.86, x + w * 0.5, y - h * 0.74], [x + w * 0.85, y - h * 0.5, x + w * 1.15, y - h * 0.3, x + w, y], [x + w * 0.4, y - h * 0.1, x - w * 0.4, y - h * 0.1, x - w, y]);
  for (const [u, k] of [[0.06, 1], [0.3, 0.98], [0.52, 0.76], [0.72, 0.5]] as const) curve(b, line, 1.4, 0.95, [x - w * k, y - h * u], [x, y - h * (u + 0.07)], [x + w * k, y - h * u]);
  oval(b, x, y - h * 0.24, w * 0.16, h * 0.08, '#fff3cf');
};

/** The king. Still, with his bow; or with his hand held out, because now he speaks. */
const king = (speaks: boolean) => (b: Brush): void => {
  const gold = '#e0a95a';
  if (!speaks) { curve(b, '#ffd9a0', 4.6, 0.8, [52, -214], [74, -150], [70, -90], [50, -22]); curve(b, '#2a1420', 3, 1, [52, -214], [73, -150], [69, -90], [50, -22]); b.line([[52, -214], [50, -22]], '#ffe6b8', 0.8, 0.7); }
  figure(b, '#2a1224', '#ffcf8c', (c) => {
    // His shawl flies behind him.
    b.taper([[-26, -164], [-50, -136], [-60, -92], [-78, -58]], [9, 16, 12, 2], c);
    soft(b, c, [-20, -116], [-32, -76, -34, -40, -30, -12], [-22, -4, -10, -6, -4, -12], [0, -40, 2, -50, 4, -12], [12, -4, 26, -4, 31, -12], [34, -46, 30, -82, 20, -116]);
    oval(b, -17, -3, 12, 4, c); oval(b, 18, -3, 12, 4, c);
    soft(b, c, [-36, -160], [-28, -172, -12, -172, -6, -176], [-2, -178, 2, -178, 6, -176], [12, -172, 28, -172, 36, -160], [32, -142, 24, -128, 21, -110], [6, -106, -8, -106, -21, -110], [-24, -128, -32, -142, -36, -160]);
    oval(b, 0, -190, 11.5, 15, c);
    crown(b, 0, -196, 13, 32, c, c);
    b.taper([[-33, -160], [-43, -132], [-36, -102]], [14, 10, 6], c);
    if (speaks) { b.taper([[32, -161], [62, -160], [98, -176]], [14, 10, 6], c); for (const k of [-5, 0, 5]) b.line([[97, -176], [110, -181 + k]], c, 2.6); } else b.taper([[33, -160], [48, -132], [60, -118]], [14, 10, 7], c);
  });
  for (const k of [-1, 0, 1, 2]) curve(b, gold, 1, 0.55, [k * 7 - 3, -110], [k * 9 - 4, -66], [k * 11 - 4, -20]);
  curve(b, gold, 2.4, 0.9, [-21, -113], [0, -108], [21, -113]);
  for (const r of [9, 15, 22]) curve(b, gold, 1.3, 0.75, [-r, -168 + r * 0.1], [0, -168 + r], [r, -168 + r * 0.1]);
  for (const s of [-1, 1]) b.line([[s * 31, -148], [s * 45, -144]], gold, 2, speaks && s > 0 ? 0 : 0.9);
  crown(b, 0, -196, 11.5, 30, '#4a2030', gold);
  curve(b, '#8a3a4a', 2, 0.9, [-26, -160], [-44, -134], [-55, -94], [-70, -62]);
};

/** Ganga, when she stands up out of her own water. Below she is still river. */
function devi(b: Brush): void {
  const { g } = b, r = dice(77), pale = '#bdeef0', rim = '#fff1cc';
  // Her hair runs down and is water.
  for (let i = 0; i < 46; i++) { const s = i % 2 ? 1 : -1, u = r.next(); curve(b, i % 3 ? '#5fb4c4' : '#dff6f2', r.in(0.8, 2.6), r.in(0.3, 0.8), [s * r.in(6, 18), -306 + u * 14], [s * r.in(24, 44), -258 + u * 20], [s * r.in(34, 66), -170], [s * r.in(40, 98), -84], [s * r.in(60, 132), -4]); }
  const body = (c: string | CanvasGradient) => {
    g.fillStyle = c;
    // The sari, from the waist down, swung a little to one side.
    g.beginPath(); g.moveTo(-22, -192); g.bezierCurveTo(-44, -160, -40, -110, -46, -70); g.bezierCurveTo(-52, -34, -70, -10, -92, 4); g.lineTo(96, 4); g.bezierCurveTo(64, -14, 50, -44, 46, -84); g.bezierCurveTo(42, -126, 42, -164, 22, -192); g.fill();
    g.beginPath(); g.moveTo(-32, -250); g.bezierCurveTo(-22, -262, -10, -262, -7, -268); g.lineTo(7, -268); g.bezierCurveTo(10, -262, 22, -262, 32, -250); g.bezierCurveTo(32, -232, 26, -214, 22, -188); g.lineTo(-22, -188); g.bezierCurveTo(-26, -214, -32, -232, -32, -250); g.fill();
    g.beginPath(); g.ellipse(0, -291, 19, 25, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(0, -322, 19, 23, 0, 0, 7); g.fill();
  };
  const arms = (c: string) => { for (const s of [-1, 1]) { b.taper([[s * 29, -248], [s * 42, -216], [s * 9, -200]], [13, 10, 6], c); } };
  for (const d of [-2, 2]) { g.save(); g.translate(d, -1); body(rim); g.restore(); }
  body(b.grad(0, -340, 0, 4, [[0, '#123a4e'], [0.45, '#1a5468'], [0.8, '#2c7c8e'], [1, '#4fa6b2']]));
  // Folds, as currents.
  for (let i = 0; i < 26; i++) { const u = (i / 25) * 2 - 1; curve(b, i % 3 ? '#8fd6e0' : '#f4fbf2', r.in(0.7, 1.8), r.in(0.35, 0.8), [u * 20, -188], [u * 36 - 4, -130], [u * 40 + 2, -74], [u * 84 + 4, 3]); }
  curve(b, '#ffe0a0', 2.6, 0.95, [-23, -191], [0, -185], [23, -191]);
  // The end of the sari over the shoulder.
  for (let k = 0; k < 6; k++) curve(b, k % 2 ? pale : '#ffe6b4', 1.1, 0.8, [26 - k * 3, -252], [4 - k * 3, -222], [-20 + k, -194 + k]);
  g.save(); g.translate(-1, -1.2); arms(rim); g.restore(); arms('#174b60');
  for (const s of [-1, 1]) { b.line([[s * 20, -207], [s * 24, -199]], '#ffe0a0', 2.4, 0.95); b.line([[s * 16, -206], [s * 19, -198]], '#ffe0a0', 1.6, 0.8); b.line([[s * 33, -232], [s * 43, -229]], '#ffe0a0', 2, 0.9); }
  for (const q of [10, 16]) curve(b, '#ffe0a0', 1.4, 0.9, [-q, -258], [0, -258 + q * 0.9], [q, -258]);
  // Her face: the eyes look down.
  const c = '#e9f6ee';
  for (const s of [-1, 1]) { curve(b, c, 1.1, 0.85, [s * 3.5, -299], [s * 8, -302], [s * 14, -299.5]); curve(b, c, 1.4, 0.95, [s * 4, -292.5], [s * 8.5, -290], [s * 13, -293]); oval(b, s * 19, -284, 2, 3, '#ffe0a0'); }
  curve(b, c, 0.9, 0.7, [-0.6, -293], [-2, -285], [0.6, -283.6], [2, -285]); curve(b, '#f2b8a8', 1.5, 0.9, [-4.6, -277], [0, -275.4], [4.6, -277]);
  oval(b, 0, -303, 1.7, 1.7, '#ff8a5a');
  crown(b, 0, -305, 20, 43, '#1f5f74', '#ffe0a0');
  // Below she has no edge.
  g.globalCompositeOperation = 'destination-in'; g.fillStyle = b.grad(0, -60, 0, 4, [[0, '#000f'], [1, '#0000']]); g.fillRect(-140, -350, 280, 356); g.globalCompositeOperation = 'source-over';
}

/** Her eighth son, grown: with the bow bent, and standing beside her. */
const son = (bends: boolean) => (b: Brush): void => {
  figure(b, '#2c1526', '#ffdc9c', (c) => {
    if (bends) { b.taper([[-4, -72], [-26, -40], [-38, -2]], [17, 12, 6], c); b.taper([[4, -72], [26, -42], [30, -2]], [17, 12, 6], c); oval(b, -43, -2, 9, 3, c); oval(b, 35, -2, 9, 3, c); } else { b.taper([[-7, -74], [-9, -40], [-8, -2]], [17, 12, 7], c); b.taper([[7, -74], [9, -40], [9, -2]], [17, 12, 7], c); oval(b, -10, -2, 8, 3, c); oval(b, 11, -2, 8, 3, c); }
    soft(b, c, [-15, -80], [-22, -66, -22, -54, -20, -44], [-6, -38, 8, -38, 21, -44], [22, -56, 20, -68, 14, -80]);
    soft(b, c, [-24, -116], [-16, -124, -8, -124, -4, -127], [0, -128, 2, -128, 4, -127], [10, -124, 18, -124, 24, -116], [20, -102, 16, -92, 15, -76], [4, -73, -6, -73, -15, -76], [-16, -92, -20, -102, -24, -116]);
    oval(b, 0, -137, 8.5, 11, c); oval(b, 0, -151, 5, 5.5, c);
    if (bends) { b.taper([[20, -115], [44, -118], [64, -120]], [10, 8, 5], c); b.taper([[-20, -115], [-38, -122], [-16, -121]], [10, 8, 5], c); } else { b.taper([[22, -115], [29, -94], [24, -72]], [10, 8, 5], c); b.taper([[-22, -115], [-34, -104], [-44, -112]], [10, 8, 5], c); }
  }, -1.2, -0.9);
  if (bends) { for (const [c, w] of [['#ffdc9c', 4.4], ['#4a2030', 2.6]] as const) curve(b, c, w, 1, [50, -178], [66, -150], [68, -120], [66, -90], [50, -62]); b.line([[50, -178], [-14, -121]], '#fff0cc', 0.9, 0.9); b.line([[-14, -121], [50, -62]], '#fff0cc', 0.9, 0.9); b.line([[-14, -121], [84, -121]], '#ffe6b0', 1.8); b.shape([[84, -125], [94, -121], [84, -117]], '#fff6dc'); }
  for (const k of [-1, 0, 1]) curve(b, '#e0a95a', 0.9, 0.7, [k * 6, -76], [k * 8, -58], [k * 9, -43]);
  curve(b, '#e0a95a', 1.8, 0.9, [-15, -78], [0, -74], [15, -78]); curve(b, '#e0a95a', 1.2, 0.8, [-9, -121], [0, -112], [9, -121]);
};

/** Balarama leans back and pulls. */
function balarama(b: Brush): void {
  const { g } = b, gold = '#ffd98c';
  // The plough: its share is under the wall already.
  for (const [c, w] of [['#ffdf9c', 1.25], ['#4a2820', 1]] as const) { b.taper([[28, -226], [44, -190], [92, -118], [168, -62], [232, -56]], [7 * w, 12 * w, 15 * w, 17 * w, 11 * w], c); }
  b.shape([[222, -66], [268, -50], [226, -42]], '#e9e2d0'); b.line([[222, -66], [268, -50]], '#ffffff', 2);
  curve(b, gold, 1.4, 0.8, [48, -188], [94, -120], [168, -66]); for (const [x, y] of [[62, -164], [110, -102], [150, -74]] as const) oval(b, x, y, 9, 4, gold, 0.8);
  figure(b, '#b9c6de', '#ffffff', (c) => {
    b.taper([[-18, -140], [18, -86], [44, -6]], [40, 28, 13], c); b.taper([[-26, -140], [-46, -80], [-84, -4]], [40, 28, 13], c);
    oval(b, 54, -4, 17, 6, c); oval(b, -94, -4, 17, 6, c);
    soft(b, c, [-96, -254], [-84, -272, -58, -278, -44, -272], [-26, -268, -14, -258, -14, -246], [-8, -214, 0, -176, 2, -138], [-14, -126, -32, -126, -46, -140], [-62, -178, -84, -214, -96, -254]);
    b.taper([[-64, -268], [-70, -284], [-72, -290]], [17, 14, 12], c); oval(b, -74, -302, 17, 21, c, -0.14);
    b.taper([[-22, -256], [14, -232], [40, -196]], [23, 17, 9], c); b.taper([[-88, -252], [-46, -214], [32, -214]], [23, 17, 9], c); oval(b, 40, -196, 8, 8, c); oval(b, 32, -214, 8, 8, c);
  }, -2, -1.6);
  // Blue cloth, and its end in the wind.
  const blue = (c: string) => { b.shape(through([[-48, -148], [-20, -140], [4, -146], [34, -92], [30, -66], [2, -78], [-20, -112], [-46, -70], [-70, -62], [-62, -104]], 8), c); b.taper([[-84, -250], [-120, -268], [-150, -244], [-186, -262]], [10, 20, 16, 2], c); };
  g.save(); g.translate(-1.6, -1.4); blue('#a8c8f0'); g.restore(); blue('#1f3f86');
  curve(b, '#6d7ca6', 1.6, 0.7, [-22, -248], [6, -224], [34, -194]); curve(b, '#6d7ca6', 1.6, 0.7, [-12, -242], [-4, -200], [0, -150]);
  for (const k of [0, 1, 2, 3]) { curve(b, '#8fb4ec', 1, 0.7, [-14 + k * 4, -138], [6 + k * 4, -110], [14 + k * 6, -74]); curve(b, '#8fb4ec', 1, 0.7, [-34 - k * 4, -136], [-48 - k * 3, -104], [-52 - k * 5, -68]); curve(b, '#8fb4ec', 1, 0.7, [-90, -254 + k * 2], [-120, -274 + k * 6], [-150, -250 + k * 5], [-180, -261]); }
  curve(b, gold, 4, 0.95, [-48, -148], [-20, -138], [4, -144]);
  // Crown, one earring, garland, eyes drawn narrow with anger.
  crown(b, -76, -311, 18, 40, '#e8b04e', '#8a4a20');
  g.strokeStyle = gold; g.lineWidth = 2.6; g.beginPath(); g.arc(-86, -292, 5.5, 0, 7); g.stroke();
  const ink = '#26305a'; curve(b, ink, 2, 0.95, [-74, -307], [-67, -304], [-60, -308]); curve(b, ink, 1.6, 0.9, [-73, -302], [-67, -301], [-62, -303]); curve(b, ink, 1.1, 0.8, [-61, -301], [-57, -294], [-61, -292]); curve(b, ink, 1.6, 0.8, [-68, -286], [-63, -285], [-60, -287]);
  for (let i = 0; i <= 13; i++) { const u = i / 13, x = mix(-82, -28, u), y = -266 + Math.sin(u * 3.14) * 78; oval(b, x, y, 4.6, 4.2, i % 2 ? '#ffd27a' : '#f08a6a'); }
  for (const [x, y] of [[-2, -246], [-60, -228]] as const) oval(b, x, y, 4, 9, gold, 0.9);
  for (let i = 0; i < 12; i++) { const u = i / 11; curve(b, '#7f8fb4', 0.9, 0.55, [-78 + u * 50, -258], [-66 + u * 50, -214], [-46 + u * 40, -156]); }
}

/** Hastinapura on its high bank, from one end to the other. The film moves it slice by slice. */
export const CITY = { slices: 40, wide: 640, tall: 330 };
function city(b: Brush): void {
  const { g } = b, r = dice(91), L = -CITY.wide / 2, line = '#f0b070';
  const house = (x: number, y: number, w: number, h: number, c0: string, c1: string) => {
    b.shape([[x, y], [x + w, y], [x + w, y - h], [x, y - h]], b.grad(0, y - h, 0, y, [[0, c0], [1, c1]]));
    b.line([[x, y - h], [x + w, y - h]], line, 1.4, 0.8); b.line([[x + 0.6, y - h], [x + 0.6, y]], '#ffe2ae', 1.1, 0.6);
    for (let k = 0; k < Math.floor(w / 13); k++) for (let j = 0; j < Math.floor(h / 24); j++) { g.fillStyle = r.next() < 0.4 ? '#ffd07a' : '#4a2634'; g.beginPath(); const wx = x + 6 + k * 13, wy = y - h + 9 + j * 24; g.moveTo(wx, wy + 11); g.lineTo(wx, wy + 4); g.quadraticCurveTo(wx + 3, wy - 1, wx + 6, wy + 4); g.lineTo(wx + 6, wy + 11); g.fill(); }
  };
  const dome = (x: number, y: number, w: number, c: string) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.15, y - w * 0.9, x - w * 0.3, y - w * 1.1, x, y - w * 1.7); g.bezierCurveTo(x + w * 0.3, y - w * 1.1, x + w * 1.15, y - w * 0.9, x + w, y); g.fill(); curve(b, line, 1.2, 0.8, [x - w, y], [x - w * 0.8, y - w * 0.8], [x, y - w * 1.7]); b.line([[x, y - w * 1.6], [x, y - w * 2.2]], '#ffe2ae', 1.6); };
  // Three rows, the palace in the middle and highest.
  for (let i = 0; i < 17; i++) { const x = L + 14 + i * 37, h = 110 + r.in(0, 40) + 46 * Math.exp(-(((x + 20) / 130) ** 2)); house(x, -50, 34, h, '#8a5260', '#6a3a4c'); if (i % 3 === 1) dome(x + 17, -50 - h, 14, '#9a5a5c'); }
  for (let k = 0; k < 4; k++) { const w = 168 - k * 40, y = -96 - k * 42; house(-20 - w / 2, y + 10, w, 54, '#c07a58', '#8a4a48'); }
  dome(-20, -258, 22, '#e0a050'); for (const s of [-1, 1]) { dome(-20 + s * 62, -138, 12, '#d08a50'); dome(-20 + s * 42, -180, 10, '#d89448'); }
  temple(b, -196, -40, 168, '#a8644e', { line: '#ffd9a0', lit: '#ffcf7a', flag: true }); temple(b, 158, -40, 190, '#a05c4c', { line: '#ffd9a0', lit: '#ffcf7a', flag: true }); temple(b, 262, -40, 130, '#94545a', { line: '#ffd9a0', lit: '#ffcf7a' });
  for (let i = 0; i < 16; i++) { const x = L + 6 + i * 40 + r.in(-4, 4), h = r.in(52, 88); house(x, -30, 36, h, '#b87058', '#7e4248'); }
  // The wall, with its towers.
  b.shape([[L, 10], [L, -48], [-L, -48], [-L, 10]], b.grad(0, -48, 0, 10, [[0, '#d99468'], [1, '#7c4440']]));
  for (let i = 0; i < 46; i++) { g.fillStyle = '#d99468'; g.fillRect(L + i * 14, -56, 8, 9); } b.line([[L, -47], [-L, -47]], '#ffe2ae', 1.6, 0.8);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 40; i++) b.line([[L + i * 16 + (j % 2) * 8, -38 + j * 10], [L + i * 16 + 13 + (j % 2) * 8, -38 + j * 10]], '#6a3438', 0.9, 0.4);
  for (let i = 0; i < 6; i++) { const x = L + 46 + i * 110; house(x - 16, 10, 32, 84, '#e0a070', '#854a42'); for (let k = 0; k < 3; k++) { g.fillStyle = '#e0a070'; g.fillRect(x - 16 + k * 12, -82, 8, 9); } }
}

/** What is left of it: a long grassy mound, a cut made by those who dug, a small temple, trees. */
export const CUT: P = [262, 548];
function mound(b: Brush, wide: number): void {
  const { g } = b, r = dice(101), x0 = 195 - wide * 1.16 - 10, x1 = 195 + wide * 1.16 + 10, top: P[] = [];
  const high = (x: number) => 548 - 66 * Math.exp(-(((x - 265) / 210) ** 2)) - 26 * Math.exp(-(((x + 190) / 230) ** 2)) - 30 * Math.exp(-(((x - 800) / 200) ** 2)) + Math.sin(x * 0.03) * 3 + Math.sin(x * 0.011) * 5;
  for (let x = x0; x <= x1; x += 6) top.push([x, high(x)]);
  b.shape([...top, [x1, 690], [x0, 690]], b.grad(0, 480, 0, 690, [[0, '#b9a860'], [0.4, '#93904e'], [1, '#5f6c3c']]));
  b.line(top, '#f6e6a8', 1.6, 0.8);
  for (let i = 0; i < (x1 - x0) * 2; i++) { const x = mix(x0, x1, r.next()), y = mix(high(x) + 1, 688, r.next()), k = 0.5 + (y - 480) / 200; b.line([[x, y], [x + r.in(-3, 3) * k, y - r.in(4, 11) * k]], ['#d9cc7c', '#5c6a38', '#a8a050', '#46552f'][i % 4]!, 1, 0.55); }
  // The cut: layer on layer, each of another age.
  const [cx, cy] = CUT, hole: P[] = [[cx - 54, cy - 36], [cx + 58, cy - 30], [cx + 50, cy + 62], [cx - 44, cy + 58]];
  b.shape(hole, '#3a2822'); g.save(); b.path(hole); g.clip();
  for (const [k, c] of ['#a8865a', '#8a6444', '#c2a878', '#76503c', '#9a9aa0', '#8a8078', '#c98a50', '#a06a40'].entries()) { const y = cy - 40 + k * 13, q: P[] = []; for (let x = cx - 60; x <= cx + 64; x += 8) q.push([x, y + Math.sin(x * 0.08 + k) * 2.4 + (x - cx) * 0.04]); b.shape([...q, [cx + 66, y + 18], [cx - 62, y + 18]], c); b.line(q, '#f4dcae', 0.9, 0.5); for (let i = 0; i < 14; i++) oval(b, cx + r.in(-54, 54), y + r.in(4, 11), r.in(0.8, 2.6), r.in(0.7, 1.5), i % 3 ? '#4a3026' : '#e9d8b4'); }
  // Where the water cut it away, the layers break off.
  b.shape([[cx + 18, cy - 6], [cx + 66, cy - 22], [cx + 66, cy + 70], [cx + 34, cy + 66], [cx + 26, cy + 30]], '#b9b09a'); for (let i = 0; i < 8; i++) curve(b, '#8f8672', 0.9, 0.6, [cx + 26, cy + i * 8], [cx + 42, cy - 3 + i * 8], [cx + 62, cy - 8 + i * 8]);
  g.restore(); hole.forEach((q, i) => { b.line([q, hole[(i + 1) % 4]!], '#f6e6b4', 1.6, 0.8); });
  temple(b, 352, high(352) + 4, 66, '#e6d6b4', { line: '#a8865a', lit: '#4a3026' });
  for (let i = 0; i < 20; i++) { const x = mix(x0, x1, (i + r.next()) / 20); if (Math.abs(x - 262) < 80 || Math.abs(x - 352) < 34 || Math.abs(x - 120) < 30) continue; const y = high(x) + r.in(2, 40), s = r.in(0.7, 1.3) * (y > 560 ? 1.25 : 1); b.taper([[x, y], [x + 2, y - 20 * s]], [5 * s, 3 * s], '#3a2a22'); for (let k = 0; k < 12; k++) { const a = r.in(0, 6.28), d = Math.sqrt(r.next()); oval(b, x + Math.cos(a) * d * 20 * s, y - 32 * s + Math.sin(a) * d * 13 * s, 9 * s, 6 * s, ['#4f6a3c', '#5f7a44', '#3f5a36'][k % 3]!); } }
}

/** Dolphins of the river: coming up, over, and going down. */
function dolphin(b: Brush): void {
  const { g } = b, skin = '#5f7480', rim = '#f2f4e4';
  const one = (i: number, draw: (c: string) => void) => { g.save(); g.beginPath(); g.rect(i * 128, 0, 128, 125); g.clip(); g.translate(i * 128, 0); g.save(); g.translate(0, -1.8); draw(rim); g.restore(); draw(skin); g.restore(); };
  one(0, (c) => { b.taper([[20, 140], [44, 92], [70, 62], [84, 52]], [30, 38, 27, 15], c); b.taper([[82, 54], [102, 40], [120, 33]], [9, 5, 2.4], c); b.taper([[50, 98], [70, 112], [78, 122]], [14, 10, 3], c); });
  one(1, (c) => { b.taper([[2, 138], [28, 104], [64, 88], [98, 100], [116, 126]], [6, 24, 34, 28, 12], c); b.shape([[48, 76], [70, 62], [82, 76]], c); b.taper([[108, 108], [118, 126], [124, 138]], [8, 5, 3], c); });
  one(2, (c) => { b.taper([[30, 42], [46, 62], [70, 90], [96, 134]], [6, 14, 28, 34], c); b.taper([[30, 44], [16, 34], [6, 36]], [7, 10, 2], c); b.taper([[30, 44], [32, 26], [26, 14]], [7, 10, 2], c); });
  oval(b, 80, 56, 1.7, 1.7, '#1a2228'); curve(b, '#24343c', 1.1, 0.8, [84, 55], [102, 44], [118, 35]);
  for (let i = 0; i < 3; i++) curve(b, '#a8b8b8', 1.2, 0.6, [128 + 30, 92], [128 + 62, 74 + i * 4], [128 + 94, 92 + i * 3]);
}
/** The long-nosed crocodile, asleep on the sand. */
function gharial(b: Brush): void {
  figure(b, '#4c4a34', '#fff0c0', (c) => {
    b.taper([[-96, -3], [-60, -7], [-20, -12], [24, -11], [46, -9]], [2, 9, 19, 16, 11], c); b.taper([[44, -10], [56, -13], [70, -8], [104, -5]], [11, 13, 6, 4], c); oval(b, 104, -6, 4, 4, c);
    for (const x of [-28, 26]) { b.taper([[x, -7], [x + 9, -3], [x + 15, 0]], [8, 5, 3], c); } oval(b, 53, -18, 3.4, 3.4, c);
  }, -0.5, -1.4);
  for (let i = 0; i < 20; i++) b.shape([[-84 + i * 6, -8 - Math.sin(i / 7) * 10], [-81 + i * 6, -13 - Math.sin(i / 7) * 10], [-78 + i * 6, -8 - Math.sin(i / 7) * 10]], '#35341f');
  curve(b, '#1f1c12', 1.2, 0.9, [56, -8], [78, -5], [104, -4]);
}
/** A watcher's hut of grass, and a bed of melons, on sand that the river has left. */
function hut(b: Brush): void {
  const r = dice(7);
  for (const x of [-26, 26]) b.line([[x, 0], [x * 0.9, -44]], '#4a3020', 3);
  b.shape([[-44, -34], [0, -74], [44, -34], [36, -28], [-36, -28]], b.grad(0, -74, 0, -28, [[0, '#e6c070'], [1, '#8a6038']]));
  for (let i = 0; i < 46; i++) { const u = r.in(-1, 1); b.line([[u * 4, -73 + Math.abs(u) * 4], [u * 42, -30 + r.in(-3, 5)]], i % 2 ? '#fff0b8' : '#6a4626', 0.9, 0.6); }
  b.line([[-30, -14], [30, -14]], '#4a3020', 3); person(b, 4, -14, 40, 'sit', '#3a2018', { top: 'turban', rim: '#ffe6b0' });
}
function melons(b: Brush): void {
  const r = dice(13);
  for (let i = 0; i < 60; i++) { const x = r.in(-52, 52), y = -r.in(0, 16) * (1 - Math.abs(x) / 62); oval(b, x, y - 3, r.in(4, 9), r.in(3, 6), ['#5c8038', '#79994a', '#466a30'][i % 3]!, r.in(-0.6, 0.6)); b.line([[x - 3, y - 4], [x + 4, y - 3]], '#d3dc8a', 0.8, 0.6); }
  for (const [x, y, s] of [[-30, -4, 9], [4, -2, 10.5], [34, -4, 8.5]] as const) { oval(b, x, y - s * 0.6, s * 1.15, s * 0.9, '#e0a83c'); for (const k of [-0.6, 0, 0.6]) curve(b, '#fff0a8', 1, 0.8, [x + k * s, y - s * 1.35], [x + k * s * 1.35, y - s * 0.6], [x + k * s, y + s * 0.15]); oval(b, x - s * 0.3, y - s, s * 0.3, s * 0.2, '#fff6cc'); }
}
function reeds(b: Brush): void {
  const r = dice(19);
  for (let i = 0; i < 54; i++) { const x = r.in(-60, 60), h = r.in(50, 112) * (1 - Math.abs(x) / 110), d = r.in(-16, 20); curve(b, ['#5a7040', '#8a9450', '#3f5630', '#c0b468'][i % 4]!, r.in(1, 2.6), 0.95, [x, 2], [x + d * 0.3, -h * 0.6], [x + d, -h]); if (i % 4 === 0) b.taper([[x + d - 1, -h + 4], [x + d + 2, -h - 9], [x + d + 8, -h - 20]], [2, 6, 1], '#f0e2c0'); }
}

/** The boat that carries the three across, with those who row it. */
function ferry(b: Brush): void {
  const { g } = b, dark = '#2a141c', rim = '#ffe2ac';
  curve(b, '#ffe2ac', 5, 0.8, [-150, -78], [-182, -20], [-206, 22]); curve(b, '#3a2018', 3.4, 1, [-150, -78], [-182, -20], [-206, 22]);
  person(b, -140, -18, 104, 'man', dark, { arms: 'staff', top: 'turban', rim });
  // Lakshmana with the bow, Sita with folded hands, Rama.
  curve(b, rim, 3.6, 0.9, [-78, -142], [-62, -100], [-70, -34]); curve(b, '#4a2420', 2.2, 1, [-78, -142], [-63, -100], [-70, -34]);
  person(b, -88, -12, 116, 'man', dark, { arms: 'down', top: 'knot', rim });
  person(b, -22, -10, 106, 'veil', '#5a1f2c', { arms: 'pray', rim: '#fff0c8' });
  person(b, 36, -12, 122, 'man', '#1c2c4a', { arms: 'down', top: 'knot', rim: '#fff0c8' });
  for (const k of [-3, 0, 3]) curve(b, '#f0b060', 1, 0.7, [-24 + k, -66], [-23 + k * 1.6, -40], [-22 + k * 2.4, -14]);
  for (const x of [96, 142]) { person(b, x, -6, 104, 'sit', dark, { top: 'turban', rim }); b.taper([[x - 8, -46], [x - 20, -32], [x - 32, -38]], [7, 6, 4], dark); b.taper([[x + 7, -46], [x - 8, -28], [x - 30, -32]], [7, 6, 4], dark); }
  const hull = (c: string | CanvasGradient) => { g.fillStyle = c; g.beginPath(); g.moveTo(-204, -52); g.quadraticCurveTo(-150, -14, 0, -12); g.quadraticCurveTo(150, -14, 196, -74); g.quadraticCurveTo(212, -84, 214, -66); g.quadraticCurveTo(186, 28, 0, 32); g.quadraticCurveTo(-172, 30, -204, -52); g.fill(); };
  g.save(); g.translate(0, -2.4); hull('#ffe2ac'); g.restore(); hull(b.grad(0, -60, 0, 32, [[0, '#9a5a38'], [0.6, '#5a2c24'], [1, '#2a1420']]));
  for (const k of [0.18, 0.4, 0.62, 0.82]) curve(b, k < 0.3 ? '#ffd08a' : '#c98850', k < 0.3 ? 2 : 1, 0.7, [-196 + k * 22, -46 + k * 44], [-90, -12 + k * 40], [60, -13 + k * 42], [194 - k * 22, -58 + k * 56]);
  for (let i = 0; i < 13; i++) { const x = -132 + i * 22; oval(b, x, -4 + Math.abs(x) * -0.016, 4.4, 4.4, '#ffd08a'); oval(b, x, -4 + Math.abs(x) * -0.016, 2, 2, '#8a3a2a'); }
}

/** Two palms laid together, the fingers upward. */
function palms(b: Brush): void {
  const skin = ['#6a3020', '#b86a40', '#f0b078'] as const, { g } = b;
  // Sleeves of bark-brown cloth, wrists, then the hands one before the other.
  for (const s of [1, -1]) b.taper([[195 + s * 190, 930], [195 + s * 104, 830], [195 + s * 30, 744]], [120, 84, 54], '#4a1e2a');
  for (const s of [1, -1]) { curve(b, '#f0c070', 5, 0.95, [195 + s * 62, 738], [195 + s * 46, 764], [195 + s * 20, 790]); curve(b, '#f0c070', 2.6, 0.9, [195 + s * 72, 748], [195 + s * 54, 775], [195 + s * 26, 804]); }
  for (const s of [1, -1]) {
    const x = (v: number) => 195 + s * v;
    const shape = (c: string | CanvasGradient) => { g.fillStyle = c; g.beginPath(); g.moveTo(x(0), 786); g.bezierCurveTo(x(26), 782, x(44), 764, x(50), 730); g.bezierCurveTo(x(54), 690, x(40), 650, x(33), 610); g.bezierCurveTo(x(28), 570, x(20), 530, x(8), 516); g.quadraticCurveTo(x(0), 510, x(0), 522); g.closePath(); g.fill(); };
    g.save(); g.translate(s * 2.4, -2); shape('#ffe2b4'); g.restore(); shape(b.grad(x(0), 0, x(50), 0, [[0, skin[0]], [0.45, skin[1]], [1, skin[2]]]));
    b.taper([[x(40), 716], [x(20), 676], [x(6), 640]], [20, 17, 11], skin[1]); curve(b, '#ffe2b4', 1.4, 0.8, [x(46), 704], [x(27), 670], [x(10), 634]);
    for (const k of [10, 20, 29]) curve(b, skin[0], 1.8, 0.75, [x(k * 1.3), 690], [x(k), 620], [x(k * 0.5), 540]);
    for (const k of [0, 1, 2]) curve(b, skin[0], 1, 0.5, [x(3), 590 + k * 34], [x(18), 585 + k * 34], [x(31), 588 + k * 34]);
  }
  b.line([[195, 518], [195, 786]], '#4a1c16', 2.6, 0.9);
}

/** The far bank, where the forest begins. */
function forest(b: Brush, wide: number): void {
  const r = dice(121), x0 = 195 - wide * 1.16 - 10, x1 = 195 + wide * 1.16 + 10;
  for (const [n, y, s, a] of [[1.0, 470, 30, ['#7f9f86', '#93ae8c']], [0.8, 494, 34, ['#4f7656', '#5f865c', '#46684c']], [0.5, 516, 30, ['#35563c', '#2c4a36', '#426640']]] as const) for (let i = 0; i < ((x1 - x0) / 9) * n; i++) { const x = mix(x0, x1, r.next()), q = s * r.in(0.6, 1.2), v = y - r.in(0, 40) * (0.5 + hash(Math.floor(x / 60), 9)); if (i % 9 === 0) b.taper([[x, y + 30], [x + 2, v]], [6, 3], '#2c2018'); oval(b, x, v, q, q * 0.66, a[i % a.length]!); b.g.strokeStyle = '#f4e9ae'; b.g.globalAlpha = 0.4; b.g.lineWidth = 1; b.g.beginPath(); b.g.ellipse(x, v, q, q * 0.66, 0, 3.6, 5.6); b.g.stroke(); b.g.globalAlpha = 1; }
  const edge: P[] = []; for (let x = x0; x <= x1; x += 10) edge.push([x, 524 + Math.sin(x * 0.02) * 4]);
  b.shape([...edge, [x1, 566], [x0, 566]], b.grad(0, 520, 0, 566, [[0, '#b9ac6c'], [1, '#efdcaa']])); for (let i = 0; i < (x1 - x0) * 0.6; i++) { const x = mix(x0, x1, r.next()), y = r.in(526, 546); b.line([[x, y], [x + r.in(-2, 2), y - r.in(3, 9)]], i % 2 ? '#5f7a48' : '#dcd48c', 1, 0.6); }
}

export const LATER = {
  king: { box: () => [-90, -232, 180, 238], paint: king(false) },
  kingSpeaks: { box: () => [-90, -232, 206, 238], paint: king(true) },
  devi: { box: () => [-140, -350, 280, 356], paint: devi },
  archer: { box: () => [-60, -186, 160, 192], paint: son(true) },
  youth: { box: () => [-54, -164, 92, 168], paint: son(false) },
  balarama: { box: () => [-192, -354, 466, 364], paint: balarama },
  city: { box: () => [-CITY.wide / 2, -CITY.tall, CITY.wide, CITY.tall + 12], paint: city },
  mound: { box: (w) => [195 - w * 1.16, 400, w * 2.32, 290], paint: mound },
  dolphin: { box: () => [0, 0, 512, 128], paint: dolphin },
  gharial: { box: () => [-100, -26, 212, 30], paint: gharial },
  hut: { box: () => [-48, -78, 96, 82], paint: hut },
  melons: { box: () => [-64, -28, 128, 34], paint: melons },
  reeds: { box: () => [-84, -136, 168, 142], paint: reeds },
  ferry: { box: () => [-216, -152, 434, 190], paint: ferry },
  palms: { box: () => [-20, 500, 430, 360], paint: palms },
  forest: { box: (w) => [195 - w * 1.16, 380, w * 2.32, 188], paint: forest },
} as const satisfies Record<string, Plate>;
export const LATER_EVEN = { dolphin: 1 } as const;
export const LATER_SCENERY = ['mound', 'forest'] as const;
export const LATER_LARGER = { ferry: 1.25, gharial: 1.5, youth: 1.1, archer: 1.1 } as const;
