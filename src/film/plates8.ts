import { dice, person, through, type Brush, type P } from './brush.ts';
import { crown, curve, figure, oval, soft } from './plates3.ts';
import type { Plate } from './plates.ts';

/** The still drawings from Patna to where she parts: Jahnu's rock, those who carry her water, Bhagiratha and the other sage, the barrage, and the first of Bengal. */
const GOLD = '#ffd684';

/** One block of granite, rounded by water and weather: lit from the left, dark at its foot. */
const block = (b: Brush, x: number, y: number, w: number, h: number, seed: number, c: readonly [string, string, string] = ['#e8c8a4', '#a07c72', '#4a3a4c']): void => {
  const r = dice(seed), edge: P[] = [];
  for (let i = 0; i <= 12; i++) { const a = Math.PI + (i / 12) * Math.PI, k = r.in(0.93, 1.05), q = Math.abs(Math.cos(a)) ** 0.72 * Math.sign(Math.cos(a)); edge.push([x + q * w * k, y + Math.sin(a) * h * k]); }
  const all = [...through(edge, 6), [x + w * 0.96, y + 6] as P, [x - w * 0.96, y + 6] as P];
  b.shape(all, b.grad(x - w * 0.7, y - h, x + w * 0.5, y, [[0, c[0]], [0.45, c[1]], [1, c[2]]]));
  b.line(through(edge, 6), '#2e2234', 2.2, 0.7); curve(b, '#fff0d0', 2.4, 0.75, ...edge.slice(2, 7).map(([u, v]): P => [u + 2, v + 3]));
  const { g } = b; g.save(); b.path(all); g.clip();
  for (let i = 0; i < 16; i++) { const u = x + r.in(-0.8, 0.8) * w, v = y - r.next() * h * 0.85; curve(b, i % 3 ? '#3a2c3c' : '#ffe2bc', 1.1, 0.4, [u, v], [u + r.in(-6, 8), v + r.in(8, 20)], [u + r.in(-6, 12), v + r.in(20, 40)]); }
  for (let i = 0; i < 5; i++) curve(b, '#2c2436', 3, 0.12, [x - w, y - 4 - i * 5], [x, y - 1 - i * 5], [x + w, y - 5 - i * 5]);
  g.restore();
};
const bush = (b: Brush, x: number, y: number, k: number, seed: number): void => { const r = dice(seed); for (let i = 0; i < 46; i++) { const a = r.in(0, 6.28), d = Math.sqrt(r.next()), u = x + Math.cos(a) * d * 34 * k, v = y - 16 * k + Math.sin(a) * d * 24 * k; oval(b, u, v, r.in(5, 10) * k, r.in(3.5, 6) * k, (v < y - 24 * k ? ['#9cbc68', '#c8cc78', '#78a45c'] : ['#2c5a46', '#3c7050', '#24483c'])[i % 3]!); } };
/** The rock in the river at Sultanganj: blocks as high as a house, a flight of rough steps, and the temple on the top. */
function rock(b: Brush): void {
  const r = dice(801);
  for (const [x, y, w, h, s] of [[-150, 0, 88, 128, 1], [140, 0, 96, 142, 2], [-62, -30, 84, 176, 3], [66, -30, 88, 190, 4], [-6, -70, 92, 172, 5]] as const) block(b, x, y, w, h, 810 + s);
  bush(b, -128, -116, 1.1, 821); bush(b, 124, -128, 1.2, 822); bush(b, 176, -96, 0.9, 823); bush(b, -74, -196, 0.9, 824); bush(b, 84, -206, 1, 825);
  // The temple: a white shrine with a tall spire, a hall before it, and flags.
  b.shape([[-92, -214], [-92, -262], [92, -262], [92, -214]], b.grad(-92, 0, 92, 0, [[0, '#fff0d8'], [0.5, '#e8c8a8'], [1, '#a8848a']])); b.line([[-98, -263], [98, -263]], '#fff8e6', 4, 0.95); b.line([[-98, -258], [98, -258]], '#c8503a', 3, 0.9);
  for (let i = -3; i <= 3; i++) { const x = i * 25; b.shape(through([[x - 8, -214], [x - 8, -238], [x, -249], [x + 8, -238], [x + 8, -214]], 5), '#5a3444'); b.glow(x, -228, 11, '#ffb860', 0.7); }
  soft(b, '#f4dcbc', [-30, -262], [-34, -310, -18, -358, 0, -384], [18, -358, 34, -310, 30, -262], [10, -258, -10, -258, -30, -262]); soft(b, '#b8908c', [6, -374], [22, -346, 34, -306, 30, -262], [22, -259, 14, -259, 8, -260], [12, -300, 10, -340, 6, -374]);
  for (const u of [-18, -8, 2]) curve(b, '#c89a80', 1.3, 0.7, [u, -264], [u * 1.06, -318], [u * 0.16, -374]); for (const y of [-284, -306, -328, -348]) curve(b, '#c8503a', 1.4, 0.55, [-31 + (-284 - y) * 0.28, y], [0, y + 5], [31 - (-284 - y) * 0.28, y]); oval(b, 0, -386, 7, 4, GOLD); b.line([[0, -386], [0, -404]], GOLD, 2.6);
  for (const s of [-1, 1]) { soft(b, '#f0d4b4', [s * 62 - 17, -262], [s * 62 - 20, -286, s * 62 - 10, -304, s * 62, -314], [s * 62 + 10, -304, s * 62 + 20, -286, s * 62 + 17, -262], [s * 62 + 6, -260, s * 62 - 6, -260, s * 62 - 17, -262]); b.line([[s * 62, -314], [s * 62, -326]], GOLD, 2); }
  b.line([[30, -262], [34, -408]], '#6a4438', 2.4); b.shape(through([[34, -408], [58, -402], [82, -410], [62, -394], [34, -388]], 5), '#f07a2a');
  for (const [x, y, w, h, s] of [[-104, 8, 62, 74, 6], [-30, 10, 58, 88, 7], [52, 10, 64, 80, 8], [122, 8, 56, 62, 9], [-176, 8, 52, 58, 10], [188, 8, 48, 50, 11]] as const) block(b, x, y, w, h, 830 + s, ['#dcbc9c', '#8c6c6c', '#3a2e44']);
  // Small figures cut into the stone long ago, and the steps.
  for (const [x, y, k] of [[-60, -116, 1], [-32, -128, 1.1], [26, -140, 1.15], [70, -122, 1], [98, -104, 0.8]] as const) { b.shape(through([[x - 10 * k, y + 16 * k], [x - 10 * k, y - 12 * k], [x, y - 22 * k], [x + 10 * k, y - 12 * k], [x + 10 * k, y + 16 * k]], 5), '#6a4c54'); oval(b, x, y - 10 * k, 3.4 * k, 4 * k, '#e8c8a8'); b.taper([[x, y - 6 * k], [x + 1.5 * k, y + 4 * k], [x, y + 15 * k]], [7 * k, 5 * k, 7 * k], '#e0bc9c'); }
  for (let i = 0; i < 15; i++) { const x = -6 + Math.sin(i * 0.5) * 7, y = 4 - i * 14.6, w = 20 - i * 0.5; b.shape([[x - w, y], [x - w, y - 7], [x + w, y - 7], [x + w, y]], i % 2 ? '#f0d4b0' : '#e0bc9a'); b.line([[x - w, y + 1], [x + w, y + 1]], '#4a3244', 2.2, 0.7); }
  for (const [i, c] of ['#f08a2a', '#fff0d8', '#d8483a', '#f0b040'].entries()) person(b, -10 + Math.sin(i * 2) * 8, -8 - i * 46, 24 - i, i % 2 ? 'woman' : 'man', c, { rim: '#fff0c8' });
  for (let i = 0; i < 5; i++) bush(b, -190 + i * 92 + r.in(-8, 8), -38 - r.in(0, 20), 0.42, 840 + i);
}
/** The great blocks behind her, without anything on them. */
function blocks(b: Brush): void { for (const [x, y, w, h, s] of [[-250, 0, 190, 330, 1], [250, 0, 200, 360, 2], [0, 0, 210, 410, 3], [-370, 20, 120, 190, 4], [-130, 20, 130, 170, 5], [120, 20, 140, 190, 6], [360, 20, 130, 170, 7]] as const) block(b, x, y, w, h, 870 + s, ['#a88c84', '#74606a', '#3e3244']); for (const [x, y, k] of [[-300, -300, 1.7], [280, -330, 1.9], [60, -395, 1.6], [-170, -150, 1]] as const) bush(b, x, y, k, 880 + k * 10); }
/** Ganga, cut into a great block. The stone has slipped since, and she leans with it. */
function carving(b: Brush): void {
  const { g } = b, r = dice(802), pale = '#f4d8b4', mid = '#c89c84', dark = '#5e4450';
  g.save(); g.rotate(0.5);
  block(b, 0, 190, 226, 520, 851, ['#dcb896', '#a07a70', '#54404e']);
  b.shape(through([[-96, 96], [-98, -120], [-84, -196], [0, -250], [84, -196], [98, -120], [96, 96]], 9), b.grad(-96, 0, 96, 0, [[0, '#4a3644'], [0.6, '#70525a'], [1, '#8c6a66']])); curve(b, '#ffe8c4', 4, 0.8, [-98, 96], [-100, -120], [-86, -198], [0, -254], [86, -198], [100, -120], [98, 96]);
  // The beast that carries her: part crocodile, part elephant, with a curled tail.
  soft(b, mid, [-88, 84], [-96, 52, -70, 36, -42, 42], [-8, 48, 24, 40, 52, 50], [76, 58, 84, 72, 78, 88], [30, 98, -50, 98, -88, 84]); curve(b, mid, 11, 1, [72, 74], [90, 50], [76, 28], [60, 38], [68, 50]); curve(b, pale, 2, 0.8, [-84, 66], [-64, 44], [-34, 48], [20, 47], [58, 58]); curve(b, mid, 9, 1, [-78, 62], [-94, 42], [-84, 26], [-72, 32]); oval(b, -58, 58, 4, 4, dark); for (let i = 0; i < 6; i++) b.shape([[-90 + i * 8, 76], [-86 + i * 8, 84], [-82 + i * 8, 76]], pale); for (let i = 0; i < 9; i++) curve(b, dark, 1.4, 0.6, [-30 + i * 10, 56], [-25 + i * 10, 62], [-30 + i * 10, 68]);
  figure(b, mid, pale, (c) => {
    oval(b, 0, -182, 17, 21, c); soft(b, c, [-9, -166], [-10, -156, -40, -158, -42, -142], [-36, -112, -24, -104, -20, -84], [-34, -62, -36, -40, -28, 40], [-10, 46, 8, 46, 24, 40], [38, -30, 40, -58, 22, -84], [26, -104, 38, -112, 42, -142], [40, -158, 10, -156, 9, -166]);
    b.taper([[-40, -142], [-62, -104], [-50, -60]], [15, 11, 7], c); b.taper([[40, -142], [66, -128], [60, -176]], [15, 11, 7], c);
  }, 3, -2);
  for (const s of [-1, 1]) oval(b, s * 15, -124, 13, 13, mid); for (const s of [-1, 1]) curve(b, pale, 2, 0.7, [s * 15 - 10, -128], [s * 15 - 2, -137], [s * 15 + 8, -133]); curve(b, pale, 4, 0.9, [-28, -148], [0, -112], [28, -148]); curve(b, pale, 5, 0.9, [-26, -72], [0, -62], [28, -72]); for (let i = -4; i <= 4; i++) curve(b, i % 2 ? dark : pale, 1.7, 0.6, [i * 5, -62], [i * 6.6 + 2, -10], [i * 5.6, 38]);
  crown(b, 0, -193, 18, 38, mid, pale); for (const s of [-1, 1]) { curve(b, dark, 2.2, 0.9, [s * 12, -184], [s * 7, -181], [s * 3, -184]); oval(b, s * 19, -172, 4, 7, pale); } curve(b, dark, 2, 0.8, [0, -184], [1, -176], [-2, -174]); curve(b, dark, 2, 0.9, [-6, -168], [0, -165.6], [6, -168]);
  // The pot she holds, from which the water runs.
  oval(b, 62, -188, 12, 11, mid); oval(b, 62, -200, 8, 3, pale); curve(b, pale, 2, 0.8, [53, -193], [59, -199], [66, -198]);
  for (let i = 0; i < 90; i++) { const x = r.in(-130, 130), y = r.in(-270, 160); oval(b, x, y, r.in(0.8, 2.6), r.in(0.8, 2), i % 3 ? '#3e2e3c' : '#ffe8c8', 0); }
  for (const [x, y] of [[-150, -60], [140, -150], [120, 60]] as const) curve(b, '#3a2a38', 2, 0.6, [x, y], [x + 14, y + 40], [x - 4, y + 78], [x + 16, y + 120]);
  g.restore();
}
/** Those who carry her water, six on one plate: four on the way with the yoke on a shoulder, one who fills a pot, one with a pot on the head. */
export const BEARERS = 6;
function bearers(b: Brush): void {
  const f = 250, rim = '#ffe0a0', { g } = b;
  const yoke = (x: number, y: number, c: string, d: string): void => {
    curve(b, '#8a5630', 5.4, 1, [x - 55, y + 7], [x, y - 3], [x + 55, y + 7]); curve(b, '#ffdca0', 1.6, 0.9, [x - 55, y + 5], [x, y - 5], [x + 55, y + 5]);
    for (let i = -4; i <= 4; i++) { const u = x + i * 11.6; if (Math.abs(i) > 1) { b.shape([[u - 5.5, y + 2 + i * i * 0.4], [u + 5.5, y + 2 + i * i * 0.4], [u, y + 17 + i * i * 0.4]], i % 2 ? c : d); oval(b, u, y + 19 + i * i * 0.4, 2, 2, GOLD); } }
    for (const s of [-1, 1]) { const u = x + s * 51; for (const k of [-5, 5]) b.line([[u, y + 7], [u + k, y + 52]], '#f4d8a0', 1.2, 0.9); oval(b, u, y + 62, 11, 12, '#b87838'); oval(b, u, y + 50, 7, 3, '#8a5228'); curve(b, '#ffe6a8', 2, 0.9, [u - 8, y + 58], [u - 4, y + 53], [u + 3, y + 52]); oval(b, u, y + 46, 8, 3.4, c); }
  };
  const all = [['man', '#4a2028', '#f0802a', 1], ['woman', '#e86a24', '#f8b040', 0], ['man', '#3a1c2a', '#f8982e', 1], ['trousers', '#d85a24', '#f8b040', 0]] as const;
  for (const [i, [body, skin, cloth, bare]] of all.entries()) {
    const x = 64 + i * 128, h = 176 + (i % 3) * 4, top = f - h;
    person(b, x, f, h, body, skin, { rim, top: i === 2 ? 'turban' : i === 1 ? 'bun' : 'knot' });
    if (bare) { b.shape(through([[x - 17, f - h * 0.5], [x + 17, f - h * 0.5], [x + 21, f - 26], [x + 2, f - 34], [x - 21, f - 26]], 5), cloth); for (const k of [-9, 0, 9]) b.line([[x + k, f - h * 0.48], [x + k * 1.2, f - 34]], '#a8441c', 1.3, 0.7); b.taper([[x - 18, top + 42], [x + 2, top + 62], [x + 18, top + 84]], [7, 9, 6], cloth); }
    else { b.taper([[x - 16, top + 42], [x + 2, top + 66], [x + 16, top + 92]], [7, 10, 7], cloth); for (const k of [-8, 0, 8]) b.line([[x + k, f - 76], [x + k * 1.4, f - 10]], '#8a3018', 1.2, 0.6); }
    if (!bare) { oval(b, x, f - h * 0.925, 9.6, 12.5, '#5a2c22'); if (i === 1) oval(b, x - 2, f - h * 0.975, 10.5, 7, '#2a141c'); else { oval(b, x, f - h * 0.985, 9.6, 6, '#2a141c'); } }
    yoke(x, top + 32, i % 2 ? '#d83a3a' : '#f8c83a', i % 2 ? '#f8c83a' : '#3a8a6a');
    for (const s of [-1, 1]) { b.taper([[x + s * 18, top + 42], [x + s * 31, top + 64], [x + s * 27, top + 33]], [8, 7, 4.5], bare ? skin : cloth); oval(b, x + s * 27, top + 31, 4.4, 4, bare ? skin : '#5a2c22'); }
  }
  const x = 64 + 4 * 128; person(b, x - 12, f, 196, 'bend', '#4a2028', { arms: 'dip', rim }); g.save(); g.translate(x - 10, f); b.shape(through([[-20, -92], [14, -92], [18, -34], [-22, -34]], 4), '#f0802a'); g.restore(); oval(b, x + 38, f - 36, 13, 13, '#c8883c'); oval(b, x + 38, f - 50, 8, 3, '#8a5228'); curve(b, '#ffe6a8', 2, 0.9, [x + 29, f - 40], [x + 33, f - 46], [x + 41, f - 47]);
  const y = 64 + 5 * 128; person(b, y, f, 170, 'woman', '#e07a24', { arms: 'pot', rim }); oval(b, y, f - 157, 9, 12, '#5a2c22'); oval(b, y, f - 166, 9.4, 6, '#2a141c'); oval(b, y, f - 184, 17, 13.6, '#b87838'); curve(b, '#ffe6a8', 2, 0.9, [y - 12, f - 188], [y - 6, f - 194], [y + 4, f - 195]); b.taper([[y - 15, 122], [y, 142], [y + 15, 166]], [7, 10, 7], '#fff0c8');
}

