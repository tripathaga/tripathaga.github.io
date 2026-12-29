import { inflateSync } from 'fflate/browser';
import { clamp } from './numbers.ts';
import { width, type Line } from './river.ts';

/** One square piece of land: a grid of heights in metres. */
export interface Piece {
  readonly x: number;
  readonly z: number;
  /** km between two heights. */
  readonly space: number;
  readonly near: boolean;
  readonly heights: Float32Array;
  /** For each height: 0 land, 1 ice, 2 the lake behind the dam. */
  readonly kinds: Uint8Array;
  low: number;
  high: number;
}

/** The level of the lake behind the Tehri dam in the land data, in metres. It is exactly flat there. */
export const LAKE = 814;

export class Land {
  readonly pieces: Piece[] = [];
  readonly side: number;
  private readonly near = new Map<number, Piece>();
  private readonly far = new Map<number, Piece>();
  private nearSpace = 0;
  private farSpace = 0;

  constructor(packed: Uint8Array) {
    const raw = inflateSync(packed);
    const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
    const head = (i: number) => view.getUint16(i * 2, true);
    const cells = head(0);
    this.side = cells + 1;
    const each = this.side ** 2;
    let where = 14;
    let data = where + (head(3) + head(6)) * 4;
    for (const [near, at] of [[true, 1], [false, 4]] as const) {
      const [space, step, count] = [head(at) / 1000, head(at + 1), head(at + 2)];
      if (near) this.nearSpace = space; else this.farSpace = space;
      for (let k = 0; k < count; k++) {
        const [i, j] = [view.getInt16(where, true), view.getInt16(where + 2, true)];
        where += 4;
        const heights = new Float32Array(each);
        for (let n = 0; n < each; n++) {
          const code = raw[data + k * each + n]! | (raw[data + (count + k) * each + n]! << 8);
          const change = code & 1 ? -((code + 1) >> 1) : code >> 1;
          const [column, row] = [n % this.side, Math.floor(n / this.side)];
          const left = column ? heights[n - 1]! : 0;
          const up = row ? heights[n - this.side]! : 0;
          heights[n] = change + left + up - (column && row ? heights[n - this.side - 1]! : 0);
        }
        for (let n = 0; n < each; n++) heights[n]! *= step;
        const piece: Piece = { x: i * cells * space, z: j * cells * space, space, near, heights, kinds: new Uint8Array(each), low: 0, high: 0 };
        this.pieces.push(piece);
        (near ? this.near : this.far).set(key(i, j), piece);
      }
      data += 2 * count * each;
    }
  }

  private find(x: number, z: number): Piece | undefined {
    const look = (from: Map<number, Piece>, space: number) => {
      const side = (this.side - 1) * space;
      return from.get(key(Math.floor(x / side), Math.floor(z / side)));
    };
    return look(this.near, this.nearSpace) ?? look(this.far, this.farSpace);
  }

  /** The height of the ground in metres, or 0 beyond the land we have. */
  at(x: number, z: number): number {
    const piece = this.find(x, z);
    if (!piece) return 0;
    const [u, v] = [(x - piece.x) / piece.space, (z - piece.z) / piece.space];
    const [i, j] = [Math.min(Math.floor(u), this.side - 2), Math.min(Math.floor(v), this.side - 2)];
    const [s, t] = [u - i, v - j];
    const n = j * this.side + i;
    const h = piece.heights;
    return (h[n]! * (1 - s) + h[n + 1]! * s) * (1 - t) + (h[n + this.side]! * (1 - s) + h[n + this.side + 1]! * s) * t;
  }

