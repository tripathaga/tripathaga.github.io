import { expect, type Page } from '@playwright/test';

/** Opens the journey and waits until the land is there. */
export async function begin(page: Page, address = '/'): Promise<void> {
  await page.goto(address);
  await page.waitForSelector('body:not(.opening)', { state: 'attached', timeout: 60_000 });
  await expect(page.locator('#opening')).toHaveCount(0);
}

export const place = async (page: Page): Promise<number> => Number(await page.locator('#way').getAttribute('aria-valuenow'));