const cloth = (b: Brush, c: string, dark: string, light: string): void => { b.shape(through([[-22, -118], [0, -111], [22, -118], [32, -70], [29, -20], [3, -32], [-29, -20], [-33, -70], [-22, -118]], 8), c); for (let i = -3; i <= 3; i++) curve(b, i % 2 ? dark : light, 1.3, 0.7, [i * 6, -114], [i * 8.2, -70], [i * 8.4, -26]); };
const stand = (b: Brush, c: string): void => {
  soft(b, c, [-20, -116], [-34, -76, -34, -40, -30, -12], [-22, -3, -10, -5, -4, -10], [0, -40, 2, -50, 4, -10], [12, -3, 24, -3, 30, -12], [34, -46, 32, -82, 20, -116]); oval(b, -17, -3, 12, 4, c); oval(b, 17, -3, 12, 4, c);
  soft(b, c, [-35, -160], [-27, -172, -12, -172, -6, -177], [-2, -179, 2, -179, 6, -177], [12, -172, 27, -172, 35, -160], [31, -140, 25, -128, 22, -110], [6, -106, -8, -106, -22, -110], [-25, -128, -31, -140, -35, -160]); oval(b, 0, -191, 11.5, 15, c); oval(b, 0, -212, 8, 8, c); b.taper([[-10, -196], [-15, -180], [-20, -162]], [7, 8, 4], c); b.taper([[10, -196], [15, -180], [20, -162]], [7, 8, 4], c);
};
/** Bhagiratha, the king who lives like a hermit for her sake. Once he looks for her, a hand over his eyes; once he joins his hands. */
const bhagiratha = (prays: boolean) => (b: Brush): void => {
  const skin = '#5a2c28', rim = '#ffe0a0';
  figure(b, skin, rim, (c) => {
    stand(b, c);
    if (prays) { for (const s of [-1, 1]) b.taper([[s * 30, -160], [s * 43, -130], [s * 3, -136]], [13, 10, 6], c); b.taper([[0, -128], [0, -142], [1, -156]], [9, 8, 4], c); }
    else { b.taper([[-30, -160], [-52, -172], [-13, -199]], [13, 10, 5], c); b.taper([[30, -160], [62, -152], [98, -160]], [13, 10, 5], c); for (const k of [-3, 1, 5]) b.line([[97, -160], [110, -162 + k]], c, 2.6); }
  }, 1.6, -1.1);
  soft(b, '#241218', [-12, -196], [-16, -212, 16, -212, 12, -196], [6, -202, -6, -202, -12, -196]); oval(b, 0, -213, 8, 8, '#241218'); for (const s of [-1, 1]) b.taper([[s * 11, -198], [s * 15, -182], [s * 21, -164]], [5, 7, 4], '#241218');
  cloth(b, '#e8c48a', '#8a5c3c', '#fff2cc'); curve(b, '#a8442e', 5, 1, [-22, -117], [0, -110], [22, -117]); b.taper([[-30, -162], [0, -138], [22, -116]], [6, 9, 6], '#a8442e'); curve(b, GOLD, 1.4, 0.9, [-28, -166], [3, -143], [24, -121]);
  for (const k of [10, 17]) curve(b, '#c8803a', 2.4, 0.9, [-k, -168], [0, -165 + k], [k, -168]); if (prays) { for (const s of [-1, 1]) b.line([[s * 33, -150], [s * 44, -146]], GOLD, 3); for (const s of [-1, 1]) curve(b, rim, 1.3, 0.8, [s * 3, -125], [s * 5, -138], [s * 1, -157]); for (const s of [-1, 1]) curve(b, rim, 1.2, 0.7, [s * 40, -124], [s * 22, -129], [s * 5, -133]); b.line([[0, -127], [0, -155]], '#2a1214', 1.2); } curve(b, GOLD, 2.4, 1, [-11, -200], [0, -198], [11, -200]); oval(b, 0, -199, 2.4, 2.4, '#fff6d0');
  for (const s of [-1, 1]) { curve(b, '#fff0d0', 1.3, 0.85, [s * 7.4, -190], [s * 4.8, -191.6], [s * 2.2, -190]); oval(b, s * 4.8, -190, 1.3, 1.3, '#1e0e14'); curve(b, '#1e0e14', 1.3, 0.9, [s * 8, prays ? -193.4 : -195.6], [s * 5, -196.4], [s * 2, -195.6]); } curve(b, '#2a1214', 1.3, 0.9, [-3, -180], [0, prays ? -180.8 : -179], [3, -180]);
};
/** The other sage, who walks his own way to the east, seen from the side. */
function padma(b: Brush): void {
  const skin = '#6a3a2c', rim = '#fff0c0';
  curve(b, rim, 5, 0.8, [44, 2], [47, -110], [43, -226]); curve(b, '#6a442c', 3.6, 1, [44, 2], [47, -110], [43, -226]);
  figure(b, skin, rim, (c) => {
    b.taper([[-4, -112], [-18, -58], [-42, -8]], [25, 17, 9], c); oval(b, -35, -4, 13, 4, c, 0.35); b.taper([[4, -112], [20, -62], [26, -6]], [25, 17, 9], c); oval(b, 33, -3, 13, 4, c);
    soft(b, c, [-18, -108], [-26, -140, -20, -166, -2, -174], [14, -174, 24, -158, 20, -134], [18, -122, 18, -114, 18, -106], [6, -102, -8, -102, -18, -108]); oval(b, 7, -189, 11.5, 14.5, c); soft(b, c, [16, -194], [19, -190, 23, -186, 22, -184], [20, -182, 18, -182, 15, -181], [14, -186, 14, -190, 16, -194]); oval(b, 0, -210, 9, 8, c); soft(b, c, [-3, -200], [-14, -182, -16, -164, -18, -146], [-6, -152, -2, -166, 2, -178], [2, -186, 0, -196, -3, -200]);
    b.taper([[10, -160], [30, -138], [45, -150]], [12, 10, 6], c);
  }, -1.6, -1.1);
  b.shape(through([[-20, -116], [0, -110], [20, -114], [30, -66], [30, -28], [2, -46], [-34, -18], [-30, -66], [-20, -116]], 8), '#f0e8d8'); for (let i = -3; i <= 3; i++) curve(b, i % 2 ? '#8c7a88' : '#ffffff', 1.3, 0.7, [i * 5.6, -112], [i * 7, -74], [i * 9 - 2, -36]); b.taper([[-14, -166], [6, -138], [14, -114]], [10, 13, 8], '#f0e8d8'); curve(b, '#d8688a', 2, 0.9, [-16, -162], [3, -134], [10, -112]);
  soft(b, '#f4ece0', [3, -184], [6, -168, 14, -152, 20, -140], [26, -152, 24, -170, 18, -181], [12, -177, 8, -179, 3, -184]); oval(b, 13, -192, 1.5, 1.5, '#1e0e14');
  soft(b, '#e4d8d0', [-3, -199], [-2, -208, 14, -209, 17, -198], [8, -202, 2, -196, -1, -184], [-4, -170, -10, -156, -19, -147], [-17, -166, -14, -184, -3, -199]); oval(b, 0, -210, 8.4, 7.4, '#e4d8d0'); curve(b, '#a8988c', 1, 0.7, [-4, -194], [-9, -174], [-16, -152]);
  // A lotus in the other hand, after which he has his name.
  b.taper([[-10, -158], [-24, -130], [-14, -112]], [11, 9, 6], skin); curve(b, '#4a8a5a', 2.4, 1, [-14, -112], [-26, -140], [-32, -168]); for (const k of [-2, -1, 0, 1, 2]) soft(b, k % 2 ? '#f0a0b8' : '#d8688a', [-32, -166], [-32 + k * 9 - 6, -176, -32 + k * 9 - 4, -188, -32 + k * 8, -194 + Math.abs(k) * 5], [-32 + k * 9 + 5, -186, -32 + k * 5 + 4, -174, -32, -166]);
}

