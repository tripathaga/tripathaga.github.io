/** A place that is shown at several times: from which second of the film to which, where one time turns into the next, and where each rests when the visitor comes back to it. */
export interface Place { from: number; to: number; wipes: readonly (readonly [number, number])[]; rests: readonly number[] }
export const HARIDWAR: Place = { from: 158, to: 206, wipes: [[169, 172], [181, 184], [194, 198]], rests: [162, 177.5, 185, 203] };
export const HASTINAPURA: Place = { from: 302, to: 340, wipes: [[314, 317], [326, 329]], rests: [308, 321, 333] };
export const PLACES: readonly Place[] = [HARIDWAR, HASTINAPURA];

/** The place with several times where the film is now. There the sky can be drawn aside. */
export const placeAt = (s: number): Place | undefined => PLACES.find((x) => s >= x.from && s <= x.to);
/** Which time of its place is in the picture at that second. In the middle of a change, the one that is coming. */
export const timeAt = (s: number): number => placeAt(s)?.wipes.filter(([a, b]) => s >= (a + b) / 2).length ?? -1;

/** Where the film stands when the sky is drawn aside by `by` of its width: forward when positive. Nothing when there is no time on that side. */
export function drawn(from: number, by: number): { s: number; much: number; from: number; lands: number; time: number } | null {
  const now = timeAt(from), wipe = placeAt(from)?.wipes[by > 0 ? now : now - 1];
  if (!wipe) return null;
  const [a, b] = wipe, much = Math.min(1, Math.abs(by));
  return by > 0 ? { s: a + much * (b - a), much, from: a, lands: b, time: now + 1 } : { s: b - much * (b - a), much, from: b, lands: a, time: now - 1 };
}
