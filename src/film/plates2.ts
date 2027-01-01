import { mix } from './numbers.ts';
import { dice, hash, person, through, type Body, type Brush, type P, type Pose } from './brush.ts';
import type { Plate } from './plates.ts';

/** The still drawings of the way from the chariot to Haridwar. */

const shown = (b: Brush, all: readonly [Body, Pose][], colour: string, rim: string) => {
  all.forEach(([body, pose], i) => { person(b, 64 + i * 128, 250, body === 'sit' ? 260 : 198, body, colour, { ...pose, rim, shift: [0.022, -0.012] }); });
};
export const FOLK = 8;
/** People of 1854 and before, as one plate of eight. */
const folk = (b: Brush): void => { shown(b, [['man', { arms: 'staff', top: 'turban' }], ['woman', { arms: 'pot' }], ['man', { arms: 'pray', top: 'turban', beard: true }], ['trousers', { arms: 'down', top: 'hat' }], ['veil', { arms: 'offer' }], ['man', { arms: 'down', top: 'turban' }], ['bend', { arms: 'dip' }], ['man', { arms: 'up', top: 'turban' }]], '#2a1626', '#ffd9a0'); };
/** People of today. */
const today = (b: Brush): void => { shown(b, [['trousers', { arms: 'phone' }], ['woman', { arms: 'offer', top: 'bun' }], ['trousers', { arms: 'pray' }], ['veil', { arms: 'pray' }], ['trousers', { arms: 'down' }], ['woman', { arms: 'phone', top: 'bun' }], ['bend', { arms: 'dip' }], ['trousers', { arms: 'up' }]], '#1a0f20', '#ffc07a'); };

/** The place of Jahnu's sacrifice: four posts, leaves between them, the altar, and those who sit round it. */
function altar(b: Brush): void {
  const { g } = b, dark = '#1d1018', rim = '#ffcf94';
  const both = (draw: (c: string) => void) => { g.save(); g.translate(0, -1.6); draw(rim); g.restore(); draw(dark); };
  both((c) => {
    for (const x of [-118, 118]) b.line([[x, 0], [x, -148]], c, 6);
    for (const x of [-78, 78]) b.line([[x, -22], [x, -140]], c, 4);
    g.fillStyle = c;
    g.beginPath(); g.moveTo(-136, -142); g.quadraticCurveTo(-60, -176, 0, -188); g.quadraticCurveTo(60, -176, 136, -142); g.quadraticCurveTo(0, -158, -136, -142); g.fill();
  });
  // Cloth of the roof, red and gold, and mango leaves on a string.
  b.shape([[-128, -144], [-60, -168], [0, -180], [60, -168], [128, -144], [60, -154], [0, -157], [-60, -154]], b.grad(0, -184, 0, -144, [[0, '#c4502e'], [1, '#6e2420']]));
  for (let i = -12; i <= 12; i++) {
    const x = i * 9.6, y = -140 + (1 - (i / 12) ** 2) * 12;
    g.fillStyle = i % 2 ? '#7f9a4a' : '#e0963a';
    g.beginPath(); g.ellipse(x, y + 6, 2.6, 8, 0, 0, 7); g.fill();
  }
  // The priests behind, he himself in the middle and larger, then the altar of bricks, and two more in front.
  for (const [x, h] of [[-62, 84], [62, 84]] as const) person(b, x, -12, h, 'sit', dark, { top: 'knot', rim, arms: 'teach', flip: x > 0 });
  person(b, 0, -24, 128, 'sit', '#26121a', { top: 'knot', beard: true, rim });
  for (let k = 0; k < 4; k++) {
    const w = 50 - k * 5, y = -k * 8;
    b.shape([[-w, y], [w, y], [w - 2, y - 8], [-w + 2, y - 8]], b.grad(0, y - 8, 0, y, [[0, '#c4683e'], [1, '#6a2e22']]));
    for (let i = -4; i <= 4; i++) b.line([[i * 11 + (k % 2) * 5, y], [i * 11 + (k % 2) * 5, y - 8]], '#3a1815', 1, 0.6);
    b.line([[-w, y - 8], [w, y - 8]], '#ffc890', 1, 0.8);
  }
  for (const s of [-1, 1]) {
    person(b, s * 92, 4, 104, 'sit', dark, { top: 'knot', rim, arms: 'teach', flip: s > 0 });
    for (const [x, r] of [[62, 8], [74, 6]] as const) { g.fillStyle = '#b5763c'; g.beginPath(); g.ellipse(s * x, -r, r, r * 0.9, 0, 0, 7); g.ellipse(s * x, -r * 1.9, r * 0.5, r * 0.25, 0, 0, 7); g.fill(); }
  }
}

