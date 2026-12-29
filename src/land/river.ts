import { clamp, mix } from './numbers.ts';

/** What is in river.json. See scripts/land.py. */
export interface RiverFile {
  readonly main: number[];
  readonly alakananda: number[];
  readonly canals: number[][];
  readonly ice: number[][];
  readonly km: Readonly<Record<string, number>>;
}

export interface Point { x: number; z: number; h: number }

/** A line of water, with the distance along it. Heights are in metres, the rest in km. */
export class Line {
  readonly x: Float64Array;
  readonly z: Float64Array;
  readonly h: Float64Array;
  readonly km: Float64Array;

  constructor(points: readonly Point[]) {
    this.x = Float64Array.from(points, (p) => p.x);
    this.z = Float64Array.from(points, (p) => p.z);
    this.h = Float64Array.from(points, (p) => p.h);
    this.km = new Float64Array(points.length);
    for (let i = 1; i < points.length; i++) this.km[i] = this.km[i - 1]! + Math.hypot(this.x[i]! - this.x[i - 1]!, this.z[i]! - this.z[i - 1]!);
  }

  static from(numbers: readonly number[]): Line {
    const points: Point[] = [];
    let [x, z, h] = [0, 0, 0];
    for (let i = 0; i < numbers.length; i += 3) {
      x += numbers[i]!;
      z += numbers[i + 1]!;
      h += numbers[i + 2]!;
      points.push({ x: x / 200, z: z / 200, h });
    }
    return new Line(points);
  }

  get length(): number { return this.km.at(-1)!; }

  at(km: number): Point {
    const s = clamp(km, 0, this.length);
    let [low, high] = [0, this.km.length - 1];
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (this.km[middle]! <= s) low = middle; else high = middle;
    }
    const t = (s - this.km[low]!) / (this.km[high]! - this.km[low]! || 1);
    return { x: mix(this.x[low]!, this.x[high]!, t), z: mix(this.z[low]!, this.z[high]!, t), h: mix(this.h[low]!, this.h[high]!, t) };
  }

  /**
   * The same line at even steps, each point the middle of its neighbourhood, so that the eye does not jerk at every bend.
   * It keeps the river's own km, though the eased line is shorter: at(50) is still beside her 50th km.
   */
  eased(step: number, reach: number): Line {
    const near = Array.from({ length: Math.ceil(this.length / step) + 1 }, (_, i) => this.at(i * step));
    const n = Math.ceil((reach * 2.5) / step);
    const line = new Line(near.map((_, i) => {
      const sum = { x: 0, z: 0, h: 0 };
      let weights = 0;
      for (let k = -n; k <= n; k++) {
        const p = near[clamp(i + k, 0, near.length - 1)]!;
        const w = Math.exp(-0.5 * ((k * step) / reach) ** 2);
        sum.x += p.x * w; sum.z += p.z * w; sum.h += p.h * w;
        weights += w;
      }
      return { x: sum.x / weights, z: sum.z / weights, h: sum.h / weights };
    }));
    line.km.forEach((_, i) => { line.km[i] = Math.min(i * step, this.length); });
    return line;
  }
}

/** How wide she is drawn, in km. She is drawn wider than she is, or she could not be seen; the site says so. */
export const width = (km: number) => clamp(0.045 + km * 0.00045, 0.045, 0.2);
