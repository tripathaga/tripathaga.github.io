import { mix } from '../land/numbers.ts';
import { ease, hash } from './brush.ts';
import { around, blend, rgb, within, type At, type Rgb } from './gl.ts';
import { between, path, type Painter } from './painter.ts';
import { CROWD, MAN, SEVEN, TOE, type PlateName } from './plates.ts';

/**
 * The film as one shot, without a cut. Its length is counted in seconds, as if nobody touched it, but the visitor's finger moves it.
 * Everything below depends only on `s`, where the film is, and `time`, which makes water shimmer and stars twinkle while it rests.
 */
export const LENGTH = 72;
/** In his hair the finger turns her round and round, and hardly brings her on. */
export const lost = (s: number): number => ease(36, 37.5, s) * (1 - ease(43, 45, s));

export interface Moving { s: number; time: number; /** Turns that the finger added in the hair. */ spin: number; /** From 0 to 1: how much of the detail is drawn. */ rich: number }

const THREAD = path([150, -60, 2], [148, 60, 4], [152, 200, 8], [147, 330, 6], [150, 474, 0.6]);
const POUR = path([150, 474, 8], [152, 556, 40], [176, 650, 76], [186, 750, 120], [176, 910, 190]);
const FALL = path([226, 46, 2], [150, 96, 8], [56, 220, 18], [52, 390, 34], [150, 540, 66], [176, 690, 120], [120, 900, 220]);
const skies: readonly (readonly [number, readonly [string, string, string, string, string], readonly [number, number, number]])[] = [
  [0, ['#0a0f1a', '#080c15', '#06080e', '#04060b', '#030408'], [0.3, 0.6, 0.8]],
  [6, ['#04060d', '#070b16', '#0a1020', '#0a0e1a', '#060a12'], [0.3, 0.5, 0.8]],
  [13, ['#04060d', '#070c1a', '#0a1024', '#0c1630', '#0a1526'], [0.3, 0.5, 0.8]],
  [16, ['#050819', '#091129', '#0d1a3a', '#14294a', '#1c3a58'], [0.27, 0.55, 0.78]],
  [21, ['#060a1c', '#0a1430', '#101f42', '#1a3050', '#274562'], [0.27, 0.55, 0.78]],
  [25.5, ['#101728', '#3a3344', '#5a4452', '#d08a55', '#efbd78'], [0.16, 0.28, 0.4]],
  [35, ['#101728', '#3a3344', '#5a4452', '#d08a55', '#efbd78'], [0.16, 0.28, 0.4]],
];
const DAWN: readonly Rgb[] = ['#48618c', '#8a7f92', '#c99a96', '#fbd49a', '#fbd9a6'].map(rgb);
const WHITE: Rgb = rgb('#fdf3e2'), HAZE: Rgb = rgb('#eebf98');

/** Which plates each part needs, so that they are painted before they are seen. */
export const NEEDS: readonly PlateName[] = ['foot', 'shell', 'crack', 'seven', 'moon', 'land', 'man', 'shadow', 'crescent', 'outside', 'rocks', 'far', 'crowd', 'chariot', 'horse'];

export function shoot(p: Painter, m: Moving): void {
  p.begin();
  const { s } = m;
  if (s < 36.5) above(p, m);
  if (s > 46 && s < 56.5) light(p, m);
  if (s > 33.5 && s < 56) hair(p, m);
  if (s >= 55.2) valley(p, m);
  // Out of the cave, for a moment there is only light.
  p.veil(WHITE, ease(53.2, 55.2, s) * (1 - ease(55.9, 58.2, s)));
  p.finish(0.46 - 0.14 * ease(15, 20, s) + 0.1 * ease(34, 38, s) - 0.1 * ease(50, 56, s), 0.12 + 0.05 * ease(55, 58, s));
}

