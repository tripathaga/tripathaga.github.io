import { person, type Brush } from './brush.ts';
import { curve, oval, soft } from './plates3.ts';
import { who } from './plates9.ts';
import type { Plate } from './plates.ts';

/** The still drawings of Dakshineswar: the temple on her bank, Rani Rashmoni and the fishermen, Ramakrishna, Tota Puri, Sarada Devi, Keshab’s steamer, and Vivekananda with the urn. */
const GOLD = '#ffd684', WALL = ['#fffaf0', '#f0dcc0', '#b0907c'] as const;

/** A spire of Bengal on its square room: a door, curved eaves, ribs, and a golden point. */
const spire = (b: Brush, x: number, y: number, w: number, h: number): void => {
  const top = y - h * 0.4, tip = y - h; b.shape([[x - w, y], [x - w, top], [x + w, top], [x + w, y]], b.grad(x - w, 0, x + w, 0, [[0, WALL[0]], [0.55, WALL[1]], [1, WALL[2]]]));
  soft(b, '#6c3038', [x - w * 0.42, y], [x - w * 0.44, y - h * 0.2, x - w * 0.2, y - h * 0.29, x, y - h * 0.3], [x + w * 0.2, y - h * 0.29, x + w * 0.44, y - h * 0.2, x + w * 0.42, y]);
  soft(b, b.grad(x - w, 0, x + w, 0, [[0, '#fffaf0'], [0.5, '#ecd4b4'], [1, '#a07c70']]), [x - w * 1.16, top + 3], [x - w, top - h * 0.2, x - w * 0.56, tip + h * 0.1, x, tip], [x + w * 0.56, tip + h * 0.1, x + w, top - h * 0.2, x + w * 1.16, top + 3], [x + w * 0.5, top - h * 0.05, x - w * 0.5, top - h * 0.05, x - w * 1.16, top + 3]);
  for (const k of [-0.6, -0.22, 0.22, 0.6]) curve(b, k > 0 ? '#a07c70' : '#c8a890', 1.3, 0.7, [x + w * k * 1.1, top - 2], [x + w * k * 0.9, top - h * 0.3], [x + w * k * 0.16, tip + 3]);
  curve(b, '#c8503c', 2.6, 1, [x - w * 1.16, top + 3], [x, top - h * 0.05], [x + w * 1.16, top + 3]); b.line([[x, tip + 2], [x, tip - h * 0.17]], GOLD, 2.6); oval(b, x, tip - h * 0.05, 3.4, 3, GOLD); oval(b, x, tip - h * 0.11, 2.4, 2.2, GOLD);
};
/** Her temple: nine spires over two curved roofs, on a high base. */
function navaratna(b: Brush): void {
  for (let k = 0; k < 4; k++) b.shape([[-150 - k * 9, -24 + k * 8], [150 + k * 9, -24 + k * 8], [150 + k * 9, -16 + k * 8], [-150 - k * 9, -16 + k * 8]], k % 2 ? '#c8a88c' : '#f0dcc0');
  const storey = (w: number, y: number, h: number, doors: number): void => { b.shape([[-w, y], [-w, y - h], [w, y - h], [w, y]], b.grad(-w, 0, w, 0, [[0, WALL[0]], [0.5, WALL[1]], [1, WALL[2]]])); for (let i = 0; i < doors; i++) { const x = (i - (doors - 1) / 2) * ((w * 1.66) / doors), d = (w / doors) * 0.56; soft(b, '#5c2834', [x - d, y], [x - d, y - h * 0.5, x - d * 0.6, y - h * 0.68, x, y - h * 0.7], [x + d * 0.6, y - h * 0.68, x + d, y - h * 0.5, x + d, y]); b.glow(x, y - h * 0.22, d * 2, '#ffb050', 0.8); curve(b, '#c8503c', 2.4, 1, [x - d - 2, y - 2], [x - d, y - h * 0.54], [x, y - h * 0.75], [x + d, y - h * 0.54], [x + d + 2, y - 2]); } for (const [d, c] of [[0, '#fffaf0'], [7, '#c8503c'], [12, '#e8d0b0']] as const) curve(b, c, 5, 1, [-w - 9, y - h + 4 - d], [0, y - h - 13 - d], [w + 9, y - h + 4 - d]); };
  storey(136, -24, 106, 5); for (const x of [-112, 112]) spire(b, x, -140, 20, 84); for (const x of [-76, 76]) spire(b, x, -146, 17, 74);
  storey(82, -140, 84, 3); for (const x of [-64, 64]) spire(b, x, -232, 17, 82); for (const x of [-34, 34]) spire(b, x, -238, 15, 74); spire(b, 0, -234, 31, 166); b.shape([[1, -424], [40, -414], [1, -402]], '#e8402c');
}
/** One of the twelve small temples of Shiva that stand in a row along her bank. */
function shiva(b: Brush): void {
  b.shape([[-40, 0], [-40, -62], [40, -62], [40, 0]], b.grad(-40, 0, 40, 0, [[0, WALL[0]], [0.5, WALL[1]], [1, WALL[2]]])); soft(b, '#5c2834', [-12, 0], [-13, -28, -7, -40, 0, -41], [7, -40, 13, -28, 12, 0]); b.glow(0, -14, 24, '#ffb050', 0.8);
  const roof = (y: number, w: number, h: number, up: number): void => { soft(b, b.grad(-w, 0, w, 0, [[0, '#fff8ec'], [0.5, '#e0c8ac'], [1, '#98786c']]), [-w, y], [-w * 0.5, y - 12, w * 0.5, y - 12, w, y], [w * 0.9, y - h * 0.5, up + 10, y - h, up, y - h], [0, y - h - 4, 0, y - h - 4, -up, y - h], [-up - 10, y - h, -w * 0.9, y - h * 0.5, -w, y]); curve(b, '#c8503c', 3, 1, [-w, y], [0, y - 11], [w, y]); }; roof(-58, 50, 42, 24); b.shape([[-25, -98], [-25, -114], [25, -114], [25, -98]], WALL[1]); roof(-110, 31, 40, 2); b.line([[0, -148], [0, -172]], '#d89a3c', 3); oval(b, 0, -155, 4, 4, GOLD); for (const s of [-1, 0, 1]) b.line([[s * 5, -164], [s * 6, -174]], GOLD, 1.6); b.shape([[-50, 0], [50, 0], [54, 9], [-54, 9]], '#c8a88c');
}
/** The open hall at the head of the steps, where whoever comes by water goes up, and the steps themselves. */
function chandni(b: Brush): void {
  for (let k = 0; k < 9; k++) { const w = 92 + k * 9, y = k * 9; b.shape([[-w, y], [w, y], [w + 4, y + 9], [-w - 4, y + 9]], k % 2 ? '#b88c78' : '#e8ccb0'); }
  b.shape([[-84, 0], [-84, -92], [84, -92], [84, 0]], '#4c2c3c'); b.glow(0, -30, 90, '#ffb864', 0.7); for (let i = 0; i < 6; i++) { const x = -78 + i * 31.2; b.shape([[x - 6, 0], [x - 5, -92], [x + 5, -92], [x + 6, 0]], b.grad(x - 6, 0, x + 6, 0, [[0, '#fffaf0'], [1, '#c0a08c']])); } b.shape([[-94, -88], [94, -88], [94, -106], [-94, -106]], '#f0dcc0'); b.shape([[-100, -106], [100, -106], [96, -113], [-96, -113]], '#c8503c');
}
/** The great temple at Belur: domes and arches of several lands on one house. */
function belur(b: Brush): void {
  const dome = (x: number, y: number, w: number, h: number): void => { soft(b, b.grad(x - w, 0, x + w, 0, [[0, '#fff0d8'], [0.5, '#e0b890'], [1, '#8c6460']]), [x - w, y], [x - w * 1.1, y - h * 0.5, x - w * 0.5, y - h * 0.86, x, y - h], [x + w * 0.5, y - h * 0.86, x + w * 1.1, y - h * 0.5, x + w, y]); b.line([[x, y - h], [x, y - h * 1.24]], GOLD, 2.6); };
  b.shape([[-190, 0], [-190, -84], [190, -84], [190, 0]], b.grad(-190, 0, 190, 0, [[0, '#f8dcb8'], [0.5, '#e0b48c'], [1, '#906864']])); for (let i = 0; i < 11; i++) { const x = -165 + i * 33; soft(b, '#6c3c40', [x - 10, 0], [x - 10, -42, x - 6, -56, x, -58], [x + 6, -56, x + 10, -42, x + 10, 0]); b.glow(x, -20, 18, '#ffb864', 0.7); } for (const x of [-120, -60, 20, 80]) dome(x, -84, 15, 34);
  b.shape([[118, 0], [118, -150], [186, -150], [186, 0]], b.grad(118, 0, 186, 0, [[0, '#fff0d8'], [1, '#a07868']])); soft(b, '#6c3c40', [134, 0], [134, -80, 142, -108, 152, -112], [162, -108, 170, -80, 170, 0]); dome(152, -150, 24, 46); b.shape([[-74, -84], [-74, -140], [14, -140], [14, -84]], b.grad(-74, 0, 14, 0, [[0, '#fff0d8'], [1, '#b08874']])); dome(-30, -140, 38, 72); for (const x of [-70, 10]) dome(x, -140, 11, 30);
}

