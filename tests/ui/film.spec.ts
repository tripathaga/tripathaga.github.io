import { expect, test, type Page } from '@playwright/test';
import { LENGTH } from '../../src/film/length.ts';
import { film, second } from './open.ts';

/** Pulls with one finger, down by `much` of the screen. */
async function pull(page: Page, much: number, from = much > 0 ? 0.25 : 0.75): Promise<void> {
  const { width, height } = page.viewportSize()!;
  await page.mouse.move(width / 3, height * from);
  await page.mouse.down();
  for (let i = 1; i <= 6; i++) await page.mouse.move(width / 3, height * (from + (much * i) / 6));
  await page.mouse.up();
}
const reading = (page: Page) => page.locator('#paper');

test('a pull, and she carries the visitor on; a touch stops her; a pull back goes back', async ({ page }) => {
  await film(page);
  await expect(page.locator('#title')).toContainText('She who goes by three paths.');
  await pull(page, 0.4);
  await page.waitForTimeout(400);
  const pulled = await second(page);
  expect(pulled).toBeGreaterThan(1.5);
  await expect.poll(() => second(page), { timeout: 30_000 }).toBeGreaterThan(pulled + 2);
  await expect(page.locator('#title')).toBeHidden();
  await page.mouse.click(14, 250);
  await page.waitForTimeout(400);
  const stopped = await second(page);
  await page.waitForTimeout(1000);
  expect(await second(page)).toBe(stopped);
  // The quiet things are there now.
  await expect(page.locator('#here')).toHaveCSS('opacity', '1');
  await pull(page, -0.3);
  await expect.poll(() => second(page), { timeout: 15_000 }).toBeLessThan(stopped - 1);
  // A touch sets a resting film going again. Drawn in software the page may still be gliding when it comes: then it only stops, so touch again.
  await expect(async () => {
    await page.mouse.click(14, 250);
    const from = await second(page);
    await page.waitForTimeout(1500);
    expect(await second(page)).toBeGreaterThan(from);
  }).toPass({ timeout: 30_000 });
});

test('three depths, and "Back to her" returns to the same moment', async ({ page }) => {
  await film(page, '/#bhagiratha-asks');
  await expect(page.locator('#said')).toHaveText('Only Ganga can set them free. He asks for her.');
  const before = await second(page);
  await page.locator('#here').click();
  await expect(reading(page)).toContainText('Gokarna');
  await expect(reading(page)).not.toContainText('42.12');
  await reading(page).getByRole('button', { name: 'Read the verse' }).click();
  await expect(reading(page)).toContainText('Bala Kanda 42.12');
  await expect(reading(page)).toContainText('What is ours');
  await expect(reading(page).locator('.sanskrit').first()).toContainText('ऊर्ध्वबाहुः');
  await reading(page).getByRole('button', { name: 'Back to her' }).click();
  await expect(reading(page)).toBeHidden();
  expect(await second(page)).toBe(before);
  await expect(page.locator('#here')).toBeFocused();
});

test('everything works by keyboard', async ({ page }) => {
  await film(page);
  await page.locator('#view').focus();
  await page.keyboard.down('ArrowDown');
  await expect.poll(() => second(page), { timeout: 30_000 }).toBeGreaterThan(2);
  await page.keyboard.up('ArrowDown');
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => second(page)).toBe(9.5);
  await page.keyboard.press('Enter');
  await expect(reading(page)).toContainText('Vamana');
  await page.keyboard.press('Escape');
  await expect(reading(page)).toBeHidden();
  await expect(page.locator('#view')).toBeFocused();
  await page.locator('#whole').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#menu .moments li')).toHaveCount(145);
  await page.getByRole('button', { name: 'Gomukh' }).click();
  await expect.poll(() => second(page)).toBeCloseTo(57.3, 0);
});