/** From the first thread of light down to the man who asked for her. */
function above(p: Painter, { s, time }: Moving): void {
  let k = skies.findIndex(([at]) => at > s);
  if (k < 1) k = k === 0 ? 1 : skies.length - 1;
  const [a, b] = [skies[k - 1]!, skies[k]!], f = ease(a[0], b[0], s);
  p.sky(a[1].map((c, i) => blend(rgb(c), rgb(b[1][i]!), f)), [0, 1, 2].map((i) => mix(a[2][i]!, b[2][i]!, f)) as [number, number, number]);

  // Stars come out as the shell is left behind, and rush up while she falls.
  const fallen = ease(12.5, 26, s);
  p.stars(fallen * 2100, time, ease(11, 16, s) * (1 - ease(22.5, 25, s)));

  // The eye draws back from the toe; then the toe is left far above, until only its light remains: there Dhruva stands.
  const leave = ease(11.8, 16.8, s), small = mix(1, 0.025, leave ** 0.55);
  const source: [number, number] = [mix(TOE[0], 226, leave), mix(TOE[1], 46, ease(11.8, 16.4, s))];
  const view: At = within({ x: source[0] - TOE[0] * small, y: source[1] - TOE[1] * small, sx: small, sy: small }, around(TOE[0], TOE[1], mix(1.42, 1, ease(4, 10, s))));
  const lit = ease(4.2, 8, s) * (1 - ease(12.6, 15, s));
  const open = ease(8.4, 9.6, s);
  p.plate('shell', view, { alpha: ease(4.6, 8, s) * (1 - ease(11.8, 14.6, s)) });
  // The foot comes down the last little way, and touches.
  const down = mix(-34, 0, ease(5, 8.4, s));
  p.plate('foot', within(view, { x: 0, y: down, sx: 1, sy: 1 }), { alpha: lit });
  p.plate('crack', view, { alpha: open * (1 - ease(12.5, 14.5, s)) * (0.85 + 0.15 * Math.sin(time * 5)), show: [0.5, 0.5, 0.05 + open * 0.75] });

  // The first thread. It stops, waits, and is the light in which the foot is seen.
  const come = mix(0.68, 1, ease(0, 4.2, s)), tip = along(THREAD, come);
  const touch: [number, number] = [view.x + TOE[0] * view.sx, view.y + TOE[1] * view.sy];
  const hang = 1 - ease(4.6, 7, s);
  p.glow(tip[0], tip[1] * 0.62, 190, '#2a4a66', 0.35 * hang, 1.8);
  p.her(THREAD, { time, alpha: 0.42 * hang, come, whole: true, part: 0.24 });

  // She: poured from the toe, falling through the sky, then far off above the dry land.
  const turn = ease(11.8, 16.8, s), far = ease(21.5, 27.5, s);
  const here = touch[1];
  let way = between(POUR.map(([x, y, w]) => [x + (touch[0] - TOE[0]), y + (here - TOE[1]), w] as const), FALL, turn);
  const near = ease(26, 34.4, s);
  // The light stands over the man, and comes nearer.
  const drop: [number, number] = [mix(214, 206, near), mix(232, 300, near)];
  const front = path([mix(300, 330, near), -60, mix(36, 120, near)], [mix(262, 290, near), 40, mix(20, 80, near)], [226, mix(140, 170, near), mix(8, 34, near)], [drop[0], drop[1], 1]);
  way = between(way, front, far);
  // Whatever she is turning into, she begins at her light.
  const [ox, oy] = [(touch[0] - way[0]![0]) * (1 - far), (touch[1] - way[0]![1]) * (1 - far)];
  way = way.map(([x, y, w], i) => [x + ox * (1 - i / 7), y + oy * (1 - i / 7), w] as const);
  const end = way[7]!;
  if (open > 0 && turn < 1) p.glow(touch[0], touch[1] - 4, 150, '#ffcf78', 0.75 * open * (1 - turn * 0.5));
  const spark = s < 11.8 ? mix(1, 1.5, open) : 1;
  const [hx, hy] = s < 5 ? tip : touch;
  p.glow(hx, hy, 62 * spark, '#ffe9b0', 0.6 * (1 - far));
  p.glow(hx, hy, 17 * spark, '#ffffff', 1 - far);

  // Dhruva, the seven rishis and the Moon go by.
  const star = ease(15, 17, s) * (1 - ease(23, 24.5, s)), up = ease(21, 26, s) * 760, drift = (18.5 - s) * 7;
  if (star > 0) {
    const sky: At = { x: 0, y: drift * 0.7 - up, sx: 1, sy: 1 };
    p.plate('seven', sky, { alpha: star, add: true });
    SEVEN.forEach(([x, y], i) => {
      const t = 1 + 0.12 * Math.sin(time * 3 + i * 2), on = ease(15.2 + i * 0.22, 16.4 + i * 0.22, s);
      p.glow(x, y, 32 * t, '#cfe2ff', 0.75 * on * star, 1, sky);
      p.glow(x, y, 9, '#ffffff', on * star, 1, sky);
    });
    p.glow(226, 46, 90, '#fff0c8', 0.7 * star, 1, sky);
  }
  const moon = ease(14, 16, s) * (1 - ease(25, 26, s));
  if (moon > 0) {
    const rise = mix(560, 0, ease(13.5, 18.5, s)) - ease(18.5, 26, s) * 1050, size = mix(0.86, 1.24, ease(15, 25, s));
    const at: At = { x: mix(390, 372, size) + (p.wide > 300 ? 60 : 0), y: 600 + rise, sx: size, sy: size };
    p.glow(at.x, at.y, 290 * size, '#b8cfe8', 0.4 * moon);
    p.plate('moon', at, { alpha: 1 });
  }

  // A dry land rises, and one man on it.
  const land = ease(22, 27, s);
  if (land > 0) {
    const close = mix(1.02, 1.62, near), at = around(MAN[0], MAN[1] - 20, close, 0, mix(620, 0, land) - 30 * near);
    p.plate('land', at);
    const his = within(at, { x: MAN[0], y: MAN[1], sx: 1, sy: 1 });
    // As the light comes nearer, his shadow grows darker and shorter.
    p.plate('shadow', within(his, { x: 0, y: 0, sx: mix(1, 0.72, near), sy: mix(1, 0.9, near) }), { alpha: mix(0.5, 0.66, near) });
    p.plate('man', his);
    // Dust on the dry wind.
    for (let i = 0; i < 5; i++) { const x = ((hash(i, 4) * 900 + time * (9 + i * 4)) % (p.wide * 2 + 300)) + 45 - p.wide; p.glow(x, 470 + i * 62 + (1 - land) * 620, 130, '#f2c48a', 0.05 * land, 0.24); }
  }
  p.her(way, { time, alpha: mix(0.5, 0.46, turn) * ease(8.8, 9.8, s), come: ease(8.8, 12.4, s) ** 0.8, curl: mix(12, 16, turn), part: mix(1, 0.4, far), width: mix(0.85, 1, near) });
  p.glow(end[0], end[1], mix(70, 190, near), '#fff0c4', 0.8 * far);
  p.glow(end[0], end[1], mix(13, 30, near), '#ffffff', far);
}

