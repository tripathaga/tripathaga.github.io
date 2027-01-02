import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { textsOf } from '../src/text/page.ts';
import { WORDS } from '../src/text/words-bn.ts';

/** Names of keys and errors, which nobody reads, and of those who recorded a sound, with their licence. */
const NOT_TEXT = /^(Arrow\w+|Home|End|PageDown|PageUp|Enter|Escape|AbortError|No shader|Arrow|L|M[-\d].*|No WebGL|\{\w+\}|Tiro.*|[\w.]+, CC.*)$/;
const files = [...['src/ui', 'src/film'].flatMap((d) => readdirSync(d).filter((f) => f.endsWith('.ts')).map((f) => `${d}/${f}`))];
const inCode = files.flatMap((f) => readFileSync(f, 'utf8').split('\n').filter((l) => !/^\s*(\/\/|\/?\*)/.test(l)).flatMap((l) => [...l.matchAll(/'((?:[A-Z]|\{[a-z]+\})[^']*)'/g)].map((m) => m[1]!))).filter((s) => !NOT_TEXT.test(s));
const texts = new Set([...textsOf(readFileSync('index.html', 'utf8')), ...inCode]);

it('every text has its Bengali', () => {
  expect(texts.size).toBeGreaterThan(50);
  expect([...texts].filter((s) => !(s in WORDS))).toEqual([]);
  for (const [en, bn] of Object.entries(WORDS)) expect(bn, en).toMatch(/[ঀ-৿]/);
});
it('no Bengali is left over', () => { expect(Object.keys(WORDS).filter((s) => !texts.has(s))).toEqual([]); });
it('places for numbers and names are kept', () => {
  for (const [en, bn] of Object.entries(WORDS)) expect((bn.match(/\{\w+\}/g) ?? []).sort()).toEqual((en.match(/\{\w+\}/g) ?? []).sort());
});
