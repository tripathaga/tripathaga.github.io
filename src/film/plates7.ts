import { dice, hash, person, through, type Brush, type P } from './brush.ts';
import { curve, figure, oval, soft } from './plates3.ts';
import type { Plate } from './plates.ts';

/** The still drawings of Patna: the old teacher and his monks, a village that becomes a city, the king and the tree, the opium store, and Chhath. */

const GOLD = '#ffd684';
/** A robe that leaves one shoulder bare, with its folds. All who have left home wear it. */
const robe = (b: Brush, x: number, f: number, k: number, c: string, dark: string, light: string): void => {
  const q = (u: number, v: number): P => [x + u * k, f + v * k];
  b.shape(through([q(-20, -158), q(4, -150), q(30, -164), q(36, -130), q(31, -80), q(34, -12), q(0, -6), q(-32, -12), q(-30, -70), q(-24, -112), q(-20, -158)], 7), c);
  for (let i = 0; i < 7; i++) curve(b, i % 2 ? dark : light, 1.3 * k, 0.65, q(28 - i * 2, -158 + i * 4), q(4 - i * 2, -128 + i * 13), q(-24 - i * 0.6, -112 + i * 14));
  for (let i = -2; i <= 3; i++) curve(b, i % 2 ? dark : light, 1.2 * k, 0.5, q(i * 6 + 2, -62), q(i * 8, -36), q(i * 9, -10));
};
const stands = (b: Brush, c: string, x = 0, f = 0, k = 1): void => {
  const q = (u: number, v: number) => [x + u * k, f + v * k] as const, e = (...p: [number, number, number, number, number, number]) => [...q(p[0], p[1]), ...q(p[2], p[3]), ...q(p[4], p[5])] as const;
  oval(b, x - 14 * k, f - 3 * k, 11 * k, 4 * k, c); oval(b, x + 15 * k, f - 3 * k, 11 * k, 4 * k, c);
  for (const s of [-1, 1]) b.taper([q(s * 13, -20), q(s * 14, -2)], [13 * k, 9 * k], c);
  soft(b, c, q(-32, -160), e(-27, -171, -12, -172, -6, -176), e(-2, -178, 2, -178, 6, -176), e(12, -172, 27, -171, 32, -160), e(34, -128, 30, -60, 33, -12), e(12, -4, -12, -4, -32, -12), e(-30, -60, -34, -128, -32, -160));
  oval(b, x, f - 191 * k, 11.5 * k, 15 * k, c);
};
/** The Buddha, an old man on his last journey. Once with both hands at rest, once with an arm stretched out. */
const buddha = (reach: boolean) => (b: Brush): void => {
  const skin = '#8a4a2c', rim = '#ffe6ac';
  figure(b, skin, rim, (c) => {
    stands(b, c); oval(b, 0, -208, 7, 6.5, c); for (const s of [-1, 1]) oval(b, s * 12, -184, 2.4, 7, c);
    if (reach) { b.taper([[-29, -160], [-64, -152], [-104, -160]], [13, 11, 6], c); for (const k of [-4, 0, 4]) b.line([[-102, -160], [-116, -162 + k]], c, 2.8); }
    else { b.taper([[-29, -160], [-41, -128], [-37, -96]], [13, 10, 6], c); oval(b, -37, -91, 4, 6.5, c); }
  }, 1.6, -1.1);
  robe(b, 0, 0, 1, '#d8863a', '#8a4420', '#ffd48c'); b.taper([[30, -160], [41, -128], [22, -108]], [14, 13, 9], '#d8863a'); curve(b, '#ffd48c', 1.3, 0.8, [36, -154], [46, -128], [26, -112]); oval(b, 18, -108, 5, 4, skin);
  // His hair in small curls, his eyes lowered, and his years.
  for (let i = 0; i < 26; i++) { const a = Math.PI * (1.04 + (i % 13) / 13.6), r = i < 13 ? 1 : 0.72; oval(b, Math.cos(a) * 10.8 * r, -194 + Math.sin(a) * 12.4 * r, 2.2, 2.2, '#4a3a44'); } for (const [u, v] of [[-3, -209], [3, -209], [0, -213], [0, -206]] as const) oval(b, u, v, 2.6, 2.6, '#4a3a44');
  for (const s of [-1, 1]) { curve(b, '#3a1c14', 1.3, 0.95, [s * 7.4, -190], [s * 4.6, -188.6], [s * 2, -190]); curve(b, '#3a1c14', 1, 0.7, [s * 7.6, -195], [s * 4.6, -197], [s * 2, -195]); curve(b, '#4a2618', 0.8, 0.6, [s * 7, -185], [s * 6, -180], [s * 7, -177]); }
  curve(b, '#4a2618', 1, 0.8, [0, -193], [0.8, -186], [-0.6, -184]); curve(b, '#4a2618', 1.1, 0.9, [-3.6, -180], [0, -178.6], [3.6, -180]);
};
/** One who has left home: a shaven head, a robe, and a bowl. */
const monk = (b: Brush, x: number, f: number, k: number, c: string, dark: string, light: string, skin: string, bowl: boolean): void => {
  figure(b, skin, '#ffdca0', (q) => { stands(b, q, x, f, k); b.taper([[x - 29 * k, f - 158 * k], [x - 40 * k, f - 128 * k], [x - 10 * k, f - 114 * k]], [12 * k, 10 * k, 6 * k], q); }, 1.4, -1);
  robe(b, x, f, k, c, dark, light); b.taper([[x + 29 * k, f - 158 * k], [x + 39 * k, f - 126 * k], [x + 10 * k, f - 112 * k]], [13 * k, 12 * k, 8 * k], c);
  if (bowl) { soft(b, '#2a1a20', [x - 16 * k, f - 126 * k], [x - 15 * k, f - 100 * k, x + 15 * k, f - 100 * k, x + 16 * k, f - 126 * k], [x + 6 * k, f - 122 * k, x - 6 * k, f - 122 * k, x - 16 * k, f - 126 * k]); curve(b, '#ffdca0', 1.3, 0.8, [x - 16 * k, f - 126 * k], [x, f - 123 * k], [x + 16 * k, f - 126 * k]); }
  else { oval(b, x, f - 120 * k, 5 * k, 9 * k, skin); curve(b, '#ffdca0', 1, 0.7, [x, f - 128 * k], [x, f - 112 * k]); }
};
export const MONKS = 4;
function monks(b: Brush): void {
  const all = [['#c8702e', '#7a3a1c', '#ffcf8a', '#6a3624', 1.1, true], ['#b85a2a', '#6a2e1c', '#ffc07a', '#4e2a22', 1.16, false], ['#d8903e', '#8a4c20', '#ffe0a0', '#7a4630', 1.06, true], ['#a84e30', '#5e2620', '#f8b47a', '#5a3026', 1.12, false]] as const;
  for (const [i, [c, d, l, s, k, bowl]] of all.entries()) monk(b, 64 + i * 128, 250, k, c, d, l, s, bowl);
}
/** Sanghamitta, the king's daughter. */
function nun(b: Brush): void {
  const skin = '#8a5038'; figure(b, skin, '#ffe6b0', (c) => { stands(b, c); for (const s of [-1, 1]) b.taper([[s * 29, -158], [s * 40, -130], [s * 4, -132]], [11, 9, 6], c); }, -1.6, -1.1);
  robe(b, 0, 0, 1, '#b8483a', '#6a1e28', '#ffb890'); for (const s of [-1, 1]) b.taper([[s * 30, -158], [s * 41, -130], [s * 12, -128]], [13, 13, 9], '#b8483a'); b.taper([[0, -124], [0, -136], [0, -150]], [9, 8, 4], skin); curve(b, '#ffe6b0', 1, 0.8, [0, -124], [0, -148]);
  for (const s of [-1, 1]) { curve(b, '#3a1814', 1.2, 0.95, [s * 7, -190], [s * 4.6, -188.8], [s * 2.2, -190]); curve(b, '#3a1814', 0.9, 0.7, [s * 7, -195], [s * 4.6, -196.6], [s * 2.2, -195]); } curve(b, '#5a2a1c', 1, 0.9, [-3, -180], [0, -179], [3, -180]);
}

