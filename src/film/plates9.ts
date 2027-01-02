import { dice, person, through, type Brush, type P } from './brush.ts';
import { crown, curve, oval, soft } from './plates3.ts';
import type { Plate } from './plates.ts';

/** The still drawings of Durga Puja: the two sisters and their home, the king and the merchant, the image from straw to paint, and those who bring her and see her off. */
const GOLD = '#ffd684', INK = '#2a1018';

export type Arms = readonly [readonly P[], readonly P[]];
const both = (...p: P[]): Arms => [p.map(([x, y]): P => [-x, y]), p];
const ARMS = {
  down: both([30, -160], [41, -128], [35, -98]), pray: both([30, -160], [42, -130], [3, -138]), open: both([30, -160], [58, -138], [86, -158]), up: both([28, -162], [50, -194], [38, -236]), hold: both([30, -160], [44, -126], [12, -114]),
  ask: [[[-30, -160], [-42, -128], [-10, -138]], [[30, -160], [58, -144], [90, -166]]], wave: [[[-30, -160], [-41, -128], [-35, -98]], [[30, -162], [56, -186], [66, -226]]], cheek: [[[-30, -160], [-46, -140], [-16, -174]], [[30, -160], [41, -126], [0, -116]]],
} as const satisfies Record<string, Arms>;
export interface Look { skin: string; cloth: string; dark: string; light: string; rim?: string; sari?: boolean; arms: keyof typeof ARMS | Arms; hair?: 'bun' | 'long' | 'knot' | 'crown' | 'short' | 'turban' | 'veil' | 'locks'; hairy?: string; beard?: string; shawl?: string; gold?: boolean; low?: boolean; bare?: boolean; /** How the body leans, the head bows, and the face turns away from the visitor; all about -0.3 to 0.3, the last -1 to 1. */ lean?: number; bow?: number; turn?: number; /** The eyes look down. */ down?: boolean }

/** Somebody who stands and looks at the visitor, feet at 0,0, about 210 units tall. */
export const who = (o: Look) => (b: Brush): void => {
  const { g } = b, rim = o.rim ?? '#ffe6b4', hair = o.hairy ?? '#1e0e16', arms = typeof o.arms === 'string' ? ARMS[o.arms] : o.arms;
  const limbs = (c: string) => { for (const a of arms) { b.taper(a, [13, 10, 6], c); oval(b, a[2]![0], a[2]![1], 4.4, 4.8, c); } };
  const skirt = (c: string | CanvasGradient) => { if (o.sari) soft(b, c, [-19, -118], [-34, -92, -33, -50, -40, 0], [-20, 6, 20, 6, 40, 0], [33, -50, 34, -92, 19, -118]); else soft(b, c, [-20, -116], [-33, -76, -34, -44, -30, -16], [-20, -6, -6, -12, 0, -28], [6, -12, 20, -6, 30, -16], [34, -44, 33, -76, 20, -116]); };
  const trunk = (c: string) => { const w = o.sari ? 30 : 35; soft(b, c, [-w, -160], [-26, -172, -12, -172, -6, -177], [-2, -179, 2, -179, 6, -177], [12, -172, 26, -172, w, -160], [w - 5, -140, 22, -130, 20, -112], [6, -108, -6, -108, -20, -112], [-22, -130, 5 - w, -140, -w, -160]); };
  const back = (c: string) => { if (o.hair === 'long' || o.hair === 'locks') soft(b, c, [-13, -200], [-30, -180, -28, -140, -24, -118], [-8, -124, 8, -124, 24, -118], [28, -140, 30, -180, 13, -200]); if (o.hair === 'bun') oval(b, 0, -210, 9, 8, c); if (o.hair === 'knot' || o.hair === 'locks') { oval(b, 0, -213, 9, 10, c); } if (o.hair === 'veil') soft(b, c, [-16, -196], [-20, -224, 20, -224, 16, -196], [26, -176, 30, -160, 31, -140], [10, -150, -10, -150, -31, -140], [-30, -160, -26, -176, -16, -196]); };
  const all = (c: string) => { back(c); if (!o.sari) { oval(b, -15, -3, 12, 4, c); oval(b, 15, -3, 12, 4, c); b.taper([[-14, -40], [-15, -6]], [13, 9], c); b.taper([[14, -40], [15, -6]], [13, 9], c); } skirt(c); trunk(c); limbs(c); oval(b, 0, -191, 12.5, 16, c); };
  if (o.lean) { g.save(); g.transform(1, 0, -o.lean, 1, 0, 0); }
  for (const s of [1, -0.6]) { g.save(); g.translate(1.7 * s, -1.2 * Math.abs(s)); g.globalAlpha = s > 0 ? 1 : 0.55; all(rim); g.restore(); }
  back(hair); if (o.hair === 'veil') back(o.cloth);
  if (!o.sari) for (const s of [-1, 1]) { oval(b, s * 15, -3, 12, 4, o.skin); b.taper([[s * 14, -40], [s * 15, -6]], [13, 9], o.skin); }
  trunk(o.sari ? o.dark : o.skin); skirt(b.grad(-34, 0, 34, 0, [[0, o.cloth], [0.55, o.cloth], [1, o.dark]]));
  for (let i = -3; i <= 3; i++) curve(b, i % 2 ? o.dark : o.light, 1.3, 0.6, [i * 5, -114], [i * 8.4, -64], [i * (o.sari ? 11 : 8), o.sari ? -3 : -22]);
  if (o.sari) { curve(b, o.light, 4.4, 1, [-39, -3], [0, 3], [39, -3]); b.taper([[24, -168], [4, -142], [-19, -116]], [13, 24, 14], o.cloth); curve(b, o.light, 2.6, 1, [17, -170], [-5, -146], [-22, -124]); curve(b, o.light, 1.4, 0.8, [30, -160], [13, -136], [-8, -112]); }
  curve(b, o.light, 3, 1, [-20, -114], [0, -108], [20, -114]);
  if (o.shawl) { b.taper([[-30, -164], [0, -138], [22, -114]], [8, 12, 8], o.shawl); b.taper([[22, -116], [32, -92], [28, -56]], [8, 13, 6], o.shawl); }
  limbs(o.skin); for (const s of [-1, 1]) { const a = arms[s < 0 ? 0 : 1]; if (o.gold) { b.line([[a[2]![0] - 4, a[2]![1] + 6], [a[2]![0] + 5, a[2]![1] + 8]], GOLD, 2.4); b.line([[a[1]![0] - 6, a[1]![1] - 7], [a[1]![0] + 5, a[1]![1] - 9]], GOLD, 2); } }
  if (o.bow) { g.save(); g.translate(0, -176); g.rotate(o.bow); g.translate(0, 176); }
  oval(b, 0, -191, 12.5, 16, o.skin); b.glow(-4, -196, 15, '#ffc890', 0.2);
  // Hair, parted over the brow.
  if (o.hair !== 'crown' && o.hair !== 'turban') soft(b, o.hair === 'veil' ? hair : hair, [-13, -190], [-15, -214, 15, -214, 13, -190], [9, -201, 4, -202, 0, -204], [-4, -202, -9, -201, -13, -190]);
  if (o.hair === 'veil') curve(b, o.light, 3, 1, [-16, -176], [-15, -203], [0, -212], [15, -203], [16, -176]);
  if (o.hair === 'crown') crown(b, 0, -197, 13, 30, '#e8b04e', '#8a4a20'); if (o.hair === 'turban') { soft(b, o.light, [-15, -198], [-20, -222, 20, -222, 15, -198], [6, -204, -6, -204, -15, -198]); for (const k of [-1, 0, 1]) curve(b, o.dark, 1.3, 0.7, [-14 + k * 2, -200], [k * 7, -212], [13 + k * 2, -204]); }
  if (o.beard) { soft(b, o.beard, [-12, -188], [-12, -168, -6, -150, 0, -138], [6, -150, 12, -168, 12, -188], [7, -178, -7, -178, -12, -188]); }
  const ink = o.beard ? '#f6e6d0' : INK;
  if (o.turn) { g.save(); g.translate(o.turn * 3.6, 0); g.scale(1 - Math.abs(o.turn) * 0.16, 1); }
  for (const s of [-1, 1]) { if (o.down) { curve(b, '#1a0a10', 1.5, 0.95, [s * 1.8, -189.6], [s * 5.8, -187.4], [s * 10.6, -190]); curve(b, '#1a0a10', 0.7, 0.5, [s * 2, -191.4], [s * 6, -191.6], [s * 10, -191.6]); } else { soft(b, '#fff6e6', [s * 2, -189.5], [s * 4, -193, s * 8, -193, s * 10, -190.5], [s * 7, o.low ? -189 : -187.4, s * 4, o.low ? -188.6 : -187.4, s * 2, -189.5]); oval(b, s * 5.8, o.low ? -189.4 : -190.2, 1.6, 1.7, '#1a0a10'); curve(b, '#1a0a10', 1.2, 0.95, [s * 1.6, -189.6], [s * 5.6, -192.9], [s * 11, -190.8]); } curve(b, '#1a0a10', 1.1, 0.9, [s * 2.4, -195], [s * 6.4, -197], [s * 10.6, -195.4]); if (o.gold) oval(b, s * 13, -183, 2, 3, GOLD); }
  curve(b, ink, 0.9, 0.6, [0.6, -190], [1.6, -185], [-0.8, -183.8]); curve(b, o.sari ? '#c8283c' : '#5a1a1c', 1.6, 0.95, [-3.6, -179.6], [0, -178.6], [3.6, -179.6]);
  if (o.sari) { oval(b, 0, -197, 1.7, 1.8, '#e02a2a'); } if (o.turn) g.restore(); if (o.bow) g.restore(); if (o.gold) for (const k of [9, 14]) curve(b, GOLD, 1.5, 0.95, [-k, -169], [0, -168 + k], [k, -169]);
  if (o.lean) g.restore();
};

