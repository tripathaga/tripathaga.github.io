import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { TREES } from './plates2.ts';
import { bird } from './jahnu.ts';
import { things, touchable, type Moving } from './things.ts';

/** From Haridwar down the plain: one lamp in the night, and then the wide river by day. `s` is the second of the whole film. */
const LENS = 400, HIGH = 0.6, LEVEL = 500;
/** The eye over the level river: where it looks, and how steeply down. */
export interface Eye { x: number; pitch: number }
export interface Spot { x: number; y: number; size: number; far: number }
/** Where a point of the river stands in the picture. `x` is counted in the units of the drawings at the distance 1. */
export function spot(eye: Eye, x: number, z: number): Spot {
  const c = Math.cos(eye.pitch), s = Math.sin(eye.pitch), far = z * c + HIGH * s;
  const size = 1 / Math.max(far, 0.02);
  return { x: eye.x + x * size, y: LEVEL - LENS * (z * s - HIGH * c) * size, size, far };
}
export const wrap = (v: number, n: number): number => ((v % n) + n) % n;
const ROWS = [60, 30, 18, 12, 9, 7, 5.5, 4.4, 3.5, 2.8, 2.2, 1.75, 1.4, 1.1, 0.86, 0.66, 0.5, 0.36, 0.24, 0.12, 0, -0.12, -0.24, -0.36];

export interface River { gone: number; time: number; half: number; far: Rgb; mid: Rgb; deep: Rgb; light: Rgb; alpha?: number; land?: readonly [Rgb, Rgb, Rgb]; sand?: number; night?: number; marks?: number; /** Nothing but water, as far as the eye goes. */ open?: boolean }
/** The river and the land on both sides, as far as the horizon. */
export function river(p: Painter, eye: Eye, o: River): void {
  const alpha = o.alpha ?? 1, w = p.wide + 20, flat = eye.pitch < 0.02 && !o.open;
  const rows = ROWS.map((z) => ({ z, at: spot(eye, 0, z) })).filter(({ at }) => at.far > 0.06 && at.y < 2600);
  const edge = (z: number, side: number, more = 0) => side * (o.half + more + Math.sin((z + o.gone) * 1.1 + side) * 26 + Math.sin((z + o.gone) * 2.7 + side * 2) * 13);
  const tone = (a: Rgb, b: Rgb, c: Rgb, far: number) => { const near = Math.min(1, 1 / Math.max(far, 0.3) / 1.5); return near < 0.4 ? blend(a, b, near / 0.4) : blend(b, c, (near - 0.4) / 0.6); };
  if (o.land && flat) {
    const [a, b, c] = o.land;
    p.strip('soil', rows.flatMap(({ at }) => { const t = tone(a, b, c, at.far); return [195 - w, at.y, ...t, 1, 195 + w, at.y, ...t, 1]; }));
    p.marks('cracks', { x: eye.x, y: LEVEL, eye: 240, half: 1600, gone: o.gone, far: 11, near: 0.55, dark: blend(c, [0.1, 0.16, 0.08], 0.5), light: blend(b, [1, 1, 0.8], 0.4), alpha: 0.32 });
    // What she leaves dry every year: pale sand on both sides.
    if (o.sand) for (const side of [-1, 1]) p.strip('sand', rows.flatMap(({ z, at }) => { const t = blend(tone(blend(a, rgb('#fdf0d4'), 0.5), rgb('#f0dcae'), rgb('#dcbc84'), at.far), rgb('#33406c'), o.night ?? 0), x0 = eye.x + edge(z, side, -30) * at.size, x1 = eye.x + edge(z + 40, side, o.sand! * (1 + 0.3 * Math.sin((z + o.gone) * 0.7 + side))) * at.size; return [x0, at.y, ...t, 1, x1, at.y, ...t, 1]; }));
  }
  p.strip('water', rows.flatMap(({ z, at }) => { const t = tone(o.far, o.mid, o.deep, at.far); return [-1, 1].flatMap((side) => [flat ? eye.x + edge(z, side) * at.size : 195 + side * w, at.y, ...t, 1]); }), alpha);
  if (flat && (o.marks ?? 1) > 0) {
    const k = o.marks ?? 1;
    p.marks('flow', { x: eye.x, y: LEVEL, eye: 240, half: o.half * 0.97, gone: o.gone, far: 10, near: 0.5, dark: o.deep, light: o.light, alpha: 0.5 * k });
    p.marks('flow', { x: eye.x, y: LEVEL, eye: 240, half: o.half * 0.8, gone: o.gone * 1.25 + o.time * 0.4, far: 9, near: 0.5, dark: blend(o.mid, o.light, 0.5), light: o.light, alpha: 0.34 * k });
    for (const side of [-1, 1]) p.line(rows.filter(({ z }) => z < 20).map(({ z, at }) => [eye.x + edge(z, side) * at.size, at.y] as const), 2.4, '#fff6dc', 0.45 * k * (1 - 0.6 * (o.night ?? 0)));
  }
}

