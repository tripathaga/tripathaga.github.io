import { hash } from './brush.ts';
import { blend, rgb, type At } from './gl.ts';
import type { Painter } from './painter.ts';
import { smooth, thing, type Lit } from './act.ts';

/** What stands close to the eye, dark and unsharp at the lower edge of the picture, so that the visitor looks from a place and not at a stage. Each scene takes what belongs there. */

/** Grass or reeds: `n` blades from one place, that bend in the wind. */
export function blades(p: Painter, at: At, lit: Lit, o: { n?: number; wide?: number; high?: number; time?: number; colour?: string; seed?: number; ear?: string } = {}): void {
  const { n = 14, wide = 120, high = 130, time = 0, seed = 1 } = o, c = rgb(o.colour ?? '#1a1a1c');
  thing(p, at, lit, (s) => {
    for (let i = 0; i < n; i++) {
      const x = (hash(i, seed) - 0.5) * wide, h = high * (0.55 + hash(i, seed + 1) * 0.6), lean = (hash(i, seed + 2) - 0.5) * 60 + Math.sin(time * 1.1 + i * 0.7) * 7;
      s.limb([[x, 12], [x + lean * 0.25, -h * 0.5], [x + lean, -h]], [3.4, 2.6, 0.5], blend(c, [0, 0, 0], hash(i, seed + 3) * 0.3), { steps: 4, rim: 0.7 });
      if (o.ear && i % 2) s.limb([[x + lean * 0.9, -h * 0.94], [x + lean * 1.3, -h * 1.12], [x + lean * 1.9, -h * 1.2]], [3, 6, 1], rgb(o.ear), { steps: 4, rim: 1 });
    }
  });
}
/** Wood, laid crosswise. */
export function logs(p: Painter, at: At, lit: Lit, n = 5, colour = '#241318'): void {
  thing(p, at, lit, (s) => { for (let i = 0; i < n; i++) { const y = -i * 15, x = (hash(i, 4) - 0.5) * 30, w = 74 - i * 5, tilt = (hash(i, 5) - 0.5) * 12; s.limb([[x - w, y - tilt], [x + w, y + tilt]], [9, 8], rgb(colour), { steps: 4 }); s.line([[x - w * 0.7, y - 2], [x, y + 1], [x + w * 0.6, y - 1]], 1, blend(rgb(colour), [1, 0.7, 0.5], 0.3), 0.5); } });
}
/** A clay pot. */
export function pot(p: Painter, at: At, lit: Lit, colour = '#4a2420'): void {
  thing(p, at, lit, (s) => { s.loft(smooth([[-12, -62], [-15, -58], [-9, -52], [-27, -40], [-34, -24], [-27, -8], [-12, 0]]), smooth([[12, -62], [15, -58], [9, -52], [27, -40], [34, -24], [27, -8], [12, 0]]), rgb(colour)); s.line([[-9, -51], [0, -49], [9, -51]], 2, blend(rgb(colour), [0, 0, 0], 0.5), 0.8); s.line([[-29, -36], [0, -32], [29, -36]], 1, blend(rgb(colour), [1, 0.8, 0.6], 0.4), 0.4); });
}
/** A long stick, held at one place and turned. */
export function staff(p: Painter, at: At, lit: Lit, angle: number, o: { up?: number; down?: number; colour?: string | undefined; width?: number } = {}): void {
  const { up = 90, down = 120, width = 2.6 } = o, x = Math.sin(angle), y = -Math.cos(angle);
  thing(p, at, lit, (s) => { s.limb([[-x * down, -y * down], [0, 0], [x * up, y * up]], [width, width, width * 0.8], rgb(o.colour ?? '#2c1712'), { steps: 2 }); });
}
/** A wall, a post or a step: a dark piece of the near side, with an edge that the light catches. */
export function slab(p: Painter, x0: number, y0: number, x1: number, y1: number, colour: string, edge: string, alpha = 1): void {
  const c = rgb(colour), e = rgb(edge);
  p.strip('slab', [x0, y0, ...c, alpha, x1, y0, ...c, alpha, x0, y1, ...c, alpha, x1, y1, ...c, alpha]); p.line([[x0, y0], [x1, y0]], 1.6, edge, 0.8 * alpha);
  p.strip('slabEdge', [x0, y0, ...e, 0.22 * alpha, x1, y0, ...e, 0.22 * alpha, x0, y0 + 22, ...e, 0, x1, y0 + 22, ...e, 0]);
}