/** A house of the village: clay below, straw above. */
function cottage(b: Brush): void {
  const r = dice(701);
  b.shape([[-92, 2], [-88, -78], [88, -78], [92, 2]], b.grad(-90, 0, 90, 0, [[0, '#7a4636'], [0.6, '#b0704a'], [1, '#d89860']])); b.shape(through([[-20, 2], [-19, -54], [0, -62], [19, -54], [20, 2]], 5), '#3a1e22'); b.glow(0, -20, 46, '#ffb050', 0.8);
  for (const x of [-56, 56]) { b.shape([[x - 11, -34], [x - 11, -54], [x + 11, -54], [x + 11, -34]], '#3a1e22'); b.glow(x, -44, 18, '#ffb050', 0.6); }
  b.shape(through([[-124, -62], [-92, -108], [-48, -152], [0, -166], [48, -152], [92, -108], [124, -62], [0, -74], [-124, -62]], 8), b.grad(0, -166, 0, -60, [[0, '#e8b868'], [0.6, '#a8743e'], [1, '#5e3a2c']]));
  for (let i = 0; i < 90; i++) { const u = r.in(-1, 1), y = r.in(-150, -76), x = u * (30 + (y + 166) * 0.96); b.line([[x, y], [x + u * 9, y + r.in(8, 20)]], i % 3 ? '#6a4228' : '#ffdf98', 1.1, 0.5); }
  curve(b, '#ffe6a8', 2, 0.7, [-92, -108], [-48, -152], [0, -166], [48, -152]);
}
/** A piece of the wall of thick timber posts, as the diggers found it under Patna. */
function stakes(b: Brush): void {
  const r = dice(702);
  for (let i = 0; i < 13; i++) { const x = -144 + i * 24, h = 150 + r.in(-5, 5); b.shape([[x - 12, 4], [x - 12, -h + 9], [x, -h - 9], [x + 12, -h + 9], [x + 12, 4]], b.grad(x - 12, 0, x + 12, 0, [[0, '#4e2c26'], [0.55, '#9a6440'], [1, '#d09a62']])); b.line([[x - 11, -h + 8], [x, -h - 8]], '#ffdca0', 1.4, 0.7); for (let k = 0; k < 4; k++) { const u = x + r.in(-8, 8), v = -r.in(20, 130); b.line([[u, v], [u + r.in(-1, 1), v + r.in(12, 30)]], '#3a1e20', 1, 0.5); } }
  for (const y of [-112, -42]) { b.line([[-156, y], [156, y]], '#5e3628', 12); b.line([[-156, y - 5], [156, y - 5]], '#f0bc7c', 1.6, 0.8); for (let i = 0; i < 13; i++) oval(b, -144 + i * 24, y, 2.4, 2.4, '#2a1418'); }
}
/** A timber tower with its gate. */
function tower(b: Brush): void {
  const beam = '#5e3628', light = '#f8cc8c', body = b.grad(-70, 0, 70, 0, [[0, '#5a322a'], [0.6, '#a86c44'], [1, '#dca46a']]);
  b.shape([[-70, 4], [-62, -214], [62, -214], [70, 4]], body); b.shape(through([[-36, 4], [-34, -84], [-22, -112], [0, -124], [22, -112], [34, -84], [36, 4]], 5), '#2a1420'); curve(b, GOLD, 2.4, 0.9, [-38, 2], [-36, -84], [-23, -115], [0, -128], [23, -115], [36, -84], [38, 2]);
  for (const y of [-140, -214]) { b.line([[-78, y], [78, y]], beam, 11); b.line([[-78, y - 5], [78, y - 5]], light, 1.8, 0.9); }
  for (let i = -2; i <= 2; i++) { b.shape(through([[i * 24 - 7, -152], [i * 24 - 7, -180], [i * 24, -190], [i * 24 + 7, -180], [i * 24 + 7, -152]], 4), '#33191f'); b.glow(i * 24, -164, 14, '#ffc060', 0.7); }
  // Two more storeys, each under a roof like a barrel, as the old reliefs show them.
  for (const [y, w, h] of [[-219, 70, 40], [-292, 48, 30]] as const) { b.shape([[-w * 0.86, y], [-w * 0.86, y - h], [w * 0.86, y - h], [w * 0.86, y]], body); for (let i = -2; i <= 2; i++) { b.line([[i * w * 0.36, y], [i * w * 0.36, y - h]], beam, 4); } b.line([[-w, y - h * 0.4], [w, y - h * 0.4]], light, 1.6, 0.7); soft(b, '#8a4a34', [-w * 1.15, y - h], [-w * 1.1, y - h - 34, -w * 0.5, y - h - 40, 0, y - h - 42], [w * 0.5, y - h - 40, w * 1.1, y - h - 34, w * 1.15, y - h], [w * 0.5, y - h + 6, -w * 0.5, y - h + 6, -w * 1.15, y - h]); curve(b, light, 2, 0.9, [-w * 1.1, y - h - 6], [-w * 0.6, y - h - 35], [0, y - h - 41], [w * 0.6, y - h - 35], [w * 1.1, y - h - 6]); }
  for (const x of [-26, 0, 26]) { b.line([[x, -360], [x, -380]], GOLD, 2.4); oval(b, x, -366, 4, 5, GOLD); }
}
/** People at work on the bank, six on one plate: with a log, with a mallet, digging, tying a raft of basketwork, pointing over the water, and with a bundle. */
export const LABOUR = 6;
function labour(b: Brush): void {
  const at = (i: number) => 64 + i * 128, rim = '#ffd49a', f = 250, dark = '#3a1c24';
  person(b, at(0), f, 186, 'man', dark, { arms: 'up', top: 'turban', rim }); b.line([[at(0) - 60, 52], [at(0) + 60, 42]], '#6a3e2a', 15); b.line([[at(0) - 60, 46], [at(0) + 60, 36]], '#f0bc80', 2, 0.9); oval(b, at(0) + 60, 42, 4, 7.5, '#e0a468');
  person(b, at(1), f, 190, 'man', '#4a2224', { arms: 'offer', top: 'bun', rim }); b.line([[at(1) + 40, 124], [at(1) + 52, 70]], '#8a5636', 4); b.line([[at(1) + 38, 66], [at(1) + 62, 74]], '#a8683e', 15);
  person(b, at(2), f, 196, 'bend', dark, { arms: 'dip', rim }); b.line([[at(2) + 44, 214], [at(2) + 30, 250]], '#a8683e', 4);
  person(b, at(3) - 10, f, 190, 'sit', '#3c2030', { rim }); b.g.strokeStyle = '#d8a058'; b.g.lineWidth = 3; for (let k = 0; k < 5; k++) { b.g.beginPath(); b.g.ellipse(at(3) + 26, 236, 40 - k * 7, 13 - k * 2.2, 0, 0, 7); b.g.stroke(); } for (let k = 0; k < 8; k++) b.line([[at(3) + 26, 236], [at(3) + 26 + Math.cos(k * 0.785) * 39, 236 + Math.sin(k * 0.785) * 12]], '#8a5630', 1.6); b.taper([[at(3) - 20, 172], [at(3) + 6, 196], [at(3) + 24, 222]], [9, 8, 5], '#3c2030');
  person(b, at(4), f, 188, 'man', '#2c2034', { arms: 'down', top: 'turban', rim }); b.taper([[at(4) + 18, 108], [at(4) + 40, 92], [at(4) + 60, 84]], [9, 7, 4], '#2c2034');
  person(b, at(5), f, 178, 'woman', '#6a2434', { arms: 'up', rim }); soft(b, '#c88a4a', [at(5) - 30, 66], [at(5) - 36, 36, at(5) + 36, 36, at(5) + 30, 66], [at(5) + 14, 74, at(5) - 14, 74, at(5) - 30, 66]); for (const k of [-10, 6]) curve(b, '#6a3a24', 2, 0.8, [at(5) + k, 42], [at(5) + k + 3, 56], [at(5) + k, 70]);
}

