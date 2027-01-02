import { dice, type Brush, type P } from './brush.ts';
import { curve, figure, oval, soft } from './plates3.ts';
import { who, type Look } from './plates9.ts';
import { sits } from './plates10.ts';
import type { Plate } from './plates.ts';

/** The still drawings of the river’s own people: those whose village she takes, the three wives of Vishnu, the child at the window and the postman on the Padma, the hilsa; and Behula with all who belong to her story. */
const GOLD = '#ffd684', INK = '#1a0a10';
const at = (b: Brush, x: number, y: number, k: number, draw: (b: Brush) => void, flip = 1): void => { b.g.save(); b.g.translate(x, y); b.g.scale(k * flip, k); draw(b); b.g.restore(); };

/** A house of the char: walls of woven bamboo, a roof of ribbed tin, a door with a light. */
function tinHouse(b: Brush): void {
  const r = dice(1301); b.shape([[-122, -4], [122, -4], [132, 8], [-132, 8]], '#a87850'); b.shape([[-106, -4], [-106, -92], [106, -92], [106, -4]], b.grad(-106, 0, 106, 0, [[0, '#e0b87c'], [0.6, '#c08c54'], [1, '#845434']]));
  for (let i = 0; i < 17; i++) for (let j = 0; j < 7; j++) b.line([[-100 + i * 12.4, -88 + j * 12.4], [-92 + i * 12.4, -80 + j * 12.4]], (i + j) % 2 ? '#f4d8a0' : '#8c5c38', 1.6, 0.55);
  b.shape([[-20, -4], [-20, -74], [20, -74], [20, -4]], '#4c2830'); b.glow(0, -30, 54, '#ffb050', 0.9); for (const x of [-64, 64]) { b.shape([[x - 15, -36], [x - 15, -66], [x + 15, -66], [x + 15, -36]], '#5c3434'); b.glow(x, -50, 26, '#ffb050', 0.7); for (const k of [-6, 0, 6]) b.line([[x + k, -66], [x + k, -36]], '#c89858', 1.6); }
  for (const x of [-116, 116]) b.line([[x, -4], [x, -98]], '#7c4c30', 6); b.shape([[-142, -84], [142, -84], [104, -152], [-104, -152]], b.grad(0, -152, 0, -84, [[0, '#dfe8ec'], [0.6, '#9cb0bc'], [1, '#64788c']]));
  for (let i = 0; i <= 26; i++) { const u = i / 26; b.line([[-104 + 208 * u, -152], [-142 + 284 * u, -84]], i % 2 ? '#f4fafc' : '#5c7084', 1.7, 0.7); } for (let i = 0; i < 9; i++) { const x = r.in(-110, 90), y = r.in(-136, -96); soft(b, '#b8643c66', [x, y], [x + 8, y - 7, x + 20, y - 4, x + 24, y + 3], [x + 16, y + 9, x + 4, y + 8, x, y]); } b.line([[-106, -152], [106, -152]], '#f4fafc', 4); b.line([[-142, -84], [142, -84]], '#40546c', 3);
}
/** What is left of it when the roof has been taken down. */
function bareHouse(b: Brush): void { b.shape([[-122, -4], [122, -4], [132, 8], [-132, 8]], '#a87850'); for (const x of [-106, -40, 30, 106]) b.line([[x, -4], [x + 2, -96]], '#7c4c30', 6); b.line([[-110, -94], [112, -96]], '#8c5838', 5); b.line([[-108, -50], [60, -50]], '#8c5838', 3); b.shape([[-106, -4], [-106, -86], [-44, -86], [-44, -4]], '#c8965c'); for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) b.line([[-102 + i * 12, -82 + j * 13], [-94 + i * 12, -74 + j * 13]], (i + j) % 2 ? '#f4d8a0' : '#8c5c38', 1.6, 0.55); b.line([[32, -94], [70, -148]], '#8c5838', 4); b.line([[70, -148], [106, -96]], '#8c5838', 4); }