  /** Marks the lake and the ice, lays the bed of each water, and puts the coarse land away under the fine. */
  settle(waters: readonly { line: Line; deep: number; wide?: number }[], ice: readonly Line[], lake?: { line: Line; from: number; to: number }): void {
    if (lake) for (const p of this.pieces) {
      const middle = (this.side - 1) * p.space / 2;
      let near = false;
      for (let km = lake.from; km <= lake.to && !near; km += 1) {
        const at = lake.line.at(km);
        near = Math.hypot(at.x - p.x - middle, at.z - p.z - middle) < 9;
      }
      if (near) this.flood(p);
    }
    for (const p of this.pieces) for (const edge of ice) this.freeze(p, edge);
    for (const { line, deep, wide } of waters) this.carve(line, deep, wide);
    for (const p of this.pieces) if (!p.near) this.each(p, (n, x, z) => {
      const under = [-1, 0, 1].every((i) => [-1, 0, 1].every((j) => {
        const side = (this.side - 1) * this.nearSpace;
        return this.near.has(key(Math.floor((x + i * p.space * 0.999) / side), Math.floor((z + j * p.space * 0.999) / side)));
      }));
      if (under) p.heights[n]! -= 700;
    });
    for (const p of this.pieces) {
      p.low = Math.min(...p.heights);
      p.high = Math.max(...p.heights);
    }
  }

  private each(p: Piece, then: (n: number, x: number, z: number) => void): void {
    for (let n = 0; n < p.heights.length; n++) then(n, p.x + (n % this.side) * p.space, p.z + Math.floor(n / this.side) * p.space);
  }

  /** The lake is where the land data is level, not merely where it passes through that height. */
  private flood(p: Piece): void {
    const level = (n: number) => Math.abs(p.heights[n]! - LAKE) <= (p.near ? 2 : 7);
    const wet: number[] = [];
    this.each(p, (n) => {
      if (!level(n)) return;
      const [i, j] = [n % this.side, Math.floor(n / this.side)];
      const [a, b] = [clamp(i, 1, this.side - 2), clamp(j, 1, this.side - 2)];
      let count = 0;
      for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) if (level((b + v) * this.side + a + u)) count++;
      if (count >= 4) wet.push(n);
    });
    for (const n of wet) { p.heights[n] = LAKE; p.kinds[n] = 2; }
  }

  private freeze(p: Piece, edge: Line): void {
    const [west, east, north, south] = [Math.min(...edge.x), Math.max(...edge.x), Math.min(...edge.z), Math.max(...edge.z)];
    const size = (this.side - 1) * p.space;
    if (p.x > east || p.x + size < west || p.z > south || p.z + size < north) return;
    this.each(p, (n, x, z) => {
      let inside = false;
      for (let i = 0, j = edge.x.length - 1; i < edge.x.length; j = i++) {
        const [xi, zi, xj, zj] = [edge.x[i]!, edge.z[i]!, edge.x[j]!, edge.z[j]!];
        if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
      }
      if (inside) p.kinds[n] = 1;
    });
  }

  /** The grid is coarser than she is wide in the gorges, so the ground beside the line is brought down under the water. */
  private carve(line: Line, deep: number, wide?: number): void {
    for (let km = 0; km <= line.length; km += 0.05) {
      const at = line.at(km);
      const reach = wide ?? width(km) * 0.75 + this.nearSpace * 0.8;
      for (let i = Math.floor((at.x - reach) / this.nearSpace) + 1; i <= (at.x + reach) / this.nearSpace; i++) {
        for (let j = Math.floor((at.z - reach) / this.nearSpace) + 1; j <= (at.z + reach) / this.nearSpace; j++) {
          if (Math.hypot(i * this.nearSpace - at.x, j * this.nearSpace - at.z) > reach) continue;
          this.lower(i, j, at.h - deep);
        }
      }
    }
  }

  /** A height on the edge of a piece belongs to its neighbours too. */
  private lower(i: number, j: number, to: number): void {
    const cells = this.side - 1;
    for (const a of i % cells ? [Math.floor(i / cells)] : [i / cells, i / cells - 1]) {
      for (const b of j % cells ? [Math.floor(j / cells)] : [j / cells, j / cells - 1]) {
        const p = this.near.get(key(a, b));
        const n = (j - b * cells) * this.side + (i - a * cells);
        if (p && p.kinds[n] !== 2 && p.heights[n]! > to) p.heights[n] = to;
      }
    }
  }
}

const key = (i: number, j: number) => (i + 5000) * 10000 + j + 5000;
