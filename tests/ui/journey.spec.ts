import { expect, test } from '@playwright/test';
import { begin, place } from './open.ts';

test('one finger down the screen goes down the river, and she carries on', async ({ page }) => {
  await begin(page, '/river/#at=60');
  const { width, height } = page.viewportSize()!;
  const from = await place(page);
  // Drawn in software, the page can be so slow that the finger seems to rest before it is lifted. Then push again.
  // Such a page also moves slowly, so give her time.
  await expect(async () => {
    await page.mouse.move(width / 2, height * 0.3);
    await page.mouse.down();
    for (let i = 1; i <= 5; i++) await page.mouse.move(width / 2, height * (0.3 + 0.08 * i));
    await page.mouse.up();
    await page.waitForTimeout(300);
    const pushed = await place(page);
    expect(pushed).toBeGreaterThan(from);
    await expect.poll(() => place(page), { timeout: 20_000 }).toBeGreaterThan(pushed);
  }).toPass({ timeout: 60_000 });
  // A touch stops her.
  await page.mouse.click(width / 2, height * 0.3);
  await page.waitForTimeout(300);
  const stopped = await place(page);
  await page.waitForTimeout(1200);
  expect(await place(page)).toBe(stopped);
});

test('three depths, and closing returns to the same place', async ({ page }) => {
  await begin(page, '/river/#at=38');
  await expect(page.locator('#card')).toBeHidden();
  await expect(page.locator('#here-line')).toHaveText('He went ahead, and she followed.');
  const before = await place(page);
  await page.locator('#here-name').click();
  const card = page.locator('#card');
  await expect(card).toContainText('Bhagiratha led the way');
  await expect(card).not.toContainText('9.9.11');
  const box = (await card.boundingBox())!;
  const { width, height } = page.viewportSize()!;
  expect(height > width ? box.height <= height / 2 + 1 : box.width <= width / 2 + 1).toBe(true);
  await card.getByRole('button', { name: 'Where this is told' }).click();
  await expect(card).toContainText('Bhagavatam 9.9.11');
  await expect(card).toContainText('What is ours');
  await expect(card.locator('.verse').first()).toContainText('रथेन');
  await page.keyboard.press('Escape');
  await expect(card).toBeHidden();
  expect(await place(page)).toBe(before);
  await expect(page.locator('#here-name')).toBeFocused();
});

test('the texts’ world has its border and its word, the measured land has none', async ({ page }) => {
  await begin(page, '/river/#at=38');
  await expect(page.locator('#world')).toHaveText('From the texts');
  await expect(page.locator('#border')).toHaveCSS('opacity', '1');
  await expect(page.locator('#scene svg')).toBeVisible();
  await page.locator('#menu-button').click();
  await page.locator('#menu .list button').last().click();
  await expect(page.locator('#here-title')).toHaveText('Haridwar');
  await expect(page.locator('#world')).toHaveText('The land as measured');
  await expect(page.locator('#border')).toHaveCSS('opacity', '0');
  await expect(page.locator('#scene')).toBeHidden();
});

test('everything works by keyboard', async ({ page }) => {
  await begin(page, '/river/#at=60');
  await page.locator('#view').focus();
  await page.keyboard.down('ArrowDown');
  await expect.poll(() => place(page), { timeout: 30_000 }).toBeGreaterThan(61);
  await page.keyboard.up('ArrowDown');
  await page.locator('#way').focus();
  await page.keyboard.press('End');
  await expect(page.locator('#here-title')).toHaveText('Haridwar');
  await page.locator('#view').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#card')).toContainText('1854');
  await page.keyboard.press('Escape');
  await expect(page.locator('#card')).toBeHidden();
  await expect(page.locator('#view')).toBeFocused();
});

for (const address of ['/river/', '/bn/river/']) test(`fits the screen, with room for a thumb: ${address}`, async ({ page }) => {
  await begin(page, `${address}#at=38`);
  const small = async (within: string) => page.evaluate((where) => [...document.querySelectorAll<HTMLElement>(`${where} button, ${where} a#language, ${where} #way`)].filter((e) => e.checkVisibility({ visibilityProperty: true })).map((e) => [e.id || e.textContent, e.getBoundingClientRect()] as const).filter(([id, r]) => id !== 'credit-button' && (r.width < 44 || r.height < 44)).map(([id, r]) => `${id} ${r.width}x${r.height}`), within);
  const wide = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('#card, #menu')].every((e) => e.scrollWidth <= e.clientWidth));
  expect(await small('main')).toEqual([]);
  await page.locator('#here-name').click();
  await expect(page.locator('#card')).toBeVisible();
  expect(await small('#card')).toEqual([]);
  expect(await wide()).toBe(true);
  await page.keyboard.press('Escape');
  await page.locator('#menu-button').click();
  expect(await small('#menu')).toEqual([]);
  expect(await wide()).toBe(true);
});