const VILLAGE: Omit<Look, 'arms' | 'cloth' | 'dark' | 'light' | 'skin'> = { rim: '#ffe6b0' };
/** Four who go: two men under sheets of tin, a mother with her child, a boy with a hen. */
export const GOING = 4;
function going(b: Brush): void {
  const tin = (w: number): void => { b.shape([[-w, -246], [w, -254], [w + 4, -238], [-w + 4, -230]], b.grad(0, -254, 0, -230, [[0, '#e8f0f4'], [1, '#7c90a0']])); for (let i = 0; i <= 12; i++) { const x = -w + (i / 12) * 2 * w; b.line([[x, -246 - (i / 12) * 8], [x + 4, -230 - (i / 12) * 8]], i % 2 ? '#ffffff' : '#5c7084', 1.8, 0.8); } };
  const up: Look['arms'] = [[[-30, -160], [-50, -196], [-44, -234]], [[30, -160], [50, -198], [46, -238]]];
  at(b, 70, 270, 1, (q) => { who({ ...VILLAGE, skin: '#7c4c30', cloth: '#4c7c9c', dark: '#2c4c6c', light: '#a8d0e0', hair: 'short', arms: up })(q); tin(64); });
  at(b, 210, 270, 1, (q) => { who({ ...VILLAGE, sari: true, skin: '#8c5838', cloth: '#d8503c', dark: '#8c2c30', light: '#ffd080', hair: 'veil', arms: [[[-30, -160], [-46, -124], [-8, -116]], [[30, -160], [44, -124], [22, -108]]] })(q); oval(q, 24, -152, 10, 12, '#8c5838'); soft(q, '#1e0e16', [14, -152], [12, -170, 36, -170, 34, -152], [30, -160, 18, -160, 14, -152]); soft(q, '#f0b840', [12, -142], [8, -122, 14, -110, 26, -108], [38, -112, 40, -128, 35, -142], [28, -146, 18, -146, 12, -142]); for (const s of [-3, 3]) oval(q, 24 + s, -152, 1.3, 1.6, INK); });
  at(b, 350, 270, 1, (q) => { who({ ...VILLAGE, skin: '#6c4028', cloth: '#5c9c5c', dark: '#2c5c3c', light: '#c0e8a8', hair: 'short', arms: up, shawl: '#e8a848' })(q); tin(64); });
  at(b, 490, 270, 0.72, (q) => { who({ ...VILLAGE, skin: '#7c4c30', cloth: '#e89c3c', dark: '#9c5424', light: '#ffe0a0', hair: 'short', arms: 'hold' })(q); soft(q, '#a8502c', [-8, -118], [-26, -138, -4, -150, 14, -138], [26, -136, 32, -148, 36, -144], [36, -124, 18, -106, -8, -118]); oval(q, 35, -148, 6, 6, '#c8683c'); q.shape([[40, -149], [49, -146], [40, -144]], '#ffc850'); oval(q, 35, -156, 4, 4, '#e03c34'); });
}

interface Her { skin: string; cloth: string; dark: string; light: string; rim?: string }
const goddess = (o: Her, arms: Look['arms'], how: Partial<Look> = {}) => (b: Brush): void => { b.glow(0, -130, 130, o.light, 0.34); who({ sari: true, gold: true, hair: 'crown', ...o, ...how, arms })(b); };
const GANGA: Her = { skin: '#8cccd4', cloth: '#1c8ca4', dark: '#0c4c6c', light: '#c8fbff', rim: '#e8ffff' }, SARASVATI: Her = { skin: '#fdf4ec', cloth: '#f4f0fc', dark: '#a8a0c8', light: '#d8a0e0', rim: '#ffffff' }, LAKSHMI: Her = { skin: '#f4b454', cloth: '#dc3858', dark: '#8c1c40', light: '#ffd684' };
const lotus = (b: Brush, x: number, y: number, k: number): void => { for (const s of [-1, 1]) for (const j of [2, 1, 0]) soft(b, ['#ffd8e4', '#ff9cbc', '#e86c98'][j]!, [x, y], [x + s * (6 + j * 7) * k, y - 4 * k, x + s * (9 + j * 7) * k, y - (22 - j * 5) * k, x + s * (4 + j * 8) * k, y - (26 - j * 6) * k], [x, y - 20 * k, x, y - 8 * k, x, y]); };
/** Vishnu, dark blue in yellow silk, with four arms: conch and discus in the upper two. He laughs. */
function hari(b: Brush): void {
  const skin = '#3c6cb4'; b.glow(0, -150, 160, '#ffe0a0', 0.5); for (const s of [-1, 1]) { const a: P[] = [[s * 28, -160], [s * 62, -168], [s * 74, -206]]; b.taper(a.map(([x, y]) => [x + 1.6, y - 1.4] as const), [13, 10, 7], '#e0f0ff'); b.taper(a, [13, 10, 6], '#2c5498'); oval(b, s * 74, -208, 5, 5, skin); }
  who({ skin, cloth: '#f4bc3c', dark: '#b0702c', light: '#fff0b0', rim: '#e0f0ff', hair: 'crown', gold: true, arms: [[[-30, -160], [-44, -126], [-36, -98]], [[30, -160], [50, -140], [62, -160]]], turn: -0.8, bow: -0.12 })(b);
  oval(b, 74, -226, 15, 15, '#ffd684'); oval(b, 74, -226, 10, 10, '#c8742c'); for (let i = 0; i < 10; i++) { const a = i * 0.628; b.line([[74 + Math.cos(a) * 6, -226 + Math.sin(a) * 6], [74 + Math.cos(a) * 20, -226 + Math.sin(a) * 20]], '#fff0b0', 2); } soft(b, '#fff8ec', [-82, -214], [-92, -230, -82, -246, -74, -248], [-62, -240, -60, -224, -70, -212]); curve(b, '#e0a8a0', 2, 1, [-80, -220], [-74, -230], [-72, -240]);
  for (let i = 0; i <= 16; i++) { const t = (i / 16) * Math.PI; oval(b, Math.cos(t) * 25, -164 + Math.sin(t) * 62, 4, 4, i % 3 ? '#fff4e0' : '#ff8c6c'); } 
}