type Face = 'jahnu' | 'sage' | 'woman' | 'sita';
const DARK: Record<Face, string> = { jahnu: '#35110c', sage: '#3f1a10', woman: '#2a2038', sita: '#43181c' };
const RIM: Record<Face, string> = { jahnu: '#ffc878', sage: '#ffe09a', woman: '#ffe3cf', sita: '#ffd9a0' };
export const LINES: Record<Face, string> = { jahnu: '#e08a48', sage: '#c77a3c', woman: '#c08a86', sita: '#d8965c' };
/** Whoever bends over the water, against the light. The eyes are drawn by the film, because they move. */
const head = (face: Face) => (b: Brush): void => {
  const { g } = b, r = dice(111), dark = DARK[face];
  const old = face === 'jahnu' || face === 'sage';
  const whole = (c: string, dx = 0) => {
    g.save(); g.translate(dx, 0); g.fillStyle = c;
    g.beginPath(); g.moveTo(-60, 620); g.bezierCurveTo(-10, 440, 96, 402, 152, 388); g.lineTo(238, 388); g.bezierCurveTo(296, 402, 400, 440, 450, 620); g.lineTo(450, 900); g.lineTo(-60, 900); g.fill();
    g.fillRect(163, 330, 64, 70);
    if (old) {
      // Matted hair, wound into a knot, with locks over the shoulders.
      g.beginPath(); g.ellipse(195, 152, 32, 30, 0, 0, 7); g.fill();
      if (face === 'jahnu') { g.beginPath(); g.ellipse(195, 122, 22, 24, 0, 0, 7); g.fill(); }
      g.beginPath(); g.ellipse(195, 250, 64, 86, 0, 0, 7); g.fill();
      for (const s of [-1, 1]) { g.beginPath(); g.ellipse(195 + s * 67, 266, 9, 21, s * 0.12, 0, 7); g.fill(); g.beginPath(); g.arc(195 + s * 69, 292, 6, 0, 7); g.fill(); }
      const long = face === 'jahnu' ? 500 : 452;
      g.beginPath(); g.moveTo(133, 272); g.bezierCurveTo(130, 360, 166, long - 40, 196, long); g.bezierCurveTo(226, long - 40, 262, 360, 257, 272); g.fill();
      for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, a = r.in(38, 60); b.line([[195 + s * a, 190], [195 + s * (a + 24 + r.in(0, 8)), 300], [195 + s * (a + 40 + r.in(-8, 14)), 410 + r.in(-20, 40)]], c, 4, 0.95); }
    } else {
      g.beginPath(); g.ellipse(195, 254, 62, 84, 0, 0, 7); g.fill();
      g.beginPath(); g.moveTo(128, 268); g.bezierCurveTo(108, 140, 180, 136, 206, 148); g.bezierCurveTo(286, 146, 280, 220, 264, 300); g.lineTo(284, 420); g.lineTo(240, 430); g.lineTo(150, 430); g.lineTo(108, 420); g.fill();
    }
    g.restore();
  };
  g.save(); g.globalAlpha = 0.95; whole(RIM[face], -3); whole(RIM[face], 3); g.restore();
  whole(dark);
  const c = LINES[face], f = (p: readonly P[], w: number, a: number) => { b.line(through(p), c, w, a); };
  g.save(); g.globalAlpha = 0.3; b.glow(195, 290, 120, '#a85a34', 0.5); g.restore();
  for (const s of [-1, 1]) {
    // Jahnu's brows are drawn down.
    if (face === 'jahnu') f([[195 + s * 9, 245], [195 + s * 26, 231], [195 + s * 47, 229]], 4.5, 0.85);
    else f([[195 + s * 13, 240], [195 + s * 27, 232], [195 + s * 44, 238]], 2.6, 0.75);
    g.fillStyle = c; g.globalAlpha = 0.15; g.beginPath(); g.ellipse(195 + s * 33, 292, 17, 12, 0, 0, 7); g.fill(); g.globalAlpha = 1;
    if (old) f([[195 + s * 66, 254], [195 + s * 72, 262], [195 + s * 67, 276]], 1.4, 0.6);
  }
  f([[191, 262], [187, 290], [195, 299], [203, 291]], 1.8, 0.65);
  const up = face === 'jahnu' ? 0 : 4;
  f([[177, 319 - up], [188, 315.5], [195, 318], [202, 315.5], [213, 319 - up]], 2.1, 0.8);
  f([[182, 322], [195, face === 'jahnu' ? 325 : 329], [208, 322]], 1.8, 0.6);
  if (old) {
    for (const k of [-1, 0, 1]) f([[172, 212 + k * 6], [195, 209 + k * 6], [218, 212 + k * 6]], 2.2, 0.75);
    // His beard, hair by hair.
    for (let i = 0; i < 44; i++) { const u = (i / 43) * 2 - 1, x = 195 + u * 46, y = 334 - Math.abs(u) * 30; b.line(through([[x, y], [195 + u * 42, y + 44], [195 + u * 20 + r.in(-5, 5), 410 + r.in(-16, 40)]]), c, r.in(0.6, 1.4), r.in(0.16, 0.45)); }
    for (let i = 0; i < 14; i++) b.line(through([[150 + i * 7, 196 - Math.sin((i / 13) * 3.14) * 24], [176 + i * 2.8, 158], [180 + i * 2.2, 140]]), c, 0.9, 0.35);
    // Beads of rudraksha.
    for (let i = 0; i <= 22; i++) { const u = (i / 22) * 2 - 1; g.fillStyle = '#7a3a1e'; g.strokeStyle = c; g.globalAlpha = 0.9; g.beginPath(); g.arc(195 + u * 92, 400 + (1 - u * u) * 130, 6, 0, 7); g.fill(); g.globalAlpha = 0.5; g.stroke(); }
    g.globalAlpha = 1;
  } else {
    if (face === 'woman') for (let i = 0; i < 16; i++) b.line(through([[120 + i * 1.6, 410 - i * 3], [116 + i * 3, 300], [136 + i * 3, 200 - i * 2], [200, 152 + i * 2]]), '#8a7aa8', 0.9, 0.34);
    if (face === 'woman') {
      for (const s of [-1, 1]) { g.strokeStyle = '#e8c8b8'; g.lineWidth = 2; g.globalAlpha = 0.85; g.beginPath(); g.ellipse(195 + s * 28, 263, 19, 15, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
      b.line([[186, 260], [195, 257], [204, 260]], '#e8c8b8', 2, 0.85);
    } else {
      // Sita: gold at the parting and the ears, and the border of her veil.
      const gold = '#ffd08a';
      for (const s of [-1, 1]) {
        f([[195, 172], [195 + s * 24, 184], [195 + s * 50, 226]], 1.6, 0.7); b.line(through([[195, 150], [195 + s * 50, 160], [195 + s * 66, 222], [195 + s * 64, 300], [195 + s * 84, 412]]), gold, 3.2, 0.85);
        b.line(through([[195, 158], [195 + s * 44, 168], [195 + s * 58, 224], [195 + s * 56, 300], [195 + s * 76, 412]]), gold, 1, 0.6);
        g.fillStyle = gold; for (const [y, r] of [[294, 4.6], [305, 6.4], [317, 3.4]] as const) { g.beginPath(); g.arc(195 + s * 55, y, r, 0, 7); g.fill(); }
      }
      b.line([[195, 166], [195, 202]], gold, 1.8, 0.9); g.beginPath(); g.ellipse(195, 207, 5, 6.5, 0, 0, 7); g.fill();
      for (const k of [0, 1]) b.line(through([[146, 404 + k * 14], [195, 446 + k * 16], [244, 404 + k * 14]]), gold, 2.4 - k, 0.85);
    }
    g.fillStyle = '#d8422e'; g.beginPath(); g.arc(195, 226, 4, 0, 7); g.fill();
    // The edge of her veil or dupatta.
    b.line(through([[60, 470], [150, 560], [300, 640], [420, 690]]), '#e9a07a', 2, 0.6);
    b.line(through([[60, 480], [150, 571], [300, 652], [420, 702]]), '#e9a07a', 1, 0.5);
  }
};

/** The fingers of one hand, held like one half of a bowl. The other is its mirror. */
const hand = (skin: readonly [string, string, string]) => (b: Brush): void => {
  const { g } = b;
  const finger = (x0: number, y0: number, xm: number, ym: number, x1: number, y1: number, w0: number, w1: number) => {
    const mid: P[] = [[x0, y0], [xm, ym], [x1, y1]], an = Math.atan2(y1 - ym, x1 - xm);
    const outline = b.taper(mid, [w0, mix(w0, w1, 0.45), w1], skin[0]);
    const both = new Path2D();
    outline.forEach((q, i) => { if (i) both.lineTo(q[0], q[1]); else both.moveTo(q[0], q[1]); });
    both.closePath();
    const tip = new Path2D();
    tip.ellipse(x1, y1, w1 * 0.62, w1 * 0.5, an, 0, 6.2832, true);
    both.addPath(tip);
    g.strokeStyle = '#2a0d0c'; g.lineWidth = 5; g.lineJoin = 'round'; g.stroke(both);
    const l = g.createLinearGradient(x0, y0, x1, y1);
    for (const [o, c] of [[0, skin[0]], [0.6, skin[1]], [1, skin[2]]] as const) l.addColorStop(o, c);
    g.fillStyle = l; g.fill(both);
    g.save(); g.clip(both);
    const q = through(mid, 16), nx = -Math.sin(an), ny = Math.cos(an);
    for (let i = -7; i < 8; i++) { const o = (i / 7) * w1 * 0.52; b.line(q.map(([x, y], j): P => [x + nx * o * (1 + 0.5 * (1 - j / q.length)), y + ny * o * (1 + 0.5 * (1 - j / q.length))]), i % 2 ? skin[2] : skin[0], 0.8, 0.24); }
    for (const u of [0.42, 0.7]) { const c = q[Math.floor(u * q.length)]!; for (const d of [-3.4, 0, 3.4]) b.line([[c[0] - nx * w0 * 0.7 + Math.cos(an) * d, c[1] - ny * w0 * 0.7 + Math.sin(an) * d], [c[0] + Math.cos(an) * (d - 5), c[1] + Math.sin(an) * (d - 5)], [c[0] + nx * w0 * 0.7 + Math.cos(an) * d, c[1] + ny * w0 * 0.7 + Math.sin(an) * d]], skin[0], 1.3, 0.5); }
    for (let k = 1; k < 6; k++) { g.strokeStyle = skin[0]; g.globalAlpha = 0.26; g.lineWidth = 0.9; g.beginPath(); g.ellipse(x1, y1, w1 * 0.09 * k, w1 * 0.075 * k, an, 0, 7); g.stroke(); }
    g.globalAlpha = 1;
    b.glow(x1, y1 - 10, w1 * 1.1, skin[2], 0.35);
    g.restore();
    g.strokeStyle = '#ffe2b4'; g.lineWidth = 1.7; g.globalAlpha = 0.9; g.beginPath(); g.ellipse(x1, y1, w1 * 0.6, w1 * 0.48, an, -1.35, 1.35); g.stroke(); g.globalAlpha = 1;
  };
  finger(463, 760, 417, 620, 383, 498, 92, 58); finger(421, 870, 371, 700, 338, 556, 88, 56); finger(351, 900, 311, 760, 287, 612, 80, 52); finger(267, 920, 251, 800, 233, 672, 68, 43);
};

/** Snow peaks at the head of a green valley. */
function peaks(b: Brush, wide: number): void {
  const x0 = 195 - wide * 1.1 - 10, x1 = 195 + wide * 1.1 + 10;
  b.ridge(x0, x1, 400, 180, 0.0095, 5.1, '#dfeaf2', '#b8cbd6', { b: 560, sharp: 90, lines: 300, lit: '#ffffff', dark: '#7d9ab4' });
  b.ridge(x0, x1, 440, 120, 0.012, 11, '#7f9fa4', '#b9cdbf', { b: 560, sharp: 40, lines: 240, lit: '#d5e2cc', dark: '#4d6f76' });
}
/** Deodars, four on one plate. */
export const TREES = 4;
function deodar(b: Brush): void {
  const r = dice(17);
  for (let i = 0; i < TREES; i++) {
    const cx = 64 + i * 128, tall = 236 - (i % 3) * 18, half = 46 + (i % 2) * 8;
    b.line([[cx, 252], [cx, 252 - tall]], '#1c1a18', 5);
    for (let k = 0; k < 15; k++) {
      const u = k / 14, y = 252 - tall * (0.97 - u * 0.84), w = half * (0.1 + u ** 0.9) * r.in(0.82, 1.1), c = k % 2 ? '#1f4038' : '#2a5244';
      for (const s of [-1, 1]) {
        b.shape([[cx, y - 9], [cx + s * w * 0.55, y - 1], [cx + s * w, y + 7], [cx + s * w * 0.6, y + 11], [cx, y + 10]], c);
        b.line([[cx + s * 3, y - 6], [cx + s * w * 0.6, y], [cx + s * w, y + 7]], s > 0 ? '#b7c98a' : '#54796a', 1.5, 0.75);
        for (let j = 0; j < 5; j++) { const v = r.in(0.2, 0.95); b.line([[cx + s * w * v, y + v * 7], [cx + s * w * v + s * 3, y + v * 7 + r.in(5, 10)]], '#16302a', 1.3, 0.7); }
      }
    }
  }
}
/** Broad trees of the plain, four on one plate. */
function broad(b: Brush): void {
  const { g } = b, r = dice(23);
  for (let i = 0; i < TREES; i++) {
    const cx = 64 + i * 128, h = 76 + (i % 3) * 8;
    b.taper([[cx, 126], [cx - 3, 100], [cx + 3, 70]], [11, 7, 5], '#2b1f1c');
    for (let k = 0; k < 26; k++) {
      const a = r.in(0, 6.28), d = Math.sqrt(r.next()), x = cx + Math.cos(a) * d * 44, y = 126 - h + Math.sin(a) * d * 30 + 18, s = r.in(10, 17);
      g.fillStyle = ['#2f4a34', '#3a5a3c', '#26402f'][k % 3]!; g.beginPath(); g.ellipse(x, y, s, s * 0.72, 0, 0, 7); g.fill();
      g.strokeStyle = '#c9c07a'; g.lineWidth = 1; g.globalAlpha = 0.4; g.beginPath(); g.ellipse(x, y, s, s * 0.72, 0, 3.5, 5.6); g.stroke(); g.globalAlpha = 1;
    }
  }
}

export function temple(b: Brush, x: number, y: number, h: number, c: string, o: { flag?: boolean; lit?: string; line?: string } = {}): void {
  const { g } = b, w = h * 0.36;
  const shape = () => {
    g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h * 0.28); g.lineTo(x - w * 0.62, y - h * 0.3); g.lineTo(x - w * 0.45, y - h * 0.34);
    g.bezierCurveTo(x - w * 0.44, y - h * 0.6, x - w * 0.2, y - h * 0.8, x - w * 0.1, y - h * 0.88); g.lineTo(x - w * 0.14, y - h * 0.9); g.lineTo(x - w * 0.05, y - h * 0.93); g.lineTo(x, y - h * 1.06); g.lineTo(x + w * 0.05, y - h * 0.93); g.lineTo(x + w * 0.14, y - h * 0.9); g.lineTo(x + w * 0.1, y - h * 0.88);
    g.bezierCurveTo(x + w * 0.2, y - h * 0.8, x + w * 0.44, y - h * 0.6, x + w * 0.45, y - h * 0.34); g.lineTo(x + w * 0.62, y - h * 0.3); g.lineTo(x + w / 2, y - h * 0.28); g.lineTo(x + w / 2, y); g.closePath();
  };
  g.fillStyle = c; shape(); g.fill();
  if (o.line) {
    // The ribs and the bands of the tower.
    g.save(); shape(); g.clip();
    for (let k = -3; k <= 3; k++) b.line([[x + k * w * 0.14, y - h * 0.3], [x + k * w * 0.11, y - h * 0.6], [x + k * w * 0.03, y - h * 0.9]], o.line, 1, 0.5);
    for (let k = 0; k < 9; k++) b.line([[x - w, y - h * (0.34 + k * 0.06)], [x + w, y - h * (0.34 + k * 0.06)]], o.line, 0.8, 0.32);
    g.restore();
    g.strokeStyle = o.line; g.lineWidth = 1.2; g.globalAlpha = 0.75; shape(); g.stroke(); g.globalAlpha = 1;
  }
  if (o.flag) b.line([[x, y - h], [x, y - h * 1.25]], c, 1.6);
  if (o.lit) { g.fillStyle = o.lit; g.beginPath(); g.moveTo(x - w * 0.13, y); g.lineTo(x - w * 0.13, y - h * 0.14); g.quadraticCurveTo(x, y - h * 0.24, x + w * 0.13, y - h * 0.14); g.lineTo(x + w * 0.13, y); g.fill(); }
}

