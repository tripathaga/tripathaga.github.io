import { scenes } from 'virtual:opening';
import type { Scene } from '../records/types.ts';

interface Spoken { said: [number, number]; line: Scene['line']; more: boolean }
const further = (x: Pick<Scene, 'lines'>): Spoken[] => (x.lines ?? []).map((y) => ({ ...y, more: true }));
/** Every line that comes over the picture by itself. */
export const spoken: Spoken[] = scenes.flatMap((x) => [...(x.said ? [{ said: x.said, line: x.line, more: false }] : []), ...further(x)]);
/** The further lines of the later stretches, and what can be touched there, come with the file of those stretches. */
export function learn(words: Readonly<Record<string, Pick<Scene, 'lines' | 'things'>>>): void {
  for (const x of scenes) { const more = words[x.id]; if (!more) continue; Object.assign(x, more); spoken.push(...further(more)); }
}