/** A child from behind, on his knees at a window, his hands on the sill. */
function khoka(b: Brush): void { figure(b, '#101430', '#b8d0ff', (c) => { soft(b, c, [-34, 0], [-40, -44, -36, -84, -24, -100], [-8, -108, 8, -108, 24, -100], [36, -84, 40, -44, 34, 0]); b.taper([[-24, -92], [-48, -70], [-58, -84]], [16, 12, 9], c); b.taper([[24, -92], [48, -70], [58, -84]], [16, 12, 9], c); oval(b, 0, -132, 23, 26, c); oval(b, -24, -130, 5, 7, c); oval(b, 24, -130, 5, 7, c); oval(b, 0, -104, 10, 12, c); }); for (let i = 0; i < 9; i++) curve(b, i % 2 ? '#2c3864' : '#060818', 2, 0.9, [-18 + i * 4.4, -150], [-20 + i * 5, -132], [-16 + i * 4, -112]); curve(b, '#2c3864', 1.8, 0.8, [-20, -96], [0, -90], [20, -96]); }
/** A youth stands in a narrow dinghy, rows with one oar, and sings. */
function dinghi(b: Brush): void {
  soft(b, b.grad(0, -24, 0, 18, [[0, '#4c3c5c'], [1, '#140e24']]), [-126, -34], [-84, -8, -50, -4, 0, -4], [50, -4, 84, -8, 126, -38], [104, 12, 60, 18, 0, 18], [-60, 18, -104, 12, -126, -34]); curve(b, '#c8d4ff', 3, 0.9, [-126, -34], [-60, -6], [0, -3], [60, -6], [126, -38]);
  b.line([[30, -92], [82, -10], [104, 32]], '#2c2440', 5); b.line([[92, 10], [106, 34]], '#3c3050', 12); at(b, 14, -6, 0.5, who({ skin: '#8c6050', cloth: '#d8d8ec', dark: '#6c6890', light: '#ffffff', rim: '#dce8ff', hair: 'short', arms: [[[-30, -160], [2, -150], [36, -166]], [[30, -160], [50, -150], [44, -182]]] })); oval(b, 14, -95.5, 2.3, 2.6, '#3c1020');
}
/** A houseboat of the Padma: a long cabin with shutters, and a flat roof to sit on. */
function houseboat(b: Brush): void {
  soft(b, b.grad(0, -40, 0, 34, [[0, '#3c8c74'], [0.5, '#1c5c5c'], [1, '#0c2c3c']]), [-236, -46], [-180, -10, -100, -4, 0, -4], [110, -4, 190, -12, 244, -62], [226, -6, 170, 32, 60, 34], [-80, 34, -190, 30, -236, -46]); curve(b, GOLD, 4, 1, [-236, -46], [-160, -10], [0, -3], [150, -9], [244, -62]); curve(b, '#f4f0dc', 3, 0.9, [-212, -12], [-120, 14], [40, 18], [196, 0]);
  b.shape([[-182, -8], [-182, -92], [120, -92], [120, -6]], b.grad(0, -92, 0, -8, [[0, '#f8ecd0'], [1, '#c8a880']])); for (let i = 0; i < 8; i++) { const x = -160 + i * 36; b.shape([[x - 11, -30], [x - 11, -76], [x + 11, -76], [x + 11, -30]], '#5c2c3c'); b.glow(x, -52, 22, '#ffb850', 0.9); for (const s of [-1, 1]) { b.shape([[x + s * 11, -78], [x + s * 17, -76], [x + s * 17, -28], [x + s * 11, -30]], '#2c7c64'); } }
  b.shape([[-194, -92], [132, -92], [128, -104], [-190, -104]], '#2c7c64'); b.line([[-194, -92], [132, -92]], GOLD, 3); for (let i = 0; i <= 12; i++) b.line([[-186 + i * 26, -104], [-186 + i * 26, -122]], '#f4f0dc', 2); b.line([[-188, -122], [128, -122]], '#f4f0dc', 3); b.line([[170, -14], [170, -250]], '#8c5c38', 6); b.line([[170, -240], [-30, -226]], '#8c5c38', 5); soft(b, b.grad(-30, 0, 170, 0, [[0, '#f8e0b0'], [0.5, '#ffffff'], [1, '#c8a478']]), [-26, -224], [30, -190, 30, -168, -6, -134], [60, -126, 110, -126, 158, -136], [150, -170, 150, -210, 166, -236]);
}
/** Rabindranath as a man of thirty: long dark hair, a dark beard, a loose robe. */
function rabi(b: Brush): void { b.glow(0, -130, 90, '#ffe8b8', 0.3); sits({ skin: '#d09868', cloth: '#f4ead8', light: '#ffffff', shawl: '#c8784c', hair: '#241418', beard: '#241418', plain: true, arms: [[[-38, -120], [-52, -88], [-20, -60]], [[38, -120], [52, -96], [30, -72]]] })(b); soft(b, b.grad(-44, 0, 44, 0, [[0, '#fff8e8'], [0.6, '#f0e0c4'], [1, '#b8a088']]), [-42, -122], [-26, -136, 26, -136, 42, -122], [40, -96, 30, -70, 30, -42], [10, -36, -10, -36, -30, -42], [-30, -70, -40, -96, -42, -122]); for (const s of [-1, 1]) b.taper([[s * 38, -120], [s * 52, -92], [s * 24, -66]], [17, 15, 13], '#f4e6cc'); oval(b, -20, -62, 6, 5, '#d09868'); oval(b, 24, -66, 6, 5, '#d09868'); b.taper([[-36, -124], [-8, -92], [26, -54]], [10, 16, 11], '#c8784c'); curve(b, '#ffe0b0', 1.6, 0.9, [-40, -116], [-12, -86], [22, -48]); soft(b, '#241418', [-15, -154], [-16, -130, -6, -114, 0, -110], [6, -114, 16, -130, 15, -154], [8, -142, -8, -142, -15, -154]); curve(b, '#8c2c2c', 2, 0.9, [-5, -141], [0, -139.6], [5, -141]); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) curve(b, i % 2 ? '#3c2428' : '#1c0e14', 4, 1, [s * (10 + i), -172], [s * (18 + i), -156], [s * (17 + i * 2), -138 + i * 2]); }
/** The postman: a turban, a bag of letters, a staff, and a song. */
function gagan(b: Brush): void {
  b.line([[-52, 6], [-46, -232]], '#7c4c2c', 5); for (const k of [0, 1, 2]) oval(b, -50 + k * 3, -214 + k * 7, 3.6, 3.6, GOLD); who({ skin: '#84502f', cloth: '#f0e2c4', dark: '#a08868', light: '#fffaf0', hair: 'turban', beard: '#4c3430', arms: [[[-30, -160], [-50, -140], [-48, -160]], [[30, -162], [60, -176], [84, -206]]], turn: 0.8, bow: 0.1, down: true })(b);
  soft(b, '#c8503c', [-34, -160], [-16, -174, 16, -174, 34, -160], [30, -138, 24, -126, 22, -106], [6, -102, -6, -102, -22, -106], [-24, -126, -30, -138, -34, -160]); for (const s of [-1, 1]) curve(b, '#ffd684', 2, 0.9, [s * 5, -170], [s * 4, -138], [s * 5, -106]); b.taper([[28, -166], [0, -130], [-30, -92]], [8, 7, 7], '#8c5c34'); soft(b, b.grad(-54, 0, -8, 0, [[0, '#d8a060'], [1, '#8c5830']]), [-52, -98], [-40, -104, -18, -104, -8, -96], [-6, -74, -10, -58, -14, -54], [-28, -50, -42, -52, -50, -56], [-54, -70, -54, -86, -52, -98]); b.shape([[-52, -98], [-8, -96], [-30, -76]], '#e8bc7c');
  for (const [x, y] of [[-40, -106], [-28, -108], [-18, -106]] as const) b.shape([[x - 7, y - 8], [x + 7, y - 10], [x + 8, y + 6], [x - 6, y + 8]], '#fff8e8'); oval(b, 3, -180, 2.8, 3.8, '#4c1018');
}