/** Devprayag: the point between the two rivers, with its houses, its temple and the steps that go down into both. */
function sangam(b: Brush): void {
  const { g } = b, r = dice(31);
  const hill: P[] = [[-330, 0], [-330, -330]];
  for (let i = 0; i <= 30; i++) { const u = i / 30; hill.push([mix(-330, 92, u), -330 + 300 * u ** 1.7 + (hash(i, 7) - 0.5) * 12]); }
  hill.push([128, 0]);
  b.shape(hill, b.grad(0, -330, 0, 0, [[0, '#4f6a55'], [0.6, '#7a7458'], [1, '#6a5544']]));
  for (let i = 0; i < 130; i++) { const u = r.next(), x = mix(-330, 90, u), y = -330 + 300 * u ** 1.7 + r.next() * 130 + 8; if (y < -6) b.line([[x, y], [x + r.in(3, 12), y + r.in(6, 20)]], i % 3 ? '#33463c' : '#c5c08c', r.in(0.6, 1.8), 0.4); }
  // Houses, one above the other, with wooden balconies and slate roofs.
  for (let row = 5; row >= 0; row--) for (let k = 0; k < 7; k++) {
    const x = -300 + k * 56 + row * 7 + r.in(-8, 8), base = -38 - row * 36 - (1 - k / 7) * 26, top = -330 + 300 * Math.min(1, Math.max(0, (x + 330) / 422)) ** 1.7;
    if (base - 30 < top || x > 60 - row * 30) continue;
    const w = r.in(34, 46), h = r.in(26, 34), c = ['#e9d3b0', '#d7b48a', '#c9c3b4', '#e3c0a0'][(k + row) % 4]!;
    b.shape([[x, base], [x + w, base], [x + w, base - h], [x, base - h]], b.grad(0, base - h, 0, base, [[0, c], [1, '#8a6a58']]));
    b.shape([[x - 4, base - h], [x + w + 4, base - h], [x + w - 4, base - h - 10], [x + 4, base - h - 10]], '#4a4a58');
    for (let j = 0; j < 3; j++) { g.fillStyle = '#4a2c28'; g.fillRect(x + 5 + j * (w / 3.1), base - h + 8, 6, 10); }
    b.line([[x, base - 9], [x + w, base - 9]], '#6a3c2c', 2, 0.9);
    b.line([[x, base - h], [x, base]], '#fff0d0', 1, 0.6);
  }
  temple(b, -58, -150, 150, '#b9a48e', { flag: true, line: '#fff0d4', lit: '#3a2420' });
  // The steps.
  for (let i = 0; i < 9; i++) {
    const y = -44 + i * 5.6, x0 = -330, x1 = 84 + i * 6;
    g.fillStyle = b.grad(0, y, 0, y + 6, [[0, '#f0dcc0'], [0.5, '#a58a78'], [1, '#6e5a54']]); g.fillRect(x0, y, x1 - x0, 6);
  }
  const people: [number, number, number, Body, Pose][] = [[40, -24, 40, 'veil', { arms: 'pray' }], [64, -14, 42, 'man', { arms: 'pray', top: 'knot' }], [88, -4, 44, 'woman', { arms: 'offer', top: 'bun' }], [112, 4, 44, 'man', { arms: 'up', top: 'knot' }], [10, -28, 38, 'man', { arms: 'down' }], [-40, -22, 40, 'woman', { arms: 'pot' }], [-90, -24, 40, 'bend', { arms: 'dip' }]];
  for (const [x, y, h, body, pose] of people) person(b, x, y, h, body, '#2c1c28', { ...pose, rim: '#fff0cc' });
  // Chains, which those who bathe here hold on to.
  for (const x of [72, 100, 122]) { b.line([[x, 0], [x + 2, -18]], '#39302e', 2); }
  g.globalCompositeOperation = 'destination-in';
  g.fillStyle = b.grad(-330, 0, -220, 0, [[0, '#0000'], [1, '#000f']]);
  g.fillRect(-340, -350, 500, 360);
  g.globalCompositeOperation = 'source-over';
}