/** Ashoka, with the great turban that kings wear on the oldest reliefs. */
function ashoka(b: Brush): void {
  const skin = '#8a4c30', rim = '#ffe2a8';
  figure(b, skin, rim, (c) => {
    soft(b, c, [-20, -116], [-34, -76, -36, -40, -32, -12], [-22, -3, -10, -5, -4, -10], [0, -40, 2, -50, 4, -10], [12, -3, 26, -3, 32, -12], [36, -46, 32, -82, 20, -116]); oval(b, -17, -3, 12, 4, c); oval(b, 18, -3, 12, 4, c);
    soft(b, c, [-37, -160], [-29, -173, -12, -173, -6, -177], [-2, -179, 2, -179, 6, -177], [12, -173, 29, -173, 37, -160], [33, -140, 26, -128, 23, -110], [6, -106, -8, -106, -23, -110], [-26, -128, -33, -140, -37, -160]); oval(b, 0, -191, 12, 15, c);
    b.taper([[-33, -160], [-46, -130], [-38, -98]], [14, 11, 7], c); b.taper([[33, -160], [45, -132], [10, -138]], [14, 11, 7], c);
  }, 1.6, -1.1);
  b.shape(through([[-23, -118], [0, -111], [23, -118], [34, -70], [30, -16], [3, -26], [-30, -16], [-34, -70], [-23, -118]], 8), '#f0e2c4'); for (let i = -3; i <= 3; i++) curve(b, i % 2 ? '#a8845e' : '#fffaf0', 1.3, 0.75, [i * 6, -114], [i * 8.4, -68], [i * 8.8, -20]);
  curve(b, '#c83a3a', 8, 1, [-23, -117], [0, -110], [23, -117]); curve(b, GOLD, 2, 1, [-23, -121], [0, -114], [23, -121]); b.taper([[2, -110], [6, -80], [2, -48]], [12, 9, 13], '#c83a3a');
  b.taper([[-34, -162], [-4, -140], [26, -118]], [9, 13, 8], '#c83a3a'); curve(b, GOLD, 1.5, 0.9, [-34, -167], [-2, -146], [28, -124]); b.taper([[33, -160], [45, -132], [10, -138]], [14, 11, 7], skin);
  for (const k of [11, 18, 25]) curve(b, k === 18 ? '#fff4d8' : GOLD, 2, 0.95, [-k, -167], [0, -165 + k * 0.9], [k, -167]); for (const s of [-1, 1]) { oval(b, s * 13, -183, 3.4, 4.4, GOLD); b.line([[s * 36, -150], [s * 47, -146]], GOLD, 3.6); }
  turban(b, 0, -199, 1);
  for (const s of [-1, 1]) { curve(b, '#2a1010', 1.4, 0.95, [s * 8, -191], [s * 5, -192.4], [s * 2, -191]); curve(b, '#2a1010', 1.6, 0.9, [s * 8.6, -195.6], [s * 5, -197.4], [s * 2, -195.4]); curve(b, '#241014', 2, 0.95, [0, -183], [s * 4, -184], [s * 8.6, -186]); } curve(b, '#4a2018', 1, 0.8, [0, -192], [1, -186], [-1, -185]); curve(b, '#4a2018', 1.1, 0.8, [-3, -179.6], [0, -179], [3, -179.6]);
}
function turban(b: Brush, x: number, y: number, k: number): void {
  const q = (u: number, v: number): P => [x + u * k, y + v * k];
  soft(b, '#f4e6c8', q(-15, 2), [...q(-22, -12), ...q(-14, -25), ...q(0, -24)], [...q(14, -25), ...q(22, -12), ...q(15, 2)], [...q(6, -4), ...q(-6, -4), ...q(-15, 2)]); oval(b, x, y - 28 * k, 10 * k, 10 * k, '#f4e6c8');
  for (const [u, v] of [[-13, -3], [-15, -9], [-13, -16]] as const) curve(b, '#c84a3a', 1.6 * k, 0.8, q(u, v), q(0, v - 5), q(-u, v)); for (const v of [-32, -26]) curve(b, '#c84a3a', 1.5 * k, 0.8, q(-9, v), q(0, v - 3), q(9, v)); oval(b, x, y - 19 * k, 4 * k, 4 * k, GOLD); oval(b, x, y - 19 * k, 1.8 * k, 1.8 * k, '#c83a3a');
}
/** The king from behind, to the waist: with both arms raised under the vase, or with his hands joined before him. */
const fromBehind = (lifts: boolean) => (b: Brush): void => {
  const skin = '#7a402a';
  figure(b, skin, '#ffe6b0', (c) => {
    soft(b, c, [-66, -96], [-52, -118, -24, -120, -13, -126], [-4, -130, 4, -130, 13, -126], [24, -120, 52, -118, 66, -96], [62, -50, 52, -20, 50, 30], [20, 34, -20, 34, -50, 30], [-52, -20, -62, -50, -66, -96]); oval(b, 0, -152, 22, 28, c);
    if (lifts) for (const s of [-1, 1]) { b.taper([[s * 56, -98], [s * 78, -150], [s * 46, -214]], [26, 20, 12], c); oval(b, s * 42, -220, 8, 10, c); }
    else for (const s of [-1, 1]) b.taper([[s * 58, -98], [s * 84, -54], [s * 44, -30]], [26, 21, 14], c);
  }, 2.2, -1.6);
  b.taper([[56, -106], [0, -62], [-50, 0]], [18, 27, 17], '#c83a3a'); curve(b, GOLD, 2.6, 0.9, [60, -98], [6, -50], [-42, 12]); curve(b, '#4a2018', 2, 0.5, [0, -104], [-2, -50], [0, 20]); curve(b, GOLD, 3.4, 0.9, [-22, -118], [0, -108], [22, -118]);
  for (const s of [-1, 1]) { b.line(lifts ? [[s * 64, -128], [s * 84, -134]] : [[s * 62, -76], [s * 82, -84]], GOLD, 5); oval(b, s * 22, -142, 5, 7, GOLD); }
  turban(b, 0, -164, 1.9);
};