/** Three hilsa: deep silver bodies with a shine of rose and blue. */
export const ILISH = 3;
function ilish(b: Brush): void {
  for (let i = 0; i < 3; i++) at(b, 100 + i * 200, 62, 1, (q) => {
    const bend = [-7, 0, 7][i]!, body = (c: string | CanvasGradient, k = 1): void => { soft(q, c, [-78, 2], [-60, -14 * k, -34, -34 * k, 2, -33 * k], [34, -31 * k, 54, -12 * k, 68, -2 + bend], [56, 12 * k, 34, 26 * k, 4, 33 * k], [-34, 36 * k, -62, 18 * k, -78, 2]); };
    q.shape([[62, -2 + bend], [96, -30 + bend * 2.2], [86, -2 + bend * 1.6], [96, 28 + bend * 2.2]], '#7c98b0'); q.line([[64, -2 + bend], [95, -29 + bend * 2.2]], '#e8f4fc', 2); soft(q, '#7c98b0', [-6, -31], [4, -52, 18, -54, 26, -50], [22, -42, 22, -34, 24, -28]); soft(q, '#a8bccc', [-8, 32], [0, 48, 12, 48, 18, 44], [16, 38, 16, 34, 14, 31]);
    body('#ffffff', 1.05); body(q.grad(0, -34, 0, 36, [[0, '#2c5c7c'], [0.2, '#6ca0bc'], [0.42, '#f0f8fc'], [0.62, '#f8d8e0'], [0.8, '#f4fafc'], [1, '#b0c4d4']]));
    for (let c = 0; c < 9; c++) for (let j = 0; j < 4; j++) { const x = -40 + c * 11.4, y = -18 + j * 11 + (c % 2) * 5, h = 1 - Math.abs(x) / 74; if (Math.abs(y) > 30 * h) continue; q.g.globalAlpha = 0.5; curve(q, '#8ca8bc', 1.1, 1, [x, y - 5], [x + 4.4, y], [x, y + 5]); q.g.globalAlpha = 1; }
    curve(q, '#4c7c94', 2, 0.9, [-50, -20], [-43, 0], [-51, 20]); oval(q, -63, -4, 5.4, 5.4, '#fff4c8'); oval(q, -63.4, -4, 2.8, 2.8, '#101c2c'); curve(q, '#4c6c84', 1.8, 1, [-77, 3], [-71, 7], [-66, 9]); for (const k of [0, 1, 2]) oval(q, -28 + k * 18, -15, 2.6, 2.2, '#2c5c7c88');
  });
}