const along = (way: ReturnType<typeof path>, t: number): [number, number] => {
  const k = Math.min(6, Math.floor(t * 7)), f = t * 7 - k;
  return [mix(way[k]![0], way[k + 1]![0], f), mix(way[k]![1], way[k + 1]![1], f)];
};

const MIDDLE: readonly [number, number] = [205, 410];
/** How far the way out of the ice stands open. It goes on growing until the visitor is through. */
const opening = (s: number) => ease(45.6, 50, s) ** 1.5 * 1.02 * Math.exp(Math.max(0, s - 50.4) ** 1.7 * 0.24);

/** His hair closes over her. Round and round. Then one lock opens, and the hair is ice. */
function hair(p: Painter, { s, time, spin, rich }: Moving): void {
  const caught = ease(33.8, 37, s), free = ease(44.6, 49.4, s);
  const x = mix(mix(206, MIDDLE[0], caught), 207, free), y = mix(mix(300, MIDDLE[1], caught), 452, free);
  // Shut by 37, and open again from 45.6.
  const size = s < 42 ? (1 - caught) ** 1.4 * (p.wide > 420 ? 11 : 7.5) : opening(s);
  const dark = blend(rgb('#0a1222'), rgb('#070d18'), free);
  const on = ease(33.6, 34.6, s);
  p.veil(rgb('#0a1222'), ease(34, 36.1, s) * (1 - ease(37, 37.1, s)));
  // Her light, caught.
  const held = ease(34, 35, s) * (1 - ease(36.6, 38.4, s));
  p.glow(x, y, 170, '#ffe6a8', 0.9 * held);
  p.glow(x, y, 34, '#ffffff', held);
  p.cave(x, y, size, free, dark, on);
  if (s < 42) p.glow(x, y, 360, '#23405e', 0.5 * caught * (1 - free), 1.25);

  const round = (s - 34) * 0.062 + time * 0.012 + spin * 0.05;
  const twist = mix(3.8, 0.24, free);
  const going = round + Math.max(0, s - 48) ** 1.6 * 0.3;
  p.hair(x, y, size, { ice: ease(46, 50, s), going, twist, turn: 0, straight: free, alpha: on * (1 - ease(54.2, 55.4, s)), floor: ease(47.5, 49.5, s), part: rich });

  // The river floor of the cave is she herself, unwound.
  const river = ease(47.4, 50.4, s);
  if (river > 0) floor(p, s, time, x, size, river);
  const inner = mix(1.9, Math.log(Math.max(6.7, 76 * size)), ease(44.4, 48, s));
  const outer = Math.log(p.wide * 1.5 + 800);
  const turns = -going * 5.45;
  p.coil(x, y + 24 * free, {
    twist: mix(5.45, 0, free), turn: mix(-1 + turns, nearest(-1 + turns, Math.PI / 2), free), spread: mix(0, 0.62, free), straight: free,
    from: mix(outer - 0.05, inner, ease(34.4, 38.6, s)), to: outer, alpha: mix(0.24, 0.16, river) * ease(34, 35.4, s) * (1 - ease(51.5, 54, s)), time,
  });
  p.glow(x, y, 100, '#ffe6a8', 0.62 * ease(35.5, 38, s) * (1 - ease(46.5, 49, s)));

  // The young Moon he wears.
  const young = ease(36.6, 39, s) * (1 - ease(45, 46.6, s)), away = ease(44.4, 46.8, s);
  if (young > 0) {
    const at: At = { x: 296 + away * 150, y: 196 - away * 160 + Math.sin(time * 0.6) * 2, sx: 1 + away * 0.6, sy: 1 + away * 0.6 };
    p.glow(at.x, at.y, 100, '#dbe8ff', 0.6 * young);
    p.plate('crescent', at, { alpha: young });
  }
  p.icicles(x, y, size, ease(47.5, 49.5, s) * (1 - ease(54, 55.2, s)));
  p.glow(x, y - 10, 260 * Math.max(0.3, Math.min(size, 3)), '#fff4da', mix(0.16, 0.5, ease(50.5, 54, s)) * ease(46, 49, s));
}
/** The turn nearest to `from` that looks the same as `to`. */
const nearest = (from: number, to: number) => to + Math.round((from - to) / (Math.PI * 2)) * Math.PI * 2;

