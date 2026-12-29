import { clamp, mix, unit, type Vec } from '../land/numbers.ts';
import type { Light } from '../land/painter.ts';

const LATITUDE = (30.4 * Math.PI) / 180;

/** Colours of the sky by the Sun's height in degrees. */
const SKIES: readonly { at: number; low: Vec; high: Vec; sun: Vec }[] = [
  { at: -12, low: [0.10, 0.13, 0.22], high: [0.035, 0.05, 0.11], sun: [0, 0, 0] },
  { at: -6, low: [0.36, 0.33, 0.40], high: [0.09, 0.13, 0.26], sun: [0.16, 0.08, 0.06] },
  { at: 0, low: [0.86, 0.60, 0.46], high: [0.24, 0.34, 0.52], sun: [0.95, 0.48, 0.24] },
  { at: 8, low: [0.90, 0.78, 0.64], high: [0.31, 0.47, 0.68], sun: [1.15, 0.80, 0.50] },
  { at: 25, low: [0.78, 0.84, 0.88], high: [0.27, 0.47, 0.74], sun: [1.12, 1.0, 0.84] },
  { at: 90, low: [0.76, 0.85, 0.92], high: [0.24, 0.45, 0.74], sun: [1.12, 1.05, 0.95] },
];

/** The light at an hour of a day when day and night are equal, at about her latitude here. */
export function lightAt(hour: number): Light {
  const turned = ((hour - 12) * Math.PI) / 12;
  const up = Math.cos(LATITUDE) * Math.cos(turned);
  const sun = unit([-Math.sin(turned), up, Math.sin(LATITUDE) * Math.cos(turned)]);
  const degrees = (Math.asin(up) * 180) / Math.PI;
  const after = clamp(SKIES.findIndex((s) => s.at >= degrees), 1, SKIES.length - 1);
  const [a, b] = [SKIES[after - 1]!, SKIES[after]!];
  const t = clamp((degrees - a.at) / (b.at - a.at));
  const blend = (p: Vec, q: Vec): Vec => [mix(p[0], q[0], t), mix(p[1], q[1], t), mix(p[2], q[2], t)];
  return {
    // The light that falls on the land never comes from under it.
    sun: unit([sun[0], Math.max(sun[1], 0.03), sun[2]]),
    sunColour: blend(a.sun, b.sun), skyLow: blend(a.low, b.low), skyHigh: blend(a.high, b.high),
    // Before sunrise only the highest snow is lit; the line comes down as the Sun climbs.
    sunLine: 6700 - 6900 * clamp((degrees + 4.5) / 15),
    reach: 27,
  };
}