/** What the image is made of at each step: the same shapes in straw, in clay, in paint. */
type Step = 'straw' | 'clay' | 'paint';
const MATTER: Record<Step, (c: string) => string> = { straw: () => '#e0b45c', clay: () => '#a89c90', paint: (c) => c };
/** Durga as Bengal makes her: ten arms, the lion, the demon who comes out of the buffalo, her four children, and one arch over all. `alone`: only she, as the old story sees her. `children`: only they. Her eyes are a drawing of their own. */
const image = (step: Step, alone = false, children = false) => (b: Brush): void => {
  const { g } = b, c = MATTER[step], painted = step === 'paint', straw = step === 'straw', r = dice(921), edge = painted ? '#ffe9b0' : straw ? '#8a5c24' : '#d8cec0', dark = straw ? '#7a4e20' : '#5c5048';
  const skin = c('#f2b64a'), red = c('#c8202e');
  /** Lines over a shape: bundles of straw with their strings, or the smear of a thumb in the clay. */
  const grainy = (x: number, y: number, w: number, h: number, n: number): void => { if (painted) return; for (let i = 0; i < n; i++) { const u = x + r.in(-w, w), v = y + r.in(-h, h); b.line([[u, v], [u + r.in(-3, 3), v + r.in(6, 15)]], r.next() < 0.5 ? (straw ? '#fff0b0' : '#c8beb0') : dark, straw ? 1.1 : 1.6, 0.55); } if (straw) for (let k = -1; k <= 1; k++) curve(b, '#5c3818', 1.5, 0.9, [x - w, y + k * h * 0.6], [x, y + k * h * 0.6 + 3], [x + w, y + k * h * 0.6]); };
  const rod = (p: readonly P[], w: number, colour: string) => { b.line(through(p), '#5a2c14', w + 1.6, painted ? 0.8 : 0.35); b.line(through(p), colour, w); };
  if (!alone) {
    // The bamboo behind, or the painted arch that hides it.
    if (children) { /* They travel without an arch. */ } else if (!painted) { for (const x of [-196, -120, -40, 40, 120, 196]) b.line([[x, 0], [x * 0.96, -330 + Math.abs(x) * 0.6]], '#9a7a3c', 5); for (const y of [-60, -170, -270]) b.line([[-204, y], [204, y - 4]], '#b8944c', 5); curve(b, '#9a7a3c', 5, 1, [-206, -150], [-170, -310], [0, -404], [170, -310], [206, -150]); }
    else {
      const arch = (k: number, colour: string | CanvasGradient) => { soft(b, colour, [-206 * k, 0], [-214 * k, -180, -208 * k, -270, -160 * k, -330 * k], [-100 * k, -404 * k, 100 * k, -404 * k, 160 * k, -330 * k], [208 * k, -270, 214 * k, -180, 206 * k, 0]); };
      arch(1.06, '#fff8e4'); arch(1.03, '#c8202e'); arch(1, b.grad(0, -390, 0, 0, [[0, '#1f4a7c'], [0.55, '#2c6a8c'], [1, '#7c2030']])); arch(0.82, b.grad(0, -310, 0, 0, [[0, '#8a1c30'], [1, '#4a1024']]));
      for (let i = 0; i <= 26; i++) { const a = Math.PI * (1.02 - (i / 26) * 1.04), x = Math.cos(a) * 192, y = -196 - Math.sin(a) * 164; if (y > -60) continue; oval(b, x, y, 9, 11, i % 2 ? '#ffd684' : '#f4f0e4'); oval(b, x, y - 3, 3.4, 4, '#a84a20'); b.taper([[x, y], [x, y + 8]], [6, 8], i % 3 ? '#c8202e' : '#2c7a54'); }
      for (let i = 0; i <= 44; i++) { const a = Math.PI * (1.06 - (i / 44) * 1.12), x = Math.cos(a) * 218, y = -186 - Math.sin(a) * 196; b.shape([[x - 5, y + 5], [x + Math.cos(a) * 16, y - Math.sin(a) * 16], [x + 5, y + 5]], i % 2 ? '#ffffff' : '#ffe0a0'); }
      b.glow(0, -230, 150, '#ffb850', 0.5);
    }
    // The children: Ganesha and Lakshmi on one side, Sarasvati and Karttika on the other.
    for (const [x, body, robe, kind] of [[-164, '#f08a5a', '#f4e8d0', 'ganesha'], [-106, '#f4c060', '#d8385c', 'lakshmi'], [106, '#fbf4ea', '#f4f0f8', 'sarasvati'], [164, '#eab070', '#2c6ab0', 'kartika']] as const) {
      const s = Math.sign(x), y = -18, k = 0.64; g.save(); g.translate(x, y); g.scale(k, k);
      const man = kind === 'ganesha' || kind === 'kartika';
      for (const [d, colour] of [[2, edge], [0, '']] as const) { g.save(); g.translate(-d, -d * 0.7); const f = (q: string) => colour || c(q); soft(b, f(robe), [-20, -112], [-40, -70, -34, -30, -36, 0], [-16, 5, 16, 5, 36, 0], [34, -30, 40, -70, 20, -112]); soft(b, f(man ? body : robe), [-32, -158], [-20, -172, 20, -172, 32, -158], [28, -134, kind === 'ganesha' ? 34 : 20, -124, 20, -108], [6, -104, -6, -104, -20, -108], [kind === 'ganesha' ? -34 : -20, -124, -28, -134, -32, -158]); for (const q of [-1, 1]) { b.taper([[q * 28, -158], [q * 44, -130], [q * 20, -118]], [12, 9, 6], f(body)); b.taper([[q * 28, -158], [q * 52, -156], [q * 50, -188]], [11, 8, 5], f(body)); } oval(b, 0, -190, 15, 18, f(body)); if (kind === 'ganesha') { for (const q of [-1, 1]) oval(b, q * 21, -192, 13, 16, f('#e87a50')); b.taper([[0, -184], [4, -164], [-8, -146], [-16, -152]], [13, 10, 7, 4], f(body)); } g.restore(); }
      grainy(0, -140, 24, 22, 16); grainy(0, -55, 28, 40, 26);
      if (painted) { crown(b, 0, -198, 15, 42, '#ffe08c', '#a8401c'); for (const q of [-1, 1]) { curve(b, '#1a0a10', 1.9, 1, [q * 2, -190], [q * 6.5, -194], [q * 12, -191]); oval(b, q * 6.4, -190, 2, 2, '#1a0a10'); } if (kind !== 'ganesha') curve(b, '#c8202e', 2, 1, [-4, -179], [0, -178], [4, -179]); curve(b, GOLD, 3, 1, [-35, -2], [0, 4], [35, -2]); for (const q of [10, 17]) curve(b, GOLD, 2, 1, [-q, -168], [0, -164 + q], [q, -168]); for (let i = -2; i <= 2; i++) curve(b, i % 2 ? '#fff4d8' : '#a8304c', 1.3, 0.6, [i * 6, -106], [i * 10, -56], [i * 12, -6]);
        if (kind === 'sarasvati') { rod([[-34, -98], [6, -134], [44, -176]], 4, '#8a4a20'); oval(b, -34, -96, 12, 12, '#c87830'); } if (kind === 'lakshmi') { for (let i = -2; i <= 2; i++) soft(b, i % 2 ? '#ffc0d0' : '#f07090', [-50, -186], [-50 + i * 8 - 5, -200, -50 + i * 8, -208, -50 + i * 7, -212], [-50 + i * 8 + 5, -204, -46, -196, -50, -186]); } if (kind === 'kartika') curve(b, '#ffe0a0', 3.4, 1, [s * 48, -210], [s * 66, -160], [s * 46, -108]); }
      // Each has an animal: a mouse, an owl, a swan, a peacock.
      oval(b, s * 44, -12, 14, 11, c(kind === 'ganesha' ? '#8a7068' : kind === 'lakshmi' ? '#f0e0c0' : kind === 'sarasvati' ? '#ffffff' : '#2c8a9a')); oval(b, s * 52, -26, 7, 7, c(kind === 'ganesha' ? '#8a7068' : kind === 'lakshmi' ? '#f0e0c0' : kind === 'sarasvati' ? '#ffffff' : '#2c8a9a')); if (painted) oval(b, s * 54, -27, 1.5, 1.5, '#1a0a10');
      g.restore();
    }
    if (children) return;
    b.shape([[-214, 0], [-206, -18], [206, -18], [214, 0]], c('#a83a28')); b.line([[-208, -18], [208, -18]], edge, 3, 0.9);
  }
  g.save(); if (!alone) g.translate(0, -14);
  // The buffalo has fallen on his side, and the demon comes half out of him; the spear throws him back.
  const buff = c('#2c2028'), green = c('#2c5c40'), ink = c('#140c10'); soft(b, edge, [22, 2], [18, -28, 44, -44, 78, -38], [112, -34, 126, -14, 122, 2], [90, 8, 50, 8, 22, 2]); soft(b, buff, [25, 2], [22, -26, 46, -41, 78, -35], [110, -31, 123, -12, 119, 2], [90, 7, 50, 7, 25, 2]); soft(b, buff, [100, -22], [116, -34, 134, -26, 146, -8], [144, 2, 128, 4, 112, 0], [104, -6, 100, -14, 100, -22]); for (const q of [0, 1]) b.taper([[108 + q * 10, -26], [112 + q * 20, -46], [132 + q * 16, -56], [146 + q * 12, -46]], [6, 5, 4, 1], c('#d8c4a4')); if (painted) { curve(b, '#a87c5c', 1.5, 0.9, [122, -18], [128, -16], [133, -17]); curve(b, '#5c4450', 2, 0.8, [40, -24], [66, -32], [96, -26]); }
  for (const [d, colour] of [[1.8, edge], [0, green]] as const) { g.save(); g.translate(d, -d); b.taper([[58, -18], [64, -46], [82, -72]], [25, 22, 32], colour); b.taper([[70, -80], [52, -66], [60, -42]], [13, 10, 6], colour); b.taper([[92, -80], [114, -78], [126, -100]], [13, 10, 6], colour); oval(b, 97, -98, 11, 14, colour); b.taper([[86, -82], [94, -92]], [11, 9], colour); b.taper([[90, -101], [85, -103]], [6, 1.5], colour); g.restore(); } grainy(72, -52, 12, 22, 14); rod([[126, -98], [140, -124], [136, -152]], 4, c('#d8dce4'));
  if (painted) { for (let i = 0; i < 9; i++) curve(b, ink, 4, 1, [100, -112 + i], [114, -112 + i * 3], [124 + i, -92 + i * 4]); curve(b, ink, 1.8, 1, [87, -104], [91, -106], [95, -104]); curve(b, ink, 2.2, 1, [87, -95], [91, -96], [95, -93]); for (const [x, y] of [[74, -66], [84, -62]] as const) curve(b, '#58885c', 2.4, 0.7, [x - 6, y - 5], [x, y], [x + 7, y - 4]); b.shape(through([[46, -34], [58, -30], [74, -34], [78, -14], [44, -12]], 4), '#b87c30'); for (let i = 0; i < 4; i++) curve(b, '#5c3418', 1.3, 0.8, [50 + i * 7, -31], [51 + i * 7, -22], [49 + i * 7, -13]); }
  // The lion has his arm between its teeth.
  const lion = c('#c48c40'), shade = c('#7c4c24'), pale = c('#e4bc78'); for (const [d, colour] of [[2, edge], [0, lion]] as const) { g.save(); g.translate(-d, -d); soft(b, colour, [-118, -44], [-112, -70, -72, -76, -40, -70], [-16, -74, 8, -70, 16, -52], [14, -30, -14, -24, -36, -30], [-64, -34, -84, -28, -104, -22], [-116, -26, -120, -34, -118, -44]); for (const [q, w] of [[[[-102, -42], [-116, -22], [-104, -10], [-112, -1], [-122, 0]], [26, 15, 10, 8, 4]], [[[-90, -38], [-94, -20], [-82, -10], [-86, -1], [-96, 0]], [22, 13, 9, 8, 4]], [[[-10, -44], [-8, -22], [-10, -2], [2, 0]], [20, 12, 9, 6]], [[[6, -48], [26, -34], [36, -18], [48, -16]], [18, 12, 9, 6]]] as const) b.taper(q as unknown as P[], [...w], colour); b.taper([[-114, -48], [-142, -50], [-146, -82], [-130, -100]], [7, 5, 4, 3], colour); g.restore(); } oval(b, -128, -103, 7, 9, shade);
  if (painted) { soft(b, shade, [-112, -38], [-84, -32, -50, -36, -20, -34], [-50, -26, -90, -22, -112, -38]); curve(b, pale, 5, 0.7, [-104, -62], [-70, -70], [-34, -64]); curve(b, shade, 2, 0.7, [-96, -54], [-88, -40], [-94, -28]); }
  for (const [n, far, q] of [[22, 31, shade], [18, 25, c('#a8642c')], [14, 19, shade]] as const) for (let i = 0; i < n; i++) { const a = 0.9 + (i / n) * 4.5; b.taper([[12 + Math.cos(a) * 9, -66 + Math.sin(a) * 9], [12 + Math.cos(a) * far * 0.7, -66 + Math.sin(a) * far * 0.7], [8 + Math.cos(a + 0.22) * far, -64 + Math.sin(a + 0.22) * far]], [12, 9, 0.8], q); }
  soft(b, lion, [6, -76], [18, -84, 30, -76, 36, -70], [48, -68, 50, -60, 46, -57], [34, -56, 28, -58, 22, -56], [10, -56, 2, -66, 6, -76]); soft(b, lion, [18, -56], [28, -52, 36, -50, 42, -48], [36, -42, 22, -44, 18, -56]); if (painted) { soft(b, '#5c1418', [22, -57], [32, -58, 40, -57, 46, -56], [40, -51, 30, -52, 22, -57]); for (const x of [34, 42]) b.shape([[x - 1.6, -57.6], [x + 1.6, -57.6], [x, -52]], '#f4ecd8'); curve(b, ink, 1.8, 1, [20, -71], [25, -73], [30, -69]); oval(b, 46, -64, 2.6, 2.2, ink); curve(b, pale, 2, 0.8, [14, -78], [24, -78], [34, -70]); } grainy(-60, -50, 44, 12, 24);
  // Ten arms, five on a side, each with what a god gave her.
  const hand: [number, number][] = []; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const a = [-0.62, -0.18, 0.24, 0.66, 1.08][i]!, l = [84, 98, 104, 100, 92][i]!, x = s * (26 + Math.cos(a) * l), y = -236 - Math.sin(a) * l; hand.push([x, y]); }
  const weapons: readonly ((x: number, y: number, s: number) => void)[] = [
    (x, y, s) => { rod([[x - s * 4, y - 20], [x + s * 4, y + 14]], 3.4, c('#e8eef4')); }, (x, y) => { oval(b, x, y - 14, 8, 10, c('#fff6ea')); if (painted) curve(b, '#d08a70', 1.4, 0.9, [x - 4, y - 18], [x + 1, y - 13], [x + 4, y - 18]); }, (x, y) => { g.strokeStyle = c('#ffe08c'); g.lineWidth = 4; g.beginPath(); g.arc(x, y - 16, 12, 0, 7); g.stroke(); oval(b, x, y - 16, 3, 3, c('#ffe08c')); },
    (x, y, s) => { curve(b, c('#ffe08c'), 3.6, 1, [x - s * 2, y - 32], [x + s * 14, y], [x - s * 2, y + 30]); b.line([[x - s * 2, y - 32], [x - s * 2, y + 30]], '#fff4d8', 1, 0.9); }, (x, y, s) => { b.taper([[x, y + 4], [x + s * 6, y - 20], [x + s * 15, y - 46]], [5, 8, 2], c('#eef4fa')); }];
  for (const [d, colour] of [[1.8, edge], [0, skin]] as const) hand.forEach(([x, y], k) => { const s = x < 0 ? -1 : 1, i = k % 5, el: P = [x * 0.62 + s * 9, mix2(-238, y, 0.55) + (i < 2 ? 13 : 5)]; b.taper([[s * 22 + d, -238 - i * 2 - d], [el[0] + d, el[1] - d], [x + d, y - d]], [14, 10, 7], colour); });
  hand.forEach(([x, y], k) => { const s = x < 0 ? -1 : 1, i = k % 5; if (!straw && !(s > 0 && i === 0)) weapons[i]!(x, y, s); oval(b, x, y, 5.4, 5.4, skin); if (painted) b.line([[x * 0.94 - 4, y + (y > -236 ? -7 : 8)], [x * 0.94 + 4, y + (y > -236 ? -5 : 10)]], '#fff6ea', 3); });
  if (!straw) { rod([[108, -214], [92, -140], [80, -78]], 4, c('#7c4a24')); b.shape([[74, -82], [77, -58], [87, -79]], c('#d8dce8')); rod([[108, -214], [118, -246]], 4, c('#a86a34')); oval(b, 94, -187, 5.4, 5.4, skin); }
  // She stands with one foot on the lion and one on the demon.
  for (const [d, colour] of [[2, edge], [0, red]] as const) { g.save(); g.translate(-d, -d * 0.7); soft(b, colour, [-20, -196], [-42, -160, -46, -110, -52, -66], [-30, -56, -14, -60, 0, -78], [18, -64, 38, -72, 52, -84], [44, -124, 40, -160, 20, -196]); soft(b, colour, [-32, -248], [-20, -262, 20, -262, 32, -248], [28, -226, 20, -212, 20, -194], [6, -188, -6, -188, -20, -194], [-20, -212, -28, -226, -32, -248]); g.restore(); } for (const [x, y] of [[-34, -62], [40, -78]] as const) oval(b, x, y, 13, 6, skin); grainy(0, -220, 22, 20, 18); grainy(0, -130, 34, 44, 40);
  if (painted) { soft(b, '#5c0c20', [6, -194], [26, -150, 32, -110, 26, -74], [36, -72, 44, -78, 52, -84], [44, -124, 40, -160, 20, -196]); soft(b, '#e4505c', [-14, -192], [-30, -156, -34, -116, -40, -70], [-34, -64, -28, -64, -22, -66], [-18, -110, -16, -156, -14, -192]); for (let i = -4; i <= 4; i++) curve(b, i % 2 ? '#ffd684' : '#7c1020', 1.6, 0.75, [i * 4, -190], [i * 8, -138], [i * 10.5, -78]); curve(b, GOLD, 5, 1, [-52, -68], [-26, -60], [0, -80], [28, -70], [51, -84]); curve(b, GOLD, 5, 1, [-22, -195], [0, -188], [22, -195]); for (let i = -3; i <= 3; i++) oval(b, i * 6, -186 + Math.abs(i) * -0.8, 2.4, 4, '#fff8e8'); for (const q of [13, 20, 28]) curve(b, q === 20 ? '#fff8e8' : GOLD, 2.8, 1, [-q, -252], [0, -252 + q], [q, -252]); b.taper([[-30, -250], [-38, -200], [-24, -150]], [9, 11, 4], '#fff4e0'); b.taper([[30, -250], [38, -200], [24, -150]], [9, 11, 4], '#fff4e0'); }
  // Her long hair, her face with three eyes, and the crown of white pith.
  if (!straw) for (const s of [-1, 1]) soft(b, c('#180a12'), [s * 14, -300], [s * 40, -290, s * 46, -240, s * 40, -208], [s * 30, -226, s * 26, -244, s * 16, -262], [s * 10, -276, s * 10, -290, s * 14, -300]);
  oval(b, 0, -286, 24, 28, edge); oval(b, 0, -286, 22.5, 26.5, skin); b.taper([[-7, -262], [-7, -252]], [14, 16], skin); b.taper([[7, -262], [7, -252]], [14, 16], skin); grainy(0, -288, 17, 20, 14);
  if (painted) { b.glow(-7, -292, 26, '#fff0b0', 0.4); crown(b, 0, -302, 27, 70, '#fff8ea', '#e09a30'); for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) { const a = -0.4 + i * 0.34; b.shape([[s * 24, -304], [s * (24 + Math.cos(a) * 34), -304 - Math.sin(a) * 34], [s * (28 + Math.cos(a + 0.24) * 26), -304 - Math.sin(a + 0.24) * 26]], i % 2 ? '#fff8ea' : '#ffdc90'); } oval(b, s * 25, -272, 4.6, 8, GOLD); } oval(b, 0, -337, 5, 7, '#e02a3a'); curve(b, '#a8321c', 1.1, 0.8, [-1, -284], [-3, -273], [2, -272]); soft(b, '#d01c30', [-8, -265], [-4, -269, 4, -269, 8, -265], [4, -259, -4, -259, -8, -265]); }
  g.restore();
};
const mix2 = (a: number, b: number, t: number): number => a + (b - a) * t;
/** Her eyes alone. They are painted last, and only then does she see. */
function eyes(b: Brush): void {
  for (const s of [-1, 1]) { soft(b, '#ffffff', [s * 2.6, -299], [s * 7, -306, s * 15, -305, s * 21.5, -300], [s * 15, -294, s * 7, -294, s * 2.6, -299]); oval(b, s * 10.6, -299.8, 4, 4.2, '#1a080c'); oval(b, s * 10.6 - 1.2, -301.4, 1.2, 1.2, '#fff'); curve(b, '#1a080c', 1.9, 1, [s * 2, -298.8], [s * 9, -305.6], [s * 22.5, -300]); curve(b, '#1a080c', 1, 0.9, [s * 2.6, -298.6], [s * 10, -294.2], [s * 21, -300]); curve(b, '#1a080c', 1.7, 1, [s * 3, -308], [s * 11, -312.5], [s * 21.5, -307]); }
  soft(b, '#ffffff', [0, -322], [5.4, -317, 5.4, -312, 0, -307.6], [-5.4, -312, -5.4, -317, 0, -322]); oval(b, 0, -314.6, 2.5, 3.4, '#1a080c'); curve(b, '#c81c2c', 1.3, 1, [0, -323], [6.4, -316], [0, -306.6]); curve(b, '#c81c2c', 1.3, 1, [0, -323], [-6.4, -316], [0, -306.6]);
}
/** The first image: river earth, pressed together by two pairs of hands that had never done it. */
function earthen(b: Brush): void {
  const r = dice(931), c = '#8a5a42', l = '#e0a87c', d = '#4e2c28'; soft(b, d, [-74, 4], [-60, -26, 60, -26, 74, 4], [40, 12, -40, 12, -74, 4]);
  const all = (q: string) => { soft(b, q, [-56, -6], [-66, -30, -36, -44, -24, -48], [-32, -72, -30, -92, -24, -104], [-10, -114, 10, -114, 24, -104], [30, -92, 32, -72, 24, -48], [36, -44, 66, -30, 56, -6], [30, 4, -30, 4, -56, -6]); oval(b, 0, -126, 16, 19, q); crown(b, 0, -134, 17, 32, q, q); for (const s of [-1, 1]) { b.taper([[s * 22, -98], [s * 44, -74], [s * 30, -50]], [13, 11, 8], q); b.taper([[s * 22, -100], [s * 50, -104], [s * 46, -134]], [12, 10, 7], q); } };
  b.g.save(); b.g.translate(-2.4, -1.8); all(l); b.g.restore(); all(c); b.g.globalAlpha = 0.5; for (let i = 0; i < 90; i++) { const x = r.in(-50, 50), y = r.in(-110, -4); if (Math.abs(x) > 22 && y < -46) continue; curve(b, i % 2 ? l : d, 1.5, 0.5, [x, y], [x + 4, y + 2], [x + 9, y - 1]); } b.g.globalAlpha = 1;
  for (const s of [-1, 1]) { curve(b, d, 1.6, 0.9, [s * 2.6, -127], [s * 7, -130], [s * 12, -127]); curve(b, d, 1.2, 0.9, [s * 2.6, -127], [s * 7, -124.6], [s * 12, -127]); } curve(b, d, 1.5, 0.9, [-4, -115], [0, -114], [4, -115]); curve(b, d, 1.2, 0.8, [0, -126], [1.5, -120], [-1, -119]); for (const k of [-1, 0, 1]) curve(b, l, 1.6, 0.8, [k * 8, -50], [k * 20, -30], [k * 26, -6]); curve(b, l, 2, 0.9, [-24, -50], [0, -44], [24, -50]);
  for (let i = 0; i < 13; i++) { const a = (i / 12) * 3.14; oval(b, Math.cos(a) * 24, -100 + Math.sin(a) * 34, 4.6, 4.2, i % 2 ? '#f07a4a' : '#ffd27a'); }
}

