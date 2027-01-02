import { describe, expect, it } from 'vitest';
import { Reel } from '../src/film/reel.ts';
import { LENGTH } from '../src/film/length.ts';
import { at, MOODS, VOICES } from '../src/film/voices.ts';
import { backAt, HARIDWAR, HASTINAPURA, PLACES, RUNS, timeAt } from '../src/film/times.ts';

describe('the film', () => {
  const roll = (r: Reel, seconds: number) => { for (let n = 0; n < seconds * 60; n++) r.tick(1 / 60); };
  it('one pull is enough for the whole film', () => {
    const r = new Reel(0, 72);
    r.hold(); r.push(1); r.release(3, true);
    roll(r, 80);
    expect(r.s).toBe(72);
    expect(r.moving).toBe(false);
  });
  it('after a pull back she waits', () => {
    const r = new Reel(30, 72);
    r.hold(); r.push(-3); r.release(-4, false);
    roll(r, 20);
    expect(r.s).toBeGreaterThan(22); expect(r.s).toBeLessThan(27);
    expect(r.moving).toBe(false);
  });
  it('a finger stops it', () => { const r = new Reel(10, 72); r.carry(); roll(r, 2); r.hold(); const { s } = r; roll(r, 2); expect(r.s).toBe(s); });
  it('in his hair a pull turns her round more than it brings her on', () => {
    const [there, here] = [new Reel(30, 72), new Reel(45, 72)];
    there.push(2); here.push(2);
    expect(there.s - 30).toBeCloseTo(2); expect(there.spin).toBe(0);
    expect(here.s - 45).toBeLessThan(1); expect(here.spin).toBeCloseTo(2);
  });
  it('the wheel glides, and never leaves the film', () => {
    const r = new Reel(1, 72);
    r.glide(-9); roll(r, 3); expect(r.s).toBe(0); expect(r.moving).toBe(false);
    r.glide(2); r.tick(0.1); expect(r.s).toBeGreaterThan(0); expect(r.s).toBeLessThan(2); roll(r, 5); expect(r.s).toBeGreaterThan(5);
  });
  it('looking aside does not stop her, and the eye comes back by itself', () => {
    const r = new Reel(15, 72);
    r.carry(); r.looking = true; r.turn(0.8); roll(r, 1);
    expect(r.look).toBeCloseTo(0.8); expect(r.s).toBeGreaterThan(15.2);
    r.rest(); r.looking = false; roll(r, 9); expect(r.look).toBe(0); expect(r.moving).toBe(false);
  });
  it('a place has several times; before the first story and after the last it is today', () => {
    expect([152, 164, 176, 190, 203].map(timeAt)).toEqual([2, 0, 1, 2, 2]);
    expect([233, 250, 321, 333].map(timeAt)).toEqual([2, 0, 1, 2]);
    expect([342, 360, 384].map(timeAt)).toEqual([1, 0, 1]);
    expect([400, 415, 440, 460, 480, 500].map(timeAt)).toEqual([2, 0, 0, 1, 2, 2]);
    expect([515, 560, 625, 690, 715, 740].map(timeAt)).toEqual([3, 0, 1, 2, 3, 3]);
    expect([750, 790, 870, 920, 960, 985].map(timeAt)).toEqual([3, 0, 1, 2, 3, 3]);
    expect([1035, 1060, 1105, 1125, 1180].map(timeAt)).toEqual([2, 0, 1, 2, 2]);
    expect([1188, 1200, 1230, 1250, 1280, 1300, 1355].map(timeAt)).toEqual([2, 0, 0, 1, 1, 2, 2]);
    expect([1369, 1394, 1464, 1524, 1594, 1614].map(timeAt)).toEqual([3, 0, 1, 2, 3, 3]);
    expect([1624, 1664, 1724, 1764].map(timeAt)).toEqual([2, 0, 1, 2]);
    expect([1770, 1800, 1850, 1900].map(timeAt)).toEqual([2, 0, 1, 2]);
    expect([1909, 1952, 1992, 2032].map(timeAt)).toEqual([1, 0, 1, 1]);
    expect([2047, 2072, 2152, 2252, 2332].map(timeAt)).toEqual([3, 0, 1, 2, 3]);
    expect([2351, 2376, 2446, 2501, 2526, 2596].map(timeAt)).toEqual([3, 0, 1, 2, 3, 3]);
    expect(timeAt(100)).toBe(-1); expect(timeAt(215)).toBe(-1);
    for (const place of PLACES) place.ages.forEach((x, i) => {
      expect(timeAt(x.start)).toBe(i); expect(x.start).toBeLessThan(x.to);
      // While time runs two pictures are kept at once, so the film may not be melting there by itself.
      for (const r of RUNS) expect(x.start > r.from && x.start < r.to - 1.6).toBe(false);
    });
  });
  it('a chosen story is told to its end, and then it is today again', () => {
    expect(backAt(162, HARIDWAR, 0)).toBe('stay'); expect(backAt(169.1, HARIDWAR, 0)).toBe('back');
    expect(backAt(140, HARIDWAR, 0)).toBe('over'); expect(backAt(181.5, HARIDWAR, 1)).toBe('over');
    expect(backAt(300, HASTINAPURA, 0)).toBe('stay'); expect(backAt(314.1, HASTINAPURA, 0)).toBe('back');
  });
  it('as still pictures nobody is carried', () => { const r = new Reel(5, 72, true); r.release(5, true); r.carry(); r.glide(3); roll(r, 3); expect(r.s).toBe(5); });
});

describe('the sound', () => {
  const every = Array.from({ length: LENGTH }, (_, s) => s);
  it('every voice is written in the order of the film', () => { for (const [name, c] of Object.entries(VOICES)) c.forEach(([s], i) => { if (i) expect(s, `${name} after ${c[i - 1]![0]}`).toBeGreaterThanOrEqual(c[i - 1]![0]); }); });
  it('no voice goes on through place after place: each rests within a minute', () => {
    for (const [name, curve] of Object.entries(VOICES)) {
      let heard = 0;
      for (const s of every) { heard = at(curve, s) > 0.02 ? heard + 1 : 0; expect(heard, `${name} at ${s}`).toBeLessThan(60); }
    }
  });
  it('no two parts of the film that follow each other have the same music', () => {
    const [a, b] = [MOODS.slice(0, -1), MOODS.slice(1)];
    a.forEach((x, i) => { expect([x.tone, x.key, x.notes, x.loud], `up to ${x.to}`).not.toEqual([b[i]!.tone, b[i]!.key, b[i]!.notes, b[i]!.loud]); expect(x.to).toBeLessThan(b[i]!.to); });
  });
  it('it is never silent', () => { for (const s of every) expect(Object.values(VOICES).reduce((sum, c) => sum + at(c, s), 0) + MOODS.find((x) => s < x.to)!.loud * 0.3, `at ${s}`).toBeGreaterThan(0.08); });
});