/** A leaf of the pipal: a heart with a long tip. */
const leaf = (b: Brush, x: number, y: number, k: number, turn: number, c: string, vein: string): void => { const { g } = b; g.save(); g.translate(x, y); g.rotate(turn); soft(b, c, [0, 0], [-9 * k, -7 * k, -12 * k, 8 * k, -2 * k, 13 * k], [0, 16 * k, 0, 18 * k, 0, 22 * k], [0, 18 * k, 0, 16 * k, 2 * k, 13 * k], [12 * k, 8 * k, 9 * k, -7 * k, 0, 0]); b.line([[0, 0], [0, 17 * k]], vein, 0.9 * k, 0.7); g.restore(); };
/** The great tree under which the Buddha awoke, with its stone seat and the flags that people tie to it. */
function bodhi(b: Brush): void {
  const r = dice(703), bark = '#6a4636', light = '#ffdca0';
  for (const [x, y, w] of [[-170, -330, 20], [-90, -410, 20], [20, -430, 22], [130, -380, 20], [200, -290, 18]] as const) b.taper([[x * 0.1, -120], [x * 0.5, y * 0.62], [x, y]], [36, w, 5], bark);
  for (let i = 0; i < 9; i++) b.taper([[-34 + i * 8.5, -170], [-30 + i * 7.6 + r.in(-4, 4), -80], [-66 + i * 17, 6]], [15, 13, 17], i % 2 ? '#7a5240' : '#5a3a30'); for (let i = 0; i < 12; i++) curve(b, i % 3 ? '#38221f' : light, 1.4, 0.55, [-30 + i * 5.4, -160], [-28 + i * 5 + r.in(-3, 3), -80], [-44 + i * 8, -4]);
  const heart = [[-170, -320, 84], [-96, -392, 92], [10, -432, 104], [118, -388, 92], [196, -300, 80], [-40, -320, 92], [74, -310, 92]] as const;
  for (const [x, y, q] of heart) for (let i = 0; i < 20; i++) { const a = r.in(0, 6.28), d = Math.sqrt(r.next()) * q; oval(b, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.72, 22, 15, ['#1f4438', '#285444', '#1a3a34'][i % 3]!); }
  for (const pass of [0, 1, 2]) for (const [x, y, q] of heart) for (let i = 0; i < 44; i++) { const a = r.in(0, 6.28), d = Math.sqrt(r.next()) * q * 1.12, u = x + Math.cos(a) * d, v = y + Math.sin(a) * d * 0.76, up = (y - v) / q + (x - u) / (q * 2.6); leaf(b, u, v, r.in(0.7, 1.15), r.in(-0.6, 0.6), up > 0.3 ? ['#a8c868', '#d8d878', '#88b45c'][pass]! : ['#3c7450', '#4c8a58', '#2e6048'][pass]!, '#f0f0b0'); }
  b.shape([[-120, 6], [-112, -26], [112, -26], [120, 6]], b.grad(0, -26, 0, 6, [[0, '#f0d0a0'], [1, '#8a5e4c']])); b.line([[-112, -26], [112, -26]], '#fff0cc', 2, 0.9); for (let i = -5; i <= 5; i++) leaf(b, i * 20, -18, 0.55, 0, '#a8705a', '#fff0cc');
  for (const [x0, y0, x1, y1] of [[-150, -230, -20, -190], [20, -190, 160, -226]] as const) { curve(b, '#f8e0b0', 1.4, 0.8, [x0, y0], [(x0 + x1) / 2, Math.max(y0, y1) + 24], [x1, y1]); for (let i = 1; i < 9; i++) { const t = i / 9, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * 3.14) * 26; b.shape([[x - 6, y], [x + 6, y], [x + 5, y + 19], [x - 5, y + 19]], ['#3a6ab0', '#f0c04a', '#d8483a', '#fff6e4', '#e8843a'][i % 5]!); } }
}
/** The branch that parted from it. */
function branch(b: Brush): void {
  const r = dice(704);
  for (const [x, y] of [[-46, -176], [-20, -218], [14, -232], [44, -190], [58, -148], [-56, -138]] as const) b.taper([[0, -74], [x * 0.4, y * 0.64], [x, y]], [9, 6, 2], '#7a5240');
  for (const [x, y] of [[-46, -176], [-20, -218], [14, -232], [44, -190], [58, -148], [-56, -138], [0, -170], [20, -150], [-24, -150]] as const) for (let i = 0; i < 9; i++) leaf(b, x + r.in(-24, 24), y + r.in(-22, 14), r.in(0.8, 1.2), r.in(-0.7, 0.7), ['#4c8a58', '#88b45c', '#c8d470', '#3c7450'][i % 4]!, '#f8f8c0');
}
/** The vase of gold that stands ready for it. */
function vase(b: Brush): void {
  soft(b, '#f0b850', [-30, -80], [-46, -66, -54, -30, -28, -6], [-18, 2, 18, 2, 28, -6], [54, -30, 46, -66, 30, -80], [12, -74, -12, -74, -30, -80]); soft(b, '#9a5a2c', [14, -78], [34, -64, 40, -28, 12, -2], [30, 2, 50, -26, 48, -44], [46, -62, 38, -74, 30, -80]); curve(b, '#fff6c8', 4, 0.9, [-31, -62], [-38, -40], [-26, -16]); curve(b, '#fff0b0', 3, 1, [-32, -81], [0, -75], [32, -81]); for (let i = -3; i <= 3; i++) leaf(b, i * 11, -52 + Math.abs(i) * 1.4, 0.7, 0, '#c87a34', '#fff0b0');
}
/** A ship of that time, with one sail and a deck for the tree. */
function ship(b: Brush): void {
  const wood = b.grad(0, -60, 0, 30, [[0, '#c07a48'], [1, '#4a2628']]), r = dice(705);
  b.taper([[-70, -50], [-70, -330]], [9, 5], '#6a3e2c'); b.line([[-72, -320], [-206, -60]], '#e8c898', 1.3, 0.7); b.line([[-68, -320], [188, -76]], '#e8c898', 1.3, 0.7);
  b.shape(through([[-168, -306], [-70, -314], [28, -306], [40, -210], [22, -118], [-70, -106], [-162, -118], [-178, -210], [-168, -306]], 10), b.grad(-170, 0, 40, 0, [[0, '#d89a70'], [0.5, '#fff0d0'], [1, '#e8b488']])); for (let i = -3; i <= 3; i++) curve(b, '#a86a4c', 1.2, 0.5, [-70 + i * 27, -308], [-70 + i * 31, -210], [-70 + i * 26, -112]);
  // A wheel on the sail.
  b.g.strokeStyle = '#c8503a'; b.g.lineWidth = 5; b.g.beginPath(); b.g.ellipse(-70, -212, 40, 42, 0, 0, 7); b.g.stroke(); for (let i = 0; i < 12; i++) b.line([[-70, -212], [-70 + Math.cos(i * 0.5236) * 39, -212 + Math.sin(i * 0.5236) * 41]], '#c8503a', 2.4); oval(b, -70, -212, 8, 8, '#c8503a');
  b.shape(through([[-250, -96], [-218, -56], [-120, -42], [60, -42], [180, -58], [226, -120], [222, -60], [190, 0], [110, 28], [-130, 28], [-210, 0], [-250, -96]], 10), wood); for (const k of [0, 14, 28, 42]) curve(b, k ? '#3a1c20' : '#ffdca0', k ? 1.4 : 2.6, 0.8, [-236 + k * 0.8, -70 + k], [-120, -40 + k], [60, -40 + k], [200 - k * 0.3, -66 + k]);
  soft(b, '#c07a48', [222, -116], [232, -150, 262, -150, 262, -126], [254, -134, 244, -126, 236, -104], [232, -106, 226, -110, 222, -116]); oval(b, 250, -140, 2.4, 2.4, '#fff0c8'); soft(b, '#f4f0e4', [156, -44], [166, -54, 188, -52, 198, -40], [184, -30, 166, -32, 156, -44]); oval(b, 180, -42, 5, 6, '#2a1420');
  for (let i = 0; i < 9; i++) { const x = -150 + i * 34; b.line([[x, -10], [x - 26, 46]], '#a86c44', 3.4); oval(b, x, -12, 4, 4, '#2a1420'); } for (const [x0, x1] of [[10, 170]] as const) for (let x = x0; x <= x1; x += 20) b.line([[x, -46], [x, -64 - r.in(0, 2)]], '#e0a868', 3); b.line([[6, -66], [174, -68]], '#ffdca0', 2.6, 0.9);
}