/** A boat of the plain with its boatman. */
function boat(b: Brush): void {
  const { g } = b;
  person(b, 44, -4, 66, 'man', '#22141c', { arms: 'staff', top: 'turban', rim: '#ffe0a8' });
  for (const [x, t] of [[-30, 'veil'], [-4, 'man'], [18, 'woman']] as const) person(b, x, -2, 46, t, '#2c1a24', { rim: '#ffe0a8', arms: t === 'veil' ? 'pray' : 'down' });
  const hull = (c: string | CanvasGradient) => { g.fillStyle = c; g.beginPath(); g.moveTo(-86, -24); g.quadraticCurveTo(-50, -2, 0, -3); g.quadraticCurveTo(50, -2, 84, -22); g.quadraticCurveTo(62, 14, 0, 15); g.quadraticCurveTo(-62, 14, -86, -24); g.fill(); };
  g.save(); g.translate(0, -1.6); hull('#ffe0a8'); g.restore();
  hull(b.grad(0, -24, 0, 15, [[0, '#6e3c28'], [1, '#22121a']]));
  for (const k of [0.25, 0.55]) b.line(through([[-78, -18 + k * 14], [0, 1 + k * 12], [76, -16 + k * 14]]), '#d99a5c', 1, 0.5);
}

/** The hills behind Haridwar. */
function low(b: Brush, wide: number): void { b.ridge(195 - wide * 1.1 - 10, 195 + wide * 1.1 + 10, 406, 78, 0.009, 6, '#7a3f58', '#a04f50', { b: 450, lines: 90, lit: '#d98a6a', dark: '#4e2a48' }); }

