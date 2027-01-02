import { dice, person, type Brush, type P } from './brush.ts';
import { curve, oval, soft } from './plates3.ts';
import { who, type Look } from './plates9.ts';
import { sits } from './plates10.ts';
import type { Plate } from './plates.ts';

/** The still drawings of Nabadwip: Chaitanya as a boy, a young teacher and a monk, his mother and his friends, the proud scholar with his elephant, and those who sing. */
const GOLD = '#ffd684', FAIR = '#f2bc74', CURLS = '#1c1018';

/** Long black curls down to the shoulders. They go behind him. */
const curls = (b: Brush, y: number, wide: number, long: number): void => { const r = dice(1101); for (const s of [-1, 1]) for (let i = 0; i < 10; i++) { const u = i / 9, x = 7 + u * wide, w = r.in(2, 5); curve(b, i % 3 === 1 ? '#4a3038' : CURLS, 7.5, 1, [s * (2 + u * 7), y - 15 + u * 6], [s * (9 + u * 7), y - 6 + u * 8], [s * (11 + u * 9), y + long * 0.3], [s * (x - w), y + long * 0.55], [s * (x + w), y + long * (0.74 + u * 0.06)], [s * (x - w * 0.6), y + long * (1 - u * 0.1)]); } };
/** A garland of flowers, from both shoulders. */
const garland = (b: Brush, w: number, y: number, long: number, c: readonly [string, string] = ['#fff6dc', '#f4a83c']): void => { for (let i = 0; i <= 18; i++) { const a = (i / 18) * Math.PI; oval(b, Math.cos(a) * w, y + Math.sin(a) * long, 4.6, 4.4, c[i % 2]!); } };
/** The two upright lines on the brow of those who worship Vishnu. */
const tilak = (b: Brush, y: number, k = 1): void => { curve(b, '#fffbe8', 1.7 * k, 1, [-2.6 * k, y - 9 * k], [-2 * k, y], [0, y + 3 * k], [2 * k, y], [2.6 * k, y - 9 * k]); };
const NIMAI: Omit<Look, 'arms'> = { skin: FAIR, cloth: '#fff4dc', dark: '#c8a06c', light: '#e8943c', rim: '#fff4c8', hair: 'short', hairy: CURLS };
const gaura = (arms: Look['arms'], shawl = '#f0a040') => (b: Brush): void => { b.glow(0, -170, 90, '#ffd070', 0.5); curls(b, -198, 20, 54); who({ ...NIMAI, arms, shawl })(b); garland(b, 20, -164, 66); tilak(b, -198); };
/** After Katwa: no hair, one ochre cloth. */
const MONK: Omit<Look, 'arms'> = { skin: FAIR, cloth: '#e87c30', dark: '#a8441c', light: '#ffc078', rim: '#fff0c0', hair: 'short', hairy: '#e4a860' };
const monk = (arms: Look['arms'], staff = false) => (b: Brush): void => { b.glow(0, -170, 90, '#ffd070', 0.5); who({ ...MONK, arms, shawl: '#f09040' })(b); tilak(b, -198); if (staff) { b.line([[38, 0], [36, -236]], '#8c5a30', 5); b.line([[37, -230], [36, -190]], '#e87c30', 7); oval(b, 36, -98, 5, 5, FAIR); } };
/** The teacher among his pupils. */
const teaches = (b: Brush): void => { b.glow(0, -130, 110, '#ffd070', 0.4); curls(b, -164, 24, 58); sits({ skin: FAIR, cloth: '#fff0d4', light: '#e8943c', shawl: '#f0a040', hair: CURLS, arms: [[[-38, -120], [-54, -86], [-26, -56]], [[38, -120], [60, -106], [52, -142]]] })(b); tilak(b, -164, 1.2); };
const victorSits = (b: Brush): void => { sits({ skin: '#c88a58', cloth: '#7c2448', light: GOLD, shawl: '#c8303c', hair: '#3c2c34', beard: '#4c3a40', mark: '#ffd684', beads: '#ffd684', arms: [[[-38, -120], [-62, -104], [-78, -132]], [[38, -120], [62, -104], [78, -132]]] })(b); turban(b, -170, 1.25); };
const turban = (b: Brush, y: number, k: number): void => { soft(b, '#d83848', [-16 * k, y + 4], [-25 * k, y - 20 * k, 25 * k, y - 20 * k, 16 * k, y + 4], [6, y - 3, -6, y - 3, -16 * k, y + 4]); for (const i of [-1, 0, 1]) curve(b, GOLD, 1.6, 0.9, [-15 * k, y + 2 - i * 3], [i * 8, y - 9 * k], [14 * k, y - 2 - i * 3]); oval(b, 0, y - 6, 4 * k, 5 * k, GOLD); b.taper([[0, y - 10], [3, y - 26 * k], [12, y - 34 * k]], [3, 6, 1], '#fff4dc'); };
/** A widow: no red, no gold. */
const shachi = (arms: Look['arms']) => (b: Brush): void => { who({ sari: true, skin: '#d89c64', cloth: '#f4ecdc', dark: '#a8988c', light: '#dcc8b0', arms, hair: 'veil', hairy: '#a89c9c', low: true })(b); oval(b, 0, -197, 2.6, 2.6, '#d89c64'); };
const madhai = (b: Brush): void => { who({ skin: '#6c3c28', cloth: '#a87c4c', dark: '#5c3c28', light: '#e8cc9c', arms: [[[-30, -160], [-44, -130], [-34, -102]], [[30, -160], [56, -184], [50, -224]]], hair: 'locks', hairy: '#1a1014', beard: '#241418', shawl: '#8c2c34' })(b); soft(b, '#b85c34', [34, -232], [26, -258, 76, -262, 72, -232], [66, -218, 40, -216, 34, -232]); oval(b, 54, -250, 13, 4, '#5c2418'); for (const s of [-1, 1]) curve(b, '#14080c', 2.6, 1, [s * 2, -194], [s * 7, -197], [s * 12, -201]); };
const barber = (b: Brush): void => { who({ skin: '#8a5434', cloth: '#d4c0a0', dark: '#8c7458', light: '#fff0d0', arms: [[[-30, -160], [-44, -138], [-14, -172]], [[30, -160], [50, -138], [58, -116]]], hair: 'short', shawl: '#3c7c6c', low: true })(b); b.line([[56, -116], [70, -128]], '#5c3424', 5); b.shape([[68, -124], [92, -140], [88, -128], [72, -118]], '#dce8f0'); for (const s of [-1, 1]) for (const y of [-182, -174]) oval(b, s * 7, y, 1.7, 2.8, '#cfeaff'); };
/** An elephant in festive cloth, walking to the right, with a seat on its back. */
function gaj(b: Brush): void {
  const skin = '#7c7484', lit = '#b4a8b4', dark = '#4c4458', leg = (x: number, c: string): void => { b.taper([[x, -150], [x - 2, -76], [x + 1, -6]], [62, 46, 46], c); oval(b, x + 2, -5, 25, 8, c); for (const k of [-12, 0, 12]) oval(b, x + 8 + k, -4, 5, 4, '#dcd0d0'); };
  leg(-70, dark); leg(92, dark); soft(b, lit, [-142, -170], [-150, -262, -60, -292, 20, -282], [96, -276, 142, -240, 136, -176], [128, -112, 60, -96, 0, -98], [-70, -96, -136, -104, -142, -170]); soft(b, skin, [-138, -168], [-146, -256, -58, -286, 20, -276], [92, -270, 136, -238, 131, -174], [124, -112, 58, -98, 0, -100], [-68, -98, -132, -106, -138, -168]); leg(-108, skin); leg(58, skin);
  curve(b, dark, 6, 1, [-138, -214], [-158, -170], [-150, -120]); oval(b, -150, -112, 6, 10, '#2c2434');
  // Head, trunk, tusk, ear.
  b.taper([[172, -228], [206, -176], [204, -104], [214, -56], [236, -48]], [62, 44, 30, 20, 13], skin); oval(b, 152, -236, 52, 54, lit); oval(b, 153, -234, 51, 53, skin); b.taper([[186, -186], [214, -168], [244, -176]], [13, 10, 3], '#fff4dc'); soft(b, dark, [132, -272], [84, -286, 74, -214, 104, -168], [136, -170, 150, -220, 132, -272]); soft(b, '#948a98', [130, -266], [92, -278, 84, -216, 108, -178], [132, -180, 142, -222, 130, -266]); oval(b, 176, -240, 5, 5.6, '#14080c'); oval(b, 178, -242, 1.6, 1.6, '#fff'); curve(b, dark, 2, 0.8, [168, -250], [178, -252], [186, -244]);
  for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.28; oval(b, 160 + Math.cos(a) * 40, -234 + Math.sin(a) * 42, 4, 4, i % 2 ? '#ffd684' : '#f0506c'); } for (let i = 0; i < 5; i++) oval(b, 196 + Math.sin(i) * 4, -196 + i * 22, 7 - i, 4, i % 2 ? '#f0a0b0' : '#fff0d8');
  // The cloth, and the seat under its canopy.
  soft(b, '#c8283c', [-66, -282], [-30, -290, 36, -288, 66, -274], [78, -220, 74, -170, 70, -142], [20, -130, -40, -130, -78, -144], [-80, -190, -76, -240, -66, -282]); curve(b, GOLD, 6, 1, [-78, -148], [-40, -135], [20, -135], [70, -146]); for (let i = 0; i < 12; i++) b.line([[-74 + i * 13, -142 + Math.sin((i / 11) * 3.14) * 9], [-74 + i * 13, -130 + Math.sin((i / 11) * 3.14) * 9]], GOLD, 3); for (let i = 0; i < 10; i++) oval(b, -50 + (i % 5) * 26, -240 + Math.floor(i / 5) * 46, 6, 6, '#ffd684');
  b.shape([[-50, -286], [50, -284], [56, -318], [-56, -320]], '#e8a840'); b.line([[-56, -320], [56, -318]], '#8c3c24', 4); for (const x of [-46, 46]) b.line([[x, -316], [x, -396]], GOLD, 5); soft(b, '#c8283c', [-66, -392], [-50, -432, 50, -432, 66, -392], [30, -402, -30, -402, -66, -392]); oval(b, 0, -428, 6, 8, GOLD); for (let i = 0; i < 9; i++) oval(b, -60 + i * 15, -389 - Math.sin((i / 8) * 3.14) * 7, 3, 5, GOLD);
}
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
function singers(b: Brush): void {
  const f = 250, { g } = b, looks: readonly (readonly [Look, 'drum' | 'cymbals' | ''])[] = [
    [{ skin: '#9a6038', cloth: '#fff0d8', dark: '#c0a078', light: '#e8943c', arms: 'up', hair: 'knot', shawl: '#f0a040' }, ''], [{ skin: '#8a5434', cloth: '#ffe4b0', dark: '#c09050', light: '#fff8e0', arms: [[[-28, -162], [-48, -190], [-30, -232]], [[28, -162], [52, -190], [50, -234]]], hair: 'short', shawl: '#e86c3c' }, ''],
    [{ skin: '#9a6038', cloth: '#fff4e0', dark: '#b89c78', light: '#f0b050', arms: [[[-30, -160], [-46, -130], [-40, -108]], [[30, -160], [46, -130], [40, -108]]], hair: 'short', shawl: '#d84c3c' }, 'drum'], [{ skin: '#7c4a30', cloth: '#f8d890', dark: '#b88440', light: '#fff4d0', arms: [[[-30, -160], [-46, -130], [-40, -108]], [[30, -160], [46, -130], [40, -108]]], hair: 'knot', shawl: '#fff0d8' }, 'drum'],
    [{ skin: '#a86c40', cloth: '#fff0dc', dark: '#c0a080', light: '#e86c3c', arms: [[[-30, -160], [-40, -134], [-9, -142]], [[30, -160], [40, -134], [9, -142]]], hair: 'short', shawl: '#f0b040' }, 'cymbals'], [{ skin: '#8a5838', cloth: '#f8dca0', dark: '#b88848', light: '#fff4dc', arms: [[[-30, -160], [-44, -140], [-16, -156]], [[30, -160], [44, -140], [16, -156]]], hair: 'locks', hairy: '#e8e0dc', beard: '#f4eee8', shawl: '#e88c3c' }, 'cymbals'],
    [{ sari: true, gold: true, skin: '#a86438', cloth: '#f4b040', dark: '#c0602c', light: '#d8283c', arms: 'up', hair: 'bun' }, ''], [{ sari: true, gold: true, skin: '#8c5434', cloth: '#fff4e4', dark: '#d8b8a0', light: '#d8283c', arms: [[[-28, -162], [-48, -190], [-34, -232]], [[28, -162], [46, -190], [30, -230]]], hair: 'veil' }, '']];
  looks.forEach(([look, has], i) => { g.save(); g.translate(64 + i * 128, f); g.scale(0.98, 0.98); who(look)(b); if (has === 'drum') { g.save(); g.translate(0, -104); g.rotate(-0.12); soft(b, '#b8603c', [-40, -11], [-20, -25, 14, -24, 42, -15], [46, -4, 46, 8, 42, 16], [14, 24, -20, 25, -40, 12], [-44, 4, -44, -4, -40, -11]); for (let k = -4; k <= 4; k++) b.line([[k * 8, -19], [k * 8 + 5, 19]], '#ffe4b0', 1.5, 0.8); oval(b, 42, 0, 5, 16, '#f4e4c8'); oval(b, 43, 0, 2.6, 8, '#2c1820'); oval(b, -40, 0, 4, 12, '#f4e4c8'); g.restore(); curve(b, '#d8303c', 3, 1, [-34, -116], [-22, -164], [0, -172], [24, -162], [38, -118]); for (const s of [-1, 1]) oval(b, s * 42, -106, 6, 6, look.skin); } if (has === 'cymbals') for (const s of [-1, 1]) { const y = look.beard ? -156 : -142; oval(b, s * 8, y, 4, 11, '#ffd25c'); oval(b, s * 10, y, 3, 5, '#c8843c'); } g.restore(); });
}
/** Three who listen, sitting. */
export const PUPILS = 3;
function pupils(b: Brush): void { const { g } = b; for (const [i, [skin, cloth, shawl]] of ([['#9a6038', '#f4e4c8', '#5c8c74'], ['#b87848', '#ffe0a8', '#c8503c'], ['#7c4a30', '#fff0d8', '#4c6ca0']] as const).entries()) { g.save(); g.translate(128 + i * 256, 246); g.scale(1.14, 1.14); sits({ skin, cloth, shawl, light: '#fff8e0', hair: '#1e1218', arms: [[[-38, -120], [-50, -84], [-16, -62]], [[38, -120], [50, -84], [16, -62]]] })(b); g.restore(); } }
const child = (k: number, paint: (b: Brush) => void) => (b: Brush): void => { b.g.save(); b.g.scale(k, k); paint(b); b.g.restore(); };
const boy = (arms: Look['arms']) => child(0.62, (b) => { b.glow(0, -170, 80, '#ffd070', 0.5); b.g.save(); curls(b, -194, 20, 34); who({ ...NIMAI, cloth: '#f4b83c', dark: '#b86c24', light: '#fff0c0', arms })(b); const big: P = [0, -193]; b.g.translate(0, big[1]); b.g.scale(1.3, 1.24); b.g.translate(0, -big[1]); oval(b, 0, -191, 12.5, 15, FAIR); soft(b, CURLS, [-13, -188], [-17, -216, 17, -216, 13, -188], [10, -200, 5, -203, 0, -203], [-5, -203, -10, -200, -13, -188]); for (const s of [-1, 1]) { oval(b, s * 5.4, -189, 3.4, 3, '#fff'); oval(b, s * 5.4, -189, 2, 2.3, '#1a0a10'); curve(b, '#1a0a10', 1, 1, [s * 2, -194], [s * 6, -196], [s * 10, -194]); curve(b, CURLS, 4, 1, [s * 12, -198], [s * 17, -188], [s * 13, -178]); } soft(b, '#a8303c', [-4.6, -181.6], [-3, -176.6, 3, -176.6, 4.6, -181.6], [2, -180.6, -2, -180.6, -4.6, -181.6]); b.g.restore(); garland(b, 18, -160, 30); });