/** She rides: the lion leaps to the right, and she sits on it with the spear raised. */
function rides(b: Brush): void {
  const { g } = b, edge = '#fff0c0', lion = '#f4c878', mane = '#c8702c', skin = '#f0b04e';
  const leap = (q: string) => { soft(b, q, [-130, -66], [-120, -112, -50, -118, 10, -124], [50, -130, 84, -140, 92, -118], [90, -84, 40, -66, -10, -62], [-60, -54, -110, -44, -130, -66]); for (const [a, e, h] of [[[-112, -74], [-156, -40], [-182, -6]], [[-96, -72], [-124, -28], [-152, 2]], [[66, -106], [116, -92], [158, -106]], [[56, -92], [104, -66], [146, -70]]] as const) { b.taper([a, e, h], [30, 17, 10], q); oval(b, h[0], h[1], 11, 6, q); } curve(b, q, 8, 1, [-126, -84], [-170, -104], [-176, -146], [-206, -156]); };
  g.save(); g.translate(-2, -2.6); leap(edge); g.restore(); leap(lion); oval(b, -208, -158, 11, 9, mane);
  for (let i = 0; i < 30; i++) { const a = (i / 30) * 6.28, u = Math.cos(a), v = Math.sin(a); b.taper([[92 + u * 8, -140 + v * 8], [92 + u * 28, -140 + v * 28], [88 + Math.cos(a + 0.2) * 46, -138 + Math.sin(a + 0.2) * 44]], [18, 14, 1], i % 3 ? mane : '#8a4420'); } oval(b, 100, -140, 22, 22, lion); soft(b, lion, [106, -152], [126, -152, 136, -142, 134, -134], [126, -130, 112, -128, 104, -130]); soft(b, '#8a1c28', [108, -130], [120, -126, 130, -128, 133, -133], [128, -116, 114, -114, 108, -130]); for (const x of [112, 120, 127]) b.shape([[x - 2, -129], [x + 2, -129], [x, -122]], '#fff'); oval(b, 110, -147, 3, 2.4, '#2a1018'); oval(b, 133, -141, 3.4, 2.6, '#2a1018'); curve(b, '#8a4420', 2, 0.9, [102, -154], [110, -153], [117, -150]);
  const at: readonly (readonly [number, number])[] = [[-78, -236], [-92, -270], [-84, -306], [-58, -336], [74, -230], [92, -262], [88, -300], [62, -334]];
  for (const q of [edge, skin]) for (const [x, y] of at) { const s = Math.sign(x), o = q === edge ? 1.8 : 0; b.taper([[s * 18 - 8 + o, -238 - o], [x * 0.66 + o, mix2(-238, y, 0.5) + 10 - o], [x + o, y - o]], [13, 10, 6], q); }
  for (const [i, [x, y]] of at.entries()) { const s = Math.sign(x); if (i % 4 === 0) curve(b, GOLD, 3.4, 1, [x, y - 34], [x + s * 15, y], [x, y + 32]); else if (i % 4 === 1) { g.strokeStyle = '#ffe9a0'; g.lineWidth = 4; g.beginPath(); g.arc(x + s * 3, y - 13, 12, 0, 7); g.stroke(); } else if (i % 4 === 2) b.taper([[x, y + 4], [x + s * 9, y - 24], [x + s * 20, y - 50]], [6, 8, 2], '#f4f8ff'); else { b.line([[x - 2, y + 20], [x + 2, y - 30]], '#8a4a20', 3.4); b.shape([[x - 8, y - 28], [x + 2, y - 46], [x + 11, y - 28]], '#f4f8ff'); } oval(b, x, y, 5, 5, skin); }
  const body = (q: string) => { soft(b, q, [-32, -190], [-56, -160, -50, -126, -26, -116], [0, -108, 30, -108, 52, -78], [62, -66, 72, -66, 70, -78], [60, -112, 42, -150, 14, -190]); soft(b, q, [-36, -246], [-26, -260, 8, -260, 20, -246], [18, -226, 12, -208, 14, -188], [0, -182, -18, -182, -32, -190], [-28, -208, -32, -226, -36, -246]); }; g.save(); g.translate(-2, -2); body(edge); g.restore(); body('#c8202e');
  for (let i = 0; i < 6; i++) curve(b, i % 2 ? '#7c1020' : GOLD, 1.7, 0.8, [-26 + i * 6, -186], [-30 + i * 11, -146], [-8 + i * 12, -112 + i * 5]); curve(b, GOLD, 4, 1, [-34, -192], [-10, -184], [14, -192]); for (const k of [10, 17, 24]) curve(b, GOLD, 2.4, 1, [-8 - k, -250], [-8, -252 + k], [-8 + k, -250]); b.taper([[-34, -248], [-82, -236], [-112, -206], [-150, -214]], [9, 15, 12, 2], '#f08a3a'); oval(b, 66, -70, 12, 6, skin);
  // Hair in the wind, and the face.
  for (let i = 0; i < 12; i++) curve(b, i % 3 ? '#1a0a14' : '#5a2c3c', 5 - i * 0.2, 1, [-12, -300 + i * 2], [-50, -296 + i * 7], [-84, -270 + i * 7], [-118 - i * 2, -284 + i * 11]); oval(b, -6, -284, 21, 25, edge); oval(b, -5, -283, 19.5, 23.5, skin); crown(b, -5, -298, 21, 46, '#ffe08c', '#a8401c');
  for (const s of [-1, 1]) { const x = -3 + s * 8; soft(b, '#fff', [x - 6, -286], [x - 2, -291, x + 3, -291, x + 7, -287], [x + 2, -282, x - 2, -282, x - 6, -286]); oval(b, x + 1, -286.5, 2.6, 2.7, '#1a080c'); curve(b, '#1a080c', 1.7, 1, [x - 7, -286], [x, -291], [x + 8, -287]); curve(b, '#1a080c', 1.6, 1, [x - 6, -294 - s], [x + 1, -297], [x + 8, -294 + s]); } curve(b, '#a8321c', 1.1, 0.9, [-2, -284], [-1, -275], [-5, -274]); curve(b, '#d01c30', 2.6, 1, [-10, -268], [-3, -266], [4, -269]); soft(b, '#ffffff', [-3, -303], [0, -299, 0, -296, -3, -293], [-6, -296, -6, -299, -3, -303]); oval(b, -3, -298, 1.5, 2, '#1a080c');
}
/** Mahisha, the demon, as a buffalo in full charge, towards the left. */
function buffalo(b: Brush): void {
  const { g } = b, edge = '#ff9a5a', c = '#241826', r = dice(941);
  const all = (q: string) => { soft(b, q, [-96, -150], [-60, -196, 10, -192, 60, -164], [120, -150, 168, -140, 176, -92], [176, -60, 120, -46, 60, -52], [0, -50, -60, -56, -84, -78]); oval(b, -50, -136, 64, 54, q); for (const [a, e, h] of [[[-60, -84], [-104, -52], [-140, -62]], [[-36, -78], [-66, -34], [-100, -18]], [[130, -84], [160, -46], [196, -20]], [[110, -74], [126, -30], [150, 2]]] as const) { b.taper([a, e, h], [36, 20, 13], q); oval(b, h[0], h[1], 10, 8, q); } soft(b, q, [-80, -160], [-116, -166, -146, -140, -160, -104], [-166, -84, -150, -72, -138, -76], [-116, -84, -84, -96, -70, -118]); curve(b, q, 6, 1, [172, -116], [204, -136], [200, -176], [224, -190]); };
  g.save(); g.translate(-3, -3); all(edge); g.restore(); g.save(); g.translate(2, 2); all('#7a2a30'); g.restore(); all(c);
  for (const [q, w] of [['#fff0c8', 20], ['#b89a84', 15]] as const) { b.taper([[-92, -160], [-70, -214], [-118, -250], [-150, -236]], [w, w * 0.8, w * 0.5, 1], q); b.taper([[-112, -152], [-160, -180], [-190, -160], [-196, -132]], [w, w * 0.8, w * 0.5, 1], q); } for (let i = 0; i < 90; i++) { const x = r.in(-90, 160), y = r.in(-170, -70); curve(b, i % 4 ? '#4a3044' : '#c8603c', 1.5, 0.5, [x, y], [x + 8, y + 5], [x + 17, y + 6]); }
  b.glow(-118, -130, 16, '#ff5a2a', 1); oval(b, -118, -130, 4.4, 3.4, '#ffe08c'); oval(b, -119, -130, 1.8, 2, '#1a0808'); oval(b, -152, -90, 4, 3, '#5a1c20'); curve(b, '#ff9a5a', 2, 0.8, [-154, -80], [-140, -84], [-122, -94]); curve(b, '#ff9a5a', 2, 0.7, [-128, -144], [-116, -142], [-106, -134]);
}