/** The bank as it may have been before there was a town: a great tree, and sand. */
export const TREE_X = 262;
function grove(b: Brush, wide: number): void {
  const { g } = b, r = dice(41), x0 = 195 - wide * 1.16 - 10, x1 = 195 + wide * 1.16 + 10;
  // Woods behind.
  for (let i = 0; i < (x1 - x0) / 9; i++) { const x = mix(x0, x1, r.next()), s = r.in(16, 34), y = 428 - r.in(0, 46); g.fillStyle = ['#7f9a76', '#6c8a6c', '#93a67c'][i % 3]!; g.globalAlpha = 0.9; g.beginPath(); g.ellipse(x, y, s, s * 0.8, 0, 0, 7); g.fill(); g.strokeStyle = '#f4e6b0'; g.globalAlpha = 0.4; g.lineWidth = 1; g.beginPath(); g.ellipse(x, y, s, s * 0.8, 0, 3.6, 5.6); g.stroke(); }
  g.globalAlpha = 1;
  const edge: P[] = [];
  for (let x = x0; x <= x1; x += 8) edge.push([x, 440 - (hash(Math.floor(x / 40), 3)) * 8 + Math.sin(x * 0.02) * 6]);
  b.shape([...edge, [x1, 606], [x0, 606]], b.grad(0, 430, 0, 604, [[0, '#a8a468'], [0.35, '#c9a869'], [1, '#e8cd98']]));
  for (let i = 0; i < (x1 - x0) * 1.3; i++) { const y = mix(446, 602, r.next()), x = mix(x0, x1, r.next()), k = (y - 420) / 180; if (y < 520 && i % 3) b.line([[x, y], [x + r.in(-3, 3), y - r.in(4, 12)]], i % 2 ? '#5f7a48' : '#dfd48c', 1, 0.6); else b.line([[x, y], [x + r.in(8, 34) * k, y + r.in(-1, 1)]], i % 2 ? '#a07c50' : '#fff0cc', 0.9, 0.35); }
  // The tree, with roots that hang.
  const T = TREE_X, bark = '#3a2622';
  b.taper([[T, 524], [T - 6, 470], [T + 6, 410], [T - 4, 350]], [62, 34, 30, 22], bark);
  for (const [dx, y, w] of [[-120, 300, 15], [110, 304, 15], [-60, 262, 12], [64, 254, 12], [4, 236, 12]] as const) b.taper([[T, 420], [T + dx * 0.5, 360], [T + dx, y]], [20, w, 5], bark);
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) b.taper([[T + s * 8, 512], [T + s * (34 + k * 9), 526 + k * 3], [T + s * (60 + k * 17), 532 + k * 4]], [13, 7, 1], bark);
  for (let i = 0; i < 16; i++) b.line([[T - 15 + i * 2, 515], [T - 10 + i * 1.5, 440], [T - 6 + i, 380]], i % 3 ? '#21140f' : '#d09a68', 1.1, 0.5);
  for (let i = 0; i < 210; i++) {
    const a = r.in(0, 6.28), d = Math.sqrt(r.next()), x = T + Math.cos(a) * d * 176, y = 288 + Math.sin(a) * d * 82 - 12, s = r.in(11, 24);
    g.fillStyle = ['#3f5f3c', '#4d7044', '#5f834a', '#35523a'][i % 4]!; g.beginPath(); g.ellipse(x, y, s, s * 0.6, 0, 0, 7); g.fill();
    g.strokeStyle = i % 2 ? '#f0dd90' : '#243c2c'; g.globalAlpha = 0.5; g.lineWidth = 1; g.beginPath(); g.ellipse(x, y, s, s * 0.6, 0, 3.6, 5.5); g.stroke(); g.globalAlpha = 1;
  }
  for (let i = 0; i < 22; i++) { const x = T + r.in(-150, 150); if (Math.abs(x - T) > 24) b.line([[x, 330], [x + r.in(-4, 4), 380 + r.in(0, 60)]], bark, 1.6, 0.75); }
}

