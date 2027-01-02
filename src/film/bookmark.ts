import { scenes } from 'virtual:opening';
import type { Scene } from '../records/types.ts';
import { LENGTH } from './length.ts';

/** The one thing that is kept, on this phone only, so that whoever comes back can go on: the moment, and how many seconds into it. Not the second of the film, which moves when a stretch is added. */
export const KEY = 'tripathaga-place';
/** Neither the first minute nor the very end is worth coming back to. */
const [FIRST, LAST] = [60, LENGTH - 8];
let off = false;

/** Where there is no storage, or it is refused, the film works as if nothing had been kept. */
const store = (): Storage | null => { try { return window.localStorage; } catch { return null; } };

export function keep(s: number): void {
  if (off) return;
  try {
    if (s >= LAST) { store()?.removeItem(KEY); return; }
    if (s < FIRST) return;
    const scene = scenes.findLast((x) => s >= x.from);
    if (scene) store()?.setItem(KEY, `${scene.id} ${(s - scene.from).toFixed(1)}`);
  } catch { /* It is full or refused. */ }
}
export function kept(): { scene: Scene; s: number } | null {
  try {
    const [id, into] = (store()?.getItem(KEY) ?? '').split(' '), k = scenes.findIndex((x) => x.id === id), scene = scenes[k];
    if (!scene) return null;
    const s = Math.min(scene.from + Math.max(0, Number(into) || 0), (scenes[k + 1]?.from ?? LENGTH) - 1);
    return s >= FIRST && s < LAST ? { scene, s } : null;
  } catch { return null; }
}
/** Forgets the place, and keeps none for the rest of this visit. */
export function forget(): void { off = true; try { store()?.removeItem(KEY); } catch { /* Nothing was kept. */ } }
