import { expect, test } from '@playwright/test';
import { begin, place } from './open.ts';

test('the Bengali page has no English left in it', async ({ page }) => {
  await begin(page, '/bn/river/#at=209.4');
  await page.locator('#here-name').click();
  await expect(page.locator('#card h2')).toHaveText('দেবপ্রয়াগ');
  const latin = () => page.evaluate(() => {
    const found: string[] = [];
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const text = walk.currentNode.textContent ?? '';
      if (/[A-Za-z]{2}/.test(text) && !walk.currentNode.parentElement?.closest('script, noscript, [lang="en"]')) found.push(text.trim());
    }
    return found;
  });
  // Names of data and the notice that its owners ask for word by word.
  const allowed = /Copernicus|OpenStreetMap|aporee/;
  expect((await latin()).filter((s) => !allowed.test(s))).toEqual([]);
  await page.locator('#card .do').last().click();
  expect((await latin()).filter((s) => !allowed.test(s))).toEqual([]);
});

test('the photo comes only on a tap, with place, date and maker', async ({ page }) => {
  const asked: string[] = [];
  page.on('request', (r) => asked.push(r.url()));
  await begin(page);
  await page.locator('#here-name').click();
  await expect(page.locator('#card .do').first()).toBeVisible();
  expect(asked.filter((u) => u.includes('/media/'))).toEqual([]);
  await page.getByRole('button', { name: /See the photograph/ }).click();
  await expect.poll(() => page.locator('#card img').evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(1000);
  await expect(page.locator('figcaption')).toContainText('Samuel Bourne');
  await expect(page.locator('figcaption')).toContainText('1865');
});

test('silent until tapped, and one button silences it', async ({ page }) => {
  const asked: string[] = [];
  page.on('request', (r) => asked.push(r.url()));
  await begin(page);
  const button = page.locator('#sound');
  await expect(button).toHaveText('Sound is off');
  expect(asked.filter((u) => u.endsWith('.mp3'))).toEqual([]);
  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await expect(button).toContainText('Rishikesh');
  await expect.poll(() => asked.some((u) => u.endsWith('.mp3'))).toBe(true);
  await page.locator('#here-name').click();
  await expect(page.locator('#card')).toBeVisible();
  await expect(button).toBeInViewport();
  await button.click();
  await expect(button).toHaveText('Sound is off');
});

test('without WebGL the list is the site', async ({ page }) => {
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
  await page.goto('/river/');
  await expect(page.locator('#menu .list button')).toHaveCount(5);
  await page.locator('#menu .list button').nth(1).click();
  await expect(page.locator('#card')).toContainText('Bhagiratha led the way');
});

test('when the land does not come, there is still something to read, and a way to try again', async ({ page }) => {
  await page.route('**/heights.bin', (r) => r.abort());
  await page.goto('/river/');
  await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
  await expect(page.locator('#menu .list button')).toHaveCount(5);
});

test('with reduced motion she does not carry the visitor', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await begin(page, '/river/#at=20');
  await page.mouse.move(150, 300);
  await page.mouse.down();
  for (let i = 1; i <= 8; i++) await page.mouse.move(150, 300 + 40 * i);
  await page.mouse.up();
  await page.waitForTimeout(400);
  const km = await place(page);
  expect(km).toBeGreaterThan(20);
  await page.waitForTimeout(1500);
  expect(await place(page)).toBe(km);
});

test('at rest it stops drawing after a while', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    const draw = WebGLRenderingContext.prototype.drawArrays;
    Object.assign(window, { drawn: 0 });
    WebGLRenderingContext.prototype.drawArrays = function (...a) { (window as unknown as { drawn: number }).drawn++; draw.apply(this, a); };
  });
  await begin(page);
  await page.waitForTimeout(3000);
  const count = () => page.evaluate(() => (window as unknown as { drawn: number }).drawn);
  const now = await count();
  await page.waitForTimeout(1500);
  expect(await count()).toBe(now);
});

test('the hidden page tells how smooth it is', async ({ page }) => {
  await begin(page, '/river/#smooth');
  await page.locator('#view').focus();
  await page.keyboard.down('ArrowDown');
  await expect(page.locator('#smooth')).toContainText('%', { timeout: 60_000 });
  await page.keyboard.up('ArrowDown');
});