for (const address of ['/', '/bn/']) test(`fits the screen, with room for a thumb: ${address}`, async ({ page }) => {
  await film(page, `${address}#salt-in-the-wind`);
  const small = (within: string) => page.evaluate((where) => [...document.querySelectorAll<HTMLElement>(`${where} button, ${where} a[id], ${where} .moments a`)].filter((e) => e.checkVisibility()).map((e) => [e.id || e.textContent, e.getBoundingClientRect()] as const).filter(([, r]) => r.width < 44 || r.height < 44).map(([id, r]) => `${id} ${r.width}x${r.height}`), within);
  const wide = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('#paper, #menu')].every((e) => e.scrollWidth <= e.clientWidth));
  await page.locator('#view').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#end')).toBeVisible();
  // The last words stand in the middle, the moons are gone, and her line is there.
  await expect(page.locator('#times')).toBeHidden();
  await expect(page.locator('#whole')).toHaveCSS('opacity', '1');
  const [w, a, b] = [page.viewportSize()!, await page.locator('#end p').first().boundingBox(), await page.locator('#pick').boundingBox()];
  expect(Math.abs((a!.y + b!.y + b!.height) / 2 - w.height / 2)).toBeLessThan(w.height * 0.06);
  expect(await small('main')).toEqual([]);
  await page.locator('#pick').click();
  await expect(page.locator('#menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.locator('#again').click();
  await expect.poll(() => second(page)).toBe(0);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => second(page)).toBe(9.5);
  await page.locator('#here').click();
  expect(await small('#paper')).toEqual([]);
  expect(await wide()).toBe(true);
  // The longest words of all.
  await page.locator('#paper .do').click();
  expect(await wide()).toBe(true);
  await page.keyboard.press('Escape');
  await page.locator('#whole').click();
  expect(await small('#menu')).toEqual([]);
  expect(await wide()).toBe(true);
});

for (const address of ['/', '/bn/']) test(`no words lie over others, at the beginning and at the end: ${address}`, async ({ page }) => {
  // It stops at every moment of the film, and a wide picture takes long where it is drawn in software.
  test.setTimeout(360_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  /** Pairs of texts that are seen and cover each other. */
  const over = () => page.evaluate(() => {
    const seen = ['.mark', '.line', '#go-on', '#calm', '#said', '#tip', '#hint', '#answer', '#here', '#bell', '#steps', '#language', '#times', '#end p', '#again', '#pick'].flatMap((q) => [...document.querySelectorAll<HTMLElement>(q)].filter((e) => {
      if (!e.textContent.trim() || !e.checkVisibility({ visibilityProperty: true })) return false;
      for (let x: HTMLElement | null = e; x; x = x.parentElement) if (Number(getComputedStyle(x).opacity) < 0.2) return false;
      return true;
    }).map((e) => { if (q === '#go-on') return [q, e.getBoundingClientRect()] as const; const r = document.createRange(); r.selectNodeContents(e); return [q, r.getBoundingClientRect()] as const; }));
    return seen.flatMap(([a, r], i) => seen.slice(i + 1).filter(([, t]) => r.left < t.right - 1 && t.left < r.right - 1 && r.top < t.bottom - 1 && t.top < r.bottom - 1).map(([b]) => `${a} and ${b}`));
  });
  // Somebody who comes back, to the longest of all names.
  await film(page, address);
  await page.evaluate(() => { localStorage.setItem('tripathaga-place', 'the-tree-goes 5'); });
  await page.goto('about:blank');
  await film(page, address);
  await expect(page.locator('#go-on')).toBeVisible();
  const on = (await page.locator('#go-on').boundingBox())!;
  expect(on.height).toBeGreaterThanOrEqual(44); expect(on.y + on.height).toBeLessThan(page.viewportSize()!.height);
  await expect(page.locator('#hint')).toBeVisible();
  await expect(page.locator('#calm')).toBeVisible();
  await page.waitForTimeout(1300);
  expect(await over()).toEqual([]);
  // A browser's own bars take a good part of the screen (seen on the owner's phone, 2027-01-02).
  const { width, height } = page.viewportSize()!;
  for (const less of [60, 140, 240]) if (height - less > 280) { await page.setViewportSize({ width, height: height - less }); await page.waitForTimeout(200); expect(await over(), `${less} px shorter`).toEqual([]); }
  await page.setViewportSize({ width, height });
  await page.goto('about:blank');
  await film(page, `${address}#sita-asks`);
  await pull(page, 0.1);
  // The pointer moves all the time, so that the quiet things are there too.
  for (const until of [367, 372.5, 375.9]) {
    await expect.poll(async () => { await page.mouse.move(100 + Math.random() * 40, 200); return second(page); }, { timeout: 40_000, intervals: [100] }).toBeGreaterThan(until);
    await page.waitForTimeout(300);
    expect(await over(), `after ${until}`).toEqual([]);
  }
  await page.locator('#view').focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => second(page), { timeout: 20_000 }).toBe(384);
  for (let i = 0; i < 120; i++) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(500); expect(await over(), `moment ${i} after the crossing`).toEqual([]); }
  await expect(page.locator('#end')).toBeVisible();
  await page.waitForTimeout(600);
  expect(await over(), 'at the end').toEqual([]);
});