export const STEPS = { top: 416, each: 24, count: 8, water: 604 };
/** The steps of the ghat. */
function steps(b: Brush, wide: number): void {
  const { g } = b, r = dice(61), x0 = 195 - wide * 1.16 - 10, x1 = 195 + wide * 1.16 + 10, more = (x1 - x0) / 410;
  const tops = ['#d58a5c', '#c87b54', '#b96d4e', '#a75f49', '#935244', '#7e4640', '#693b3c', '#553138'];
  for (let i = 0; i < STEPS.count; i++) {
    const y = STEPS.top + i * STEPS.each;
    g.fillStyle = b.grad(0, y, 0, y + 24, [[0, tops[i]!], [0.36, '#6b3a3e'], [1, '#3a2132']]); g.fillRect(x0, y, x1 - x0, 25);
    b.line([[x0, y], [x1, y]], '#ffd292', 1, 0.75 - i * 0.06);
    for (let k = 0; k < 16 * more; k++) { const x = mix(x0, x1, r.next()); b.line([[x, y + 3], [x + r.in(10, 50), y + 3 + r.in(0, 3)]], '#2a1626', 0.8, 0.35); }
    for (let k = 0; k < 7 * more; k++) { const x = mix(x0, x1, r.next()); b.line([[x, y + 10], [x, y + 23]], '#22121f', 1, 0.35); }
  }
}
/** Where the towers stand that carry a flag: the film moves the cloth. */
export const FLAGS: readonly P[] = [[70, 231], [330, 196]];
function town(b: Brush, wide: number): void {
  const x0 = 195 - wide * 1.16, x1 = 195 + wide * 1.16, r = dice(71), line = '#8a4a58';
  // Houses along the top, as far as the picture goes.
  for (let x = x0; x < x1; x += 44) { const h = r.in(26, 64), c = r.next() < 0.5 ? '#4e2b48' : '#57304a'; b.shape([[x, 420], [x + 46, 420], [x + 46, 420 - h], [x, 420 - h]], c); for (let k = 0; k < 3; k++) { b.g.fillStyle = r.next() < 0.5 ? '#ffb85a' : '#351d38'; b.g.globalAlpha = 0.8; b.g.fillRect(x + 7 + k * 13, 420 - h + 9, 5, 9); b.g.globalAlpha = 1; } }
  for (let x = 500; x < x1; x += 190) { temple(b, x, 418, 120 + hash(x, 1) * 50, '#3a2140', { lit: '#ffbe62', line }); temple(b, x + 80, 420, 84, '#4a2946', { lit: '#ffb050', line }); }
  for (let x = -110; x > x0; x -= 190) { temple(b, x, 418, 120 + hash(x, 2) * 50, '#331d3a', { lit: '#ffbe62', line }); temple(b, x - 80, 420, 84, '#4a2946', { lit: '#ffb050', line }); }
  temple(b, 272, 421, 84, '#4e2b48', { line }); temple(b, 382, 421, 90, '#44263f', { line }); temple(b, 132, 420, 96, '#4a2946', { lit: '#ffb050', line });
  temple(b, 70, 418, 150, '#3a2140', { flag: true, lit: '#ffbe62', line }); temple(b, 330, 420, 176, '#331d3a', { flag: true, lit: '#ffbe62', line });
}