export const NADIA = {
  boyUp: { box: () => [-46, -160, 92, 166], paint: boy('up') },
  boyOpen: { box: () => [-62, -146, 124, 152], paint: boy('open') },
  teaches: { box: () => [-98, -196, 196, 208], paint: teaches },
  gauraOpen: { box: () => [-96, -226, 192, 236], paint: gaura('open') },
  gauraPrays: { box: () => [-62, -226, 124, 236], paint: gaura('pray', '#c88c5c') },
  monkUp: { box: () => [-62, -250, 124, 260], paint: monk('up') },
  monkPrays: { box: () => [-62, -246, 124, 256], paint: monk('pray') },
  monkStaff: { box: () => [-62, -246, 124, 256], paint: monk('down', true) },
  nitai: { box: () => [-96, -226, 192, 236], paint: (b) => { who({ skin: '#d88c58', cloth: '#4c6cb8', dark: '#283c78', light: '#c8dcff', rim: '#fff0d0', arms: 'open', hair: 'locks', hairy: '#2c1a20', shawl: '#f4e8d0' })(b); tilak(b, -198); } },
  nitaiAsks: { box: () => [-62, -226, 160, 236], paint: (b) => { who({ skin: '#d88c58', cloth: '#4c6cb8', dark: '#283c78', light: '#c8dcff', rim: '#fff0d0', arms: 'ask', hair: 'locks', hairy: '#2c1a20', shawl: '#f4e8d0' })(b); tilak(b, -198); } },
  advaita: { box: () => [-62, -250, 124, 260], paint: (b) => { who({ skin: '#c88c5c', cloth: '#fff0d8', dark: '#b8987c', light: '#e8943c', arms: 'up', hair: 'knot', hairy: '#f0ece8', beard: '#f8f4f0', shawl: '#fff8ec' })(b); tilak(b, -198); } },
  advaitaGives: { box: () => [-62, -226, 124, 236], paint: (b) => { who({ skin: '#c88c5c', cloth: '#fff0d8', dark: '#b8987c', light: '#e8943c', arms: 'pray', hair: 'knot', hairy: '#f0ece8', beard: '#f8f4f0', shawl: '#fff8ec' })(b); tilak(b, -198); } },
  victorSits: { box: () => [-98, -216, 196, 228], paint: victorSits },
  gaj: { box: () => [-170, -440, 424, 452], paint: gaj },
  shachiGlad: { box: () => [-62, -226, 124, 236], paint: (b) => { who({ sari: true, gold: true, skin: '#d89c64', cloth: '#fff0dc', dark: '#c8a088', light: '#d8282c', arms: 'hold', hair: 'veil', low: true })(b); oval(b, 0, -118, 24, 12, '#f0a040'); oval(b, 17, -125, 9, 9, FAIR); curve(b, '#1c1018', 1.2, 0.9, [13, -124], [15, -123], [17, -124]); curve(b, '#ffe0a0', 2, 0.9, [-20, -118], [-6, -110], [10, -112]); } },
  shachiLaughs: { box: () => [-96, -226, 192, 236], paint: who({ sari: true, gold: true, skin: '#d89c64', cloth: '#fff0dc', dark: '#c8a088', light: '#d8282c', arms: 'open', hair: 'veil', low: true }) },
  shachiWeeps: { box: () => [-62, -226, 124, 236], paint: shachi('cheek') },
  shachiHolds: { box: () => [-62, -226, 160, 236], paint: shachi('ask') },
  madhai: { box: () => [-62, -270, 148, 280], paint: madhai },
  madhaiPrays: { box: () => [-62, -226, 124, 236], paint: who({ skin: '#6c3c28', cloth: '#a87c4c', dark: '#5c3c28', light: '#e8cc9c', arms: 'pray', hair: 'locks', hairy: '#1a1014', beard: '#241418', shawl: '#8c2c34', low: true }) },
  jagai: { box: () => [-62, -226, 160, 236], paint: who({ skin: '#7c482c', cloth: '#a8684c', dark: '#5c2c28', light: '#f0c8a0', arms: 'ask', hair: 'locks', hairy: '#241418', shawl: '#4c5c44' }) },
  barber: { box: () => [-62, -226, 166, 236], paint: barber },
  bharati: { box: () => [-62, -236, 160, 246], paint: who({ skin: '#a87048', cloth: '#d8642c', dark: '#8c3418', light: '#ffc078', arms: 'ask', hair: 'locks', hairy: '#e0d8d4', beard: '#f0eae4' }) },
  digs: { box: () => [-52, -202, 124, 214], paint: (b) => { person(b, -10, 0, 190, 'bend', '#6c3c28', { arms: 'dip', rim: '#ffe2ac' }); b.shape([[-31, -92], [6, -93], [11, -34], [-33, -34]], '#a87c4c'); for (const x of [-24, -12, 0]) b.line([[x, -90], [x - 1, -36]], '#5c3c28', 1.6, 0.7); oval(b, 38, -121, 12, 13, '#1a1014'); oval(b, 29, -126, 9, 9, '#1a1014'); b.taper([[44, -116], [50, -104], [48, -92]], [14, 10, 2], '#241418'); oval(b, 42, -116, 8, 8, '#6c3c28'); b.line([[14, -62], [46, -4]], '#8a5a34', 5); b.shape([[38, -16], [56, -10], [50, 6], [34, 2]], '#b8c0c8'); } },
  mandir: { box: () => [-150, -312, 300, 336], paint: mandir },
  launch: { box: () => [-236, -142, 476, 176], paint: launch },
  dola: { box: () => [-200, -152, 400, 162], paint: dola },
  offerings: { box: () => [-70, -36, 140, 54], paint: offerings },
  singers: { box: () => [0, 0, 1024, 256], paint: singers },
  pupils: { box: () => [0, 0, 768, 256], paint: pupils },
} as const satisfies Record<string, Plate>;
export const NADIA_EVEN = { singers: 1, pupils: 1 } as const;
export const NADIA_LARGER = { boyUp: 2.4, boyOpen: 2.4, teaches: 1.5, gaura: 1.6, gauraOpen: 1.5, gauraPrays: 1.6, monkUp: 1.7, monkPrays: 1.7, monkStaff: 1.5, nitai: 1.4, nitaiAsks: 1.4, advaita: 1.6, advaitaGives: 3.4, victor: 1.4, victorSits: 1.5, shachiGlad: 1.6, shachiLaughs: 1.4, shachiWeeps: 1.7, shachiHolds: 1.6, madhai: 1.5, madhaiPrays: 1.3, jagai: 1.4, barber: 1.6, bharati: 1.3, offerings: 1.6 } as const;