test('a tap on her line opens the whole way where the visitor is, and the film does not jump for it', async ({ page }) => {
  // A wide picture takes long where the film is drawn in software.
  test.slow();
  await film(page, '/#madhais-ghat');
  await page.waitForSelector('body[data-ready]', { state: 'attached', timeout: 60_000 });
  const at = await second(page), line = (await page.locator('#whole').boundingBox())!, x = line.x + line.width / 2;
  // A finger that taps near the top of the line trembles a little.
  await page.mouse.move(x, line.y + 30);
  await page.mouse.down();
  await page.mouse.move(x, line.y + 34);
  await page.mouse.up();
  const mine = page.locator('#menu .me');
  await expect(mine).toContainText('You are here');
  await expect(mine).toBeInViewport({ ratio: 1 });
  await expect(page.locator('#menu .round')).toBeInViewport({ ratio: 1 });
  await page.keyboard.press('Escape');
  expect(await second(page)).toBe(at);
  // A finger along it moves the film to where the finger is.
  await page.mouse.move(x, line.y + 30);
  await page.mouse.down();
  await page.mouse.move(x, line.y + line.height / 2, { steps: 4 });
  await page.mouse.up();
  const half = LENGTH / 2;
  await expect.poll(async () => Math.abs((await second(page)) - half)).toBeLessThan(40);
  await expect(page.locator('#menu')).toBeHidden();
});

