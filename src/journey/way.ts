/**
 * How the journey is shown along the way. Everything here is our own choice, not a fact:
 * the hour of each stretch, how near the eye stands, and where it turns.
 */
export type Row = readonly [km: number, value: number];

/** The hour of the day, as if one day were spent from the ice to the plain. */
export const HOURS: readonly Row[] = [
  [0, 6.1], [4, 6.3], [16, 6.7], [32, 7.3], [60, 8.4], [120, 9.6], [165, 11], [200, 13.6], [209.4, 14.8], [230, 15.6], [262, 16.7], [285, 17.1], [296.3, 17.3], [311, 17.6],
];

/** How far the eye stands from the water, in km. */
export const DISTANCES: readonly Row[] = [
  [0, 1.05], [3, 1.5], [12, 1.9], [30, 1.9], [36, 1.6], [45, 2], [120, 2.3], [140, 3], [165, 3], [178, 2.1], [204, 1.9], [209.4, 1.45], [214, 1.9], [260, 2.3], [285, 2.8], [296.3, 3], [311, 3],
];

/** The least angle from which the eye looks down, in degrees. The land may ask for more. */
export const ANGLES: readonly Row[] = [[0, 9], [3, 14], [30, 16], [120, 18], [150, 15], [178, 17], [204, 20], [209.4, 27], [214, 18], [285, 15], [296.3, 14], [311, 14]];

/** How far the eye is turned from looking down the river, in degrees. At Gomukh it begins by looking up at the ice. */
export const TURNS: readonly Row[] = [[0, 172], [0.6, 150], [4.5, 0], [203, 0], [208.6, -190], [210.6, -190], [216, 0], [311, 0]];