/** Shiva on his mountain: ash on his skin, the young Moon in his hair, a tiger’s hide under him. */
function shiva(b: Brush): void {
  const { g } = b, skin = '#8fa4bc', rim = '#f4fbff', hair = '#3a2c34'; soft(b, '#d8944c', [-96, 2], [-84, -22, 84, -22, 96, 2], [50, 12, -50, 12, -96, 2]); for (let i = 0; i < 13; i++) b.line([[-84 + i * 14, -8], [-80 + i * 14, 3]], '#3a2420', 3);
  const all = (q: string) => { soft(b, q, [-76, -8], [-90, -30, -40, -46, -24, -48], [-30, -80, -44, -96, -46, -118], [-34, -130, -16, -130, -9, -138], [-4, -140, 4, -140, 9, -138], [16, -130, 34, -130, 46, -118], [44, -96, 30, -80, 24, -48], [40, -46, 90, -30, 76, -8], [30, 2, -30, 2, -76, -8]); oval(b, 0, -154, 17, 21, q); for (const s of [-1, 1]) b.taper([[s * 42, -118], [s * 60, -82], [s * 52, -42]], [17, 13, 8], q); };
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) curve(b, i % 2 ? hair : '#6a5058', 6, 1, [s * 10, -170], [s * (22 + i * 2), -146], [s * (26 + i * 4), -118], [s * (22 + i * 7), -90 - i * 3]); g.save(); g.translate(-2, -1.6); all(rim); g.restore(); all(skin);
  for (const k of [0, 1, 2]) { curve(b, '#e8f0f6', 2, 0.85, [-9, -166 + k * 3.4], [0, -167 + k * 3.4], [9, -166 + k * 3.4]); for (const s of [-1, 1]) curve(b, '#e8f0f6', 2, 0.7, [s * 46, -96 + k * 5], [s * 54, -95 + k * 5], [s * 62, -96 + k * 5]); } soft(b, '#d8944c', [-34, -50], [-12, -42, 12, -42, 34, -50], [52, -40, 60, -26, 50, -8], [20, -2, -20, -2, -50, -8], [-60, -26, -52, -40, -34, -50]); for (let i = 0; i < 8; i++) curve(b, '#3a2420', 2.6, 0.9, [-42 + i * 12, -34], [-38 + i * 12, -24], [-41 + i * 12, -14]);
  soft(b, hair, [-18, -156], [-22, -186, 22, -186, 18, -156], [8, -170, -8, -170, -18, -156]); soft(b, hair, [-13, -178], [-20, -206, -6, -216, 2, -216], [18, -214, 20, -196, 13, -178]); for (const k of [-1, 0, 1]) curve(b, '#8a6a68', 1.4, 0.8, [-12, -182 - k * 8], [0, -188 - k * 8], [13, -184 - k * 8]); soft(b, '#fffbe8', [12, -212], [26, -208, 30, -192, 22, -180], [22, -192, 20, -202, 12, -212]); b.glow(20, -196, 22, '#e8f4ff', 0.6);
  // A snake for a garland. His eyes are nearly shut.
  curve(b, '#2c5a4c', 6, 1, [-20, -130], [-10, -106], [14, -108], [22, -132]); curve(b, '#9cd0a0', 1.6, 0.9, [-20, -130], [-10, -108], [14, -110], [22, -132]); for (const s of [-1, 1]) { curve(b, '#1a1420', 1.9, 1, [s * 3, -153], [s * 8, -151], [s * 14, -154]); curve(b, '#1a1420', 1.3, 0.9, [s * 3, -160], [s * 8, -162], [s * 14, -160]); } curve(b, '#1a1420', 1.5, 0.9, [0, -172], [0, -163]); curve(b, '#1a1420', 1.1, 0.7, [0, -154], [2, -147], [-1, -145]); curve(b, '#5a2030', 2, 0.9, [-5, -139], [0, -138], [5, -139]);
}
/** The Mountain himself: rock, snow and ice. Who looks long enough may find a face in him. */
function himavat(b: Brush): void {
  const { g } = b, r = dice(951), snow = '#f0f5f8', pale = '#c4d4e0', stone = '#8298ac', dark = '#4c6278', deep = '#34485e';
  // Summit, shoulders, foot. Light falls from the left.
  const out: P[] = [[-222, 32], [-204, -36], [-176, -74], [-160, -124], [-134, -150], [-118, -204], [-92, -226], [-80, -282], [-58, -296], [-46, -340], [-22, -356], [0, -394], [18, -352], [40, -330], [56, -286], [78, -268], [92, -222], [118, -196], [136, -146], [166, -116], [184, -64], [210, -30], [222, 32]];
  b.shape(out, b.grad(-200, -60, 200, 20, [[0, pale], [0.42, stone], [1, dark]]));
  g.save(); g.beginPath(); for (const [i, [x, y]] of out.entries()) if (i) g.lineTo(x, y); else g.moveTo(x, y); g.closePath(); g.clip();
  b.shape([[0, -394], [18, -352], [40, -330], [56, -286], [78, -268], [92, -222], [118, -196], [136, -146], [166, -116], [184, -64], [222, 32], [60, 32], [30, -60], [18, -150], [10, -210], [4, -290]], deep + '80');
  for (let i = 0; i < 190; i++) { const x = r.in(-200, 200), top = -380 + Math.abs(x) * 1.9, y = mix2(top, 20, r.in(0.1, 1)), l = r.in(14, 46); b.taper([[x, y], [x + x * 0.06 + 3, y + l * 0.5], [x + x * 0.12 + 2, y + l]], [r.in(1, 5), 3, 0.6], (x < r.in(-10, 40) ? (i % 3 ? snow : stone) : i % 3 ? deep : stone) + '6c'); }
  // Snow on the heights, running down in tongues.
  for (let i = 0; i < 46; i++) { const u = (i / 45) * 2 - 1, x = u * 120, y = -388 + Math.abs(u) * 190; b.taper([[x * 0.9, y], [x, y + 34], [x * 1.05 + r.in(-5, 5), y + r.in(56, 104) * (1 - 0.4 * Math.abs(u))]], [15, 11, 1], u < 0.06 ? snow : pale); }
  // Two ledges over two hollows, the ridge between them, a shelf beneath, and the ice that hangs from it down to the valley.
  for (const q of [-1, 1]) { const y = q * 3; b.shape([[q * 17, -206 + y], [q * 34, -215 + y], [q * 50, -213 + y], [q * 69, -199 + y], [q * 54, -200 + y], [q * 38, -203 + y], [q * 27, -200 + y]], q < 0 ? '#5e7488' : dark); b.taper([[q * 12, -216 + y], [q * 30, -222 + y], [q * 44, -220 + y], [q * 78, -198 + y]], [2, 8, 6, 1], q < 0 ? snow : pale); }
  b.taper([[1, -244], [-4, -206], [-13, -168], [-9, -156]], [4, 6, 8, 2], pale); b.taper([[4, -236], [5, -200], [9, -168], [0, -155]], [2, 8, 10, 2], deep + 'd0');
  for (let i = 0; i < 46; i++) { const u = (i / 45) * 2 - 1, x = u * 74, y = -138 + r.in(-7, 7) - (Math.abs(u) > 0.5 ? (Math.abs(u) - 0.5) * 80 : -8 * Math.cos(u * 3)), l = 150 * (1 - 0.5 * Math.abs(u)) * r.in(0.55, 1.1); b.taper([[x, y], [x + 3 * Math.sin(i * 2.3), y + l * 0.5], [x * 0.86 + Math.sin(i) * 9, y + l]], [r.in(4, 9), r.in(3, 7), 1], i % 3 === 0 ? stone : u < 0 && i % 2 ? snow : pale); }
  // Wind and rock go over all of it, so that it stays a mountain.
  for (let i = 0; i < 130; i++) { const x = r.in(-110, 110), y = r.in(-250, -60), l = r.in(12, 34); b.taper([[x, y], [x + x * 0.05 + 4, y + l * 0.5], [x + x * 0.1 + 3, y + l]], [r.in(1, 4), 2.4, 0.5], (x < 0 ? (i % 2 ? snow : stone) : i % 2 ? dark : stone) + '78'); }
  // Forest at his feet.
  for (let i = 0; i < 90; i++) { const x = r.in(-214, 214), y = r.in(-8, 32), h = r.in(12, 26); b.shape([[x - h * 0.22, y], [x, y - h], [x + h * 0.22, y]], i % 3 ? '#2c4c4c' : '#3c5c50'); }
  g.restore(); b.line(out.slice(1, 12), '#ffffff', 2.4, 0.8);
}

