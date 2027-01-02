import { rgb, type At, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { actor, type Lit, type Look, type Pose } from './act.ts';
import { seen, type Row, type View } from './prayag.ts';
import { touchable } from './things.ts';

/** Puts people on the ground of a scene: each has a place, a depth and a size, and the light of the scene falls on all of them. */
/** A shadow under the feet, and the long one that falls away from the light. */
export function shadow(p: Painter, at: At, lit: Lit, o: { wide?: number; long?: number; much?: number; colour?: string } = {}): void {
  const { wide = 44, long = 130, much = 0.45 } = o, c = rgb(o.colour ?? '#140a16'), k = Math.abs(at.sy), dx = at.x - lit.x, dy = Math.max(40, at.y - lit.y), l = Math.hypot(dx, dy), ex = at.x + (dx / l) * long * k * 1.2, ey = at.y + Math.max(0.25, dy / l) * long * k;
  p.oval(at.x, at.y, wide * k, 6.5 * k, c, much);
  if (long > 0 && lit.y < at.y) p.strip('cast', [at.x - wide * 0.55 * k, at.y, ...c, much * 0.9, at.x + wide * 0.55 * k, at.y, ...c, much * 0.9, ex - wide * 0.9 * k, ey, ...c, 0, ex + wide * 0.9 * k, ey, ...c, 0]);
}
export interface Part { x: number; z: number; k?: number; look: Look; pose: Pose; left?: boolean; fog?: readonly [Rgb, number]; alpha?: number; /** What a finger finds here. */ id?: string; /** How far up it is, and how far round it. */ high?: number; round?: number; long?: number; lift?: number; between?: (() => void) | undefined; light?: Lit; before?: (at: At) => void; after?: (at: At) => void }
export type Troupe = (a: Part) => At;
export function troupe(p: Painter, v: View, row: Row, lit: Lit, time: number, haze?: readonly [Rgb, number]): Troupe {
  return (a) => {
    const k = a.k ?? 1.34, q = seen(v, a.x, a.z), at: At = { x: q.x, y: q.y - (a.lift ?? 0) * q.size, sx: (a.left ? -k : k) * q.size, sy: k * q.size };
    if ((a.alpha ?? 1) > 0.003) row.put(a.x, a.z, 130, () => {
      const light = a.light ?? lit;
      if (a.long !== 0) shadow(p, { ...at, y: q.y }, light, { long: a.long ?? 130, much: 0.45 * (a.alpha ?? 1) });
      a.before?.(at);
      actor(p, at, a.look, a.pose, light, { time: time + a.x * 0.01, alpha: a.alpha ?? 1, ...(a.fog ?? haze ? { fog: (a.fog ?? haze)! } : {}), between: a.between });
      a.after?.(at);
      if (a.id) touchable(a.id, at.x, at.y - (a.high ?? 110) * at.sy, (a.round ?? 48) * at.sy);
    });
    return at;
  };
}
