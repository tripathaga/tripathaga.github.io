import { describe, expect, it } from 'vitest';
import { Reel } from '../src/film/reel.ts';
import { drawn, PLACES, timeAt } from '../src/film/times.ts';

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
  it('the sky of a place with several times is drawn to the next time and back', () => {
    expect(timeAt(164)).toBe(0); expect(timeAt(176)).toBe(1); expect(timeAt(203)).toBe(3);
    expect(drawn(100, 0.5)).toBeNull(); expect(drawn(164, -0.5)).toBeNull(); expect(drawn(203, 0.5)).toBeNull();
    expect(drawn(164, 0.5)).toMatchObject({ s: 170.5, from: 169, lands: 172, time: 1 });
    expect(drawn(188, -2)).toMatchObject({ s: 181, from: 184, lands: 181, time: 1 });
    expect(timeAt(250)).toBe(-1); expect(drawn(250, 0.5)).toBeNull();
    expect(timeAt(321)).toBe(1); expect(drawn(321, 0.5)).toMatchObject({ from: 326, lands: 329, time: 2 }); expect(drawn(333, 0.5)).toBeNull();
    for (const { rests } of PLACES) rests.forEach((s, i) => { expect(timeAt(s)).toBe(i); });
  });
  it('as still pictures nobody is carried', () => { const r = new Reel(5, 72, true); r.release(5, true); r.carry(); r.glide(3); roll(r, 3); expect(r.s).toBe(5); });
});
