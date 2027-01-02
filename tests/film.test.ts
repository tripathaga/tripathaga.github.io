import { describe, expect, it } from 'vitest';
import { Reel } from '../src/film/reel.ts';
import { LENGTH } from '../src/film/length.ts';
import { at, MOODS, VOICES } from '../src/film/voices.ts';
import { Pace } from '../src/film/pace.ts';
import { HUSH, KHOL, music, round, ROUNDS, SONGS, TAKES } from '../src/film/score.ts';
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
    expect([1368, 1390, 1440, 1453, 1462].map(timeAt)).toEqual([1, 0, 0, 1, 1]);
    expect([1468, 1493, 1563, 1623, 1693, 1713].map(timeAt)).toEqual([3, 0, 1, 2, 3, 3]);
    expect([1723, 1763, 1823, 1863].map(timeAt)).toEqual([2, 0, 1, 2]);
    expect([1869, 1899, 1949, 1999].map(timeAt)).toEqual([2, 0, 1, 2]);
    expect([2008, 2051, 2091, 2131].map(timeAt)).toEqual([1, 0, 1, 1]);
    expect([2145, 2160, 2190, 2208, 2225].map(timeAt)).toEqual([2, 0, 0, 1, 2]);
    expect([2234, 2259, 2339, 2439, 2519].map(timeAt)).toEqual([3, 0, 1, 2, 3]);
    expect([2535, 2550, 2590, 2610].map(timeAt)).toEqual([1, 0, 0, 1]);
    expect([2620, 2645, 2715, 2770, 2795, 2865].map(timeAt)).toEqual([3, 0, 1, 2, 3, 3]);
    expect([2872, 2890, 2930, 2955, 2975].map(timeAt)).toEqual([2, 0, 0, 1, 2]);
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

describe('how sharp it is drawn', () => {
  const run = (p: Pace, seconds: number, ms: number) => { for (let t = 0; t < seconds * 1000; t += ms) p.took(ms); };
  it('gives way when the phone is slow, and comes back when it is not', () => {
    const p = new Pace(2);
    run(p, 18, 50);
    expect(p.ratio).toBeLessThan(1); expect(p.rich).toBe(0.5);
    run(p, 60, 16.7);
    expect(p.ratio).toBe(2); expect(p.rich).toBe(1);
  });
  it('does not go up and down for ever on a phone that is fast only when it draws less', () => {
    const p = new Pace(2); let changes = 0, before = p.ratio, late = 0;
    for (let t = 0; t < 600_000;) { const ms = p.ratio > 1.5 || p.rich > 0.5 ? 42 : 16.7; p.took(ms); t += ms; if (p.ratio !== before) { changes++; if (t > 300_000) late++; before = p.ratio; } }
    expect(changes).toBeLessThan(24); expect(late).toBeLessThan(5);
  });
  it('never asks for more than the screen can show', () => { const p = new Pace(1); run(p, 30, 16.7); p.fit(2); expect(p.ratio).toBe(2); p.fit(1); expect(p.ratio).toBe(1); });
});
describe('the recordings', () => {
  it('none is played twice, and each only while its picture is there', () => { TAKES.forEach((x, i) => { expect(x.to).toBeGreaterThan(x.from); expect(x.to - x.from).toBeLessThan(25); if (i) expect(x.from).toBeGreaterThanOrEqual(TAKES[i - 1]!.to); }); });
  it('her theme comes at eleven moments, and no two songs overlap', () => { expect(SONGS.filter((x) => x.what.startsWith('her theme'))).toHaveLength(11); SONGS.forEach((x, i) => { if (i) expect(x.from, x.what).toBeGreaterThanOrEqual(SONGS[i - 1]!.to); }); });
  it('in a hush no tune is heard', () => { for (const [a, b] of HUSH) { expect(b - a).toBeGreaterThanOrEqual(2.9); expect(music((a + b) / 2)).toBe(0); } expect(music(300)).toBe(1); });
  it('each round of the drums has sixteen steps', () => { for (const [name] of ROUNDS) expect(round(name)).toHaveLength(16); for (const k of KHOL) expect(k).toHaveLength(16); expect(new Set(ROUNDS.map(([n]) => n)).size).toBeGreaterThan(2); expect(new Set(ROUNDS.map(([, f]) => f)).size).toBe(2); });
});