/** Manasa, the serpent goddess: seven hoods stand behind her like a fan. */
const manasa = (arms: Look['arms'], how: Partial<Look> = {}) => (b: Brush): void => {
  b.glow(0, -160, 150, '#a8f0a0', 0.4); for (const i of [-3, 3, -2, 2, -1, 1, 0]) { const a = i * 0.36, x = Math.sin(a) * 52, y = -206 - Math.cos(a) * 42; b.taper([[i * 3, -176], [x * 0.7, -206], [x, y]], [8, 10, 10], '#2c6c4c'); soft(b, i % 2 ? '#3c8c5c' : '#2c7450', [x, y - 15], [x + 15, y - 8, x + 12, y + 14, x, y + 18], [x - 12, y + 14, x - 15, y - 8, x, y - 15]); curve(b, '#e8ffb0', 1.5, 1, [x - 9, y - 2], [x, y - 14], [x + 9, y - 2]); for (const s of [-1, 1]) oval(b, x + s * 4, y - 3, 1.7, 1.7, '#ffd050'); }
  who({ sari: true, gold: true, skin: '#e8a860', cloth: '#1c7c54', dark: '#0c4434', light: '#ffe08c', rim: '#e8ffb8', hair: 'crown', ...how, arms })(b);
};
/** Chand the merchant: a rich man with a grey beard, and the staff with which he threatens her. */
const chand = (staff: boolean) => (b: Brush): void => {
  if (staff) b.line([[56, 4], [50, -240]], '#5c341c', 7); who({ skin: '#a8683c', cloth: '#fff0d4', dark: '#b88c5c', light: '#ffd070', hair: 'turban', beard: '#9c9094', shawl: '#6c2c6c', gold: true, arms: staff ? [[[-30, -160], [-50, -132], [-26, -112]], [[30, -160], [56, -142], [52, -170]]] : [[[-30, -160], [-46, -126], [-30, -106]], [[28, -162], [56, -186], [84, -210]]], ...(staff ? { turn: -0.5 } : { lean: 0.12, turn: 0.8 }) })(b); b.g.save(); if (!staff) b.g.transform(1, 0, -0.12, 1, 0, 0); soft(b, '#8c3c8c', [-16, -199], [-22, -226, 22, -226, 16, -199], [6, -205, -6, -205, -16, -199]); oval(b, 0, -211, 5, 6, GOLD); oval(b, 0, -211, 2.6, 3.4, '#d83c44'); for (const s of [-1, 1]) curve(b, '#d8a0d0', 1.4, 0.8, [s * 15, -202], [s * 8, -214], [0, -218]); b.g.restore();
};
/** The smith who builds the room of iron. */
function smith(b: Brush): void { who({ skin: '#5c3424', cloth: '#a85c34', dark: '#5c2c24', light: '#f0b070', hair: 'short', beard: '#2c1a1c', arms: [[[-30, -160], [-46, -126], [-24, -104]], [[30, -160], [56, -182], [70, -212]]], lean: -0.1, turn: 0.7, bow: 0.16 })(b); b.line([[52, -198], [92, -238]], '#8c5c38', 6); b.shape([[80, -250], [104, -226], [94, -216], [70, -240]], '#8c98a8'); b.line([[80, -250], [104, -226]], '#e8f0f8', 3); }
const BEHULA = { sari: true, skin: '#d89860', cloth: '#d8283c', dark: '#7c1430', light: '#ffd070', rim: '#fff0c0', hair: 'veil', gold: true } as const satisfies Omit<Look, 'arms'>;
const bride = (arms: Look['arms'], o: Partial<Look> = {}) => (b: Brush): void => { b.glow(0, -150, 110, '#ffe0a0', 0.34); who({ ...BEHULA, ...o, arms })(b); };
/** Her dead husband, wrapped in a white cloth; only the face is seen. Or the bridegroom asleep. */
const lies = (awake: boolean) => (b: Brush): void => { soft(b, b.grad(0, -46, 0, 0, [[0, awake ? '#f0a848' : '#fffaf0'], [1, awake ? '#a84c34' : '#a8a0b4']]), [-76, -6], [-70, -36, -30, -44, 0, -38], [44, -42, 90, -32, 122, -28], [132, -20, 130, -8, 122, -3], [60, 2, -30, 2, -76, -6]); for (let i = 0; i < 7; i++) curve(b, awake ? '#ffd890' : '#b8b0c4', 1.6, 0.8, [-56 + i * 25, -36 + (i % 2) * 3], [-46 + i * 25, -20], [-54 + i * 26, -4]); oval(b, -92, -20, 18, 15, '#c08454'); soft(b, INK, [-104, -12], [-118, -26, -104, -42, -84, -36], [-92, -30, -102, -24, -104, -12]); for (const y of [-20, -12]) curve(b, INK, 1.5, 1, [-92, y - 2], [-88, y], [-85, y - 2]); curve(b, '#7c3430', 1.6, 1, [-79, -19], [-77, -16], [-79, -13]); };
/** She sits, and he lies over her lap. */
function holds(b: Brush): void {
  sits({ skin: BEHULA.skin, cloth: BEHULA.cloth, light: '#ffd070', shawl: BEHULA.cloth, hair: '#1e0e16', plain: true, bow: -0.2, arms: [[[-36, -122], [-58, -88], [-52, -58]], [[36, -122], [54, -84], [30, -58]]] })(b);
  soft(b, '#b01c34', [-24, -118], [-28, -92, -26, -70, -24, -46], [-8, -52, 8, -52, 24, -46], [26, -70, 28, -92, 24, -118], [10, -126, -10, -126, -24, -118]); b.taper([[-34, -124], [-6, -96], [24, -60]], [15, 22, 14], BEHULA.cloth); curve(b, '#ffd070', 2, 1, [-38, -116], [-10, -88], [20, -52]); for (const s of [-1, 1]) soft(b, BEHULA.cloth, [s * 4, -182], [s * 30, -182, s * 27, -146, s * 34, -116], [s * 26, -118, s * 20, -126, s * 16, -138], [s * 17, -160, s * 16, -172, s * 4, -172]); curve(b, '#ffd070', 3, 1, [-32, -118], [-19, -150], [-14, -174], [0, -183], [14, -174], [19, -150], [32, -118]); oval(b, 0, -167, 3, 3, '#e0283c');
  curve(b, '#e0f0ff', 2, 0.9, [-8, -152], [-9, -146], [-8, -142]); at(b, 4, -40, 1, lies(false));
}
/** The raft of plantain stems, with her on it, a lamp, and a little rice. */
const bhela = (alone: boolean) => (b: Brush): void => {
  for (let i = 0; i < 4; i++) { const y = -10 + i * 9; b.line([[-150 + i * 4, y], [150 - i * 5, y + 1]], ['#b8cc80', '#9cb868', '#7c9c54', '#547444'][i]!, 13); b.line([[-146, y - 3], [140, y - 2]], '#f0f8c0', 1.8, 0.6); oval(b, 150 - i * 5, y, 6, 6.6, '#f4f0c8'); oval(b, 150 - i * 5, y, 3, 3.4, '#a8b878'); } for (const x of [-110, -6, 104]) b.line([[x, -18], [x + 3, 26]], '#a87444', 5);
  if (alone) at(b, -8, -12, 0.78, lies(false)); else at(b, -12, -12, 0.74, holds); oval(b, 112, -20, 11, 4.4, '#8c4428'); b.glow(114, -30, 40, '#ffb850', 1); oval(b, 114, -29, 3.4, 7, '#fff4c0'); oval(b, -126, -24, 15, 10, '#a85c34'); oval(b, -126, -32, 10, 3, '#fff8ec');
};
/** Neta, who washes for the gods: the wet cloth high over her head, or down on the stone. */
const neta = (up: boolean) => (b: Brush): void => {
  who({ sari: true, skin: '#a86c44', cloth: '#3c64b0', dark: '#1c3470', light: '#a8d4ff', rim: '#ffe8b8', hair: 'bun', gold: true, arms: up ? [[[-30, -161], [-34, -196], [-8, -232]], [[30, -161], [36, -196], [10, -234]]] : [[[-30, -160], [0, -126], [38, -106]], [[30, -160], [52, -134], [48, -106]]], ...(up ? { turn: -0.5, lean: -0.1, bow: -0.1 } : { turn: 0.7, lean: 0.24, bow: 0.16, down: true }) })(b);
  const cloth: P[] = up ? [[2, -236], [-34, -262], [-76, -246], [-96, -206]] : [[44, -106], [74, -84], [100, -52], [118, -26]]; b.taper(cloth.map(([x, y]) => [x - 1.5, y - 1.5] as const), [9, 15, 19, 12], '#ffffff'); b.taper(cloth, [8, 13, 17, 10], '#f4e8d8'); curve(b, '#c89c8c', 2, 0.8, ...cloth);
};
/** A small boy, glad or full of mischief. */
function khuku(b: Brush): void { who({ skin: '#a86c44', cloth: '#f0a840', dark: '#a85c24', light: '#ffe8a0', hair: 'knot', arms: 'up' })(b); }
/** Lakhindar, as he wakes: a young man with a garland. */
function lakhai(b: Brush): void { b.glow(0, -150, 120, '#ffe8a8', 0.4); who({ skin: '#b87c4c', cloth: '#f4a840', dark: '#a8542c', light: '#fff0b0', hair: 'turban', shawl: '#d83c4c', gold: true, arms: 'pray' })(b); for (let i = 0; i <= 14; i++) { const t = (i / 14) * Math.PI; oval(b, Math.cos(t) * 20, -166 + Math.sin(t) * 46, 4, 4, i % 2 ? '#fffaf0' : '#ff8c5c'); } }
/** One of Chand’s ships: a high stern, a bird’s head at the bow, a striped sail. */
function dinga(b: Brush): void {
  b.line([[-10, -20], [-10, -226]], '#6c3c24', 8); soft(b, b.grad(-100, 0, 90, 0, [[0, '#f8d8a0'], [0.5, '#fff4dc'], [1, '#d0905c']]), [-104, -208], [-40, -222, 30, -222, 88, -206], [110, -150, 104, -100, 92, -74], [30, -60, -40, -60, -98, -76], [-88, -120, -88, -160, -104, -208]); for (const x of [-64, -20, 24, 66]) curve(b, '#d8503c', 9, 0.85, [x - 8, -212], [x + 10, -140], [x - 2, -70]); b.line([[-110, -208], [92, -207]], '#6c3c24', 5);
  soft(b, b.grad(0, -60, 0, 34, [[0, '#b85c34'], [0.5, '#7c3428'], [1, '#341420']]), [-186, -84], [-170, -30, -110, -18, 0, -16], [90, -16, 150, -30, 176, -74], [188, -20, 140, 30, 40, 32], [-70, 34, -180, 10, -186, -84]); curve(b, GOLD, 4, 1, [-186, -84], [-150, -30], [0, -14], [130, -28], [176, -74]); for (let i = 0; i < 9; i++) oval(b, -130 + i * 32, 4 + Math.abs(i - 4) * -2, 5, 5, '#ffc864');
  b.taper([[170, -62], [196, -104], [186, -130]], [22, 15, 11], '#2c8c74'); oval(b, 188, -136, 12, 10, '#3ca888'); b.shape([[197, -140], [218, -132], [197, -130]], '#ffc850'); oval(b, 191, -139, 2, 2, INK); b.shape([[-186, -84], [-150, -84], [-142, -40], [-172, -40]], '#a8442c'); b.shape([[-196, -84], [-140, -84], [-148, -98], [-188, -98]], '#e8b454');
}

