import { mix } from '../land/numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb } from './gl.ts';
import { path, type Fall, type Painter } from './painter.ts';
import { SEVEN, VIMANAS } from './plates.ts';
import { touchable, type Moving } from './things.ts';

/** The fall begins, and where the clouds have closed over it. */
export const FALLS = { from: 11.4, to: 29 };
const START = 11.6, GATHER = 4, FAST = 24;
/** How far she has fallen: slowly at first, then as fast as it goes. */
export const fallenAt = (s: number): number => { const t = Math.max(0, s - START); return t < GATHER ? (FAST / GATHER / 2) * t * t : (FAST * GATHER) / 2 + FAST * (t - GATHER); };
const speedAt = (s: number): number => Math.min(FAST, Math.max(0, ((s - START) * FAST) / GATHER));

// How deep each of them lies, in the order the Bhagavatam gives (5.17.2 to 5.17.4).
const DHRUVA = 92, RISHIS = 150, CHARIOTS = [172, 282] as const, MOON = 352;
const NIGHT = ['#03050c', '#070d20', '#0b1530', '#102142', '#1a3454'].map(rgb), DUSK = ['#2a2440', '#4a3550', '#7a4a58', '#c07c5c', '#efbd78'].map(rgb);

const [midX, midY] = [0, 1].map((k) => SEVEN.reduce((a, p) => a + p[k]!, 0) / SEVEN.length) as [number, number];
const STARS = SEVEN.map(([x, y]) => [(x - midX) / 11, (midY - y) / 11 + 2] as const);
/** Dhruva, the seven, the gods' chariots and the Moon stand still in the sky, and she falls past them. */
export function fall(p: Painter, { s, time, look, answer }: Moving): void {
  const fallen = fallenAt(s), dusk = ease(26.4, 28.4, s);
  // First straight ahead, then down after her, then up a little so that the chariots are seen from the side, and down on the Moon.
  const tilt = mix(0, 1.3, ease(12.2, 16.4, s)) - 0.42 * ease(18.6, 20.4, s) * (1 - ease(23.6, 25.6, s));
  const eye: Fall = { fallen, tilt, time, streak: 0.5 + speedAt(s) * 0.16, aside: look * 5 + Math.sin(s * 0.5) * 0.7 * ease(13, 17, s) };
  p.sky(NIGHT.map((c, i) => blend(c, DUSK[i]!, dusk)), [0.27, 0.55, 0.78]);
  // Even when the visitor rests, the sky goes by a little.
  const stars = { ...eye, fallen: fallen + time * 1.2 };
  p.rush('stars', { ...stars, alpha: ease(11.5, 13.2, s) * (1 - dusk * 0.8) });

  const row: { far: number; draw: () => void }[] = [];
  const stands = (x: number, deep: number, z: number, near: number, draw: (at: ReturnType<Painter['point']>, seen: number) => void): void => {
    const at = p.point(eye, x, fallen - deep, z);
    if (at.far < near || at.far > 110 || Math.abs(at.y - 422) > 900) return;
    const seen = ease(110, 74, at.far) * ease(near, near * 2.2, at.far);
    row.push({ far: at.far, draw: () => { draw(at, seen); } });
  };

  // Dhruva, who stands still, and bears her on his head.
  stands(2.6, DHRUVA, 2.2, 0.8, ({ x, y, size }, seen) => {
    const r = Math.min(300, 16 + size * 1.5), blaze = 1 + answer('dhruva') * 1.3 + 0.08 * Math.sin(time * 3);
    p.glow(x, y, r * 2.2 * blaze, '#7fa8ff', 0.5 * seen);
    p.glow(x, y, r * blaze, '#fff0c8', seen);
    for (const a of [0, 1]) p.glow(x, y, a ? r * 0.1 : r * 2.8 * blaze, '#fff6dc', 0.95 * seen, a ? 28 * blaze : 0.036);
    p.glow(x, y, r * 0.3, '#ffffff', seen);
    for (let k = 0; k < 3; k++) { const w = (time * 0.35 + k / 3) % 1; p.ring(x, y, r * (0.4 + w * 2.4), 1.6, '#cfe0ff', (1 - w) * (0.16 + answer('dhruva') * 0.6) * seen); }
    touchable('dhruva', x, y, Math.max(54, r));
  });

  // The seven rishis. She falls through the middle of them.
  const seven = STARS.map(([x, z], i) => p.point(eye, x, fallen - RISHIS - (hash(i, 51) - 0.5) * 5, z));
  const away = RISHIS - fallen;
  if (away < 100 && away > -8) row.push({ far: Math.max(1, away * Math.sin(tilt)), draw: () => {
    const seen = ease(100, 66, away), lit = answer('rishis');
    for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]] as const) {
      const [u, v] = [seven[a]!, seven[b]!];
      if (u.far < 1.5 || v.far < 1.5) continue;
      const n = (0.9 + lit) / Math.max(1, Math.hypot(v.x - u.x, v.y - u.y)), [ox, oy] = [(u.y - v.y) * n, (v.x - u.x) * n], c = [...rgb('#a9c6f6'), (0.4 + lit * 0.5) * seen];
      p.light([u.x - ox, u.y - oy, ...c, u.x + ox, u.y + oy, ...c, v.x - ox, v.y - oy, ...c, v.x + ox, v.y + oy, ...c]);
    }
    seven.forEach((q, i) => {
      if (q.far < 1) return;
      const r = Math.min(170, 12 + q.size * 0.62) * (1 + lit * (0.6 + 0.4 * Math.sin(time * 7 + i))), here = seen * ease(1, 3, q.far);
      p.glow(q.x, q.y, r * 1.9, '#8fb4ff', 0.55 * here);
      p.glow(q.x, q.y, r * 0.8, '#fff4d8', here);
      p.glow(q.x, q.y, r * 1.9, '#ffffff', 0.7 * here, 0.03);
      // She is carried in their matted hair: a wisp of light goes round each.
      for (let k = 0; k < 5; k++) { const a = time * 1.4 + i + (k * 6.2832) / 5; p.glow(q.x + Math.cos(a) * r * 0.7, q.y + Math.sin(a) * r * 0.42, r * 0.3, '#bfeaf2', 0.7 * here); }
      touchable('rishis', q.x, q.y, Math.max(40, r * 0.8));
    });
  } });

  // The way of the gods, crowded with their chariots.
  for (let i = 0; i < 34; i++) {
    const side = i % 2 ? 1 : -1, out = 3.4 + hash(i, 61) ** 1.6 * 15, deep = mix(CHARIOTS[0], CHARIOTS[1], (i + hash(i, 62)) / 34);
    stands(side * out + Math.sin(time * 0.5 + i) * 0.25, deep + Math.sin(time * 0.8 + i * 2) * 0.3, 1 + (hash(i, 63) - 0.3) * 13, 1.4, ({ x, y, size, far }, seen) => {
      const tall = Math.min(620, (4 + hash(i, 64) * 1.6) * size), joy = answer('vimanas');
      if (Math.abs(x - 195) > p.wide + tall || tall < 3) return;
      p.glow(x, y - tall * 0.42, tall * (0.72 + joy * 0.5), '#ffb860', (0.34 + joy * 0.6) * seen, 0.7);
      p.plate('vimana', { x, y, sx: side * (1 + Math.sin(time + i) * 0.02), sy: 1 }, { part: [i % VIMANAS, VIMANAS], size: tall, alpha: seen, fog: [NIGHT[2]!, Math.min(0.72, far / 90)] });
      // Flowers are thrown from them.
      if (tall > 70) for (let k = 0; k < 5 + joy * 9; k++) { const w = (hash(i * 9 + k, 65) + time * 0.4) % 1; p.glow(x - side * tall * (0.2 + w * 0.9), y - tall * (0.45 - w * 0.7 + hash(k, i) * 0.2), 5 + tall * 0.02, k % 2 ? '#ffb0a0' : '#fff0c0', (1 - w) * seen); }
      if (tall > 60) touchable('vimanas', x, y - tall * 0.45, tall * 0.4);
    });
  }

  // The Moon comes up from below until it fills the sky, and she floods it.
  const moon = p.point(eye, 10, fallen - MOON, 8.5);
  if (moon.far > 4 && moon.far < 175) row.push({ far: moon.far, draw: () => {
    const { x, y } = moon, r = 11 * moon.size, seen = ease(175, 120, moon.far) * (1 - ease(28.2, 28.9, s)), much = ease(70, 34, moon.far), sing = answer('moon');
    p.glow(x, y, r * 2.3, '#9fc0ff', (0.42 + sing * 0.3) * seen);
    p.plate('moon', { x, y, sx: r / 118, sy: r / 118 }, { alpha: seen });
    if (much > 0) {
      const u = r / 100, [a, b] = [x - 40 * u, y - 130 * u];
      p.her(path([a, b, 10 * u], [x - 52 * u, y - 70 * u, 26 * u], [x - 20 * u, y - 10 * u, 62 * u], [x - 46 * u, y + 56 * u, 70 * u], [x - 30 * u, y + 130 * u, 40 * u]), { time, alpha: 0.26 * much * seen, curl: 12 * u, width: Math.min(2.4, 0.5 + u * 0.3) });
    }
    for (let k = 0; k < 3; k++) { const w = (time * 0.3 + k / 3) % 1; p.ring(x, y, r * (1 + w * 0.35), 2 + w * 3, '#dce9ff', (1 - w) * (0.1 + much * 0.2 + sing * 0.7) * seen); }
    touchable('moon', x, y, Math.max(50, r * 0.9));
  } });

  row.sort((a, b) => b.far - a.far);
  const near = row.findIndex((x) => x.far < 7);
  for (const [i, x] of row.entries()) { if (i === near) she(); x.draw(); }
  if (near < 0) she();
  function she(): void {
    // She falls beside the visitor, as near as a hand could reach.
    const beside = mix(-0.25, -1.3, ease(13, 17, s)) + Math.sin(s * 0.7) * 0.5 * ease(15, 18, s);
    p.rush('stream', { ...eye, alpha: ease(12.2, 13.2, s) * 0.3 * (1 - dusk), axis: [beside, mix(5, 3.6, ease(13, 17, s)), mix(0.3, 0.95, ease(12.6, 17, s))] });
  }

  // Evening clouds rush up, and close over everything.
  if (s > 25.8) for (let i = 0; i < 40; i++) {
    const deep = 372 + (i / 40) * 62, at = p.point(eye, (hash(i, 71) - 0.5) * 34, fallen - deep, (hash(i, 72) - 0.4) * 24);
    if (at.far < 1.5 || at.far > 90) continue;
    const r = Math.min(900, (5 + hash(i, 73) * 6) * at.size);
    p.glow(at.x, at.y, r, i % 3 ? '#e59a72' : '#8a6a92', 0.34 * ease(90, 50, at.far) * ease(25.8, 27, s), 0.55, undefined, 0);
  }
}

/** Inside the clouds: nothing but light and wisps going up. Drawn over everything. */
export function clouds(p: Painter, s: number, time: number): void {
  const thick = ease(27.7, 28.8, s) * (1 - ease(29.2, 31.4, s));
  if (thick <= 0) return;
  p.veil(rgb('#d99a74'), thick);
  for (let i = 0; i < 26; i++) {
    const quick = 0.9 + hash(i, 81) * 1.4, y = 1150 - (((hash(i, 82) * 1500 + (s * 620 + time * 30) * quick) % 1500) + 1500) % 1500;
    p.glow(195 + (hash(i, 83) - 0.5) * 2.3 * p.wide, y, 130 + hash(i, 84) * 190, i % 3 ? '#ffe0b4' : '#a8788a', 0.3 * Math.min(1, thick * 1.6), 0.5, undefined, 0);
  }
}
