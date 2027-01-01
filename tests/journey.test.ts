import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { Travel } from '../src/journey/travel.ts';
import { Reel } from '../src/film/reel.ts';
import { Eye } from '../src/journey/eye.ts';
import { lightAt } from '../src/journey/light.ts';
import { Land } from '../src/land/heights.ts';
import { onScreen } from '../src/land/painter.ts';
import { Line, type RiverFile } from '../src/land/river.ts';
import { leadAt, storyAt } from '../src/scene/stage.ts';

const make = (km = 0, still = false) => new Travel(km, 296, [0, 209, 296], [{ from: 33, to: 43 }], still);
const run = (t: Travel, seconds: number) => { let n = 0; for (; n < seconds * 60 && t.tick(1 / 60); n++); return n / 60; };

describe('travel', () => {
  it('a push down the river lets her carry the visitor to the next place, and no further', () => {
    const t = make(200);
    t.hold(); t.push(0.5); t.release(2);
    run(t, 120);
    expect(t.km).toBe(209);
    expect(t.carried).toBe(false);
  });
  it('a push back does not go on for long', () => {
    const t = make(100);
    t.hold(); t.push(-0.5); t.release(-1);
    expect(run(t, 60)).toBeLessThan(6);
    expect(t.km).toBeGreaterThan(94);
  });
  it('a finger on her stops her', () => { const t = make(50); t.release(1); t.tick(0.1); t.hold(); expect(t.tick(0.1)).toBe(false); });
  it('stays on the river', () => { const t = make(1); t.push(-50); expect(t.km).toBe(0); t.push(9999); expect(t.km).toBe(296); });
  it('with reduced motion nobody is carried', () => { const t = make(50, true); t.push(1); const { km } = t; t.release(2); run(t, 5); expect(t.km).toBe(km); });
  it('goes slower near a place and in a story', () => { const t = make(); expect(t.pace(0)).toBeLessThan(t.pace(20)); expect(t.pace(38)).toBeLessThan(t.pace(100)); });
});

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
  it('as still pictures nobody is carried', () => { const r = new Reel(5, 72, true); r.release(5, true); r.carry(); r.glide(3); roll(r, 3); expect(r.s).toBe(5); });
});

describe('the story', () => {
  const scene = { drawing: 'chariot', from: 33.5, to: 43 };
  it('is painted only in its stretch', () => { expect(storyAt(33, scene)).toBe(0); expect(storyAt(38, scene)).toBe(1); expect(storyAt(43.1, scene)).toBe(0); });
  it('the chariot is always ahead, and nearest in the middle', () => {
    for (let km = 33; km < 44; km += 0.1) expect(leadAt(km, scene)).toBeGreaterThan(0.5);
    expect(leadAt(38, scene)).toBeLessThan(leadAt(34, scene));
  });
});

describe('the land', () => {
  const file = JSON.parse(readFileSync('public/land/river/river.json', 'utf8')) as RiverFile;
  const river = Line.from(file.main);
  const land = new Land(new Uint8Array(readFileSync('public/land/heights.bin')));
  land.settle([{ line: river, deep: 10 }], file.ice.map((i) => Line.from(i)), { line: river, from: 128, to: 170 });

  it('she only goes down', () => { for (let km = 1; km < river.length; km++) expect(river.at(km).h).toBeLessThanOrEqual(river.at(km - 1).h + 0.5); });
  it('comes from the ice, about 4,000 m high, to the plain, about 290 m', () => {
    expect(river.at(0).h).toBeGreaterThan(3850); expect(river.at(0).h).toBeLessThan(4100);
    expect(river.at(296.3).h).toBeGreaterThan(260); expect(river.at(296.3).h).toBeLessThan(310);
  });
  it('the eye is always above the land and sees the water', () => {
    const eye = new Eye(land, river);
    for (let km = 0; km < 296; km += 3.7) {
      eye.jump();
      const v = eye.see(km, river, { turn: 0, zoom: 1, lift: 0 }, 360 / 800, 1);
      expect(v.eye[1]).toBeGreaterThan(land.at(v.eye[0], v.eye[2]) / 1000 + 0.1);
      const p = river.at(km);
      const at = onScreen(v, 360 / 800, [p.x, p.h / 1000, p.z])!;
      expect(at.x).toBeGreaterThan(0); expect(at.x).toBeLessThan(1);
      expect(at.y).toBeGreaterThan(0.3); expect(at.y).toBeLessThan(1);
    }
  });
});

it('the light comes from the east in the morning and from the west in the evening', () => {
  expect(lightAt(8).sun[0]).toBeGreaterThan(0.3); expect(lightAt(17).sun[0]).toBeLessThan(-0.3);
  expect(lightAt(12).sun[2]).toBeGreaterThan(0);
});
