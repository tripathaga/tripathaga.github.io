import { clamp, mix } from './numbers.ts';
import { MORE, MORE_EVEN, MORE_LARGER, MORE_SCENERY } from './plates2.ts';
import { LATER, LATER_EVEN, LATER_LARGER, LATER_SCENERY } from './plates3.ts';
import type * as Later from './later.ts';
import { Brush, dice, ease, fbm, hash, noise, person, through, type Body, type P, type Pose } from './brush.ts';

/** A still part of the picture: where it lies, and how it is painted. `wide` is half the width of the visitor's picture. */
export interface Plate { box: (wide: number) => readonly [number, number, number, number]; most?: number; paint: (b: Brush, wide: number) => void }

/** Where the great toe meets the shell, and so where she begins. */
export const TOE: P = [150, 474];
export const MAN: P = [212, 596];

const GOLD = '#ffd58a';
const arc = (x: number) => 1102 - Math.sqrt(Math.max(0, 620 * 620 - (x - 195) ** 2));

/** The seven rishis as they really stand, with Dhruva where the first two point. */
export const SEVEN: readonly P[] = (() => {
  const d = Math.PI / 180, low = 68 * d;
  const sky = (ra: number, de: number): P => {
    const a = (ra - 12.3) * 15 * d, e = de * d, c = Math.sin(low) * Math.sin(e) + Math.cos(low) * Math.cos(e) * Math.cos(a);
    return [-(Math.cos(e) * Math.sin(a)) / c, -(Math.cos(low) * Math.sin(e) - Math.sin(low) * Math.cos(e) * Math.cos(a)) / c];
  };
  const pole = sky(2.53, 89.26), s = ([[11.062, 61.75], [11.031, 56.38], [11.897, 53.69], [12.257, 57.03], [12.9, 55.96], [13.399, 54.93], [13.792, 49.31]] as const).map(([ra, de]) => sky(ra, de));
  const v: P = [s[0]![0] - pole[0], s[0]![1] - pole[1]], w: P = [90, 186], k = Math.hypot(...w) / Math.hypot(...v), turn = Math.atan2(w[1], w[0]) - Math.atan2(v[1], v[0]);
  return s.map(([x, y]) => [226 + k * ((x - pole[0]) * Math.cos(turn) - (y - pole[1]) * Math.sin(turn)), 46 + k * ((x - pole[0]) * Math.sin(turn) + (y - pole[1]) * Math.cos(turn))]);
})();