/** One bay of the store at Patna: racks up to the roof, and on each shelf the balls, every one in its cup of clay. */
function rack(b: Brush): void {
  const r = dice(706);
  b.shape([[-150, -470], [150, -470], [150, 4], [-150, 4]], '#22141c');
  for (let k = 0; k < 11; k++) { const y = -8 - k * 42; for (let i = 0; i < 12; i++) { const x = -131 + i * 23.8 + r.in(-1, 1), c = ['#7a4a30', '#8a5636', '#6a3e2c'][Math.floor(r.next() * 3)]!; oval(b, x, y - 11, 10.6, 10.8, c); oval(b, x - 3, y - 15, 4, 3.4, '#c88a5a'); soft(b, '#b8704a', [x - 10, y - 5], [x - 8, y + 2, x + 8, y + 2, x + 10, y - 5], [x + 4, y - 2, x - 4, y - 2, x - 10, y - 5]); } b.line([[-150, y + 3], [150, y + 3]], '#6a4030', 6); b.line([[-150, y], [150, y]], '#e0a468', 1.3, 0.8); }
  for (const x of [-148, 0, 148]) { b.line([[x, 4], [x, -470]], '#7a4a34', 9); b.line([[x - 3, 4], [x - 3, -470]], '#f0b47c', 1.6, 0.7); }
}
/** One of the small boys who creep along the racks and turn the balls. */
function climber(b: Brush): void {
  figure(b, '#1e1018', '#ffcf94', (c) => { oval(b, 2, -92, 10, 12, c); soft(b, c, [-14, -78], [-6, -84, 10, -84, 16, -76], [16, -58, 12, -46, 12, -36], [4, -32, -6, -32, -12, -36], [-12, -48, -18, -62, -14, -78]); b.taper([[13, -74], [28, -92], [34, -116]], [7, 6, 4], c); b.taper([[-12, -74], [-26, -62], [-30, -80]], [7, 6, 4], c); b.taper([[8, -38], [22, -26], [16, 0]], [11, 8, 5], c); b.taper([[-7, -38], [-18, -20], [-12, -2]], [11, 8, 5], c); }, 1.5, -1.1);
  b.shape(through([[-13, -48], [13, -48], [17, -28], [0, -22], [-17, -28], [-13, -48]], 5), '#e8d8bc'); oval(b, 34, -122, 8, 8, '#8a5636'); oval(b, 32, -125, 3, 2.6, '#d89a68');
}
/** At work in the store, four on one plate: a man with a tray on his head, one who sits and makes a ball, an overseer, and the Company's man with his book. */
export const STORE = 4;
function store(b: Brush): void {
  const at = (i: number) => 64 + i * 128, f = 250, rim = '#ffcf94';
  person(b, at(0), f, 184, 'man', '#241420', { arms: 'up', rim }); b.line([[at(0) - 42, 52], [at(0) + 42, 52]], '#8a5636', 7); for (let i = 0; i < 6; i++) oval(b, at(0) - 34 + i * 13.6, 43, 7, 7, i % 2 ? '#7a4a30' : '#96603c');
  person(b, at(1), f, 200, 'sit', '#2c1a28', { arms: 'teach', top: 'turban', rim }); b.shape([[at(1) + 22, 214], [at(1) + 58, 214], [at(1) + 54, 250], [at(1) + 26, 250]], '#6a4030'); oval(b, at(1) + 40, 206, 10, 9, '#8a5636');
  person(b, at(2), f, 196, 'man', '#3a2430', { arms: 'staff', top: 'turban', beard: true, rim }); b.taper([[at(2) - 20, 104], [at(2), 126], [at(2) + 19, 148]], [8, 10, 7], '#b8443a');
  person(b, at(3), f, 200, 'trousers', '#20283c', { arms: 'offer', top: 'hat', rim }); b.shape([[at(3) + 26, 104], [at(3) + 58, 98], [at(3) + 60, 120], [at(3) + 28, 126]], '#f4e6c8'); for (const k of [6, 12]) b.line([[at(3) + 30, 103 + k], [at(3) + 56, 98 + k]], '#6a4a3c', 1.2);
}
/** One of the great boats of the opium fleet, seen from ahead, all sails set. */
function patela(b: Brush): void {
  const sail = (x: number, y: number, w: number, h: number, c0: string, c1: string) => { b.shape(through([[x - w * 0.9, y - h], [x, y - h - 5], [x + w * 0.9, y - h], [x + w * 1.08, y - h * 0.45], [x + w, y], [x, y + h * 0.13], [x - w, y], [x - w * 1.08, y - h * 0.45], [x - w * 0.9, y - h]], 8), b.grad(x - w, 0, x + w, 0, [[0, c0], [0.55, c1], [1, c0]])); for (let i = -2; i <= 2; i++) curve(b, '#6a4438', 1, 0.4, [x + i * w * 0.34, y - h], [x + i * w * 0.42, y - h * 0.45], [x + i * w * 0.36, y + 2]); b.line([[x - w, y - h], [x + w, y - h]], '#4a2a24', 3.6); };
  b.taper([[0, -30], [0, -372]], [9, 4], '#4a2a24');
  sail(0, -66, 92, 150, '#b88464', '#f8deb4'); sail(0, -226, 64, 76, '#a87658', '#f0d0a4'); sail(0, -312, 38, 42, '#9a6a50', '#e8c498');
  for (const s of [-1, 1]) for (const y of [-366, -222]) b.line([[0, y], [s * 62, -22]], '#d8b088', 1, 0.6);
  soft(b, '#3a2024', [-66, -34], [-62, 6, -34, 24, 0, 26], [34, 24, 62, 6, 66, -34], [30, -24, -30, -24, -66, -34]); curve(b, '#f0b884', 2.6, 0.9, [-66, -34], [0, -25], [66, -34]); for (const k of [10, 20]) curve(b, '#8a5a44', 1.4, 0.7, [-60 + k * 0.5, -28 + k], [0, -16 + k], [60 - k * 0.5, -28 + k]);
  for (let i = -2; i <= 2; i++) { b.shape([[i * 21 - 9, -32], [i * 21 - 9, -50], [i * 21 + 9, -50], [i * 21 + 9, -32]], '#8a5a3c'); b.line([[i * 21 - 9, -50], [i * 21 + 9, -50]], '#ffdca0', 1.4, 0.8); }
  b.line([[0, -372], [0, -398]], '#4a2a24', 2.4); b.shape(through([[0, -398], [18, -393], [34, -397], [34, -381], [18, -377], [0, -382]], 4), '#c83a3a'); b.line([[0, -390], [34, -389]], '#fff4e0', 3, 0.9);
}
/** The small boat that goes before them. A man beats a drum, so that everybody else gets out of the way. */
function drum(b: Brush): void {
  const rim = '#ffcf94';
  person(b, -62, -8, 92, 'man', '#2a1822', { arms: 'staff', top: 'turban', rim, flip: true }); person(b, 34, -10, 124, 'sit', '#33202c', { top: 'turban', rim }); oval(b, 66, -24, 17, 15, '#8a3a2c'); oval(b, 66, -34, 17, 6, '#f4e2c0'); b.taper([[44, -54], [54, -58], [66, -40]], [6, 5, 3], '#33202c'); b.taper([[28, -52], [44, -68], [58, -58]], [6, 5, 3], '#33202c');
  soft(b, '#2a161e', [-116, -24], [-80, 14, 80, 14, 122, -28], [84, -8, -76, -8, -116, -24]); curve(b, '#f0b884', 2, 0.9, [-116, -24], [-70, -9], [76, -9], [122, -28]);
}