/** One bay of the barrage: pier, gate, and the water that shoots out below it. */
function sluice(b: Brush): void {
  const con = b.grad(-60, 0, 60, 0, [[0, '#e0d4c8'], [0.5, '#a89c9c'], [1, '#6a6470']]);
  b.shape([[-46, -146], [46, -146], [46, 0], [-46, 0]], '#2c3440'); b.shape([[-46, -112], [46, -112], [46, -26], [-46, -26]], b.grad(0, -112, 0, -26, [[0, '#b86a44'], [1, '#70382e']])); for (const y of [-98, -76, -54, -34]) { b.line([[-46, y], [46, y]], '#4a2424', 4, 0.8); b.line([[-46, y - 3], [46, y - 3]], '#f8b080', 1.5, 0.7); } for (const x of [-24, 0, 24]) b.line([[x, -112], [x, -26]], '#4a2424', 2.4, 0.6); for (const x of [-34, 34]) b.line([[x, -146], [x, -112]], '#e0d4c8', 2, 0.9);
  // The gate stands a little open, and the water is drawn in below it.
  b.shape([[-46, -27], [46, -27], [46, 2], [-46, 2]], b.grad(0, -27, 0, 2, [[0, '#101c26'], [0.5, '#2c5a60'], [1, '#8ab4ac']])); for (let i = 0; i < 15; i++) curve(b, i % 3 ? '#d4ece0' : '#16303a', 1.5, 0.65, [-44 + i * 6.3, 2], [-40 + i * 5.7, -10], [-34 + i * 4.9, -25]);
  for (const x of [-53, 53]) { b.shape([[x - 8, 8], [x - 8, -168], [x + 8, -168], [x + 8, 8]], con); b.line([[x - 7, 6], [x - 7, -167]], '#fff6e8', 1.5, 0.8); }
  b.shape([[-62, -150], [-62, -172], [62, -172], [62, -150]], '#c8bcb4'); b.line([[-62, -172], [62, -172]], '#fff6e6', 2.6); b.line([[-62, -151], [62, -151]], '#5a5260', 2.4); b.line([[-62, -184], [62, -184]], '#8a8088', 1.6); for (let x = -56; x <= 56; x += 14) b.line([[x, -172], [x, -185]], '#8a8088', 1.4);
}

