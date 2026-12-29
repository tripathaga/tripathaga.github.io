import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { faults, skyOfDay } from '../src/records/check.ts';
import type { Medium, TheRecord } from '../src/records/types.ts';

const json = (file: string): unknown => JSON.parse(readFileSync(file, 'utf8'));
const media = json('records/media.json') as Record<string, Medium>;
const records = readdirSync('records').filter((f) => f !== 'media.json').map((f) => ({ f, r: json(`records/${f}`) as TheRecord }));

/** Rows of docs/SOURCES.md like: | `bhagavata-1940` | ... | Verified ... | */
const verified = new Set([...readFileSync('docs/SOURCES.md', 'utf8').matchAll(/^\| `([a-z0-9-]+)` \|.*\| \**Verified\b.*\|$/gm)].map((m) => m[1]!));

describe('records', () => {
  it.each(records)('$f is whole, in both languages, with Verified sources', ({ f, r }) => {
    expect(faults(r, verified, media)).toEqual([]);
    expect(f).toBe(`${r.id}.json`);
  });

  it('are met one after another, and the first and the last are places', () => {
    const kms = records.map(({ r }) => r.km).sort((a, b) => a - b);
    expect(new Set(kms).size).toBe(kms.length);
    for (const km of [kms[0], kms.at(-1)]) expect(records.find(({ r }) => r.km === km)!.r.kind).toBe('place');
  });

  it('place km agree with the river file', () => {
    const { km } = json('public/land/river/river.json') as { km: Record<string, number> };
    for (const id of ['devprayag', 'haridwar']) expect(Math.abs(records.find(({ r }) => r.id === id)!.r.km - km[id]!)).toBeLessThan(0.5);
  });

  it('pictures and sounds are Verified, credited, in both languages, on this site and within their sizes', () => {
    for (const [id, m] of Object.entries(media)) {
      expect(verified, id).toContain(id);
      for (const both of [m.label, m.note, m.credit]) { expect(both.en).toBeTruthy(); expect(both.bn).toMatch(/[ঀ-৿]/); }
      expect(existsSync(`public${m.file}`)).toBe(true);
      expect(statSync(`public${m.file}`).size).toBeLessThan(m.type === 'photo' ? 250_000 : 400_000);
    }
  });

  it('no em dash in what the visitor reads', () => { for (const { r } of records) expect(JSON.stringify(r)).not.toContain('—'); });
});

describe('the record check', () => {
  const good = records[0]!.r;
  const wrong = (change: Partial<TheRecord>) => faults({ ...good, ...change }, verified, media).join();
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
