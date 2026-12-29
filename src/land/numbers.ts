/** Small sums that the land, the water and the eye share. Distances are in km, x to the east and z to the south. */
export type Vec = [number, number, number];

export const clamp = (v: number, low = 0, high = 1) => Math.min(high, Math.max(low, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (from: number, to: number, v: number) => {
  const t = clamp((v - from) / (to - from));
  return t * t * (3 - 2 * t);
};
export const unit = (v: Vec): Vec => {
  const n = Math.hypot(...v) || 1;
  return [v[0] / n, v[1] / n, v[2] / n];
};
export const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** The shortest way from one angle to another, in radians. */
export const turnBetween = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

/** Reads a value off a table of [at, value] rows, easing between them. */
export function read(table: readonly (readonly [number, number])[], at: number): number {
  const after = table.findIndex(([k]) => k > at);
  if (after === 0) return table[0]![1];
  if (after < 0) return table.at(-1)![1];
  const [a, b] = [table[after - 1]!, table[after]!];
  return mix(a[1], b[1], smooth(a[0], b[0], at));
}
