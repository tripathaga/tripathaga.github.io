import { expect, type Page } from '@playwright/test';

/** Opens the journey and waits until the land is there. */
export async function begin(page: Page, address = '/river/'): Promise<void> {
  await page.goto(address);
  await page.waitForSelector('body:not(.opening)', { state: 'attached', timeout: 60_000 });
  await expect(page.locator('#opening')).toHaveCount(0);
}

/** Opens the film. */
export async function film(page: Page, address = '/'): Promise<void> {
  await page.goto(address);
  await page.waitForSelector('#bell:not([hidden])', { state: 'attached', timeout: 60_000 });
}
/** Where the film is, in seconds, read from the light on her line. */
export const second = async (page: Page): Promise<number> =>
  Math.round((Number(/translate\(10 ([\d.]+)\)/.exec((await page.locator('#whole .me').getAttribute('transform')) ?? '')?.[1]) / 400) * 720) / 10;

export const place = async (page: Page): Promise<number> => Number(await page.locator('#way').getAttribute('aria-valuenow'));