/** The white grass of autumn, three stands on one plate. */
export const KASH = 3;
function kash(b: Brush): void {
  const r = dice(961), f = 250; for (let k = 0; k < KASH; k++) { const x = 128 + k * 256; for (let i = 0; i < 58; i++) { const u = r.in(-1, 1), l = r.in(60, 150) * (1 - 0.3 * Math.abs(u)); b.taper([[x + u * 52, f], [x + u * 64, f - l * 0.6], [x + u * 92 + r.in(-8, 14), f - l]], [4, 3, 1], ['#3c6a3c', '#7c9c48', '#54804a', '#b0b860'][i % 4]!); }
    for (let i = 0; i < 17; i++) { const u = (i / 16) * 2 - 1, h = r.in(150, 222) * (1 - 0.2 * Math.abs(u)), bx = x + u * 46, tx = x + u * 78 + 12, ty = f - h; curve(b, '#a8a860', 2, 1, [bx, f], [(bx + tx) / 2 - 3, f - h * 0.55], [tx, ty + 30]); b.taper([[tx - 3, ty + 50], [tx + 1, ty + 22], [tx + 16, ty - 14]], [3, 15, 2], '#f4f2ea'); b.taper([[tx, ty + 44], [tx + 5, ty + 20], [tx + 17, ty - 12]], [2, 7, 1], '#ffffff'); for (let j = 0; j < 9; j++) { const t = j / 9; b.line([[tx + t * 14, ty + 42 - t * 50], [tx + t * 14 + r.in(4, 13), ty + 36 - t * 50 + r.in(-6, 3)]], j % 3 ? '#ffffff' : '#d8ccc0', 1.5, 0.75); } } }
}
/** People of Bengal at the festival, eight on one plate: two drummers, a woman with a plate, one who blows the conch, a priest with the plant that wears a sari, a dancer with smoke, one who lifts both arms, one who cuts clay. */
export const PUJA = 8;
function puja(b: Brush): void {
  const f = 250, rim = '#ffe2ac', { g } = b, x = (i: number) => 64 + i * 128, skin = '#6a3424';
  const sari = (i: number, c: string, e: string, h = 172): void => { const u = x(i), t = f - h; b.shape(through([[u - 16, t + 42], [u + 16, t + 42], [u + 17, t + 88], [u + 27, f], [u - 24, f], [u - 15, t + 88]], 5), c); curve(b, e, 5, 1, [u - 24, f - 2], [u, f + 1], [u + 27, f - 2]); b.taper([[u + 15, t + 38], [u, t + 62], [u - 15, t + 86]], [8, 16, 9], c); curve(b, e, 3.4, 1, [u + 11, t + 36], [u - 7, t + 60], [u - 19, t + 84]); for (const k of [-8, 2, 10]) b.line([[u + k, t + 92], [u + k * 1.6, f - 8]], '#c8a890', 1.2, 0.6); oval(b, u, t + 13, 10, 13, skin); oval(b, u - 1, t + 5, 11, 8, '#1a0c14'); oval(b, u - 9, t + 12, 6, 7, '#1a0c14'); b.line([[u + 1, t - 1], [u + 2, t + 5]], '#e0282c', 2.6); oval(b, u + 3, t + 11, 1.6, 1.6, '#e0282c'); };
  const dhoti = (i: number, c: string, top = '', h = 176): void => { const u = x(i), t = f - h; b.shape(through([[u - 16, t + 84], [u + 16, t + 84], [u + 21, f - 22], [u + 3, f - 34], [u - 20, f - 22]], 5), c); for (const k of [-8, 0, 8]) b.line([[u + k, t + 88], [u + k * 1.4, f - 32]], '#b09078', 1.2, 0.7); if (top) b.shape(through([[u - 19, t + 40], [u + 19, t + 40], [u + 16, t + 88], [u - 16, t + 88]], 4), top); oval(b, u, t + 12, 9.6, 12.5, skin); oval(b, u, t + 4, 10, 6.4, '#1a0c14'); };
  for (const i of [0, 1]) { const u = x(i), t = f - 176; person(b, u, f, 176, 'man', skin, { rim }); dhoti(i, '#f4ecdc', i ? '#e8943c' : '#c83a34'); g.save(); g.translate(u + 16, t + 92); g.rotate(-0.34 + i * 0.1); b.shape(through([[-34, -22], [0, -29], [36, -24], [36, 24], [0, 29], [-34, 22], [-34, -22]], 6), '#7c4426'); for (let k = -4; k <= 4; k++) b.line([[-32 + (k + 4) * 7.6, -24], [-26 + (k + 4) * 7.6, 24]], '#f8d8a0', 1.6, 0.8); oval(b, 37, 0, 8, 25, '#f4e4c8'); oval(b, 38, 0, 4, 11, '#3a2028'); oval(b, -35, 0, 6, 22, '#d8c0a0'); g.restore(); b.taper([[u + 2, t + 62], [u - 16, t + 46], [u + 6, t + 40]], [4, 4, 4], '#e0282c');
    // White plumes stand on the drum.
    for (let k = 0; k < 12; k++) curve(b, k % 3 ? '#ffffff' : '#f0d8b0', 3.4, 0.95, [u - 20, t + 84], [u - 34 - k * 1.6, t + 50 - k * 3], [u - 46 + k * 4.4, t + 4 - Math.sin(k * 0.26) * 20]); b.taper([[u + 18, t + 44], [u + 40, t + 60 + i * 10], [u + 50, t + 78 - i * 14]], [9, 8, 5], skin); b.line([[u + 49, t + 77 - i * 14], [u + 60, t + 96 - i * 26]], '#f4dca8', 2.6); }
  person(b, x(2), f, 172, 'woman', skin, { rim, arms: 'offer' }); sari(2, '#fff6ea', '#d8242c'); b.taper([[x(2) + 13, 124], [x(2) + 26, 146], [x(2) + 43, 134]], [8, 8, 5], skin); oval(b, x(2) + 46, 130, 20, 5, '#e8b04e'); for (const [dx, c] of [[-10, '#f07a3a'], [0, '#fff4d8'], [9, '#d8242c']] as const) oval(b, x(2) + 46 + dx, 125, 6, 5, c); b.glow(x(2) + 50, 117, 18, '#ffc860', 1); oval(b, x(2) + 50, 118, 2.6, 5, '#fff4c0');
  person(b, x(3), f, 170, 'woman', skin, { rim }); sari(3, '#fff6ea', '#d8242c', 170); for (const s of [-1, 1]) b.taper([[x(3) + s * 15, 124], [x(3) + s * 30, 116], [x(3) + 14 + s * 4, 96]], [8, 7, 4], skin); soft(b, '#fff4e4', [x(3) + 9, 96], [x(3) + 15, 82, x(3) + 34, 80, x(3) + 44, 74], [x(3) + 42, 92, x(3) + 26, 104, x(3) + 9, 96]); curve(b, '#d89a80', 1.6, 0.9, [x(3) + 18, 93], [x(3) + 24, 84], [x(3) + 30, 94]);
  // The plant: a young banana tree in a white sari with a red border, its leaf bowed like a bride’s head.
  { const u = x(4); person(b, u - 30, f, 168, 'man', skin, { rim }); g.save(); g.translate(-30, 0); dhoti(4, '#f4e0b0', '', 168); b.taper([[u - 16, 124], [u, 150], [u + 14, 170]], [6, 8, 5], '#e0782c'); g.restore(); b.shape(through([[u + 10, 94], [u + 38, 96], [u + 44, 160], [u + 50, 236], [u + 4, 236], [u + 8, 160]], 6), '#fff8ec'); for (const q of [[u + 6, 234, u + 50, 234], [u + 8, 168, u + 44, 172]] as const) b.line([[q[0], q[1]], [q[2], q[3]]], '#d8242c', 5); curve(b, '#d8242c', 4, 1, [u + 9, 118], [u + 12, 90], [u + 26, 80], [u + 40, 92], [u + 40, 120]); for (const [a, l] of [[-1.9, 54], [-1.3, 66], [-0.8, 56], [-2.5, 46]] as const) { const p: P[] = [[u + 25, 92], [u + 25 + Math.cos(a) * l * 0.7, 92 + Math.sin(a) * l], [u + 25 + Math.cos(a) * l * 1.3, 92 + Math.sin(a) * l * 0.78]]; b.taper(p, [5, 21, 2], '#5c9c48'); curve(b, '#d8e890', 1.5, 0.9, ...p); } b.taper([[u - 14, 126], [u + 6, 142], [u + 32, 136]], [9, 9, 6], skin); }
  person(b, x(5), f, 176, 'man', skin, { rim, arms: 'up' }); dhoti(5, '#d83a34', '#f4ecdc'); b.taper([[x(5) + 16, 116], [x(5) + 30, 84], [x(5) + 22, 54]], [9, 8, 5], skin); b.taper([[x(5) - 16, 116], [x(5) - 32, 94], [x(5) - 38, 66]], [9, 8, 5], skin); for (const dx of [22, -38]) { const y = dx > 0 ? 46 : 60; soft(b, '#a8502c', [x(5) + dx - 11, y - 8], [x(5) + dx - 10, y + 5, x(5) + dx + 10, y + 5, x(5) + dx + 11, y - 8]); b.glow(x(5) + dx, y - 10, 17, '#ff8a3a', 1); }
  person(b, x(6), f, 172, 'woman', skin, { rim, arms: 'up' }); sari(6, '#fff6ea', '#d8242c'); for (const s of [-1, 1]) b.taper([[x(6) + s * 15, 122], [x(6) + s * 27, 94], [x(6) + s * 17, 58]], [8, 7, 5], skin); oval(b, x(6), 91, 9, 11, '#d83a34', 0);
  oval(b, x(6), 89, 8, 9, '#a8402c');
  { const u = x(7); person(b, u - 10, f, 190, 'bend', skin, { arms: 'dip', rim }); b.shape(through([[u - 30, f - 90], [u + 6, f - 92], [u + 10, f - 34], [u - 32, f - 34]], 4), '#5a7ca8'); b.line([[u + 14, f - 62], [u + 44, f - 4]], '#8a5a34', 5); b.shape([[u + 38, f - 16], [u + 54, f - 10], [u + 48, f + 4], [u + 34, f]], '#b0b8c0'); }
}
/** A boat of Bengal laden with clay from the bank. */
function clay(b: Brush): void {
  const r = dice(971); person(b, 104, -20, 96, 'man', '#5a2c22', { arms: 'staff', top: 'turban', rim: '#ffe6b4' }); b.shape(through([[93, -72], [115, -72], [118, -36], [91, -36]], 4), '#e8dcc8'); soft(b, b.grad(0, -72, 0, 0, [[0, '#a89484'], [1, '#54403c']]), [-92, -6], [-70, -40, -34, -66, 0, -62], [34, -64, 62, -36, 82, -8], [40, 4, -50, 4, -92, -6]);
  for (let i = 0; i < 70; i++) { const u = r.in(-1, 1), y = -r.next() * 50 * (1 - u * u), x = u * 78; b.taper([[x - 8, y], [x, y - 5], [x + 9, y + 1]], [3, 9, 3], i % 3 ? '#8c7868' : i % 2 ? '#c4b09c' : '#5c4a44'); } person(b, -46, -44, 58, 'sit', '#5a2c22', { rim: '#ffe6b4', top: 'turban' });
  soft(b, b.grad(0, -24, 0, 30, [[0, '#8a5a3c'], [1, '#2e1c26']]), [-170, -34], [-130, -4, -60, 2, 0, 2], [60, 2, 126, -6, 164, -40], [150, 0, 110, 28, 50, 30], [-30, 32, -130, 26, -170, -34]); curve(b, '#ffe0ac', 2.8, 0.95, [-170, -34], [-120, -5], [0, 2], [120, -8], [164, -40]); for (const k of [9, 18]) curve(b, '#1e1018', 1.3, 0.7, [-154 + k, -18 + k], [0, 2 + k], [146 - k, -24 + k]);
}
/** The gateway of cloth and lamps, behind which she stands. */
function pandal(b: Brush): void {
  const arch = (k: number, c: string | CanvasGradient) => { soft(b, c, [-118 * k, 0], [-124 * k, -150 * k, -96 * k, -214 * k, 0, -262 * k], [96 * k, -214 * k, 124 * k, -150 * k, 118 * k, 0]); };
  b.shape([[-240, 0], [-240, -250], [-190, -300], [190, -300], [240, -250], [240, 0]], b.grad(0, -300, 0, 0, [[0, '#7c2c5c'], [0.6, '#b8404c'], [1, '#6a2038']])); for (let i = -8; i <= 8; i++) curve(b, i % 2 ? '#f0a050' : '#5a1838', 3, 0.5, [i * 28, -298], [i * 30 + 5, -150], [i * 29, 0]);
  for (const s of [-1, 0, 1]) { const x = s * 172, y = s ? -292 : -300, k = s ? 0.8 : 1.5; soft(b, '#f4b450', [x - 46 * k, y], [x - 50 * k, y - 44 * k, x - 16 * k, y - 62 * k, x, y - 92 * k], [x + 16 * k, y - 62 * k, x + 50 * k, y - 44 * k, x + 46 * k, y]); for (const q of [-24, 0, 24]) curve(b, '#a8402c', 2.4, 0.8, [x + q * k, y], [x + q * 1.05 * k, y - 36 * k], [x, y - 88 * k]); b.line([[x, y - 90 * k], [x, y - 112 * k]], GOLD, 4); }
  arch(1.1, '#ffe0a0'); arch(1.04, '#c8202e'); b.g.globalCompositeOperation = 'destination-out'; arch(1, '#000'); b.g.globalCompositeOperation = 'source-over'; for (const s of [-1, 1]) { b.shape([[s * 150, 0], [s * 150, -250], [s * 182, -250], [s * 182, 0]], b.grad(s * 150, 0, s * 182, 0, [[0, '#ffdc9c'], [1, '#c87840']])); for (let i = 0; i < 8; i++) { oval(b, s * 166, -20 - i * 31, 10, 11, i % 2 ? '#c8202e' : '#2c6a8c'); oval(b, s * 166, -20 - i * 31, 4, 5, '#ffe9b0'); } }
  for (let i = -11; i <= 11; i++) { const x = i * 21; soft(b, i % 2 ? '#fff0c8' : '#f07a3a', [x - 11, -252], [x - 9, -232, x + 9, -232, x + 11, -252]); }
}
/** A great house by the river two hundred years ago, with its arches, pillars and steps. */
function mansion(b: Brush): void {
  b.shape([[-250, 0], [-250, -196], [250, -196], [250, 0]], b.grad(-250, 0, 250, 0, [[0, '#f4d8a8'], [0.6, '#c89878'], [1, '#7c5c68']])); b.shape([[-262, -196], [-262, -210], [262, -210], [262, -196]], '#fff0cc'); for (let i = -12; i <= 12; i++) b.shape([[i * 21 - 4, -210], [i * 21 - 4, -228], [i * 21 + 4, -228], [i * 21 + 4, -210]], '#e0b890'); b.line([[-262, -230], [262, -230]], '#fff0cc', 4);
  for (let i = -2; i <= 2; i++) { const x = i * 90; soft(b, '#4a2430', [x - 30, -14], [x - 32, -100, x - 26, -150, x, -164], [x + 26, -150, x + 32, -100, x + 30, -14]); b.glow(x, -70, 70, '#ffb050', 0.85); curve(b, '#fff0cc', 4, 1, [x - 32, -92], [x - 24, -144], [x, -166], [x + 24, -144], [x + 32, -92]); } for (let i = -3; i <= 2; i++) { const x = i * 90 + 45; b.shape([[x - 9, -8], [x - 8, -174], [x + 8, -174], [x + 9, -8]], '#ffe8c0'); b.line([[x - 5, -10], [x - 5, -172]], '#b88868', 2); b.shape([[x - 15, -172], [x - 15, -184], [x + 15, -184], [x + 15, -172]], '#fff4d8'); }
  for (let k = 0; k < 4; k++) b.shape([[-240 - k * 12, 8 * k - 8], [-240 - k * 12, 8 * k], [240 + k * 12, 8 * k], [240 + k * 12, 8 * k - 8]], k % 2 ? '#d8b088' : '#f0cca0');
}
/** Two boats lashed side by side, with poles across, ready to carry her out. */
function lashed(b: Brush): void {
  for (const [dy, c] of [[-26, '#5a3a34'], [0, '#8a5638']] as const) { soft(b, b.grad(0, dy - 20, 0, dy + 30, [[0, c], [1, '#2a1822']]), [-220, dy - 44], [-170, dy - 4, -80, dy + 2, 0, dy + 2], [80, dy + 2, 170, dy - 4, 220, dy - 44], [200, dy + 12, 130, dy + 30, 0, dy + 30], [-130, dy + 30, -200, dy + 12, -220, dy - 44]); curve(b, '#ffdca0', 3, 0.95, [-220, dy - 44], [-150, dy - 4], [0, dy + 2], [150, dy - 4], [220, dy - 44]); if (dy) { for (const x of [-120, -50, 50, 120]) b.line([[x, dy], [x + 6, 16]], '#d8a868', 6); b.shape([[-130, dy + 2], [130, dy + 2], [140, 2], [-140, 2]], '#b07c4c'); for (let i = -4; i <= 4; i++) b.line([[i * 29, dy + 2], [i * 31, 2]], '#5a3424', 1.8, 0.8); } }
  for (const [x, t] of [[-168, 'up'], [172, 'offer']] as const) { person(b, x, -2, 92, 'man', '#3a1c24', { rim: '#ffcf8c', arms: t, flip: x > 0 }); b.shape(through([[x - 9, -48], [x + 9, -48], [x + 12, -12], [x - 12, -12]], 4), '#f0e0c8'); }
}
/** The crane on its flat boat, which lifts the frames out again. */
function crane(b: Brush): void {
  const y = '#f0b030', d = '#3a3038'; soft(b, '#4a5868', [-130, -24], [-120, 10, -100, 20, -60, 20], [60, 22, 100, 18, 130, -24]); b.line([[-130, -24], [130, -24]], '#c8d4dc', 4); b.shape([[-54, -24], [-54, -84], [10, -84], [22, -56], [22, -24]], y); b.shape([[-14, -74], [6, -74], [14, -54], [-14, -54]], '#b8dce8'); b.line([[-54, -36], [22, -36]], d, 4); b.line([[-10, -78], [120, -262]], d, 13); b.line([[-10, -78], [120, -262]], y, 9); b.line([[10, -64], [118, -252]], y, 4); for (let i = 1; i < 10; i++) { const t = i / 10; b.line([[-10 + t * 130, -78 - t * 184], [10 + t * 108 - 8, -64 - t * 188 + 14]], d, 2.4); } person(b, -84, -24, 56, 'trousers', d, { rim: '#ffe0b0', top: 'hat' });
}
/** What is left of her when the clay has gone: straw on a frame, and wet cloth. */
function frame(b: Brush): void { const r = dice(981); for (const x of [-60, 0, 60]) b.line([[x, 0], [x * 0.9, -130]], '#8a6a3c', 6); for (const y of [-30, -84]) b.line([[-72, y], [72, y - 3]], '#a8844c', 6); b.taper([[0, -14], [-3, -64], [2, -104]], [34, 24, 28], '#c89a4c'); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.taper([[s * 8, -96], [s * (34 + i * 8), -90 - i * 15], [s * (54 + i * 4), -96 - i * 24]], [10, 7, 3], '#b88c44'); oval(b, 0, -122, 11, 14, '#c89a4c'); for (let i = 0; i < 70; i++) { const x = r.in(-15, 15), y = r.in(-120, -18); b.line([[x, y], [x + r.in(-4, 4), y + 12]], i % 2 ? '#ffe0a0' : '#6a4824', 1.2, 0.7); } b.taper([[-16, -60], [10, -36], [-8, 0], [16, 24]], [7, 14, 10, 2], '#b8283a'); }
/** A lamp with five flames, and a smoking bowl, as they stand before her. */
function lamps(b: Brush): void { for (const [x, h] of [[-50, 90], [50, 90]] as const) { b.taper([[x, 0], [x, -h * 0.5], [x, -h]], [30, 6, 10], '#d89a3c'); oval(b, x, -2, 20, 6, '#8a5420'); for (let i = -2; i <= 2; i++) { const u = x + i * 11; curve(b, '#e8b04e', 3, 1, [x, -h + 14], [u, -h + 6], [u, -h - 5]); oval(b, u, -h - 6, 5, 2.6, '#ffe0a0'); b.glow(u, -h - 15, 20, '#ffb040', 1); oval(b, u, -h - 14, 2.6, 7, '#fff8d8'); } } }