const sky = (...c: string[]) => c.map(rgb);
const NIGHT = sky('#060a1e', '#0e1836', '#1c2a52', '#33406a', '#33406a'), DAWN = sky('#3a5a88', '#a890a4', '#f2b48c', '#fde0a4', '#fde0a4'), DAY = sky('#5f9fc8', '#a5cfdc', '#e2ecdc', '#f8f0d2', '#f8f0d2');
const over = (t: number, ...list: readonly (readonly Rgb[])[]): Rgb[] => { const k = Math.min(list.length - 2, Math.floor(t)), f = t - k; return list[k]!.map((c, i) => blend(c, list[k + 1]![i]!, f)); };
const FAR = sky('#2a3a62', '#f6cfa0', '#cfe2d8'), MID = sky('#101c40', '#8f8a94', '#6fb0ac'), DEEP = sky('#060b20', '#2f4a66', '#1f6670');
const one = (t: number, c: readonly Rgb[]): Rgb => over(t, ...c.map((x) => [x]))[0]!;
/** The colour of such a sky at one height, counted from 0 at the top. */
const skyAt = (c: readonly Rgb[], y: number): Rgb => { const stops = [0, 0.24, 0.44, 0.58, 1], k = Math.max(0, Math.min(3, stops.findLastIndex((v) => y >= v))); return blend(c[k]!, c[k + 1]!, Math.min(1, Math.max(0, (y - stops[k]!) / (stops[k + 1]! - stops[k]!)))); };
/** The colours of a dusk that the next scene goes on with. */
export const DUSK = sky('#2a2c58', '#7a4a78', '#e0785a', '#fbc070', '#fbc070');

/** A small lamp in a cup of leaf. */
function lamp(p: Painter, x: number, y: number, k: number, time: number, seed: number, alpha: number, steep: number): void {
  const low = mix(0.36, 0.86, steep);
  p.glow(x, y, 78 * k, '#ff9a48', 0.42 * alpha, mix(0.4, 1, steep), undefined, 0);
  p.oval(x, y, 17 * k, 17 * low * k, rgb('#2f4a30'), alpha);
  for (let i = 0; i < 5; i++) { const a = i * 1.2566 + seed; p.oval(x + Math.cos(a) * 8 * k, y + Math.sin(a) * 8 * low * k, 6.4 * k, 6.4 * low * k, rgb(i % 2 ? '#e0687c' : '#f0a04a'), alpha); }
  p.oval(x, y, 6 * k, 6 * low * k, rgb('#a8572c'), alpha);
  const lean = Math.sin(time * 5 + seed) * 1.6 * k;
  p.glow(x + lean, y - 5 * k, 30 * k, '#ffb65a', 0.85 * alpha, 1);
  p.glow(x + lean, y - 6 * k, (7 + Math.sin(time * 11 + seed * 3)) * k, '#fff6cf', alpha, 1.5);
}

/** How steeply the eye looks down on the water. */
const pitchAt = (s: number): number => 1.15 * ease(205.9, 209.6, s) * (1 - ease(216.2, 221, s));
/** How far the steps of Haridwar have gone up out of the picture. */
export const risen = (s: number): number => 760 * ease(205.9, 209.8, s);