function foot(b: Brush): void {
  const { g } = b;
  const L = through([[92, -300], [96, -40], [108, 60], [112, 120], [92, 182], [84, 240], [92, 310], [104, 372]], 14);
  const R = through([[276, -300], [270, -40], [258, 60], [252, 120], [286, 182], [324, 240], [348, 300], [348, 338]], 14);
  const whole: P[] = [...L, [150, 392], [230, 372], [290, 356], ...[...R].reverse()];
  b.shape(whole, b.grad(60, 0, 330, 380, [[0, '#0a1022'], [0.6, '#1a2848'], [1, '#1a2748']]));
  g.save();
  b.path(whole);
  g.clip();
  for (let i = 1; i < 58; i++) {
    const u = i / 58, lit = u ** 3.2;
    b.line(L.map((a, k): P => { const r = R[Math.min(k, R.length - 1)]!; return [mix(a[0], r[0], u) + noise(k * 0.09, i) * 5, mix(a[1], r[1], u) + (k > 84 ? (k - 84) * 1.2 : 0)]; }), lit > 0.35 ? '#e9b46a' : '#5e7db0', 0.55 + 0.55 * hash(i, 1), 0.14 + 0.5 * lit);
  }
  for (const [x, y] of [[140, 366], [222, 344], [262, 336], [298, 326]] as const) b.line([[x + 14, y - 120], [x + 4, y - 50], [x, y]], '#86a2d0', 2.4, 0.16);
  b.glow(TOE[0], 480, 240, '#ffb24a', 0.6);
  g.restore();
  b.line(R, GOLD, 1.7, 0.9);
  b.line(L, '#7f9cd0', 1, 0.5);
  const toe = (x0: number, y0: number, x1: number, y1: number, w: number) => {
    const s = b.taper([[x0, y0], [mix(x0, x1, 0.45), mix(y0, y1, 0.45)], [x1, y1]], [w * 0.95, w * 0.86, w * 1.02], '#1a2748');
    g.beginPath(); g.ellipse(x1, y1, w * 0.51, w * 0.62, 0, 0, 7); g.fill();
    g.save();
    b.path(s);
    g.ellipse(x1, y1, w * 0.51, w * 0.62, 0, 0, 6.2832, true);
    g.clip();
    for (let i = -6; i < 7; i++) { const o = (i / 6) * w * 0.5; b.line([[x0 + o * 0.95, y0], [mix(x0, x1, 0.5) + o * 0.86, mix(y0, y1, 0.5)], [x1 + o * 0.95, y1 + w * 0.6 * Math.sqrt(1 - (i / 7) ** 2)]], i > 2 ? '#f0bb72' : '#6582b4', 0.8, i > 2 ? 0.3 + 0.1 * i : 0.34); }
    for (const k of [0.3, 0.36]) b.line([[x0 - w, mix(y0, y1, k)], [mix(x0, x1, k), mix(y0, y1, k) + 6], [x0 + w, mix(y0, y1, k)]], '#0a1020', 1.4, 0.7);
    b.glow(TOE[0], 476, 170, '#ffb24a', 0.55);
    g.restore();
    g.strokeStyle = GOLD; g.lineWidth = 1.4; g.globalAlpha = 0.85;
    g.beginPath(); g.ellipse(x1, y1, w * 0.51, w * 0.62, 0, -0.5, Math.PI * 0.95); g.stroke();
    g.globalAlpha = 1;
    b.line([[x0 + w * 0.47, y0], [mix(x0, x1, 0.5) + w * 0.44, mix(y0, y1, 0.5)], [x1 + w * 0.5, y1 - w * 0.1]], GOLD, 1.2, 0.75);
    g.save();
    g.translate(x1, y1 + w * 0.1); g.scale(w * 0.3, w * 0.38);
    g.fillStyle = '#ffe3b4';
    g.beginPath(); g.moveTo(-1, -0.7); g.quadraticCurveTo(0, -1.15, 1, -0.7); g.quadraticCurveTo(1.05, 0.6, 0, 1); g.quadraticCurveTo(-1.05, 0.6, -1, -0.7); g.fill();
    g.restore();
  };
  toe(330, 306, 338, 362, 31); toe(300, 318, 306, 389, 36); toe(264, 326, 266, 412, 41); toe(224, 332, 222, 430, 46); toe(140, 340, 150, 422, 68);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 26; i++) {
    const u = i / 25, x = mix(104, 262, u), y = 118 + r * 11 + Math.sin(u * Math.PI) * 26;
    b.glow(x, y, 6, '#ffcf70', 0.5);
    g.fillStyle = '#f6cf80';
    g.beginPath(); g.arc(x, y, r ? 2 : 2.8, 0, 7); g.fill();
    if (r && i % 4 === 2) b.line([[x, y], [x, y + 9]], '#f6cf80', 1.6);
  }
  // The leg is lost in the dark above.
  g.globalCompositeOperation = 'destination-in';
  g.fillStyle = b.grad(0, -300, 0, 90, [[0, '#0000'], [0.3, '#0000'], [1, '#000f']]);
  g.fillRect(0, -310, 420, 900);
  g.globalCompositeOperation = 'source-over';
}

