import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Awake } from '../src/film/awake.ts';

describe('the screen stays on', () => {
  const MINUTE = 60_000, page = { hidden: false };
  let no = 0, on = 0, lose = (): void => undefined;
  const pass = (ms: number) => vi.advanceTimersByTimeAsync(ms);
  const request = () => {
    if (no > 0) { no--; return Promise.reject(new Error('NotAllowedError')); }
    const lock = Object.assign(new EventTarget(), { released: false, release: () => { if (!lock.released) { lock.released = true; on--; lock.dispatchEvent(new Event('release')); } return Promise.resolve(); } });
    on++; lose = () => { void lock.release(); };
    return Promise.resolve(lock);
  };
  beforeEach(() => { vi.useFakeTimers(); [no, on, page.hidden] = [0, 0, false]; vi.stubGlobal('document', page); vi.stubGlobal('navigator', { wakeLock: { request } }); });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it('as long as the film moves, also for longer than ten minutes', async () => {
    const awake = new Awake();
    for (let i = 0; i < 40 * 12; i++) { awake.here(); await pass(5000); expect(on).toBe(1); }
  });
  it('and lets go ten minutes after the last movement', async () => {
    new Awake().here(); await pass(9.9 * MINUTE); expect(on).toBe(1); await pass(0.2 * MINUTE); expect(on).toBe(0);
  });
  it('the phone refuses at first, or lets go: it asks again without a touch, before a screen goes dark', async () => {
    no = 2; const awake = new Awake(); awake.here(); await pass(100); expect(on).toBe(0); await pass(8000); expect(on).toBe(1);
    lose(); await pass(3100); expect(on).toBe(1);
  });
  it('not while the page is hidden, and again when it is seen', async () => {
    const awake = new Awake(); awake.here(); await pass(10); page.hidden = true; lose(); await pass(MINUTE); expect(on).toBe(0);
    page.hidden = false; awake.here(); await pass(10); expect(on).toBe(1);
  });
  it('a phone that goes on refusing, or cannot, is told of once', async () => {
    for (const there of [true, false]) {
      no = 999; if (!there) vi.stubGlobal('navigator', {});
      const told = vi.fn(), awake = new Awake(told); awake.here(); await pass(5 * MINUTE); expect(told).toHaveBeenCalledTimes(1);
    }
  });
});