/** The head of the canal: arches, and between them gates that the film lifts. */
export const ARCHES = 5;
function gates(b: Brush): void {
  const { g } = b;
  b.shape([[-150, 6], [-150, -86], [150, -86], [150, 6]], b.grad(0, -86, 0, 6, [[0, '#f0c896'], [1, '#a8684a']]));
  for (let j = 0; j < 9; j++) for (let i = -8; i < 8; i++) b.line([[i * 18 + (j % 2) * 9, -84 + j * 10], [Math.min(149, i * 18 + 15 + (j % 2) * 9), -84 + j * 10]], '#8a4e3a', 0.9, 0.45);
  b.shape([[-158, -84], [158, -84], [158, -94], [-158, -94]], '#ffe2b4');
  for (let i = -7; i <= 7; i++) { g.fillStyle = '#e0aa78'; g.fillRect(i * 21 - 4, -106, 8, 12); }
  b.line([[-158, -106], [158, -106]], '#ffe8c4', 3);
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < ARCHES; i++) { const x = -112 + i * 56; g.beginPath(); g.moveTo(x - 20, 8); g.lineTo(x - 20, -46); g.quadraticCurveTo(x, -76, x + 20, -46); g.lineTo(x + 20, 8); g.fill(); }
  g.globalCompositeOperation = 'source-over';
  for (let i = 0; i < ARCHES; i++) { const x = -112 + i * 56; g.strokeStyle = '#fff0cc'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 20, 6); g.lineTo(x - 20, -46); g.quadraticCurveTo(x, -76, x + 20, -46); g.lineTo(x + 20, 6); g.stroke(); }
}