const MOUTH_LOW = 452;
function floor(p: Painter, s: number, time: number, x: number, size: number, river: number): void {
  const level = Math.min(540, MOUTH_LOW + 76 * size), wide = Math.min(size, 6), low = 1000;
  const half = 34 * wide, foot = half + (low - level) * 1.05 * Math.max(1, wide * 0.8);
  const top = [...rgb('#e4f2f2'), river], mid = [...rgb('#5fa3b4'), river], deep = [...rgb('#0d3446'), river];
  const at = (t: number) => half + (foot - half) * t;
  p.strip('floor', [0, 0.3, 1].flatMap((t, i) => { const y = mix(level, low, t), c = [top, mid, deep][i]!; return [x - at(t), y, ...c, x + at(t), y, ...c]; }));
  const gone = s * 1.3 + time * 0.5;
  p.marks('flow', { x, y: level - 14, eye: 250, half: 250 * Math.max(1, wide * 0.8), gone, far: 9, near: 0.45, dark: rgb('#ffe3a4'), light: rgb('#f4fdff'), alpha: 0.72 * river });
  // Boulders at the foot of the ice go by on both sides.
  const fog = rgb('#8fc0d2');
  const rocks = Array.from({ length: 12 }, (_, i) => ({ i, z: 0.5 + ((((hash(i, 8) + i) / 12) * 7 - gone * 0.8) % 7 + 7) % 7 })).sort((a, b) => b.z - a.z);
  for (const { i, z } of rocks) {
    const side = i % 2 ? 1 : -1, px = x + (side * (262 + hash(i, 3) * 150) * Math.max(1, wide * 0.8)) / z, py = level - 14 + 250 / z;
    p.plate('rocks', { x: px, y: py + 6, sx: side / z, sy: 1 / z }, { part: [i % 4, 4], size: 150 + hash(i, 5) * 90, alpha: river * Math.min(1, (7.5 - z) * 0.8) * Math.min(1, (z - 0.5) * 5), fog: [fog, Math.min(0.5, z * 0.07)] });
  }
}