const SARI = { sari: true, gold: true } as const;
export const DURGA = {
  protima: { box: () => [-236, -410, 472, 424], paint: image('paint') },
  strawed: { box: () => [-236, -410, 472, 424], paint: image('straw') },
  clayed: { box: () => [-236, -410, 472, 424], paint: image('clay') },
  durga: { box: () => [-172, -390, 344, 404], paint: image('paint', true) },
  children: { box: () => [-214, -184, 428, 176], paint: image('paint', false, true) },
  eyes: { box: () => [-26, -326, 52, 36], paint: eyes },
  earthen: { box: () => [-80, -176, 160, 190], paint: earthen },
  rides: { box: () => [-226, -388, 400, 404], paint: rides },
  buffalo: { box: () => [-206, -262, 440, 276], paint: buffalo },
  shiva: { box: () => [-102, -222, 204, 236], paint: shiva },
  himavat: { box: () => [-226, -398, 452, 432], paint: himavat },
  mena: { box: () => [-96, -226, 192, 236], paint: who({ ...SARI, skin: '#b8703c', cloth: '#c8502c', dark: '#7c2424', light: '#ffd684', arms: 'open', hair: 'veil' }) },
  menaAsks: { box: () => [-52, -226, 152, 236], paint: who({ ...SARI, skin: '#b8703c', cloth: '#f4e8d8', dark: '#b89888', light: '#d8282c', arms: 'ask', hair: 'veil', low: true }) },
  gangaGirl: { box: () => [-76, -244, 152, 254], paint: who({ ...SARI, skin: '#5aa0b0', cloth: '#2c8098', dark: '#1a5068', light: '#dff6f2', rim: '#f0fffa', arms: 'up', hair: 'long', hairy: '#184a60' }) },
  umaGirl: { box: () => [-52, -226, 128, 236], paint: who({ ...SARI, skin: '#e0a04c', cloth: '#e87a2c', dark: '#a83c1c', light: '#fff0b0', arms: 'wave', hair: 'bun' }) },
  uma: { box: () => [-56, -232, 112, 242], paint: who({ ...SARI, skin: '#eeae54', cloth: '#c8202e', dark: '#7c1020', light: '#ffd684', arms: 'pray', hair: 'crown' }) },
  suratha: { box: () => [-56, -232, 112, 242], paint: who({ skin: '#7c4428', cloth: '#b83448', dark: '#6a1c34', light: '#ffd684', arms: 'down', hair: 'crown', shawl: '#d88a3c', gold: true, low: true }) },
  surathaPrays: { box: () => [-56, -232, 112, 242], paint: who({ skin: '#7c4428', cloth: '#d8c09c', dark: '#8a6c50', light: '#fff0cc', arms: 'pray', hair: 'knot', shawl: '#b83448' }) },
  samadhi: { box: () => [-56, -232, 112, 242], paint: who({ skin: '#8a5434', cloth: '#5a7c54', dark: '#34503c', light: '#f0dca8', arms: 'down', hair: 'turban', shawl: '#e8dcc0', low: true }) },
  samadhiPrays: { box: () => [-56, -232, 112, 242], paint: who({ skin: '#8a5434', cloth: '#d4ccb4', dark: '#847c68', light: '#fff4dc', arms: 'pray', hair: 'short', shawl: '#5a7c54' }) },
  medhas: { box: () => [-56, -232, 156, 242], paint: who({ skin: '#8a5838', cloth: '#e8a04c', dark: '#a85c28', light: '#fff0c0', arms: 'ask', hair: 'locks', hairy: '#e8e0dc', beard: '#f4eee8' }) },
  boron: { box: () => [-60, -226, 120, 236], paint: who({ ...SARI, skin: '#a86034', cloth: '#fff4e6', dark: '#c8a894', light: '#d8242c', arms: 'cheek', hair: 'veil', low: true }) },
  potter: { box: () => [-52, -226, 160, 236], paint: who({ skin: '#7a4228', cloth: '#5c84a8', dark: '#34506c', light: '#e8f0f4', arms: 'ask', hair: 'short', shawl: '#c84a3c' }) },
  kash: { box: () => [0, 0, 768, 256], paint: kash },
  puja: { box: () => [0, 0, 1024, 256], paint: puja },
  clay: { box: () => [-176, -122, 346, 156], paint: clay },
  pandal: { box: () => [-246, -470, 492, 474], paint: pandal },
  mansion: { box: () => [-280, -236, 560, 262], paint: mansion },
  lashed: { box: () => [-226, -112, 452, 146], paint: lashed },
  crane: { box: () => [-136, -274, 272, 298], paint: crane },
  frame: { box: () => [-80, -142, 160, 170], paint: frame },
  lampstand: { box: () => [-90, -128, 180, 134], paint: lamps },
} as const satisfies Record<string, Plate>;
export const DURGA_EVEN = { kash: 1, puja: 1 } as const;
export const DURGA_LARGER = { eyes: 3, rides: 1.1, earthen: 1.5, shiva: 1.3, mena: 1.5, menaAsks: 1.7, gangaGirl: 1.3, umaGirl: 1.3, uma: 1.6, surathaPrays: 1.4, samadhiPrays: 1.4, boron: 1.5, potter: 1.5 } as const;