/** The shell of many thin layers, and under it the world that no water has reached. */
function shell(b: Brush): void {
  const { g } = b;
  const edge: P[] = [];
  for (let x = -425; x <= 815; x += 8) edge.push([x, arc(x) - 14]);
  b.shape([...edge, [815, 1000], [-425, 1000]], b.grad(0, 450, 0, 960, [[0, '#17405a'], [0.75, '#081420'], [1, '#050a12']]));
  for (let i = 0; i < 40; i++) {
    const p: P[] = [];
    for (let x = -425; x <= 815; x += 8) p.push([x, arc(x) - i * 1.4 - 4 + Math.exp(-(((x - TOE[0]) / 44) ** 2)) * (13 - i * 0.2) + noise(x * 0.05 + 40, i) * 2.4]);
    b.line(p, i % 4 ? '#c98a3c' : '#ffe2a0', i % 5 ? 0.5 : 1, (0.2 + 0.55 * hash(i, 2)) * (1 - i / 70));
  }
  // It is lost in the dark at its sides and below.
  g.globalCompositeOperation = 'destination-in';
  g.fillStyle = b.grad(0, 380, 0, 950, [[0, '#000f'], [0.55, '#000f'], [1, '#0000']]);
  g.fillRect(-425, 300, 1240, 700);
  g.fillStyle = b.grad(-425, 0, 815, 0, [[0, '#0000'], [0.3, '#000f'], [0.7, '#000f'], [1, '#0000']]);
  g.fillRect(-425, 300, 1240, 700);
}

function crack(b: Brush): void {
  const r = dice(3);
  for (let i = 0; i < 19; i++) {
    const a = r.in(-0.3, Math.PI + 0.3), l = r.in(40, 190), q: P[] = [];
    let [x, y] = [TOE[0], TOE[1] - 2];
    q.push([x, y]);
    for (let j = 0; j < 7; j++) { x += (Math.cos(a) * l) / 7 + r.in(-6, 6); y += ((Math.sin(a) * l) / 7) * 0.3 + r.in(-3, 4); q.push([x, y]); }
    b.line(q, '#ffcf78', 5, 0.14);
    b.line(q, '#fff0c4', r.in(0.6, 2.2), 0.9);
  }
}

function moon(b: Brush): void {
  const { g } = b, mr = 138;
  g.save();
  g.beginPath(); g.arc(0, 0, mr, 0, 7); g.clip();
  g.fillStyle = b.grad(-130, -90, 60, 110, [[0, '#fffaf0'], [0.5, '#dfe6ea'], [1, '#5f7898']]);
  g.fillRect(-mr, -mr, 2 * mr, 2 * mr);
  // The dark plains of the Moon, soft.
  const seas = document.createElement('canvas');
  seas.width = seas.height = 138;
  const c = seas.getContext('2d', { willReadFrequently: true })!, d = c.createImageData(138, 138);
  for (let i = 0; i < 138 * 138; i++) d.data.set([104, 128, 160, 255 * clamp((fbm((234 + (i % 138) * 2) * 0.018 + 3, (462 + Math.floor(i / 138) * 2) * 0.018 + 1) - 0.47) * 4.2, 0, 0.72)], i * 4);
  c.putImageData(d, 0, 0);
  g.globalAlpha = 0.8;
  g.drawImage(seas, -mr, -mr, 2 * mr, 2 * mr);
  for (let i = 0; i < 46; i++) {
    const a = hash(i, 1) * 6.3, r = Math.sqrt(hash(i, 2)) * mr * 0.95;
    g.strokeStyle = i % 2 ? '#ffffff' : '#51688a'; g.globalAlpha = 0.35; g.lineWidth = 0.9;
    g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, 1.5 + hash(i, 3) * 8, 2.4, 5.4); g.stroke();
  }
  g.restore();
}

