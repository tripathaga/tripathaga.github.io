import { scenes, words } from 'virtual:opening';
import type { Scene } from '../records/types.ts';
import { language } from '../text/t.ts';

interface Spoken { said: [number, number]; line: Scene['line']; more: boolean }
const further = (x: Pick<Scene, 'lines'>): Spoken[] => (x.lines ?? []).map((y) => ({ ...y, more: true }));
/** Every line that comes over the picture by itself. */
export const spoken: Spoken[] = scenes.flatMap((x) => [...(x.said ? [{ said: x.said, line: x.line, more: false }] : []), ...further(x)]);
/** The further lines of the later stretches, and what can be touched there, come in parts, in the visitor's own language: each when the film is near it. What could not be fetched is asked for again the next time. */
const asked = new Set<number>();
export function hear(s: number, heard: () => void): void {
  words.forEach((part, n) => {
    if (asked.has(n) || part.to < s - 60 || part.from > s + 150) return;
    asked.add(n);
    part[language]().then(({ words: here }) => {
      for (const x of scenes) { const more = here[x.id]; if (!more) continue; Object.assign(x, more); spoken.push(...further(more)); }
      heard();
    }, () => { asked.delete(n); window.setTimeout(heard, 4000); });
  });
}
