import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { expect, test } from '@playwright/test';
import { film } from './open.ts';

/** What travels to the phone: GitHub Pages compresses text, and leaves fonts and pictures as they are. */
const travels = (path: string): number => {
  const file = readFileSync(join('dist', path));
  return /\.(html|js|css|json|svg|txt)$/.test(path) ? gzipSync(file).length : file.length;
};
const KB = 1000;

for (const address of ['/', '/bn/']) test(`stays within its sizes: ${address}`, async ({ page }) => {
  const asked = new Set<string>();
  page.on('request', (r) => asked.add(new URL(r.url()).pathname));
  await film(page, address);
  // Painted, and with the file of the later stretches, which comes after the beginning.
  await page.waitForSelector('body[data-ready]', { state: 'attached', timeout: 60_000 });
  const all = [...asked].map((p) => (p.endsWith('/') ? `${p}index.html` : p));
  const sum = (list: string[]) => list.reduce((a, p) => a + travels(p), 0);
  // The first screen stands in the page: it needs only the page, its style and the letters of its few words.
  const letters = !address.includes('bn') ? /wordmark-deva|tiro-devanagari-sanskrit-latin/ : /wordmark-beng/;
  const first = sum(all.filter((p) => /\.(html|css)$/.test(p) || letters.test(p)));
  const later = all.filter((p) => /\/later-/.test(p));
  expect(later).toHaveLength(1);
  const code = sum(all.filter((p) => p.endsWith('.js') && !later.includes(p)));
  console.log(address, { first, code, later: sum(later), all: sum(all) });
  expect(first).toBeLessThan(60 * KB);
  expect(code).toBeLessThan(120 * KB);
  expect(sum(all)).toBeLessThan(600 * KB);
});