function seven(b: Brush): void {
  const { g } = b, s = SEVEN;
  g.strokeStyle = '#bcd2f4'; g.globalAlpha = 0.45; g.lineWidth = 0.9;
  g.beginPath();
  for (const [k, i] of [0, 1, 2, 3, 0].entries()) if (k) g.lineTo(...(s[i] as [number, number])); else g.moveTo(...(s[i] as [number, number]));
  g.moveTo(...(s[3] as [number, number]));
  for (const i of [4, 5, 6]) g.lineTo(...(s[i] as [number, number]));
  g.stroke();
  g.setLineDash([1.5, 6]);
  g.beginPath(); g.moveTo(...(s[0] as [number, number])); g.lineTo(226, 46); g.stroke();
  g.setLineDash([]);
  for (const [x, y] of s) for (let k = 0; k < 2; k++) { g.globalAlpha = 0.28 / (k + 1); g.beginPath(); g.arc(x, y, 12 + k * 6, 0, 7); g.stroke(); }
  for (const a of [0, Math.PI / 2]) { g.globalAlpha = 1; b.line([[226 - Math.cos(a) * 26, 46 - Math.sin(a) * 26], [226 + Math.cos(a) * 26, 46 + Math.sin(a) * 26]], '#fff4d6', 0.9, 0.8); }
}

/** A dry land, and a river bed with no river. */
function land(b: Brush, wide: number): void {
  const { g } = b, x0 = 195 - wide * 1.05 - 20, x1 = 195 + wide * 1.05 + 20, H = 920, r = dice(21), more = (x1 - x0) / 430;
  b.ridge(x0, x1, 372, 34, 0.012, 2, '#a86a4c', '#c98a56', { b: 420 });
  b.ridge(x0, x1, 388, 22, 0.02, 7, '#8a5440', '#b87a4a', { b: 430 });
  g.fillStyle = b.grad(0, 372, 0, 844, [[0, '#dca25e'], [0.3, '#bf7f42'], [1, '#6a3c26']]);
  g.fillRect(x0, 380, x1 - x0, H - 380);
  const c = (y: number) => 195 + Math.sin((y - 380) * 0.016) * 70 * ease(380, 600, y) + Math.sin((y - 380) * 0.007 + 1) * 36;
  const w = (y: number) => 4 + ((y - 380) / 464) ** 1.5 * 300;
  const left: P[] = [], right: P[] = [];
  for (let y = 381; y <= H; y += 5) { left.push([c(y) - w(y) / 2, y]); right.push([c(y) + w(y) / 2, y]); }
  b.shape([...left, ...right.reverse()], b.grad(0, 380, 0, 844, [[0, '#e6b673'], [1, '#8f5a36']]));
  for (let i = 0; i < 150; i++) {
    const u = r.in(-0.5, 0.5), y0 = r.in(385, 844), q: P[] = [], to = y0 + 30 + r.next() * 120;
    for (let y = y0; y < to && y < H; y += 7) q.push([c(y) + w(y) * (u + 0.02 * Math.sin(y * 0.06 + i)), y]);
    if (q.length > 2) b.line(q, i % 3 ? '#7d4a2c' : '#f6d498', r.in(0.4, 1.3), r.in(0.1, 0.42));
  }
  for (let i = 0; i < 210; i++) {
    const y = 380 + r.next() ** 0.7 * 470, k = (y - 380) / 464;
    let q: P = [c(y) + w(y) * r.in(-0.5, 0.5), y], a = r.in(0, 6.3);
    g.beginPath(); g.moveTo(...(q as [number, number]));
    for (let j = 0; j < 4; j++) { a += r.in(-1, 1); q = [q[0] + Math.cos(a) * 22 * k, q[1] + Math.sin(a) * 8 * k]; g.lineTo(...(q as [number, number])); }
    g.strokeStyle = '#4a2818'; g.globalAlpha = 0.4 * k + 0.1; g.lineWidth = 0.4 + k * 1.2; g.stroke();
  }
  g.globalAlpha = 1;
  for (let i = 0; i < 260 * more; i++) {
    const y = 385 + r.next() * 460, k = (y - 380) / 464, x = mix(x0, x1, r.next());
    if (Math.abs(x - c(y)) < w(y) / 2) continue;
    b.line([[x, y], [x + r.in(6, 34) * k + 2, y + r.in(-1.5, 1.5)]], i % 2 ? '#5a3020' : '#f0c488', 0.5 + k, r.in(0.12, 0.4));
  }
}

