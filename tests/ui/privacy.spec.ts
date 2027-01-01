import { expect, test } from '@playwright/test';
import { begin } from './open.ts';

for (const address of ['/river/', '/bn/river/']) test(`asks nothing, stores nothing and speaks only to this site: ${address}`, async ({ page, context }) => {
  const elsewhere: string[] = [];
  const refused: string[] = [];
  page.on('request', (r) => { if (new URL(r.url()).origin !== 'http://localhost:4173') elsewhere.push(r.url()); });
  page.on('console', (m) => { if (/Content Security Policy|Refused/.test(m.text())) refused.push(m.text()); });
  page.on('pageerror', (e) => refused.push(e.message));
  await page.addInitScript(() => {
    const asked: string[] = [];
    Object.assign(window, { asked });
    const watch = (on: object, name: string) => { Object.defineProperty(on, name, { value: () => { asked.push(name); return Promise.reject(new Error('no')); } }); };
    watch(Geolocation.prototype, 'getCurrentPosition');
    watch(Geolocation.prototype, 'watchPosition');
    if (navigator.mediaDevices) watch(MediaDevices.prototype, 'getUserMedia');
    watch(Permissions.prototype, 'query');
    watch(Navigator.prototype, 'sendBeacon');
    const listen = window.addEventListener.bind(window);
    window.addEventListener = ((type: string, ...rest: [EventListener]) => { if (/device(motion|orientation)/.test(type)) asked.push(type); listen(type, ...rest); }) as typeof window.addEventListener;
  });
  await begin(page, address);
  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  expect(csp).toContain("default-src 'none'");
  expect(csp).not.toMatch(/unsafe|data:|https?:|\*/);
  expect(await page.locator('script:not([src]), style, [style*="url"]').count()).toBe(0);

  // Use everything once.
  await page.locator('#sound').click();
  await page.locator('#here-name').click();
  await page.locator('#card .do.plain').first().click();
  await page.locator('#card .do').last().click();
  await page.keyboard.press('Escape');
  await page.locator('#menu-button').click();
  await page.locator('#menu .list button').nth(1).click();
  await page.waitForTimeout(1500);

  expect(elsewhere).toEqual([]);
  expect(refused).toEqual([]);
  expect(await page.evaluate(() => (window as unknown as { asked: string[] }).asked)).toEqual([]);
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(async () => [localStorage.length, sessionStorage.length, (await indexedDB.databases()).length, (await caches.keys()).length, (await navigator.serviceWorker.getRegistrations()).length])).toEqual([0, 0, 0, 0, 0]);
  // The place is in the address only after Share.
  expect(new URL(page.url()).hash).toBe('');
  await page.evaluate(() => { Object.defineProperty(Navigator.prototype, 'share', { value: () => Promise.resolve() }); });
  await page.locator('#menu-button').click();
  await page.locator('#menu .do').click();
  expect(new URL(page.url()).hash).toBe('#at=38.0');
});

test('links to sources open apart and do not say where the visitor came from', async ({ page }) => {
  await begin(page);
  await page.locator('#here-name').click();
  await page.locator('#card .do').last().click();
  const links = page.locator('#card a, #menu a[target]');
  expect(await links.count()).toBeGreaterThan(5);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(link).toHaveAttribute('href', /^https:\/\//);
  }
});
