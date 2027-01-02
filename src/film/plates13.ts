import { dice, type Brush } from './brush.ts';
import { curve, oval, soft } from './plates3.ts';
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
/** Four who go: two men under sheets of tin, a mother with her child, a boy with a hen. */
export const GOING = 4;
/** A houseboat of the Padma: a long cabin with shutters, and a flat roof to sit on. */
function houseboat(b: Brush): void {
  soft(b, b.grad(0, -40, 0, 34, [[0, '#3c8c74'], [0.5, '#1c5c5c'], [1, '#0c2c3c']]), [-236, -46], [-180, -10, -100, -4, 0, -4], [110, -4, 190, -12, 244, -62], [226, -6, 170, 32, 60, 34], [-80, 34, -190, 30, -236, -46]); curve(b, GOLD, 4, 1, [-236, -46], [-160, -10], [0, -3], [150, -9], [244, -62]); curve(b, '#f4f0dc', 3, 0.9, [-212, -12], [-120, 14], [40, 18], [196, 0]);
  b.shape([[-182, -8], [-182, -92], [120, -92], [120, -6]], b.grad(0, -92, 0, -8, [[0, '#f8ecd0'], [1, '#c8a880']])); for (let i = 0; i < 8; i++) { const x = -160 + i * 36; b.shape([[x - 11, -30], [x - 11, -76], [x + 11, -76], [x + 11, -30]], '#5c2c3c'); b.glow(x, -52, 22, '#ffb850', 0.9); for (const s of [-1, 1]) { b.shape([[x + s * 11, -78], [x + s * 17, -76], [x + s * 17, -28], [x + s * 11, -30]], '#2c7c64'); } }
  b.shape([[-194, -92], [132, -92], [128, -104], [-190, -104]], '#2c7c64'); b.line([[-194, -92], [132, -92]], GOLD, 3); for (let i = 0; i <= 12; i++) b.line([[-186 + i * 26, -104], [-186 + i * 26, -122]], '#f4f0dc', 2); b.line([[-188, -122], [128, -122]], '#f4f0dc', 3); b.line([[170, -14], [170, -250]], '#8c5c38', 6); b.line([[170, -240], [-30, -226]], '#8c5c38', 5); soft(b, b.grad(-30, 0, 170, 0, [[0, '#f8e0b0'], [0.5, '#ffffff'], [1, '#c8a478']]), [-26, -224], [30, -190, 30, -168, -6, -134], [60, -126, 110, -126, 158, -136], [150, -170, 150, -210, 166, -236]);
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
/** One of Chand’s ships: a high stern, a bird’s head at the bow, a striped sail. */
function dinga(b: Brush): void {
  b.line([[-10, -20], [-10, -226]], '#6c3c24', 8); soft(b, b.grad(-100, 0, 90, 0, [[0, '#f8d8a0'], [0.5, '#fff4dc'], [1, '#d0905c']]), [-104, -208], [-40, -222, 30, -222, 88, -206], [110, -150, 104, -100, 92, -74], [30, -60, -40, -60, -98, -76], [-88, -120, -88, -160, -104, -208]); for (const x of [-64, -20, 24, 66]) curve(b, '#d8503c', 9, 0.85, [x - 8, -212], [x + 10, -140], [x - 2, -70]); b.line([[-110, -208], [92, -207]], '#6c3c24', 5);
  soft(b, b.grad(0, -60, 0, 34, [[0, '#b85c34'], [0.5, '#7c3428'], [1, '#341420']]), [-186, -84], [-170, -30, -110, -18, 0, -16], [90, -16, 150, -30, 176, -74], [188, -20, 140, 30, 40, 32], [-70, 34, -180, 10, -186, -84]); curve(b, GOLD, 4, 1, [-186, -84], [-150, -30], [0, -14], [130, -28], [176, -74]); for (let i = 0; i < 9; i++) oval(b, -130 + i * 32, 4 + Math.abs(i - 4) * -2, 5, 5, '#ffc864');
  b.taper([[170, -62], [196, -104], [186, -130]], [22, 15, 11], '#2c8c74'); oval(b, 188, -136, 12, 10, '#3ca888'); b.shape([[197, -140], [218, -132], [197, -130]], '#ffc850'); oval(b, 191, -139, 2, 2, INK); b.shape([[-186, -84], [-150, -84], [-142, -40], [-172, -40]], '#a8442c'); b.shape([[-196, -84], [-140, -84], [-148, -98], [-188, -98]], '#e8b454');
}

export const PEOPLE = {
  tinHouse: { box: () => [-146, -158, 292, 170], paint: tinHouse }, bareHouse: { box: () => [-136, -156, 272, 168], paint: bareHouse }, houseboat: { box: () => [-242, -256, 492, 294], paint: houseboat }, ilish: { box: () => [0, 0, 600, 124], paint: ilish }, dinga: { box: () => [-202, -234, 426, 272], paint: dinga },
} as const satisfies Record<string, Plate>;
export const PEOPLE_EVEN = { ilish: 1 } as const;
const big = Object.fromEntries(['hari', 'sarasvati', 'sarasvatiPulls', 'lakshmi', 'lakshmiBars', 'gangaSmiles', 'gangaCurses', 'khoka', 'rabi', 'gagan', 'manasa', 'manasaPleads', 'chand', 'chandThrows', 'behula', 'behulaAsks', 'behulaDances', 'behulaHolds', 'lakhai', 'netaUp', 'netaDown'].map((x) => [x, 1.5])) as Record<string, number>;
export const PEOPLE_LARGER: Record<string, number> = { ...big, ilish: 1.3 };