/** The world outside the ice. */
function outside(b: Brush, wide: number): void {
  const { g } = b, x0 = 195 - wide * 1.15, x1 = 195 + wide * 1.15;
  g.fillStyle = b.grad(0, 220, 0, 640, [[0, '#cfe4ee'], [0.35, '#f7e6cf'], [0.6, '#e9f1f2']]);
  g.fillRect(x0, 120, x1 - x0, 800);
  b.glow(214, 392, 130, '#fff0c8', 0.7);
  b.ridge(x0, x1, 470, 150, 0.011, 4.2, '#8fb2ca', '#dfeaf0', { b: 560, sharp: 70, lines: 200, lit: '#ffffff', dark: '#5c86a6' });
  b.ridge(x0, x1, 500, 54, 0.018, 8, '#6d8b98', '#a9bdc0', { b: 600, lines: 120, lit: '#dfe9ea', dark: '#3f5d6c' });
  b.ridge(x0, x1, 526, 28, 0.03, 3, '#5d6a62', '#8a9284', { b: 640, lines: 90, lit: '#c9cbb8', dark: '#37463f' });
}

/** The mountains at the end of the valley. */
function far(b: Brush, wide: number): void {
  b.ridge(195 - wide * 1.1 - 10, 195 + wide * 1.1 + 10, 392, 190, 0.0085, 3.4, '#b48a9c', '#eebf9c', { b: 560, sharp: 80, lines: 320, lit: '#ffe9d0', dark: '#8d6a88' });
}

/** Eight people who came to see, side by side on one plate. */
export const CROWD = 8;
function crowd(b: Brush): void {
  const all: [Body, Pose][] = [['veil', { arms: 'pray' }], ['man', { arms: 'up', top: 'knot' }], ['woman', { arms: 'pray', top: 'bun' }], ['man', { arms: 'pray', top: 'knot', beard: true }], ['woman', { arms: 'offer', top: 'bun' }], ['veil', {}], ['man', { arms: 'up' }], ['woman', { arms: 'up', top: 'bun' }]];
  all.forEach(([body, pose], i) => { person(b, 64 + i * 128, 250, 205, body, '#1c0f1a', { ...pose, rim: '#ffcf94', shift: [0.022, -0.012] }); });
}

/** The flying chariots of the gods: four, side by side on one plate. */
export const VIMANAS = 4;
function vimana(b: Brush): void {
  const { g } = b;
  for (let i = 0; i < VIMANAS; i++) {
    const cx = 128 + i * 256, floor = 190, tiers = 2 + (i % 3), half = 62 + (i % 2) * 16;
    b.glow(cx, 150, 100, '#ffb95e', 0.5);
    const draw = (c: string) => {
      // A hull like a lotus, and on it a pavilion of several roofs.
      g.fillStyle = c;
      g.beginPath(); g.moveTo(cx - half - 24, floor - 8); g.quadraticCurveTo(cx - half * 0.6, floor + 42, cx, floor + 44); g.quadraticCurveTo(cx + half * 0.6, floor + 42, cx + half + 24, floor - 8); g.lineTo(cx + half, floor); g.lineTo(cx - half, floor); g.closePath(); g.fill();
      let y = floor - 62, w = half + 8;
      for (let k = 0; k < tiers; k++) {
        g.beginPath(); g.moveTo(cx - w, y); g.quadraticCurveTo(cx - w * 0.55, y - 8, cx - w * 0.5, y - 22); g.lineTo(cx + w * 0.5, y - 22); g.quadraticCurveTo(cx + w * 0.55, y - 8, cx + w, y); g.closePath(); g.fill();
        y -= 24; w *= 0.66;
      }
      g.beginPath(); g.ellipse(cx, y - 4, w * 0.55, 13, 0, 0, 7); g.fill();
      b.line([[cx, y - 14], [cx, y - 34]], c, 2.4);
      for (const s of [-1, 1]) for (const k of [0.35, 0.98]) b.line([[cx + s * half * k, floor], [cx + s * half * k, floor - 64]], c, 4);
      g.beginPath(); g.moveTo(cx, y - 34); g.quadraticCurveTo(cx + 15, y - 36, cx + 29, y - 25); g.quadraticCurveTo(cx + 14, y - 26, cx, y - 20); g.fill();
    };
    g.save(); g.translate(0, -2.2); draw('#ffe0a0'); g.restore();
    draw('#2c2146');
    g.fillStyle = '#ffcf7a'; g.globalAlpha = 0.75; g.fillRect(cx - half * 0.9, floor - 58, half * 1.8, 54); g.globalAlpha = 1;
    for (const s of [-0.62, 0, 0.62]) person(b, cx + s * half, floor, 47, i % 2 ? 'woman' : 'man', '#2c1a30', { arms: s ? 'pray' : 'up', top: i % 2 ? 'bun' : 'knot' });
    for (const s of [-1, 1]) b.line([[cx + s * half * 0.98, floor], [cx + s * half * 0.98, floor - 62]], '#2c2146', 4);
    for (let k = -4; k <= 4; k++) { g.fillStyle = '#ffe2a0'; g.beginPath(); g.arc(cx + k * half * 0.22, floor + 15 - Math.abs(k) * 1.6, 2.6, 0, 7); g.fill(); }
  }
}