/** Saris, lit from in front. */
const sari = (b: Brush, x: number, f: number, k: number, c: string, dark: string, border: string, arms: 'soop' | 'joined' | 'head'): void => {
  const q = (u: number, v: number): P => [x + u * k, f + v * k], skin = '#6a3424';
  figure(b, c, '#ffe2a0', (w) => {
    b.shape(through([q(-18, -112), q(-30, -66), q(-34, -4), q(0, 2), q(34, -4), q(29, -66), q(19, -112), q(29, -132), q(27, -150), q(13, -158), q(15, -182), q(0, -196), q(-15, -182), q(-13, -158), q(-27, -150), q(-29, -132), q(-18, -112)], 6), w);
    if (arms === 'soop') for (const u of [0, 1]) b.taper([q(20 - u * 30, -146), q(36 - u * 10, -120), q(58, -132)], [11 * k, 9 * k, 5 * k], w);
    if (arms === 'joined') for (const s of [-1, 1]) b.taper([q(s * 25, -148), q(s * 37, -122), q(s * 3, -126)], [11 * k, 9 * k, 5 * k], w);
    if (arms === 'head') for (const s of [-1, 1]) b.taper([q(s * 24, -148), q(s * 42, -176), q(s * 24, -212)], [11 * k, 9 * k, 5 * k], w);
  }, 1.5, -1.1);
  oval(b, x, f - 174 * k, 9 * k, 12 * k, skin); b.line([q(0, -189), q(0, -178)], '#ff6a2a', 3 * k); oval(b, x, f - 176 * k, 1.8 * k, 1.8 * k, '#ffe0a0'); curve(b, border, 2.6 * k, 0.95, q(-13, -156), q(-14, -178), q(0, -193), q(14, -178), q(13, -156));
  for (let i = -3; i <= 3; i++) curve(b, i % 2 ? dark : border, 1.2 * k, 0.6, q(i * 4.4, -108), q(i * 7, -60), q(i * 9, -6)); b.taper([q(-22, -150), q(2, -124), q(22, -92)], [7 * k, 10 * k, 7 * k], dark); curve(b, border, 1.8 * k, 0.9, q(-23, -154), q(3, -129), q(24, -98)); curve(b, border, 3 * k, 0.9, q(-33, -8), q(0, -3), q(33, -8));
  if (arms === 'joined') { b.taper([q(0, -118), q(0, -130), q(1, -144)], [8 * k, 7 * k, 3 * k], skin); }
};
/** A winnowing basket with fruit, sweet cakes and a lamp. */
const soop = (b: Brush, x: number, y: number, k: number): void => {
  for (const [u, v, r, c] of [[-16, -9, 8, '#f0a030'], [-4, -13, 8, '#e0c040'], [9, -11, 8, '#d8502c'], [18, -8, 6, '#8ab04a'], [2, -6, 7, '#c8803c']] as const) { oval(b, x + u * k, y + v * k, r * k, r * k, c); oval(b, x + (u - 2) * k, y + (v - 3) * k, r * 0.3 * k, r * 0.3 * k, '#fff4d0'); }
  for (const u of [-10, 12]) b.taper([[x + u * k, y - 8 * k], [x + (u + 3) * k, y - 24 * k], [x + (u + 12) * k, y - 32 * k]], [5 * k, 4 * k, 1.5 * k], '#f4d050');
  soft(b, '#d89c50', [x - 30 * k, y - 8 * k], [x - 26 * k, y + 8 * k, x + 26 * k, y + 8 * k, x + 30 * k, y - 8 * k], [x + 14 * k, y - 2 * k, x - 14 * k, y - 2 * k, x - 30 * k, y - 8 * k]); for (let i = -4; i <= 4; i++) b.line([[x + i * 6 * k, y - 3 * k], [x + i * 5 * k, y + 4 * k]], '#7a4a28', 1.2 * k, 0.7); curve(b, '#ffe6a8', 1.6 * k, 0.9, [x - 30 * k, y - 8 * k], [x, y - 2 * k], [x + 30 * k, y - 8 * k]); b.glow(x, y - 22 * k, 16 * k, '#ffc860', 1); oval(b, x, y - 21 * k, 2 * k, 4 * k, '#fff8d8');
};
/** Those who keep Chhath, six on one plate. */
export const KEEPERS = 6;
function keepers(b: Brush): void {
  const at = (i: number) => 64 + i * 128, f = 252;
  sari(b, at(0) - 16, f, 1.14, '#f08a2a', '#b84a1e', '#fff0a8', 'soop'); soop(b, at(0) + 40, 102, 0.9);
  sari(b, at(1), f, 1.18, '#f0c02e', '#c8801e', '#d8342c', 'joined');
  person(b, at(2), f, 184, 'man', '#4a2430', { arms: 'up', rim: '#ffd890' }); b.shape([[at(2) - 20, 162], [at(2) + 20, 162], [at(2) + 23, 246], [at(2) - 23, 246]], '#fff0d0'); for (const k of [-10, 0, 10]) b.line([[at(2) + k, 166], [at(2) + k * 1.15, 242]], '#c89a78', 1.3, 0.8); soft(b, '#c88a44', [at(2) - 40, 34], [at(2) - 32, 66, at(2) + 32, 66, at(2) + 40, 34], [at(2) + 14, 42, at(2) - 14, 42, at(2) - 40, 34]); soft(b, '#f4d23a', [at(2) - 36, 34], [at(2) - 20, 14, at(2) + 20, 14, at(2) + 36, 34], [at(2) + 14, 42, at(2) - 14, 42, at(2) - 36, 34]); curve(b, '#d8342c', 2, 0.9, [at(2) - 26, 26], [at(2), 32], [at(2) + 26, 26]);
  sari(b, at(3), f, 1.14, '#d83a3a', '#8a1a2c', '#ffdc7a', 'head'); soop(b, at(3), 22, 1);
  person(b, at(4) - 8, f, 140, 'trousers', '#2c3a5c', { arms: 'offer', rim: '#ffd890' }); for (const k of [0, 9]) { b.line([[at(4) + 26 + k, 250], [at(4) + 34 + k, 30]], '#7a9a3c', 5); for (let y = 60; y < 250; y += 26) b.line([[at(4) + 24 + k + (250 - y) * 0.036, y], [at(4) + 30 + k + (250 - y) * 0.036, y]], '#d8e08a', 1.6); for (const s of [-1, 1]) curve(b, '#8ab84a', 3, 0.95, [at(4) + 34 + k, 34], [at(4) + 34 + k + s * 12, 8], [at(4) + 34 + k + s * 25, 26]); }
  sari(b, at(5), f, 1.12, '#e85a8a', '#9a2454', '#ffe6a0', 'joined');
}
/** Five stalks of sugar cane tied together at the top, and lamps below: the kosi, on the night between. */
function cane(b: Brush): void {
  for (let i = 0; i < 5; i++) { const x = -84 + i * 42; b.taper([[x, 2], [x * 0.45, -130], [x * -0.1, -236]], [7, 6, 5], i % 2 ? '#8aa040' : '#7a8a36'); for (let k = 1; k < 9; k++) { const t = k / 9, u = x * (1 - t) ** 1.1; b.line([[u - 4, -236 * t], [u + 4, -236 * t]], '#e0e890', 1.6, 0.9); } for (const s of [-1, 0, 1]) curve(b, '#9ac04e', 3.6, 0.95, [x * -0.1, -234], [x * -0.4 + s * 20, -284], [x * -0.8 + s * 46, -262 + Math.abs(s) * 8]); }
  soft(b, '#f4b428', [-20, -232], [-26, -210, 26, -210, 20, -232], [26, -246, -26, -246, -20, -232]); curve(b, '#d8342c', 3, 0.95, [-20, -226], [0, -220], [20, -226]);
  // An elephant of clay stands in the middle, with lamps on its back.
  soft(b, '#b8603a', [-32, 0], [-34, -24, -28, -42, -6, -44], [14, -46, 28, -40, 31, -28], [40, -26, 42, -10, 36, 0], [32, 0, 33, -12, 30, -14], [24, -10, 22, -6, 22, 0], [14, 0, 12, 0, 10, 0], [8, -12, -10, -12, -12, 0], [-18, 0, -26, 0, -32, 0]); curve(b, '#ffd69a', 1.8, 0.9, [-32, -14], [-26, -38], [-6, -43], [18, -41], [32, -28]); oval(b, 24, -30, 1.8, 1.8, '#2a1010');
  for (const [x, y] of [[-16, -48], [0, -50], [14, -49], [-62, -3], [-46, 1], [48, 1], [64, -3], [-78, -1], [80, -1]] as const) { soft(b, '#a8562e', [x - 7, y], [x - 5, y + 7, x + 5, y + 7, x + 7, y], [x + 3, y + 2, x - 3, y + 2, x - 7, y]); b.glow(x, y - 4, 20, '#ffb848', 1); oval(b, x, y - 4, 2.2, 4.6, '#fff6c8'); }
}
/** A woman from behind, to the waist in the water, who lifts her basket to the Sun. */
const lifts = (c: string, dark: string, fold: string, shawl: string) => (b: Brush): void => {
  figure(b, c, '#fff0b8', (w) => { b.shape(through([[-56, 10], [-52, -50], [-40, -110], [-52, -140], [-50, -172], [-24, -188], [-27, -226], [0, -254], [27, -226], [24, -188], [50, -172], [52, -140], [40, -110], [52, -50], [56, 10]], 8), w); for (const s of [-1, 1]) b.taper([[s * 46, -164], [s * 76, -214], [s * 50, -286]], [25, 20, 11], w); }, 2.4, -1.8);
  for (let i = -4; i <= 4; i++) curve(b, i % 2 ? dark : fold, 2, 0.6, [i * 5, -240], [i * 9, -150], [i * 12, 4]); b.taper([[-42, -176], [-4, -110], [30, -20]], [18, 28, 22], shawl); curve(b, '#fff0a8', 3.4, 0.95, [-50, -170], [-14, -104], [18, -14]); curve(b, '#fff0a8', 3, 0.8, [-34, -182], [-6, -116], [42, -24]); curve(b, '#ffe08a', 4, 0.95, [-27, -200], [-29, -228], [0, -252], [29, -228], [27, -200]);
  for (const s of [-1, 1]) { for (const k of [0, 6, 12]) b.line([[s * (62 - k * 0.7), -256 - k * 1.4], [s * (51 - k * 0.5), -258 - k * 1.4]], k === 6 ? '#d8342c' : '#ffe08a', 3.2); oval(b, s * 47, -291, 8, 10, '#6a3424'); } soop(b, 0, -296, 2);
};
/** Patna from the river: the great round granary of 1786 among the houses of today. */
const skyline = (granary: boolean) => (b: Brush): void => {
  const r = dice(707), wall = ['#a87868', '#c89878', '#8a6068', '#d8b088', '#987080'];
  for (let i = 0; i < 26; i++) { const x = -330 + i * 26 + r.in(-6, 6), w = r.in(20, 36), h = granary && Math.abs(x + 40) < 78 ? r.in(16, 30) : r.in(44, 118); b.shape([[x - w / 2, 4], [x - w / 2, -h], [x + w / 2, -h], [x + w / 2, 4]], wall[i % 5]!); b.line([[x + w / 2, 0], [x + w / 2, -h]], '#ffe2b0', 1.6, 0.7); for (let y = 10; y < h - 6; y += 11) for (let u = -w / 2 + 5; u < w / 2 - 3; u += 8) if (r.next() > 0.35) b.shape([[x + u, -y], [x + u + 4, -y], [x + u + 4, -y - 5], [x + u, -y - 5]], r.next() > 0.6 ? '#ffd890' : '#5a3a4c'); if (i % 4 === 1) { b.shape([[x - 6, -h], [x - 6, -h - 9], [x + 6, -h - 9], [x + 6, -h]], '#3a3040'); } }
  if (granary) { soft(b, '#f0dcb8', [-112, 2], [-110, -70, -84, -112, -40, -116], [4, -112, 30, -70, 32, 2], [0, 8, -80, 8, -112, 2]); soft(b, '#b88c78', [-20, -112], [10, -96, 30, -60, 32, 2], [20, 5, 10, 6, 0, 6], [6, -50, -2, -96, -20, -112]); b.shape([[-47, -114], [-47, -124], [-33, -124], [-33, -114]], '#f0dcb8'); curve(b, '#a87868', 2.4, 0.9, [-106, -20], [-70, -64], [-36, -112]); curve(b, '#fff6dc', 1.6, 0.9, [-112, -14], [-90, -80], [-40, -116]); b.shape(through([[-47, 4], [-47, -18], [-40, -25], [-33, -18], [-33, 4]], 4), '#4a2c38'); }
  for (let i = 0; i < 10; i++) { const x = -310 + i * 66 + hash(i, 3) * 20; soft(b, '#3c5a48', [x - 24, 4], [x - 30, -24, x - 10, -36, x, -34], [x + 14, -38, x + 30, -20, x + 24, 4], [x + 8, 8, x - 8, 8, x - 24, 4]); }
};

