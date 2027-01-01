import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LENGTH } from '../src/film/length.ts';
import { PLACES } from '../src/film/times.ts';
import { faults, skyOfDay } from '../src/records/check.ts';
import type { Medium, SceneRecord } from '../src/records/types.ts';

const json = (file: string): unknown => JSON.parse(readFileSync(file, 'utf8'));
const media = json('records/media.json') as Record<string, Medium>;

const scenes = readdirSync('records/opening').map((f) => ({ f, r: json(`records/opening/${f}`) as SceneRecord })).sort((a, b) => a.r.at - b.r.at);

/** Rows of docs/SOURCES.md like: | `bhagavata-1940` | ... | Verified ... | */
const verified = new Set([...readFileSync('docs/SOURCES.md', 'utf8').matchAll(/^\| `([a-z0-9-]+)` \|.*\| \**Verified\b.*\|$/gm)].map((m) => m[1]!));

describe('records', () => {
  it.each(scenes)('$f is whole, in both languages, with Verified sources', ({ f, r }) => {
    expect(faults(r, verified, media)).toEqual([]);
    expect(f).toBe(`${r.id}.json`);
  });

  it('the moments of the film follow one another', () => {
    expect(scenes[0]!.r).toMatchObject({ at: 0, from: 0 });
    scenes.forEach(({ r }, i) => {
      const next = scenes[i + 1]?.r.from ?? LENGTH;
      expect(r.at).toBeGreaterThanOrEqual(r.from);
      expect(r.at).toBeLessThan(next);
      if (r.said) { expect(r.said[0]).toBeGreaterThanOrEqual(r.from); expect(r.said[1]).toBeGreaterThan(r.said[0] + 3); expect(r.said[1]).toBeLessThanOrEqual(next); }
    });
  });

  it('the lines over the picture come one at a time, each in its own moment, and never leave the visitor alone for long', () => {
    const all = scenes.flatMap(({ r }, i) => [...(r.said ? [r.said] : []), ...(r.lines ?? []).map((x) => x.said)].map((said) => ({ said, id: r.id, from: r.from, next: scenes[i + 1]?.r.from ?? LENGTH }))).sort((a, b) => a.said[0] - b.said[0]);
    let before = 3.4;
    for (const { said: [a, b], id, from, next } of all) {
      expect(a, id).toBeGreaterThanOrEqual(Math.max(from, before));
      expect(a - before, `${id}: silence before it`).toBeLessThan(13);
      expect(b - a, id).toBeGreaterThan(3);
      expect(b, id).toBeLessThanOrEqual(next);
      before = b;
    }
  });

  it('every time that can be chosen has its name in a record, and no other record has one', () => {
    expect(scenes.filter(({ r }) => r.age).map(({ r }) => r.id)).toEqual(PLACES.flatMap((x) => x.ages.map((y) => y.id)));
  });

  it('pictures and sounds are Verified, credited, in both languages, on this site and within their sizes', () => {
    for (const [id, m] of Object.entries(media)) {
      expect(verified, id).toContain(id);
      for (const both of [m.label, m.note, m.credit]) { expect(both.en).toBeTruthy(); expect(both.bn).toMatch(/[ঀ-৿]/); }
      expect(existsSync(`public${m.file}`)).toBe(true);
      expect(statSync(`public${m.file}`).size).toBeLessThan(m.type === 'photo' ? 250_000 : 400_000);
    }
  });

  it('no em dash in what the visitor reads', () => { for (const { r } of scenes) expect(JSON.stringify(r)).not.toContain('—'); });
});

describe('the record check', () => {
  const good = scenes[0]!.r;
  const wrong = (change: Partial<SceneRecord>) => faults({ ...good, ...change }, verified, media).join();
  it('finds what is missing', () => {
    expect(wrong({ name: { en: 'Gomukh', bn: 'Gomukh' } })).toContain('no Bengali');
    expect(wrong({ withoutHer: '' })).toContain('withoutHer');
    expect(wrong({ claims: [{ ...good.claims[0]!, source: { ...good.claims[0]!.source, id: 'a-lead' } }] })).toContain('not Verified');
    expect(wrong({ time: { stretch: 'before-kali', after: '3102' } })).toContain('no years before Kali');
    expect(wrong({ time: { stretch: 'years', from: '1865', sure: 'day' } })).toContain('does not fit');
  });
  it('offers the sky of a day only when a document gives the day', () => {
    const claims = [{ ...good.claims[0]!, kind: 'history' as const }];
    expect(skyOfDay({ claims, time: { stretch: 'years', from: '1854-04-08', sure: 'day' } })).toBe(true);
    expect(skyOfDay({ claims, time: { stretch: 'years', from: '1854-04', sure: 'month' } })).toBe(false);
    expect(skyOfDay({ claims: [{ ...claims[0]!, kind: 'tradition' }], time: { stretch: 'years', from: '1854-04-08', sure: 'day' } })).toBe(false);
  });
});