/** What is seen through the opening. */
function light(p: Painter, { s, time }: Moving): void {
  p.sky(['#cfe4ee', '#dfe6e4', '#f7e6cf', '#e9f1f2', '#cfe0e2'].map(rgb), [0.3, 0.46, 0.62]);
  const near = around(207, 440, mix(0.9, 1.5, ease(46, 55, s)));
  p.plate('outside', near);
  p.glow(214, 392, 150, '#fff0c8', mix(0.2, 0.7, ease(51, 54, s)) + 0.03 * Math.sin(time), 1, near);
}

const EYE = 240, LEVEL = 500, VX = 206;
/** A dry valley. He drives ahead, she fills it behind him, and people come to see. */
function valley(p: Painter, { s, time }: Moving): void {
  const t = s - 55.2, gone = t * 1.55, sway = Math.sin(t * 0.55) * 16, rest = ease(68, LENGTH, s);
  const bob = Math.sin(time * 1.1) * 2.5 + Math.sin(t * 2.1) * 2;
  p.sky(DAWN, [0.3, 0.5, 0.72]);
  const back: At = { x: sway * 0.5, y: bob * 0.4 - 6, sx: 1, sy: 1 }, sun = mix(0.55, 0.8, rest);
  p.glow(206, 350, 300, '#ffd38c', sun, 1, back);
  p.glow(206, 352, 40, '#fff3d2', 1, 1, back);
  p.plate('far', back);
  p.glow(206, 400, 330, '#ffd9a0', 0.5 + 0.35 * rest, 0.9, back, 0);
  const level = LEVEL + bob, vx = VX + sway, w = p.wide + 10;
  // The valley floor, and the dry bed in the middle of it.
  const soil = [...rgb('#a5694c'), 1], deep = [...rgb('#5a3230'), 1], far = [...HAZE, 1];
  p.strip('soil', [195 - w, level - 3, ...far, 195 + w, level - 3, ...far, 195 - w, level + 60, ...soil, 195 + w, level + 60, ...soil, 195 - w, 1000, ...deep, 195 + w, 1000, ...deep]);
  const bed: number[] = [];
  const pale = rgb('#f4c084'), sand = rgb('#c98549'), brown = rgb('#6a3c28');
  for (let i = 0; i <= 26; i++) {
    const z = 16 * (0.55 / 16) ** (i / 26), y = level + EYE / z, c = y < 620 ? blend(pale, sand, (y - 500) / 120) : blend(sand, brown, Math.min(1, (y - 620) / 260));
    const rough = (k: number) => 212 + Math.sin((z + gone) * 1.9 + k) * 14 + Math.sin((z + gone) * 4.3 + k * 2) * 8;
    bed.push(vx - rough(0) / z, y, ...c, 1, vx + rough(3) / z, y, ...c, 1);
  }
  p.strip('bed', bed);
  p.marks('cracks', { x: vx, y: level, eye: EYE, half: 205, gone, far: 9, near: 0.6, dark: rgb('#5a3020'), light: rgb('#ffd9a0'), alpha: 0.5 });
  // Grass and stones beyond the bed, so that the ground is never empty.
  p.marks('cracks', { x: vx, y: level, eye: EYE, half: 1150, gone, far: 11, near: 0.55, dark: rgb('#4c2a2a'), light: rgb('#d9a06c'), alpha: 0.3 });

  // Far to near: the spurs of the hills, people, and he.
  const things: { z: number; draw: (z: number) => void }[] = [];
  const DEPTH = 15, EACH = 2.5;
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1, z = 0.36 + ((i * EACH * 0.5 - gone) % DEPTH + DEPTH) % DEPTH;
    things.push({ z, draw: () => {
      const size = 1 / z, much = Math.min(0.86, Math.max(0, (z - 1.4) / 12) ** 0.62), at: At = { x: vx + side * (250 + hash(i, 2) * 90) * size, y: level + (EYE + 6) * size, sx: side * size, sy: size * (0.82 + hash(i, 6) * 0.3) };
      if (Math.abs(at.x - 195) > p.wide + 12 && Math.sign(at.x - 195) === side) return;
      p.spur(i, at, HAZE, much, Math.min(1, (DEPTH - z) * 0.9));
    } });
  }
  const PEOPLE = 26, WAY = 13;
  for (let i = 0; i < PEOPLE; i++) {
    const side = hash(i, 11) < 0.5 ? -1 : 1, z = 0.55 + ((hash(i, 12) * 0.9 + i) / PEOPLE * WAY - gone + WAY * 9) % WAY;
    things.push({ z, draw: () => {
      // They come down towards her as she passes.
      const x = vx + (side * (238 + hash(i, 13) * 120 + Math.max(0, z - 2) * 16)) / z;
      const tall = 172 * (0.86 + hash(i, 14) * 0.26) / z;
      p.plate('crowd', { x, y: level + EYE / z + 2 + Math.sin(time * (1.3 + hash(i, 15)) + i) * 0.8 / z, sx: -side, sy: 1 }, { part: [Math.floor(hash(i, 16) * CROWD) % CROWD, CROWD], size: tall, fog: [HAZE, Math.min(0.6, Math.max(0, (z - 2) / 12))], alpha: Math.min(1, (WAY - z) * 0.8) * Math.min(1, (z - 0.55) * 6) });
    } });
  }
  const ahead = mix(mix(1.5, 1.86, ease(57, 61, s)), 4.2, rest);
  things.push({ z: ahead, draw: (z) => { drive(p, { x: vx + Math.sin(t * 0.8) * 10 / z, y: level + EYE / z, sx: 2.05 / z, sy: 2.05 / z }, gone, time); } });
  things.sort((a, b) => b.z - a.z);
  for (const { z, draw } of things) draw(z);

  // And behind him, she.
  p.wave(time + t * 0.35, mix(900, 716, ease(56.4, 60, s)) + bob * 1.6, 196 + sway * 0.8, mix(0.55, 1, Math.min(1, t / 6)) * (1 - rest * 0.5));
  p.glow(196, 760, 260, '#ffe2b0', 0.1, 0.4);
}