/** A merchantman from over the sea, under square sails. */
function barque(b: Brush): void {
  for (const [x, h] of [[-120, 300], [0, 340], [116, 290]] as const) { b.line([[x, -40], [x, -h]], '#5c3c30', 6); for (let k = 0; k < 3; k++) { const w = 62 - k * 13, y = -96 - k * (h - 110) * 0.3, tall = (h - 110) * 0.27; soft(b, b.grad(x - w, 0, x + w, 0, [[0, '#fffaf0'], [0.6, '#f0dcc0'], [1, '#b89c8c']]), [x - w, y], [x - w * 0.7, y + 10, x + w * 0.7, y + 10, x + w, y], [x + w * 1.16, y - tall * 0.5, x + w * 1.1, y - tall * 0.8, x + w * 0.86, y - tall], [x + w * 0.5, y - tall + 5, x - w * 0.5, y - tall + 5, x - w * 0.86, y - tall], [x - w * 0.8, y - tall * 0.8, x - w * 0.8, y - tall * 0.5, x - w, y]); b.line([[x - w * 0.9, y - tall], [x + w * 0.9, y - tall]], '#5c3c30', 4); for (const u of [-0.4, 0, 0.4]) curve(b, '#c8b09c', 1.3, 0.6, [x + w * u, y - tall + 3], [x + w * (u + 0.07), y - tall * 0.5], [x + w * u, y + 4]); } }
  for (const [a, c] of [[[-120, -290], [-190, -52]], [[-120, -290], [0, -60]], [[0, -330], [116, -60]], [[0, -330], [-120, -60]], [[116, -280], [226, -66]]] as const) b.line([a, c], '#4c3430', 1.3, 0.7); b.shape([[1, -340], [46, -331], [1, -318]], '#d83c3c'); b.line([[186, -44], [262, -84]], '#5c3c30', 6); soft(b, '#f0dcc0', [132, -62], [170, -90, 200, -92, 244, -78], [200, -60, 170, -54, 132, -62]);
  soft(b, b.grad(0, -52, 0, 30, [[0, '#4c2c30'], [0.3, '#2c1c2c'], [1, '#140c1c']]), [-206, -66], [-160, -46, -60, -42, 20, -42], [110, -42, 170, -46, 212, -58], [196, -8, 170, 22, 120, 26], [20, 30, -100, 30, -170, 22], [-196, 4, -204, -30, -206, -66]); b.shape([[-200, -38], [-60, -24], [60, -24], [200, -36], [198, -24], [60, -10], [-60, -10], [-198, -24]], '#f4e0c0'); for (let i = 0; i < 11; i++) b.shape([[-156 + i * 30, -24], [-144 + i * 30, -24], [-144 + i * 30, -13], [-156 + i * 30, -13]], '#2c1c2c'); curve(b, GOLD, 3, 1, [-206, -66], [-100, -46], [20, -42], [212, -58]);
}