/** His chariot, seen by her who follows it. */
const DARK = '#1b0f18', RIM = '#ffcf94';
function chariot(b: Brush): void {
  const { g } = b;
  const twice = (draw: (c: string) => void, dx = 0, dy = -1.3) => { g.save(); g.translate(dx, dy); draw(RIM); g.restore(); draw(DARK); };
  // Wheels from behind, leaning out a little.
  for (const s of [-1, 1]) twice((c) => { g.strokeStyle = c; g.lineWidth = 4.2; g.beginPath(); g.ellipse(s * 38, -25, 7.5, 24, s * 0.05, 0, 7); g.stroke(); b.line([[s * 24, -25], [s * 45, -25]], c, 3.6); }, s * 1.1, -0.8);
  // The pole of the parasol, and a flag.
  twice((c) => {
    b.line([[13, -44], [15, -128]], c, 2.2);
    g.fillStyle = c;
    g.beginPath(); g.moveTo(-15, -121); g.bezierCurveTo(-10, -140, 40, -140, 45, -121); g.bezierCurveTo(30, -126, 0, -126, -15, -121); g.fill();
    g.beginPath(); g.moveTo(13, -136); g.lineTo(15, -145); g.lineTo(17, -136); g.fill();
    for (let i = 0; i <= 8; i++) b.line([[-13 + i * 7, -122.5 - Math.sin((i / 8) * Math.PI) * 2.5], [-13 + i * 7, -116 - Math.sin((i / 8) * Math.PI) * 2.5]], c, 1.1);
  });
  person(b, -3, -32, 78, 'man', DARK, { arms: 'reins', top: 'knot', rim: RIM, shift: [0.022, -0.014] });
  // The car, its back towards us, with a line of gold work.
  const car: P[] = [[-29, -20], [-32, -56], [-22, -61], [0, -58], [22, -61], [32, -56], [29, -20]];
  twice((c) => { b.shape(car, c); });
  b.shape(car, b.grad(0, -62, 0, -18, [[0, '#4a2226'], [1, '#1f1018']]));
  b.line([[-31, -52], [0, -49], [31, -52]], '#d9a35c', 1.3, 0.9);
  b.line([[-29.5, -26], [0, -24], [29.5, -26]], '#d9a35c', 1.1, 0.8);
  for (let i = -3; i <= 3; i++) { g.strokeStyle = '#d9a35c'; g.globalAlpha = 0.75; g.lineWidth = 0.9; g.beginPath(); g.arc(i * 8.2, -37.5, 3, 0, 7); g.stroke(); }
  g.globalAlpha = 1;
}