export const PATNA = {
  buddha: { box: () => [-50, -222, 102, 230], paint: buddha(false) },
  buddhaReach: { box: () => [-122, -222, 174, 230], paint: buddha(true) },
  monks: { box: () => [0, 0, 512, 256], paint: monks },
  nun: { box: () => [-50, -212, 100, 220], paint: nun },
  cottage: { box: () => [-130, -172, 260, 178], paint: cottage },
  stakes: { box: () => [-158, -168, 316, 174], paint: stakes },
  tower: { box: () => [-86, -386, 172, 392], paint: tower },
  labour: { box: () => [0, 0, 768, 256], paint: labour },
  ashoka: { box: () => [-56, -242, 112, 250], paint: ashoka },
  ashokaLifts: { box: () => [-96, -242, 192, 276], paint: fromBehind(true) },
  ashokaParts: { box: () => [-98, -242, 196, 276], paint: fromBehind(false) },
  bodhi: { box: () => [-310, -540, 620, 552], paint: bodhi },
  branch: { box: () => [-90, -266, 180, 200], paint: branch },
  vase: { box: () => [-58, -86, 114, 92], paint: vase },
  ship: { box: () => [-258, -338, 526, 390], paint: ship },
  rack: { box: () => [-153, -470, 306, 476], paint: rack },
  climber: { box: () => [-40, -134, 86, 138], paint: climber },
  store: { box: () => [0, 0, 512, 256], paint: store },
  patela: { box: () => [-104, -402, 208, 430], paint: patela },
  drum: { box: () => [-120, -106, 246, 116], paint: drum },
  keepers: { box: () => [0, 0, 768, 256], paint: keepers },
  cane: { box: () => [-112, -296, 224, 308], paint: cane },
  lifts: { box: () => [-92, -380, 184, 396], paint: lifts('#f08a2a', '#b84a1e', '#ffd060', '#d8542a') },
  liftsRed: { box: () => [-92, -380, 184, 396], paint: lifts('#d03a48', '#8a1a34', '#ff9a78', '#f0b040') },
  liftsGold: { box: () => [-92, -380, 184, 396], paint: lifts('#eab83a', '#b0701e', '#fff0a0', '#c83a5c') },
  skyline: { box: () => [-346, -128, 692, 138], paint: skyline(true) },
  roofs: { box: () => [-346, -128, 692, 138], paint: skyline(false) },
} as const satisfies Record<string, Plate>;
export const PATNA_EVEN = { monks: 1, labour: 1, store: 1, keepers: 1 } as const;
export const PATNA_LARGER = { buddha: 1.6, buddhaReach: 1.6, nun: 1.5, ashoka: 1.6, ashokaLifts: 1.3, ashokaParts: 1.3, branch: 1.4, vase: 1.4, lifts: 1.3, liftsRed: 1.3, liftsGold: 1.3 } as const;