const MAN = (): readonly [number, number, number, number] => [-62, -250, 124, 260], ARM = (): readonly [number, number, number, number] => [-112, -268, 232, 278], SEAT = (): readonly [number, number, number, number] => [-130, -200, 260, 212];
export const PEOPLE = {
  tinHouse: { box: () => [-146, -158, 292, 170], paint: tinHouse }, bareHouse: { box: () => [-136, -156, 272, 168], paint: bareHouse }, going: { box: () => [0, 0, 560, 276], paint: going },
  hari: { box: ARM, paint: hari }, sarasvati: { box: MAN, paint: goddess(SARASVATI, 'down', { turn: -0.8, bow: -0.1 }) }, sarasvatiPulls: { box: ARM, paint: goddess(SARASVATI, 'ask', { lean: 0.16, turn: 0.9, bow: 0.1 }) }, lakshmi: { box: MAN, paint: (b) => { goddess(LAKSHMI, 'hold', { down: true, bow: -0.14, turn: -0.4 })(b); lotus(b, 0, -112, 1); } }, lakshmiBars: { box: ARM, paint: goddess(LAKSHMI, [[[-30, -160], [-60, -158], [-90, -166]], [[30, -160], [60, -158], [90, -166]]], { down: true, turn: 0.5, bow: 0.1 }) },
  gangaSmiles: { box: MAN, paint: (b) => { goddess(GANGA, 'hold', { turn: 0.9, bow: 0.14, lean: 0.06 })(b); } }, gangaCurses: { box: ARM, paint: goddess(GANGA, [[[-30, -160], [-41, -128], [-35, -98]], [[30, -160], [60, -158], [92, -174]]], { lean: 0.1, turn: 0.9, bow: 0.06 }) },
  khoka: { box: () => [-70, -162, 140, 166], paint: khoka }, dinghi: { box: () => [-132, -116, 264, 158], paint: dinghi }, houseboat: { box: () => [-242, -256, 492, 294], paint: houseboat }, rabi: { box: SEAT, paint: rabi }, gagan: { box: ARM, paint: gagan }, ilish: { box: () => [0, 0, 600, 124], paint: ilish },
  manasa: { box: ARM, paint: manasa('ask', { turn: 0.7, bow: 0.08, lean: 0.06 }) }, manasaPleads: { box: ARM, paint: manasa('open', { down: true, turn: -0.7, bow: -0.14 }) }, chand: { box: ARM, paint: chand(true) }, chandThrows: { box: ARM, paint: chand(false) }, smith: { box: ARM, paint: smith },
  behula: { box: MAN, paint: bride('pray', { down: true, bow: 0.16, turn: 0.4 }) }, behulaAsks: { box: ARM, paint: bride('ask', { turn: 0.8, bow: 0.12, lean: 0.08 }) }, behulaDances: { box: ARM, paint: bride([[[-30, -161], [-62, -178], [-48, -222]], [[30, -160], [66, -142], [96, -168]]], { hair: 'long', lean: -0.14, bow: 0.24, turn: 0.6, down: true }) }, behulaHolds: { box: () => [-130, -200, 280, 212], paint: holds }, lakhaiSleeps: { box: () => [-126, -52, 264, 60], paint: lies(true) }, lakhai: { box: MAN, paint: lakhai },
  bhela: { box: () => [-166, -156, 332, 196], paint: bhela(false) }, bhelaAlone: { box: () => [-166, -156, 332, 196], paint: bhela(true) }, netaUp: { box: ARM, paint: neta(true) }, netaDown: { box: () => [-62, -250, 200, 260], paint: neta(false) }, khuku: { box: MAN, paint: khuku }, dinga: { box: () => [-202, -234, 426, 272], paint: dinga },
} as const satisfies Record<string, Plate>;
export const PEOPLE_EVEN = { going: 1, ilish: 1 } as const;
const big = Object.fromEntries(['hari', 'sarasvati', 'sarasvatiPulls', 'lakshmi', 'lakshmiBars', 'gangaSmiles', 'gangaCurses', 'khoka', 'rabi', 'gagan', 'manasa', 'manasaPleads', 'chand', 'chandThrows', 'behula', 'behulaAsks', 'behulaDances', 'behulaHolds', 'lakhai', 'netaUp', 'netaDown'].map((x) => [x, 1.5])) as Record<string, number>;
export const PEOPLE_LARGER: Record<string, number> = { ...big, bhela: 1.6, bhelaAlone: 1.3, khoka: 1.8, ilish: 1.3 };