/** One horse at a gallop, from behind: its rump and tail, and its neck and head turned outwards. */
function horse(b: Brush): void {
  const { g } = b;
  const draw = (c: string) => {
    g.fillStyle = c;
    // Neck and head, as one line from the withers over the ears to the muzzle and back under the jaw.
    g.beginPath();
    g.moveTo(-9, -44);
    g.bezierCurveTo(-8, -66, -2, -82, 9, -90);
    g.lineTo(9, -97); g.lineTo(13, -91.5); g.lineTo(15.5, -96.5); g.lineTo(17.5, -88);
    g.bezierCurveTo(22, -84, 27, -77, 32, -70);
    g.bezierCurveTo(34, -66, 31, -62, 27, -63.5);
    g.bezierCurveTo(22, -66, 19, -69, 16, -69);
    g.bezierCurveTo(13, -62, 14, -54, 15, -42);
    g.closePath();
    g.fill();
    g.beginPath(); g.ellipse(0, -37, 15.5, 17, 0, 0, 7); g.fill();
    b.taper([[-8, -32], [-11, -17], [-7, -8], [-10, 1]], [11, 7, 4.5, 5.5], c);
    b.taper([[8, -32], [11, -19], [8, -12], [9, -5]], [11, 7, 4.5, 5.5], c);
  };
  g.save(); g.translate(1.2, -1.2); draw(RIM); g.restore();
  draw('#2a1a22');
  // The mane blows back, and the tail flies.
  for (let i = 0; i < 7; i++) b.line([[7 - i * 2.1, -90 + i * 6], [-1 - i * 1.7, -89 + i * 6.4], [-8 - i * 1.3, -81 + i * 6.2]], '#1a0e15', 3, 1);
  b.taper([[0, -50], [-3, -36], [1, -20], [-4, -8]], [4, 7, 6, 1], '#120a10');
  b.line([[19, -87], [20, -78], [17, -69]], '#d9a35c', 1, 0.9);
  b.line([[25, -79], [22, -72], [22, -66]], '#d9a35c', 1, 0.9);
  b.line([[-13, -44], [0, -52], [13, -44]], '#d9a35c', 1.2, 0.8);
}

function man(b: Brush): void { person(b, 0, 0, 62, 'man', '#1d0f12', { arms: 'up', top: 'knot', beard: true, rim: '#ffdc98', shift: [0.02, -0.006] }); }
function shadow(b: Brush): void {
  const { g } = b;
  g.transform(1, 0, -1.5, -0.62, 0, 0);
  person(b, 0, 0, 150, 'man', '#3a1c14', { arms: 'up', top: 'knot' });
}
/** The young Moon that Shiva wears. */
function crescent(b: Brush): void {
  const { g } = b;
  g.rotate(-0.6);
  g.fillStyle = '#f6f3e4';
  g.beginPath(); g.arc(0, 0, 34, 0.35, Math.PI - 0.35); g.quadraticCurveTo(0, 29, Math.cos(0.35) * 34, Math.sin(0.35) * 34); g.fill();
}
/** Three boulders, in one row. */
function rocks(b: Brush): void {
  const r = dice(4);
  for (let i = 0; i < 4; i++) {
    const cx = 64 + i * 128, top: P[] = [];
    for (let k = 0; k <= 9; k++) { const a = Math.PI + (k / 9) * Math.PI; top.push([cx + Math.cos(a) * 54 * r.in(0.9, 1.06), 118 + Math.sin(a) * (70 + i * 8) * r.in(0.82, 1.08)]); }
    b.shape([...top, [cx + 50, 124], [cx - 50, 124]], b.grad(0, 30, 0, 126, [[0, '#2b4152'], [1, '#101c28']]));
    b.line(top, '#9ccbdc', 2, 0.8);
    for (let k = 0; k < 9; k++) { const x = cx + r.in(-34, 30), y = r.in(66, 104); b.line([[x, y], [x + r.in(5, 16), y + r.in(4, 16)]], '#6c93a6', 1, 0.4); }
  }
}

