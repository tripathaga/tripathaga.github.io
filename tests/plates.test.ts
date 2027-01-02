import { readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import { PLATES } from '../src/film/plates.ts';
import { NEEDS } from '../src/film/shots.ts';
import { MORE } from '../src/film/plates2.ts';
import { LATER } from '../src/film/plates3.ts';
import { PRAYAG } from '../src/film/plates4.ts';
import { KASHI } from '../src/film/plates5.ts';
import { STORIES } from '../src/film/plates6.ts';
import { PATNA } from '../src/film/plates7.ts';
import { PARTING } from '../src/film/plates8.ts';
import { DURGA } from '../src/film/plates9.ts';
import { SHYAMA } from '../src/film/plates10.ts';
import { NADIA } from '../src/film/plates11.ts';
import { RASHMONI } from '../src/film/plates12.ts';
import { PEOPLE } from '../src/film/plates13.ts';

const SETS = { MORE, LATER, PRAYAG, KASHI, STORIES, PATNA, PARTING, DURGA, SHYAMA, NADIA, RASHMONI, PEOPLE };

/** All sets become one list of drawings, and the later one wins without a word: a temple "shiva" once took the place of Shiva himself. */
it('no two drawings share a name', () => {
  const first = Object.keys(PLATES).filter((n) => !(n in MORE) && !(n in LATER));
  const names = [...first, ...Object.values(SETS).flatMap((set) => Object.keys(set))];
  expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([]);
});
it('every file of drawings is looked at', () => {
  expect(readdirSync('src/film').filter((f) => /^plates\d+\.ts$/.test(f))).toHaveLength(Object.keys(SETS).length);
});
it('every drawing is painted before it is seen', () => {
  const here = [...Object.keys(PLATES), ...Object.values(SETS).flatMap((set) => Object.keys(set))];
  // "seven" is an old sheet that no scene shows any more.
  expect(here.filter((n) => n !== 'seven' && !(NEEDS as readonly string[]).includes(n))).toEqual([]);
});
