import { hash } from './brush.ts';
import type { Painter } from './painter.ts';

/** What the finger leaves in the picture: a ring where it came down, and light behind it. In the units of the drawings. */
export class Touch {
  private rings: { x: number; y: number; age: number }[] = [];
  private sparks: { x: number; y: number; vx: number; vy: number; age: number }[] = [];
  private count = 0;
  get alive(): boolean { return this.rings.length + this.sparks.length > 0; }

  trace(x: number, y: number, first: boolean): void {
    if (first) this.rings.push({ x, y, age: 0 });
    for (let i = 0; i < (first ? 9 : 2); i++) {
      const a = hash(this.count++, 7) * 6.2832, v = (first ? 90 : 26) * (0.4 + hash(this.count, 8));
      this.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0 });
    }
    this.sparks = this.sparks.slice(-60);
  }
  draw(p: Painter, seconds: number): void {
    for (const r of this.rings) { r.age += seconds; for (const late of [0, 0.16]) { const w = (r.age - late) / 0.9; if (w > 0 && w < 1) p.ring(r.x, r.y, 10 + 74 * w ** 0.6, 2.6, '#ffeec4', (1 - w) ** 1.5 * 0.6); } }
    for (const q of this.sparks) { q.age += seconds; q.x += q.vx * seconds; q.y += (q.vy + 60 * q.age) * seconds; p.glow(q.x, q.y, 9 * (1 - q.age / 1.1) + 1, '#ffe7b0', 0.9 * (1 - q.age / 1.1)); }
    this.rings = this.rings.filter((r) => r.age < 1.1);
    this.sparks = this.sparks.filter((q) => q.age < 1.1);
  }
}
