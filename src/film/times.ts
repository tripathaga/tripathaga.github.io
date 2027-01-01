/** The times of Haridwar: where in the film one turns into the next, and how a finger on the sky turns them. */
export const WIPES: readonly (readonly [number, number])[] = [[169, 172], [181, 184], [194, 198]];
/** From here on the visitor is at Haridwar, and the sky can be drawn aside. */
export const THERE = 158;
/** Which of the four times is in the picture at that second. In the middle of a change, the one that is coming. */
export const timeAt = (s: number): number => WIPES.filter(([a, b]) => s >= (a + b) / 2).length;

/** Where a time rests when the visitor comes back to it. */
export const RESTS: readonly number[] = [162, 177.5, 185, 203];

/** Where the film stands when the sky is drawn aside by `by` of its width: forward when positive. Nothing when there is no time on that side. */
export function drawn(from: number, by: number): { s: number; much: number; from: number; lands: number; time: number } | null {
  const now = WIPES.filter(([a, b]) => from >= (a + b) / 2).length, wipe = by > 0 ? WIPES[now] : WIPES[now - 1];
  if (!wipe || from < THERE) return null;
  const [a, b] = wipe, much = Math.min(1, Math.abs(by));
  return by > 0 ? { s: a + much * (b - a), much, from: a, lands: b, time: now + 1 } : { s: b - much * (b - a), much, from: b, lands: a, time: now - 1 };
}
