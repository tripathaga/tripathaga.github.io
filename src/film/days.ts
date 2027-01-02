import { ease, hash } from './brush.ts';
import { rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import type { Moving } from './things.ts';

/** Time runs: days and nights fly over the picture, and the stars wheel. Backwards they go the other way. `t` goes from 0 to 1. In the middle, where she is over the eye, they are faint. */
export function days(p: Painter, { look }: Pick<Moving, 'look'>, t: number, back: boolean): void {
  if (t <= 0 || t >= 1) return;
  const turn = (back ? 1 - t : t) * 4, night = Math.sin(turn * Math.PI) ** 2, much = ease(0, 0.16, t) * (1 - ease(0.84, 1, t)) * (1 - 0.72 * ease(0.26, 0.42, t) * (1 - ease(0.58, 0.74, t))), w = p.wide, x0 = 195 - look * 20;
  p.veil(rgb('#0a1233'), (0.3 + 0.42 * night) * much);
  // The stars go round one that stands still.
  const n = Math.round(70 * Math.min(2, w / 195));
  for (let i = 0; i < n; i++) {
    const r = 24 + hash(i, 201) ** 0.7 * (w * 1.15 + 260), a = hash(i, 202) * 6.2832 + turn * 0.9, long = 0.1 + 0.34 * much;
    p.line(Array.from({ length: 7 }, (_, k) => [x0 + Math.cos(a + (k / 6) * long) * r, 250 + Math.sin(a + (k / 6) * long) * r] as const), 1.2 + hash(i, 203) * 1.2, i % 4 ? '#dfe8ff' : '#ffe2b0', much * (0.16 + 0.5 * night) * (0.4 + 0.6 * hash(i, 204)));
  }
  p.glow(x0, 250, 9, '#ffffff', much * (0.4 + 0.6 * night), 1.6);
  for (const [moon, v] of [[false, (turn + 0.5) % 1], [true, turn % 1]] as const) {
    const x = x0 + (v - 0.5) * Math.min(w, 420) * 2.2, y = 380 - Math.sin(v * Math.PI) * 220, a = Math.sin(v * Math.PI) * (moon ? night : 1 - night) * much;
    p.glow(x, y, moon ? 120 : 210, moon ? '#cfdcff' : '#ffe0a0', 0.6 * a); p.glow(x, y, moon ? 20 : 31, '#fffbe8', a);
  }
}
