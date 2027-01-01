import type { Both, Kind, Medium, SceneRecord, Time } from './types.ts';

const KINDS: readonly Kind[] = ['shastra', 'tradition', 'history', 'computed'];
const BENGALI = /[ঀ-৿]/;

/** "See the sky of that day" may be offered only when a document gives the day. Nobody can switch it on by hand. */
export const skyOfDay = (r: Pick<SceneRecord, 'time' | 'claims'>): boolean =>
  r.time.stretch === 'years' && r.time.sure === 'day' && r.claims.some((c) => c.kind === 'history');

/** Everything wrong with a record, in words. `verified` are the ids that docs/SOURCES.md marks as Verified. */
export function faults(value: unknown, verified: ReadonlySet<string>, media: Readonly<Record<string, Medium>>): string[] {
  const found: string[] = [];
  const r = value as Partial<SceneRecord>;
  const both = (b: Both | undefined, what: string) => {
    if (!b?.en?.trim()) found.push(`${what}: no English`);
    if (!b?.bn?.trim() || !BENGALI.test(b.bn)) found.push(`${what}: no Bengali`);
  };
  if (!/^[a-z0-9-]+$/.test(r.id ?? '')) found.push('id: missing or not plain');
  if (r.kind !== 'place' && r.kind !== 'event') found.push('kind: must be place or event');
  if (!(r.at! >= 0)) found.push('at: says where in the film the visitor meets it');
  both(r.name, 'name');
  both(r.line, 'line');
  if (r.age) { both(r.age.name, 'age'); both(r.age.when, 'age when'); both(r.age.go, 'age go'); }
  for (const x of r.lines ?? []) both(x.line, 'lines');
  both(r.unknown, 'unknown');
  both(r.ours, 'ours');
  if (!r.withoutHer?.trim()) found.push('withoutHer: say in one sentence why it would not be the same without her');
  const story = r.story;
  if (!story?.en?.length || story.en.length !== story.bn?.length) found.push('story: English and Bengali must have the same paragraphs');
  else story.en.forEach((en, i) => { both({ en, bn: story.bn[i]! }, `story ${i + 1}`); });
  if (!r.place) found.push('place: missing');
  found.push(...timeFaults(r.time));
  if (!r.claims?.length) found.push('claims: none');
  for (const [i, c] of (r.claims ?? []).entries()) {
    const at = `claim ${i + 1}`;
    if (!KINDS.includes(c.kind)) found.push(`${at}: unknown kind`);
    both(c.says, at);
    if (!c.source) { found.push(`${at}: no source`); continue; }
    both(c.source.ref, `${at} source`);
    if (!/^https:\/\//.test(c.source.url)) found.push(`${at}: no address for its source`);
    if (!verified.has(c.source.id)) found.push(`${at}: source ${c.source.id} is not Verified in docs/SOURCES.md`);
    if (c.kind === 'shastra' && !/\d/.test(c.source.ref.en)) found.push(`${at}: no verse number`);
  }
  for (const x of r.things ?? []) {
    both(x.name, `thing ${x.id}`);
    both(x.says, `thing ${x.id} says`);
    if (x.kind ? !r.claims?.some((c) => c.kind === x.kind) : !/drew|drawing/.test(x.says?.en ?? '')) found.push(`thing ${x.id}: no claim of this record supports it, and it does not say that it is our drawing`);
  }
  for (const m of r.media ?? []) {
    if (!media[m]) found.push(`media: ${m} is not in media.json`);
    else if (!verified.has(m)) found.push(`media: ${m} is not Verified in docs/SOURCES.md`);
  }
  return found;
}

function timeFaults(time: Time | undefined): string[] {
  if (!time) return ['time: missing'];
  if (time.stretch === 'always') return [];
  if (time.stretch === 'before-kali') return Object.keys(time).some((k) => !['stretch', 'after', 'before'].includes(k)) || /\d{3}/.test(JSON.stringify(time)) ? ['time: no years before Kali'] : [];
  if (time.stretch !== 'years') return ['time: unknown stretch'];
  const form = { day: /^\d{4}-\d{2}-\d{2}$/, month: /^\d{4}-\d{2}$/, year: /^-?\d{1,4}$/, about: /^-?\d{1,4}$/ }[time.sure];
  return form?.test(time.from) ? [] : ['time: the date does not fit how sure it is'];
}