/** He drives: two horses at a gallop, turning wheels, dust in the light. */
function drive(p: Painter, at: At, gone: number, time: number): void {
  const beat = gone * 5.2, shake = Math.sin(beat * 2) * 0.9;
  for (let i = 0; i < 9; i++) {
    const k = (hash(i, 21) + gone * 0.9 + time * 0.04) % 1, side = i % 2 ? 1 : -1;
    p.glow(side * (26 + k * 46), -6 - k * 22, 16 + k * 34, '#ffcf94', 0.24 * (1 - k), 0.7, at);
  }
  for (const side of [-1, 1]) {
    const hop = Math.abs(Math.sin(beat + (side > 0 ? 0.9 : 0))) * 5;
    p.plate('horse', within(at, { x: side * 22, y: -24 - hop, sx: side * 0.92, sy: 0.92 }));
  }
  p.plate('chariot', within(at, { x: 0, y: shake, sx: 1, sy: 1 }));
  for (const side of [-1, 1]) spokes(p, at, side, beat);
  p.glow(0, -60, 90, '#ffd394', 0.14, 1, at);
}
function spokes(p: Painter, at: At, side: number, beat: number): void {
  const colour = [...rgb('#1b0f18'), 1];
  for (let i = 0; i < 3; i++) {
    const a = beat * 1.4 + (i * Math.PI) / 3, x = Math.sin(a) * 6.6, y = Math.cos(a) * 23, n = 1 / Math.hypot(x, y);
    const [cx, cy, ox, oy] = [side * 38, -25, -y * n * 0.9, x * n * 0.9];
    p.strip('spoke', [[cx - x - ox, cy - y - oy], [cx - x + ox, cy - y + oy], [cx + x - ox, cy + y - oy], [cx + x + ox, cy + y + oy]].flatMap(([px, py]) => [at.x + px! * at.sx, at.y + py! * at.sy, ...colour]));
  }
}
