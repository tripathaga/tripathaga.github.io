import type { Page } from '@playwright/test';
import { LENGTH } from '../../src/film/length.ts';

/** Opens the film. */
export async function film(page: Page, address = '/'): Promise<void> {
  await page.goto(address);
  await page.waitForSelector('#bell:not([hidden])', { state: 'attached', timeout: 60_000 });
}
/** Where the film is, in seconds, read from the light on her line. */
export const second = async (page: Page): Promise<number> =>
  Math.round((Number(/translate\(10 ([\d.]+)\)/.exec((await page.locator('#whole .me').getAttribute('transform')) ?? '')?.[1]) / 400) * LENGTH * 10) / 10;