/** A house of Bengal: clay walls, and a roof of straw bent like a bow. */
function bangla(b: Brush): void {
  const r = dice(803);
  b.shape([[-112, 4], [-106, -10], [106, -10], [112, 4]], '#a8744c'); b.line([[-106, -10], [106, -10]], '#f8d09c', 2); b.shape([[-90, -10], [-88, -72], [88, -72], [90, -10]], b.grad(-90, 0, 90, 0, [[0, '#f0c08c'], [0.5, '#c88a60'], [1, '#8a5848']])); b.shape([[-16, -10], [-15, -58], [15, -58], [16, -10]], '#3a2028'); b.glow(0, -30, 42, '#ffb858', 0.85);
  for (const x of [-52, 52]) { b.shape([[x - 11, -32], [x - 11, -54], [x + 11, -54], [x + 11, -32]], '#3a2028'); b.glow(x, -42, 17, '#ffb858', 0.7); } for (const x of [-98, -32, 32, 98]) b.line([[x, -8], [x, -76]], '#6a4430', 4);
  for (let i = 0; i < 9; i++) { const x = -80 + i * 20; if (Math.abs(x) > 18) curve(b, '#fff4e0', 1.5, 0.8, [x - 6, -18], [x, -24], [x + 6, -18]); }
  soft(b, b.grad(0, -150, 0, -60, [[0, '#f0c878'], [0.6, '#b0803e'], [1, '#5e402c']]), [-132, -54], [-112, -100, -62, -142, 0, -146], [62, -142, 112, -100, 132, -54], [70, -84, -70, -84, -132, -54]);
  for (let i = 0; i < 90; i++) { const u = r.in(-1, 1), t = r.in(0.05, 0.9), x = u * (30 + t * 94), y = -142 + t * 74 + Math.abs(u) ** 1.7 * 22 * t; b.line([[x, y], [x + u * 8, y + r.in(7, 15)]], i % 3 ? '#70502c' : '#ffe49c', 1.1, 0.5); } curve(b, '#ffecb4', 3, 0.9, [-128, -60], [-84, -118], [0, -146], [84, -118], [128, -60]);
}
/** Trees of Bengal, four on one plate: palmyra, coconut, banana, bamboo. */
export const PALMS = 4;
function palmTrees(b: Brush): void {
  const r = dice(804), f = 250, leafed = (x: number, y: number, n: number, long: number, droop: number, c: readonly string[]) => { for (let i = 0; i < n; i++) { const a = (i / n) * 6.28 + r.in(-0.1, 0.1), u = Math.cos(a) * long, v = Math.sin(a) * long * 0.62, q: P[] = [[x, y], [x + u * 0.55, y + v * 0.6 - 10], [x + u, y + v + droop]]; b.taper(q, [4, 3, 1], c[i % c.length]!); for (let k = 1; k < 10; k++) { const t = k / 10, px = x + u * t, py = y + v * t - 20 * t * (1 - t) + droop * t * t; for (const s of [-1, 1]) b.line([[px, py], [px + u * 0.1 + s * v * 0.14, py + 15 * (1 - t * 0.4)]], c[(i + k) % c.length]!, 1.7, 0.95); } } };
  const green = ['#2c5a40', '#3c7448', '#88b054', '#5c9450'] as const;
  // Palmyra: a straight trunk, and a round head of fans.
  b.taper([[126, f], [130, 150], [128, 66]], [15, 10, 8], '#5a4038'); b.taper([[124, f], [127, 150], [126, 66]], [3, 2, 2], '#e8b888'); for (let i = 0; i < 15; i++) { const a = (i / 15) * 6.28, x = 128 + Math.cos(a) * 30, y = 52 + Math.sin(a) * 25; for (let k = -5; k <= 5; k++) b.line([[x, y], [x + Math.cos(a + k * 0.2) * 24, y + Math.sin(a + k * 0.2) * 22]], green[(i + k + 8) % 4]!, 2, 0.95); b.line([[128, 58], [x, y]], '#3c5a38', 2.4); } for (const [x, y] of [[120, 66], [131, 70], [139, 64]] as const) oval(b, x, y, 6, 6, '#4a2a34');
  // Coconut: a trunk that leans, and long feathers.
  b.taper([[380, f], [362, 150], [392, 62]], [13, 8, 6], '#6a4c3c'); b.taper([[377, f], [359, 150], [390, 62]], [3, 2, 2], '#f0c494'); leafed(392, 58, 13, 78, 24, green); for (const [x, y] of [[386, 68], [396, 71], [403, 65]] as const) oval(b, x, y, 6, 7, '#a88a3c');
  // Banana.
  for (const [x, k] of [[612, 0.9], [668, 0.8], [640, 1.15]] as const) { b.taper([[x, f], [x + 2, f - 60 * k], [x, f - 108 * k]], [12 * k, 10 * k, 6 * k], '#8a9a54'); for (let i = 0; i < 8; i++) { const a = -2.9 + i * 0.38, l = (74 + r.in(-8, 8)) * k, q: P[] = [[x, f - 100 * k], [x + Math.cos(a) * l * 0.6, f - 100 * k + Math.sin(a) * l * 1.1], [x + Math.cos(a) * l * 1.15, f - 100 * k + Math.sin(a) * l * 0.7]]; b.taper(q, [5 * k, 24 * k, 2], i % 3 ? '#4c8a4c' : '#a8c860'); curve(b, '#e8f0a0', 1.3, 0.8, ...q); } }
  // Bamboo.
  for (let i = 0; i < 15; i++) { const x = 896 + (i - 7) * 7, l = (i - 7) * 9 + r.in(-8, 8), h = r.in(170, 232); b.line(through([[x, f], [x + l * 0.3, f - h * 0.6], [x + l * 1.3, f - h]], 8), i % 3 ? '#4c7848' : '#a8b45c', 3.2); for (let k = 0; k < 16; k++) { const t = r.in(0.35, 1), u = x + l * 1.3 * t * t, v = f - h * t; b.taper([[u, v], [u + r.in(-9, 9), v + 6], [u + r.in(-17, 17), v + r.in(12, 22)]], [1, 4, 1], green[k % 4]!); } }
}
/** A boat of Bengal: high at the stern, with a hood of matting, and the boatman at his long oar. */
function nouka(b: Brush): void {
  const rim = '#ffe0a8';
  curve(b, '#6a4430', 4, 1, [96, -74], [132, -20], [150, 30]); person(b, 92, -24, 84, 'man', '#2c1a28', { arms: 'offer', top: 'turban', rim }); b.shape([[82, -62], [102, -62], [104, -36], [80, -36]], '#f0e4d0');
  soft(b, '#b8884c', [-62, -10], [-64, -58, -40, -72, -4, -72], [34, -72, 56, -58, 54, -12], [20, -6, -30, -4, -62, -10]); for (let i = -4; i <= 4; i++) curve(b, i % 2 ? '#6e4a2c' : '#ffe0a0', 1.6, 0.7, [-4 + i * 12.6, -10], [-4 + i * 13, -46], [-4 + i * 8, -69]); for (const y of [-26, -46, -60]) curve(b, '#6e4a2c', 1.4, 0.6, [-58 - y * -0.1, y + 5], [-4, y], [50 + y * 0.12, y + 5]); soft(b, '#2c1a24', [-62, -10], [-64, -50, -50, -66, -40, -68], [-44, -50, -46, -24, -44, -6], [-50, -6, -58, -8, -62, -10]); b.glow(-52, -26, 20, '#ffc060', 1);
  soft(b, b.grad(0, -30, 0, 26, [[0, '#8a5638'], [1, '#2e1a24']]), [-146, -34], [-110, -6, -60, 0, -10, -2], [50, -4, 96, -18, 128, -62], [122, -14, 92, 20, 40, 25], [-20, 28, -110, 22, -146, -34]); curve(b, '#ffdca0', 2.6, 0.95, [-146, -34], [-96, -6], [-10, -2], [70, -12], [128, -62]); for (const k of [8, 16]) curve(b, '#1e1018', 1.3, 0.7, [-130 + k, -22 + k], [-20, 2 + k], [60, -4 + k], [116 - k, -36 + k]); oval(b, 116, -42, 3, 4, '#fff0c8');
  person(b, -100, -16, 52, 'sit', '#3a2030', { rim, top: 'turban' })
}

export const PARTING = {
  rock: { box: () => [-262, -416, 524, 436], paint: rock },
  blocks: { box: () => [-496, -470, 992, 500], paint: blocks },
  carving: { box: () => [-330, -330, 660, 660], paint: carving },
  bearers: { box: () => [0, 0, 768, 256], paint: bearers },
  bhagiLooks: { box: () => [-62, -226, 178, 234], paint: bhagiratha(false) },
  bhagiPrays: { box: () => [-54, -226, 108, 234], paint: bhagiratha(true) },
  padma: { box: () => [-62, -232, 118, 240], paint: padma },
  sluice: { box: () => [-62, -192, 124, 204], paint: sluice },
  bangla: { box: () => [-136, -152, 272, 160], paint: bangla },
  palmTrees: { box: () => [0, 0, 1024, 256], paint: palmTrees },
  nouka: { box: () => [-152, -112, 308, 146], paint: nouka },
} as const satisfies Record<string, Plate>;
export const PARTING_EVEN = { bearers: 1, palmTrees: 1 } as const;
export const PARTING_LARGER = { rock: 1.5, bhagiLooks: 1.6, bhagiPrays: 1.8, padma: 1.6, sluice: 1.2, nouka: 1.3 } as const;