/** Keshab’s steamer: a paddle wheel, an awning, a cabin and a tall funnel. */
function steamer(b: Brush): void {
  soft(b, b.grad(0, -40, 0, 34, [[0, '#f4ead8'], [0.3, '#f4ead8'], [0.34, '#5c2438'], [1, '#241428']]), [-292, -44], [-200, -34, -90, -30, 0, -30], [110, -30, 210, -36, 302, -56], [286, -4, 240, 30, 150, 32], [0, 36, -140, 34, -240, 28], [-276, 10, -286, -16, -292, -44]); curve(b, GOLD, 3, 1, [-292, -44], [-120, -31], [0, -29], [130, -32], [302, -56]);
  b.shape([[-70, -34], [-70, -84], [82, -84], [82, -34]], '#fff0d8'); for (let i = 0; i < 5; i++) { b.shape([[-58 + i * 28, -46], [-58 + i * 28, -74], [-40 + i * 28, -74], [-40 + i * 28, -46]], '#7c4c48'); b.glow(-49 + i * 28, -60, 16, '#ffc070', 0.8); } for (let i = 0; i < 13; i++) b.line([[-230 + i * 38, -38], [-230 + i * 38, -116]], '#a87854', 3); soft(b, '#fff8ea', [-248, -112], [-120, -130, 130, -130, 246, -116], [130, -118, -120, -118, -248, -112]); for (let i = 0; i < 26; i++) b.line([[-240 + i * 19, -115], [-238 + i * 19, -106]], i % 2 ? '#d8404c' : '#fff8ea', 8);
  b.shape([[-6, -120], [-2, -236], [26, -236], [30, -120]], b.grad(-6, 0, 30, 0, [[0, '#d85c44'], [0.5, '#a83438'], [1, '#4c1c2c']])); b.shape([[-5, -218], [29, -218], [28, -236], [-4, -236]], '#241c2c'); b.line([[-3, -200], [28, -200]], GOLD, 4);
  oval(b, 10, -6, 52, 50, '#5c2438'); oval(b, 10, -6, 44, 42, '#f4ead8'); for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; b.taper([[10, 2], [10 + Math.cos(a) * 42, -2 + Math.sin(a) * 38]], [3, 9], '#a83438'); } oval(b, 10, 0, 7, 7, GOLD); b.shape([[-60, 14], [80, 14], [80, 40], [-60, 40]], '#241428'); for (const x of [-262, 268]) b.line([[x, -46], [x, -170]], '#8c5c40', 4); b.shape([[270, -170], [318, -160], [270, -144]], '#e8a03c');
  const c = ['#fff4e0', '#f0d8b0', '#3c4870', '#fff8ec', '#8c4c44', '#e8dcc8']; for (let i = 0; i < 9; i++) { const x = i < 5 ? -226 + i * 34 : 100 + (i - 5) * 34; person(b, x, -36, 62 + (i % 3) * 3, 'man', c[i % 6]!, { rim: '#fff0cc' }); oval(b, x, -36 - 57, 5, 6, '#9c6440'); }
}
/** Conch, gong and garland: four who go with the urn. */
export const TRAIN = 4;
function train(b: Brush): void { const { g } = b; for (let i = 0; i < 4; i++) { g.save(); g.translate(64 + i * 128, 250); g.scale(0.98, 0.98); const conch = i % 2 === 0, skin = ['#b07448', '#8c5838', '#a86c44', '#c08458'][i]!; who({ skin, cloth: '#ec8434', dark: '#a0441c', light: '#ffc070', hair: 'short', hairy: i === 3 ? '#6c5448' : '#2c1a1c', shawl: i % 2 ? '#f09c48' : '#d86c28', arms: conch ? [[[-30, -160], [-44, -142], [-12, -176]], [[30, -160], [44, -142], [14, -176]]] : [[[-30, -160], [-46, -138], [-26, -132]], [[30, -160], [48, -140], [30, -128]]] })(b); if (conch) { soft(b, '#fff8ec', [-6, -178], [-12, -160, 6, -150, 22, -166], [20, -176, 8, -182, -6, -178]); curve(b, '#e8a8a0', 1.6, 0.9, [0, -174], [6, -164], [16, -166]); } else { oval(b, -20, -126, 18, 18, '#8c5c20'); oval(b, -20, -126, 15, 15, '#ffd25c'); oval(b, -20, -126, 6, 6, '#e0a83c'); b.line([[32, -128], [-2, -126]], '#8c5430', 4); oval(b, -4, -126, 5, 5, '#8c5430'); } g.restore(); } }

export const RASHMONI = {
  navaratna: { box: () => [-192, -430, 384, 444], paint: navaratna }, shivaTemple: { box: () => [-58, -180, 116, 192], paint: shiva }, chandni: { box: () => [-176, -120, 352, 206], paint: chandni }, belur: { box: () => [-196, -240, 392, 246], paint: belur }, barque: { box: () => [-214, -350, 484, 384], paint: barque },
  steamer: { box: () => [-298, -242, 622, 284], paint: steamer }, train: { box: () => [0, 0, 512, 256], paint: train },
} as const satisfies Record<string, Plate>;
export const RASHMONI_EVEN = { train: 1 } as const;
export const RASHMONI_LARGER = { navaratna: 1.3, } as const;