/** `lifted`: below this level the night water is laid over the last picture of Haridwar. `open`: only the water, before its banks are seen. */
export function plain(p: Painter, m: Moving, lifted?: number, open = false): void {
  const { s, time, look, answer } = m;
  const pitch = pitchAt(s), day = ease(215.5, 221.5, s) + ease(221, 227, s), dusk = ease(234, 241, s), gone = (s - 206) * 1.5 * (1 - 0.3 * ease(238, 242, s)) + time * 0.06, flat = pitch < 0.02 && !open && lifted === undefined;
  // At sunrise there is only water. Then the banks come slowly out of the haze, from both sides.
  const banks = ease(220.8, 226, s);
  if (flat && banks < 1) { plain(p, m, undefined, true); p.keep(); }
  const eye: Eye = { x: 195 + Math.sin(s * 0.33) * 22 * ease(218, 224, s) * (1 - ease(236, 241, s)) - look * 80, pitch: lifted === undefined ? pitch : Math.max(pitch, 0.021) };
  const alpha = lifted === undefined ? 1 : ease(206, 208.6, s);
  if (lifted === undefined) {
    p.sky(over(day, NIGHT, DAWN, DAY).map((c, i) => blend(c, DUSK[i]!, dusk)), [0.24, 0.44, 0.58]);
    const sun = mix(560, 300, ease(217.5, 229, s)) + 250 * ease(231, 241, s), x = eye.x + 20;
    if (day > 0) { p.glow(x, sun, 340, dusk > 0.5 ? '#ff9a50' : '#ffe2a0', (0.7 - 0.42 * ease(221, 226, s) * (1 - dusk)) * Math.min(1, day)); p.glow(x, sun, 42, '#fff8e0', 1); }
  } else p.under(lifted);
  // Where the water ends far off, it has the colour of the sky there.
  const rim = skyAt(over(day, NIGHT, DAWN, DAY), (LEVEL + LENS * Math.tan(pitch) * -1) / 844), lost = ease(0, 0.1, pitch);
  const green: [Rgb, Rgb, Rgb] = [blend(one(day, FAR), rgb('#b9c49a'), 0.5), blend(rgb('#8a9a6c'), rgb('#9fb066'), ease(222, 227, s)), blend(rgb('#4a5a44'), rgb('#6d8244'), ease(222, 227, s))];
  const tint = (c: Rgb, d: string) => blend(c, rgb(d), dusk * 0.72);
  const half = mix(mix(760, 340, ease(220.6, 227, s)), 620, ease(234.5, 239, s));
  river(p, eye, { gone, time, half, far: blend(tint(one(day, FAR), '#f0a468'), rim, lifted === undefined ? lost : 0), mid: tint(one(day, MID), '#8a5a70'), deep: tint(one(day, DEEP), '#241f4a'), light: blend(rgb('#fff2cc'), rgb('#ffffff'), 0.5), alpha, land: green.map((c) => blend(c, rgb('#4a2f4a'), dusk * 0.6)) as [Rgb, Rgb, Rgb], sand: 560, night: dusk * 0.4, marks: ease(219, 222, s), open });

  // Night: the stars stand in the water, and the lamps go by like stars.
  const night = (1 - ease(217, 221.5, s)) * alpha;
  if (night > 0) {
    for (let i = 0; i < 90; i++) { const z = -0.4 + wrap(hash(i, 21) * 5 - gone * 0.25, 5), at = spot(eye, (hash(i, 22) - 0.5) * p.wide * 7, z); if (at.far < 0.3 || Math.abs(at.x - 195) > p.wide + 9 || at.y < 0) continue; p.glow(at.x + Math.sin(time * 1.7 + i) * 2, at.y, 2 + hash(i, 23) * 3, '#dfe8ff', night * (0.4 + 0.5 * Math.sin(time * (1 + hash(i, 24)) + i) ** 2)); }
    const many = Math.round(36 * Math.min(2.6, p.wide / 195)), glad = answer('lamps');
    for (let i = 0; i < many; i++) {
      const z = -0.5 + wrap(hash(i, 31) * 5 - gone * 0.8, 5), x = ((i + hash(i, 32) * 0.8) / many - 0.5) * p.wide * 4.2 + Math.sin(time * 0.3 + i) * 22, at = spot(eye, x, z);
      if (at.far < 0.3 || Math.abs(at.x - 195) > p.wide + 60 || at.y < -40 || at.y > 900 || (Math.abs(at.x - 195) < 90 && Math.abs(at.y - 470) < 90 && pitch > 1)) continue;
      lamp(p, at.x, at.y, at.size * 0.52 * (1 + glad * 0.25), time, i * 1.7, night * Math.min(1, (at.far - 0.3) * 4) * Math.min(1, (4.5 - z) * 0.9), pitch / 1.15);
    }
  }
  // The one that the eye stays with. When the sun comes, it goes out.
  if (s < 227 && (lifted === undefined || s > 207.4)) {
    const back = ease(216.2, 221, s), at = spot(eye, Math.sin(time * 0.5) * 8, mix(0.28, 1.15, back) - 0.9 * ease(224, 227, s)), out = ease(221.6, 222.8, s), much = ease(207.4, 209.4, s);
    lamp(p, at.x, at.y, at.size * 0.86, time, 1, (1 - out) * much, pitch / 1.15);
    if (out > 0 && at.y < 900) { p.oval(at.x, at.y, 17 * at.size * 0.86, 6 * at.size * 0.86, rgb('#4a6a3c')); for (const k of [-7, 0, 7]) p.oval(at.x + k * at.size, at.y - 3, 5 * at.size, 2.6 * at.size, rgb(k ? '#e0788a' : '#f0a04a')); for (let i = 0; i < 7; i++) { const u = (i / 7 + time * 0.2) % 1; p.glow(at.x + Math.sin(u * 7 + time) * 8 * u, at.y - 8 - u * 90, 8 + u * 16, '#fff0e0', 0.3 * (1 - u) * (1 - ease(224.5, 226.5, s)), 1.3, undefined, 0); } }
    if (s > 209 && s < 223) touchable('lamps', at.x, at.y, 60);
  }
  if (lifted !== undefined) { p.clip(); return; }
  if (!flat) return;
  const haze = blend(blend(rgb('#f4d6ae'), rgb('#dfe9da'), ease(221, 226, s)), rgb('#a85e5c'), dusk), DEPTH = 14, seen = ease(222.5, 226, s);
  const row: { z: number; draw: () => void }[] = [];
  const stands = (x: number, z: number, draw: (at: Spot, a: number, fog: readonly [Rgb, number]) => void) => {
    const at = spot(eye, x, z);
    if (Math.abs(at.x - 195) > p.wide + 190 * at.size + 40) return;
    row.push({ z, draw: () => { draw(at, seen * Math.min(1, (DEPTH - z) * 0.6) * Math.min(1, (z - 0.5) * 4), [haze, Math.min(0.88, z / 14 + dusk * 0.2)]); } });
  };
  for (let i = 0; i < 44; i++) {
    const side = i % 2 ? 1 : -1, z = 0.5 + wrap((i / 44 + hash(i, 41) * 0.02) * 13.5 - gone, 13.5);
    stands(side * (half + 600 + hash(i, 42) * 1500), z, (at, a, fog) => { p.plate('broad', { x: at.x, y: at.y + 4 * at.size, sx: side * (1 + Math.sin(time + i) * 0.01), sy: 1 }, { part: [i % TREES, TREES], size: (230 + hash(i, 43) * 130) * at.size, fog, alpha: a }); });
  }
  for (let i = 0; i < 18; i++) {
    const side = i % 3 ? 1 : -1, z = 0.5 + wrap(((i + hash(i, 51) * 0.5) / 18) * 13.5 - gone, 13.5), off = 90 + hash(i, 52) * 330;
    stands(side * (half + off * 0.9), z, (at, a, fog) => { const k = 1.25 * at.size * (1 + answer('melons') * 0.12 * Math.sin(time * 9 + i)); p.plate('melons', { x: at.x, y: at.y, sx: k, sy: k }, { fog, alpha: a }); if (z < 5 && z > 0.9) touchable('melons', at.x, at.y - 10 * k, 44 * k + 10); });
    if (i % 6 === 1) stands(side * (half + 210 + off * 0.5), z + 0.15, (at, a, fog) => { const k = 2.1 * at.size; p.plate('hut', { x: at.x, y: at.y, sx: k, sy: k }, { fog, alpha: a }); });
    if (i % 2 === 0) stands(-side * (half + 8 + hash(i, 53) * 40), z, (at, a, fog) => { const k = 1.5 * at.size; p.plate('reeds', { x: at.x, y: at.y + 6 * k, sx: k * (1 + Math.sin(time * 1.3 + i) * 0.03), sy: k }, { fog, alpha: a }); });
  }
  for (let i = 0; i < 4; i++) {
    const side = i % 2 ? -1 : 1, z = 0.5 + wrap(i * 3.4 + 2 - gone, 13.5), slip = answer('gharial');
    stands(side * (half - 4 - slip * 200), z, (at, a, fog) => { const k = 1.9 * at.size; p.plate('gharial', { x: at.x, y: at.y + slip * 16 * k, sx: -side * k, sy: k * (1 + Math.sin(time * 1.1) * 0.02) }, { fog: [fog[0], fog[1] * 0.8], alpha: a * (1 - slip * 0.7) }); if (z < 5 && z > 0.9) touchable('gharial', at.x - side * 20 * k, at.y - 8 * k, 50 * k + 12); });
  }
  for (let i = 0; i < 2; i++) {
    const z = 0.9 + wrap(i * 6.5 + 4 - gone * 0.7, 12.6);
    stands((i ? 190 : -180), z, (at, a, fog) => { const k = 1.7 * at.size; p.plate('boat', { x: at.x, y: at.y + Math.sin(time * 1.5 + i) * 3 * k, sx: (i ? 1 : -1) * k, sy: k }, { fog, alpha: a }); });
  }
  // They come up to breathe, one after another.
  const play = answer('dolphin');
  for (let i = 0; i < 7; i++) {
    const turn = time * (0.34 + hash(i, 61) * 0.12) + hash(i, 62) * 5 + play * 1.3, u = turn % 1, z = 1.15 + wrap(hash(i, 63) * 6.5 - gone * 0.35, 6.5);
    if (u > 0.36) { if (i < 3 && z < 4) { const at = spot(eye, (((i * 3) % 7) / 6 - 0.5) * 420, z); touchable('dolphin', at.x, at.y, 46); } continue; }
    const v = u / 0.36, pose = v < 0.34 ? 0 : v < 0.7 ? 1 : 2, x = (((i * 3) % 7) / 6 - 0.5) * 420 + v * 80;
    stands(x, z, (at, a, fog) => {
      const size = 190 * at.size * (1 + play * 0.25), sink = (1 - Math.sin(Math.min(1, Math.max(0, v)) * Math.PI)) * 0.25;
      p.plate('dolphin', { x: at.x, y: at.y, sx: 1, sy: 1 - sink }, { part: [pose, 4], size, fog: [fog[0], fog[1] * 0.7], alpha: a * Math.min(1, v * 9, (1 - v) * 9) });
      for (let k = 0; k < 7; k++) { const w = (hash(k, i) + v * 1.5) % 1; p.glow(at.x + (hash(k, i + 9) - 0.5) * size, at.y - Math.sin(w * 3.14) * size * 0.3, 5 * at.size + 2, '#ffffff', (1 - w) * 0.8 * a); }
      p.ring(at.x, at.y, size * (0.3 + v * 0.5), 3, '#ffffff', 0.16 * (1 - v) * a);
      touchable('dolphin', at.x, at.y - size * 0.2, size * 0.45 + 14);
    });
  }
  row.sort((a, b) => b.z - a.z);
  for (const { draw } of row) draw();
  // Geese, in their long line.
  const fly = wrap((s - 222) * 26 + time * 9, p.wide * 2 + 500);
  for (let i = 0; i < 11; i++) { const k = i - 5; bird(p, 195 - p.wide - 200 + fly - Math.abs(k) * 15 - look * 40, 210 + k * 7 + Math.abs(k) * 5 - fly * 0.1 + Math.sin(time * 1.2 + i) * 3, 8, time * 6 + i * 0.7, '#3c4a50', seen * 0.8); }
  if (banks < 1) p.lay(1 - banks);
  // What is not seen yet cannot be touched.
  if (banks < 0.5) things.splice(0, things.length, ...things.filter((x) => x.id === 'lamps'));
}