/** What belongs to the film whatever the screen: once, on the phone. */
test.describe('once', () => {
  test.skip(({ viewport }) => viewport!.width !== 360);

  test('waits for the later stretches when the network is slow, and then goes on', async ({ page }) => {
    let arrive = (): void => {};
    const held = new Promise<void>((done) => { arrive = done; });
    await page.route(/\/later-.*\.js$/, async (r) => { await held; await r.continue(); });
    await film(page, '/#down-the-plain');
    await pull(page, 0.1);
    await expect.poll(() => second(page), { timeout: 40_000 }).toBeGreaterThan(238);
    await page.waitForTimeout(1500);
    expect(await second(page)).toBeLessThan(238.7);
    arrive();
    await expect.poll(() => second(page), { timeout: 40_000 }).toBeGreaterThan(240.5);
  });
  test('fetches the later stretches again when they failed, and opens where it was asked', async ({ page }) => {
    let times = 0;
    await page.route(/\/later-.*\.js$/, (r) => (times++ ? r.continue() : r.abort()));
    await film(page, '/#kashi');
    await expect.poll(() => second(page), { timeout: 50_000 }).toBeGreaterThan(507);
  });

  for (const address of ['/', '/bn/']) test(`asks nothing, keeps nothing but the place, and speaks only to this site: ${address}`, async ({ page, context }) => {
    const elsewhere: string[] = [], refused: string[] = [];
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
    await film(page, address);
    const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
    expect(csp).toContain("default-src 'none'");
    expect(csp).not.toMatch(/unsafe|data:|https?:|\*/);
    expect(await page.locator('script:not([src]), style, [style*="url"]').count()).toBe(0);
    await page.locator('#bell').click();
    await page.locator('#whole').click();
    await page.locator('#menu .moments button').nth(5).click();
    await expect.poll(() => second(page)).toBeGreaterThan(55);
    await page.locator('#here').click();
    await page.locator('#paper .do').click();
    for (const link of await page.locator('#paper a, #menu a[target]').all()) {
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(link).toHaveAttribute('href', /^https:\/\//);
    }
    await page.keyboard.press('Escape');
    expect(elsewhere).toEqual([]);
    expect(refused).toEqual([]);
    expect(await page.evaluate(() => (window as unknown as { asked: string[] }).asked)).toEqual([]);
    expect(await context.cookies()).toEqual([]);
    // Only the place where the visitor stopped may be kept, and only on this device.
    expect((await page.evaluate(() => Object.keys(localStorage))).filter((k) => k !== 'tripathaga-place')).toEqual([]);
    expect(await page.evaluate(async () => [sessionStorage.length, (await indexedDB.databases()).length, (await caches.keys()).length, (await navigator.serviceWorker.getRegistrations()).length])).toEqual([0, 0, 0, 0]);
    // The moment is in the address only after the visitor sends it to someone.
    expect(new URL(page.url()).hash).toBe('');
    await page.evaluate(() => { Object.defineProperty(Navigator.prototype, 'share', { value: () => Promise.resolve() }); });
    await page.locator('#whole').click();
    await page.locator('#menu .do').click();
    expect(new URL(page.url()).hash).toBe('#out-through-gomukh');
  });

  test('whoever comes back can go on from where they stopped, or forget it', async ({ page }) => {
    const on = page.locator('#go-on'), place = () => page.evaluate(() => localStorage.getItem('tripathaga-place'));
    await film(page);
    await expect(on).toBeHidden();
    await film(page, '/#kashi');
    await page.reload();
    await page.waitForSelector('body[data-ready]', { state: 'attached', timeout: 60_000 });
    await pull(page, 0.1);
    await expect.poll(place, { timeout: 30_000 }).toMatch(/^kashi \d/);
    await page.goto('about:blank');
    await film(page);
    await expect(on).toHaveText('Go on from “Kashi”');
    // Nothing goes there by itself.
    expect(await second(page)).toBe(0);
    await on.focus();
    await page.keyboard.press('Enter');
    await expect.poll(() => second(page), { timeout: 60_000 }).toBeGreaterThan(510);
    // An address that names a moment comes first, and a place that is no longer there is not offered.
    await page.goto('about:blank');
    await film(page, '/#devprayag');
    await expect(on).toBeHidden();
    await page.locator('#whole').click();
    await page.getByRole('button', { name: 'Forget where I stopped' }).click();
    await expect(page.getByRole('button', { name: 'Forget where I stopped' })).toBeHidden();
    expect(await place()).toBeNull();
    await page.evaluate(() => { localStorage.setItem('tripathaga-place', 'no-such-moment 4'); });
    await page.goto('about:blank');
    await film(page);
    await expect(on).toBeHidden();
  });
  test('with storage refused the film works as before', async ({ page }) => {
    await page.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get: () => { throw new DOMException('no', 'SecurityError'); } }); });
    await film(page, '/#devprayag');
    await expect(page.locator('#go-on')).toBeHidden();
    const from = await second(page);
    await pull(page, 0.1);
    await expect.poll(() => second(page), { timeout: 30_000 }).toBeGreaterThan(from + 2);
  });

  test('silent until the bell is tapped, and the same bell silences it', async ({ page }) => {
    const asked: string[] = [];
    page.on('request', (r) => { if (['media', 'fetch', 'xhr'].includes(r.resourceType()) || /\.(mp3|ogg|m4a|wav|opus|webm)/.test(r.url())) asked.push(r.url()); });
    await page.addInitScript(() => {
      const made: AudioContext[] = [];
      Object.assign(window, { made });
      window.AudioContext = class extends AudioContext { constructor() { super(); made.push(this); } };
    });
    const states = () => page.evaluate(() => (window as unknown as { made: AudioContext[] }).made.map((c) => c.state));
    await film(page, '/#she-follows');
    const bell = page.locator('#bell');
    expect(await states()).toEqual([]);
    await bell.click();
    await expect(bell).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(states).toEqual(['running']);
    await page.waitForTimeout(1500);
    // Every sound here is made on the phone. A recording comes only when its scene is near.
    expect(asked).toEqual([]);
    await bell.click();
    await expect.poll(states).toEqual(['suspended']);
  });

  test('without WebGL the list of her moments is the site', async ({ page }) => {
    await page.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, kind: string) { return kind === '2d' ? get.call(this, kind) : null; } as typeof get;
    });
    await page.goto('/');
    await expect(page.locator('#menu .moments li')).toHaveCount(145);
    await page.locator('#menu .moments button').nth(4).click();
    await expect(reading(page)).toContainText('as vast as the Himalaya');
  });

  /** How much of the picture changes from one look to the next, from 0 to 1. */
  const changes = async (page: Page, apart: number): Promise<number> => {
    const look = async () => (await page.locator('#view').screenshot({ type: 'png' })).toString('base64');
    const [a, , b] = [await look(), await page.waitForTimeout(apart), await look()];
    return page.evaluate(async (two) => {
      const [x, y] = await Promise.all(two.map(async (one) => {
        const bytes = Uint8Array.from(atob(one), (c) => c.charCodeAt(0)), picture = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
        const g = new OffscreenCanvas(60, 130).getContext('2d')!;
        g.drawImage(picture, 0, 0, 60, 130);
        return g.getImageData(0, 0, 60, 130).data;
      }));
      let n = 0;
      for (let k = 0; k < x!.length; k += 4) if (Math.abs(x![k]! - y![k]!) + Math.abs(x![k + 1]! - y![k + 1]!) > 16) n++;
      return n / (x!.length / 4);
    }, [a, b]);
  };
  for (const reducedMotion of ['no-preference', 'reduce'] as const) for (const [part, moments] of Object.entries({
    'to Haridwar': ['past-dhruva-and-the-moon', 'in-shivas-hair', 'she-follows', 'jahnu-drinks', 'devprayag', 'this-evening'],
    'down the plain': ['down-the-plain', 'the-seven', 'given-back', 'balaramas-plough', 'the-river-takes-the-city', 'sita-asks', 'shringverpur-today'],
    'at Prayag': ['prayag', 'the-sound-of-two-waters', 'home-through-the-sky', 'harsha-gives', 'city-of-tents', 'where-three-meet'],
    'at Kashi': ['kashi', 'harishchandra', 'kabir-on-the-steps', 'ganga-lahari', 'fires-of-manikarnika', 'night-of-lamps'],
    'at Patna': ['towards-patna', 'gotamas-ferry', 'the-tree-goes', 'opium-boats', 'chhath'],
    'where she parts': ['jahnus-rock', 'bol-bam', 'she-parts', 'padma-the-sage', 'the-stream-turns', 'farakka', 'into-bengal'],
    'in Rani Rashmoni’s story': ['dakshineswar', 'rashmonis-chain', 'the-dream-on-the-boat', 'who-will-serve-her'],
    'in Ramakrishna’s story': ['another-day-gone', 'rupee-and-earth', 'the-boatmans-back', 'no-deep-water'],
    'from Sarada Devi to today': ['lantern-on-the-steps', 'the-salt-doll', 'he-is-in-the-water', 'on-his-shoulder', 'the-first-of-january'],
    'in the stories of Durga': ['kash-and-clay', 'two-sisters', 'king-and-merchant', 'image-on-two-boats'],
    'at Durga Puja today': ['the-eyes-last', 'nine-plants', 'puja-nights', 'bhasan', 'next-year'],
    'in the stories of Kali': ['fourteen-lamps', 'kali-steps-out', 'every-drop-a-demon', 'shiva-lies-down'],
    'of her first image and Ramprasad': ['the-first-image', 'songs-in-the-ledger', 'neck-deep-in-ganga', 'his-last-kali-puja'],
    'at Kali Puja today': ['boro-ma', 'kalighat', 'kali-of-the-burning-ground', 'the-new-moon'],
    'where she takes land and gives it': ['the-village-she-eats', 'sand-that-rises', 'padma-in-bangladesh', 'three-in-one-house', 'lakshmi-a-river'],
    'on the Padma': ['a-song-at-two', 'the-postmans-tune', 'the-silver-crowd', 'twenty-two-nights', 'up-to-the-gates'],
    'at Plassey': ['palashi-today', 'boats-against-the-stream', 'alone-in-the-tent', 'heavy-guns'],
    'after the battle': ['the-turban', 'they-stand-still', 'seven-hundred-chests', 'she-ate-the-grove'],
    'in the towns of the Europeans': ['four-nations', 'the-leap', 'the-elephant-of-agra', 'guru-ma-has-come', 'first-bengali-page', 'the-flags-are-gone'],
    'at the burning ground': ['a-quiet-ghat', 'drums-for-a-widow', 'he-begs-the-family'],
    'with Rammohun Roy': ['eight-hundred-thirty-nine', 'the-law-of-1829', 'she-lives'],
    'at the port': ['man-and-woman-with-bundles', 'five-years', 'a-number-of-tin', 'she-looks-back'],
    'over the sea and back': ['the-open-sea', 'cane', 'a-lake-over-the-sea', 'salt-in-the-wind'],
    'where Behula sets out': ['tribeni', 'the-iron-room', 'the-wedding-night', 'the-raft'],
    'where Behula meets Ganga': ['she-meets-ganga', 'neta-washes', 'she-dances', 'home-with-fourteen-ships'],
    'where Chaitanya is born': ['two-waters', 'advaita-calls', 'born-in-an-eclipse', 'the-boy-at-the-ghat'],
    'in the stories of Nabadwip': ['the-proud-scholar', 'the-verse-about-ganga', 'the-blow-at-the-ghat', 'madhais-ghat'],
    'where Chaitanya leaves': ['he-leaves-at-night', 'the-barber-weeps', 'he-takes-her-for-the-yamuna', 'his-mother-comes'],
    'at Nabadwip today': ['a-handful-of-earth', 'two-birthplaces', 'gaur-purnima'],
  })) test(`it is a film: the picture moves while she carries, ${part} (${reducedMotion})`, async ({ page }) => {
    // Each moment may take its time where the film is drawn in software.
    test.setTimeout(30_000 * moments.length);
    await page.emulateMedia({ reducedMotion });
    for (const moment of moments) {
      await page.goto('about:blank');
      await film(page, `/#${moment}`);
      await page.waitForSelector('body[data-ready]', { state: 'attached', timeout: 60_000 });
      await pull(page, 0.1);
      const from = await second(page);
      await page.mouse.move(2, 2);
      expect(await changes(page, 900), moment).toBeGreaterThan(0.12);
      await expect.poll(() => second(page), { timeout: 30_000 }).toBeGreaterThan(from + 1);
    }
  });

  test('whoever asked for less movement is offered still pictures, and then nothing moves by itself', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => {
      const draw = WebGLRenderingContext.prototype.drawArrays;
      Object.assign(window, { drawn: 0 });
      WebGLRenderingContext.prototype.drawArrays = function (...a) { (window as unknown as { drawn: number }).drawn++; draw.apply(this, a); };
    });
    await film(page);
    await expect(page.locator('#calm')).toBeVisible();
    await page.getByRole('button', { name: 'Show still pictures instead' }).click();
    await pull(page, 0.3);
    await expect.poll(() => second(page)).toBe(9.5);
    await pull(page, 0.3);
    await expect.poll(() => second(page)).toBe(17);
    await pull(page, -0.3);
    await expect.poll(() => second(page)).toBe(9.5);
    await page.waitForTimeout(2500);
    const drawn = () => page.evaluate(() => (window as unknown as { drawn: number }).drawn);
    const now = await drawn();
    await page.waitForTimeout(1000);
    expect(await drawn()).toBe(now);
  });

  test('names and lines come by themselves while nobody touches anything', async ({ page }) => {
    await film(page, '/#the-canal');
    await pull(page, 0.1);
    const here = page.locator('#here');
    await expect(here).toHaveCSS('opacity', '0', { timeout: 15_000 });
    await expect(here).toHaveText('The evening lamps', { timeout: 30_000 });
    await expect(here).toHaveCSS('opacity', '1');
    await expect(page.locator('body')).not.toHaveClass(/awake/);
    await expect(page.locator('#whole')).toHaveCSS('opacity', '0.8');
    await expect(page.locator('#said')).toHaveText('Every evening they bring her light.', { timeout: 15_000 });
  });

  test('what is touched in the picture answers, and leads to what is told of it', async ({ page }) => {
    await film(page, '/#bhagiratha-asks');
    const answer = page.locator('#answer');
    await expect(answer).toBeHidden();
    await page.mouse.click(185, 545);
    await expect(answer).toContainText('Arms raised, among five fires');
    await expect(answer).toContainText('The text says');
    await answer.click();
    await expect(reading(page)).toContainText('Gokarna');
    await page.keyboard.press('Escape');
    // The same by keyboard.
    await page.goto('about:blank');
    await film(page, '/#in-shivas-hair');
    await page.locator('#view').focus();
    await page.keyboard.press('t');
    await expect(answer).toContainText('Ganga, caught');
    await page.keyboard.press('t');
    await expect(answer).toContainText('The young Moon');
  });

  test('a finger drawn sideways looks aside, and she goes on', async ({ page }) => {
    await film(page, '/#past-dhruva-and-the-moon');
    await page.mouse.click(40, 60);
    await page.mouse.move(300, 300);
    await page.mouse.down();
    for (let x = 290; x > 60; x -= 20) await page.mouse.move(x, 300);
    const held = await second(page);
    await expect.poll(() => second(page), { timeout: 30_000 }).toBeGreaterThan(held + 0.5);
    await page.mouse.up();
  });

  const ages = (page: Page) => ({ all: page.locator('#times div:not([hidden]) button'), now: page.locator('#times [aria-current]') });
  test('a yuga is chosen with one tap: time runs there, and the film goes on from the beginning of its story', async ({ page }) => {
    await film(page, '/#this-evening');
    const { all, now } = ages(page);
    await expect(all).toHaveText([/^Dvapara yuga\s*its last days$/, /^Kali yuga\s*1854$/, /^Kali yuga\s*today$/]);
    await expect(now).toContainText('today');
    await all.nth(0).click();
    await expect(page.locator('#said')).toHaveText('Back, to the last days of Dvapara, the third age.');
    await expect(now).toContainText('its last days');
    await expect.poll(() => second(page), { timeout: 30_000 }).toBeGreaterThan(159.3);
    expect(await second(page)).toBeLessThan(168);
  });

  test('when the chosen story is over, the film comes back to today by itself', async ({ page }) => {
    await film(page, '/#never-ask');
    const { all, now } = ages(page);
    await expect(now).toContainText('Dvapara yuga');
    await all.nth(0).click();
    await expect.poll(() => second(page), { timeout: 30_000 }).toBeGreaterThan(240.5);
    // To the end of the story, by the wheel.
    await page.mouse.move(150, 400);
    for (let i = 0; i < 80 && (await second(page)) < 312; i++) { await page.mouse.wheel(0, 900); await page.waitForTimeout(60); }
    await expect(now).toContainText('today', { timeout: 40_000 });
    await expect.poll(() => second(page), { timeout: 20_000 }).toBeGreaterThan(328.9);
  });

  test('the screen is kept awake while the film is open, and again after the visitor comes back', async ({ page }) => {
    await page.addInitScript(() => {
      const kept: { lets: () => void; on: boolean }[] = [];
      Object.assign(window, { kept });
      Object.defineProperty(navigator, 'wakeLock', { value: { request: () => {
        const lock = Object.assign(new EventTarget(), { release: () => { one.on = false; lock.dispatchEvent(new Event('release')); return Promise.resolve(); } }), one = { on: true, lets: () => { void lock.release(); } };
        kept.push(one);
        return Promise.resolve(lock);
      } } });
    });
    await film(page);
    const on = () => page.evaluate(() => (window as unknown as { kept: { on: boolean }[] }).kept.map((x) => x.on));
    await expect.poll(on).toEqual([true]);
    // What the browser does when the page is hidden.
    await page.evaluate(() => { (window as unknown as { kept: { lets: () => void }[] }).kept[0]!.lets(); });
    await page.mouse.click(150, 400);
    await expect.poll(on).toEqual([false, true]);
  });

  test('a phone that will not keep its screen on is told of', async ({ page }) => {
    await page.addInitScript(() => { Object.defineProperty(navigator, 'wakeLock', { value: { request: () => Promise.reject(new Error('NotAllowedError')) } }); });
    await film(page, '/#devprayag');
    await pull(page, 0.1);
    await expect(page.locator('#tip')).toContainText('battery saver');
    await expect(page.locator('#tip:not([hidden])', { hasText: 'battery saver' })).toHaveCount(0, { timeout: 20_000 });
  });

  test('between the places no time can be chosen', async ({ page }) => {
    await film(page, '/#devprayag');
    await expect(page.locator('#times')).toBeHidden();
  });

  test('the film comes back after the phone has taken its drawing away', async ({ page }) => {
    await film(page, '/#in-shivas-hair');
    await page.evaluate(async () => {
      const lose = document.querySelector<HTMLCanvasElement>('#view')!.getContext('webgl')!.getExtension('WEBGL_lose_context')!;
      lose.loseContext();
      await new Promise((r) => setTimeout(r, 200));
      lose.restoreContext();
    });
    await page.waitForTimeout(500);
    await page.mouse.click(14, 250);
    await expect.poll(() => second(page), { timeout: 30_000 }).toBeGreaterThan(46.5);
  });

  test('the Bengali film has no English left in it', async ({ page }) => {
    await film(page, '/bn/#vamanas-toe');
    const latin = () => page.evaluate(() => {
      const found: string[] = [];
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const text = walk.currentNode.textContent ?? '';
        if (/[A-Za-z]{2}/.test(text) && !walk.currentNode.parentElement?.closest('script, noscript, [lang="en"]')) found.push(text.trim());
      }
      return found;
    });
    await page.locator('#here').click();
    await expect(page.locator('#paper h2')).toHaveText('বামনের পায়ের আঙুল');
    expect(await latin()).toEqual([]);
    await page.locator('#paper .do').click();
    expect(await latin()).toEqual([]);
  });

  test('the address of the old site leads to the film', async ({ page }) => {
    for (const [old, now] of [['/river/#at=209.4', '/'], ['/bn/river/', '/bn/']] as const) {
      await page.goto(old);
      await page.waitForURL((u) => u.pathname === now);
      await page.waitForSelector('#bell:not([hidden])', { state: 'attached' });
    }
  });
});