const maitreya = (b: Brush): void => { person(b, 0, 0, 150, 'sit', '#3a1c18', { top: 'knot', beard: true, arms: 'teach', rim: '#ffe9b0', flip: true }); };
const vidura = (b: Brush): void => { person(b, 0, 0, 100, 'man', '#2c1a24', { arms: 'pray', top: 'knot', beard: true, rim: '#ffe9b0' }); };
/** A priest of the evening, who swings the lamp. The flames are the film's. */
const priest = (b: Brush): void => {
  person(b, 0, 0, 100, 'man', '#2a0f1c', { top: 'knot', rim: '#ffc070' });
  b.line([[-10, -75], [-4, -92], [14, -104]], '#2a0f1c', 5); b.line([[10, -75], [16, -88], [16, -102]], '#2a0f1c', 5);
  b.line([[-8, -50], [6, -66], [12, -78]], '#e0902e', 4, 0.9);
};
function deer(b: Brush): void {
  const { g } = b;
  const draw = (c: string) => {
    g.fillStyle = c;
    g.beginPath(); g.ellipse(0, -27, 19, 9, -0.06, 0, 7); g.fill();
    b.taper([[14, -30], [21, -40], [25, -49]], [10, 6, 5], c);
    g.beginPath(); g.ellipse(29, -50, 7.5, 3.8, 0.3, 0, 7); g.fill();
    b.taper([[23, -51], [18, -57]], [4, 1], c);
    for (const x of [-15, -10, 10, 15]) b.line([[x, -24], [x + 1, -11], [x, 0]], c, 2.4);
    b.line([[24, -53], [22, -63], [26, -70]], c, 1.4); b.line([[26, -53], [30, -62], [28, -69]], c, 1.4);
  };
  g.save(); g.translate(1, -1.3); draw('#fff0c0'); g.restore(); draw('#5a3424');
  for (let i = 0; i < 9; i++) { g.fillStyle = '#f3dcb0'; g.globalAlpha = 0.8; g.beginPath(); g.arc(-13 + (i % 5) * 6, -31 + (i % 2) * 5, 1.1, 0, 7); g.fill(); }
  g.globalAlpha = 1;
}

const HEAD = [-60, 90, 510, 800] as const, HAND = [200, 455, 320, 470] as const;
export const MORE = {
  altar: { box: () => [-150, -195, 300, 205], paint: altar },
  jahnu: { box: () => HEAD, paint: head('jahnu') },
  sage: { box: () => HEAD, paint: head('sage') },
  woman: { box: () => HEAD, paint: head('woman') },
  sita: { box: () => HEAD, paint: head('sita') },
  handOld: { box: () => HAND, paint: hand(['#5e2412', '#b8501f', '#ef9444']) },
  handNew: { box: () => HAND, paint: hand(['#4a2430', '#a4565a', '#eba08a']) },
  peaks: { box: (w) => [195 - w * 1.1, 150, w * 2.2, 410], paint: peaks },
  deodar: { box: () => [0, 0, 512, 256], paint: deodar },
  broad: { box: () => [0, 0, 512, 128], paint: broad },
  sangam: { box: () => [-340, -350, 490, 366], paint: sangam },
  boat: { box: () => [-92, -80, 184, 98], paint: boat },
  low: { box: (w) => [195 - w * 1.1, 310, w * 2.2, 140], paint: low },
  grove: { box: (w) => [195 - w * 1.16, 170, w * 2.32, 436], paint: grove },
  steps: { box: (w) => [195 - w * 1.16, 415, w * 2.32, 193], paint: steps },
  town: { box: (w) => [195 - w * 1.16, 180, w * 2.32, 242], paint: town },
  gates: { box: () => [-160, -110, 320, 118], paint: gates },
  folk: { box: () => [0, 0, 1024, 256], paint: folk },
  today: { box: () => [0, 0, 1024, 256], paint: today },
  maitreya: { box: () => [-45, -105, 90, 110], paint: maitreya },
  vidura: { box: () => [-20, -112, 40, 116], paint: vidura },
  priest: { box: () => [-22, -112, 48, 116], paint: priest },
  deer: { box: () => [-24, -74, 66, 78], paint: deer },
} as const satisfies Record<string, Plate>;

export const MORE_EVEN = { folk: 1, today: 1, deodar: 1, broad: 1 } as const;
export const MORE_SCENERY = ['peaks', 'low', 'grove', 'steps', 'town'] as const;
export const MORE_LARGER = { altar: 1.5, boat: 1.4, sangam: 1.3 } as const;