const FIRST = {
  foot: { box: () => [60, -300, 320, 800], paint: foot },
  shell: { box: () => [-425, 380, 1240, 580], paint: shell },
  crack: { box: () => [-60, 380, 420, 190], paint: crack },
  moon: { box: () => [-140, -140, 280, 280], paint: moon },
  seven: { box: () => [60, 10, 300, 380], paint: seven },
  land: { box: (w) => [195 - w * 1.05, 330, w * 2.1, 590], paint: land },
  outside: { box: (w) => [195 - w * 1.1, 200, w * 2.2, 460], paint: outside },
  far: { box: (w) => [195 - w * 1.1, 150, w * 2.2, 420], paint: far },
  crowd: { box: () => [0, 0, 1024, 256], paint: crowd },
  rocks: { box: () => [0, 0, 512, 128], paint: rocks },
  vimana: { box: () => [0, 0, 1024, 256], paint: vimana },
  chariot: { box: () => [-56, -150, 112, 156], paint: chariot },
  horse: { box: () => [-22, -100, 60, 106], paint: horse },
  man: { box: () => [-16, -74, 32, 78], paint: man },
  shadow: { box: () => [-20, -6, 300, 120], paint: shadow },
  crescent: { box: () => [-44, -44, 88, 88], paint: crescent },
  ...MORE,
  ...LATER,
} as const satisfies Record<string, Plate>;
type Later = typeof Later;
export type PlateName = keyof typeof FIRST | keyof Later['plates'];
/** Those of the later stretches are added when their file has come. */
export const PLATES: Partial<Record<PlateName, Plate>> = { ...FIRST };
export function add(later: Later): void { Object.assign(PLATES, later.plates); Object.assign(EVEN, later.even); Object.assign(LARGER, later.larger); }

/** Those whose size does not follow the screen: their sides are powers of two, so that they can be drawn small without flicker. */
const EVEN: Partial<Record<PlateName, number>> = { crowd: 1, rocks: 1, vimana: 1, ...MORE_EVEN, ...LATER_EVEN };
/** How far the picture goes sideways when the visitor looks aside. */
export const LOOK = 90;
const SCENERY: ReadonlySet<PlateName> = new Set(['land', 'outside', 'far', ...MORE_SCENERY, ...LATER_SCENERY]);
/** Those that are also shown larger than they are painted. */
const LARGER: Partial<Record<PlateName, number>> = { chariot: 1.6, horse: 1.6, man: 1.6, crack: 1.2, foot: 1.15, moon: 2, ...MORE_LARGER, ...LATER_LARGER };

export function paintPlate(name: PlateName, wide: number, sharp: number): { canvas: HTMLCanvasElement; box: readonly [number, number, number, number] } {
  const plate = PLATES[name]!;
  // Scenery reaches further than the screen, so that the visitor can look aside.
  const reach = SCENERY.has(name) ? wide + LOOK : wide;
  const box = plate.box(reach);
  const scale = EVEN[name] ?? Math.min(sharp * (LARGER[name] ?? 1), 4000 / box[2], 4000 / box[3]);
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(box[2] * scale);
  canvas.height = Math.ceil(box[3] * scale);
  const g = canvas.getContext('2d', { willReadFrequently: true })!;
  g.scale(canvas.width / box[2], canvas.height / box[3]);
  g.translate(-box[0], -box[1]);
  plate.paint(new Brush(g), reach);
  return { canvas, box };
}

/** The grain of the paper. */
export function grain(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const g = canvas.getContext('2d', { willReadFrequently: true })!, d = g.createImageData(256, 256), r = dice(5);
  for (let i = 0; i < 65536; i++) {
    const x = i % 256, y = Math.floor(i / 256);
    const n = 110 + r.next() * 70 + 38 * (noise(x * 0.06, y * 0.9) - 0.5) + 30 * (noise(x * 0.35, y * 0.35) - 0.5);
    d.data.set([n - 17, n - 17, n - 17, 255], i * 4);
  }
  g.putImageData(d, 0, 0);
  return canvas;
}
