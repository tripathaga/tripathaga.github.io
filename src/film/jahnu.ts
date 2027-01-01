import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { around, blend, rgb, within, type At } from './gl.ts';
import { path, type Painter } from './painter.ts';
import { VIMANAS } from './plates.ts';
import { LINES } from './plates2.ts';
import { touchable, type Moving } from './things.ts';

/** She drowns Jahnu's sacrifice, he drinks her, and she comes out by his ears. Then the scene in which people lift her in their hands. Here `s` is the second of the whole film. */
export type Who = 'jahnu' | 'sage' | 'woman' | 'sita';
const DARK: Record<Who, string> = { jahnu: '#35110c', sage: '#3f1a10', woman: '#2a2038', sita: '#43181c' };
const SHUT = 263;

/** Whoever bends over the water. `open`: the eyes. `mouth`: how wide it is open. */
export function face(p: Painter, who: Who, at: At, time: number, o: { open: number; mouth?: number; breath?: number }): void {
  const to = (x: number, y: number): [number, number] => [at.x + x * at.sx, at.y + y * at.sy], big = at.sx;
  // The shoulders go on beyond the plate, where the picture is wide.
  const dark = [...rgb(DARK[who]), 1];
const arm = [[-58, 617], [-98, 690], [-132, 800], [-158, 950], [-176, 1200], [-190, 3200]] as const;
  for (const side of [-1, 1]) {
    const edge = arm.map(([x, y]) => to(195 + side * (195 - x - 2), y));
    p.line(edge, 5, who === 'woman' ? '#ffe3cf' : '#ffc878', 0.9);
    p.strip('shoulder', edge.flatMap(([x, y]) => [x, y, ...dark, ...to(195, y > at.y + 2000 * at.sy ? 3200 : 620 + (y - at.y) / at.sy - 617), ...dark]));
  }
  p.plate(who, at);
  const blink = Math.sin(time * 0.9) > 0.985 ? 0.1 : 1, open = o.open * blink, line = LINES[who];
  for (const side of [-1, 1]) {
    const lid = (up: number) => Array.from({ length: 13 }, (_, i): [number, number] => { const u = i / 6 - 1; return to(195 + side * 28 + u * 16, SHUT + (1 - u * u) * up); });
    const upper = lid(mix(3.5, -7.5, open)), lower = lid(mix(3.5, 4.5, open));
    if (open > 0.12) {
      const white = [...rgb(who === 'woman' ? '#f4e9e4' : '#f6dcae'), 1];
      p.strip('eye', upper.flatMap((q, i) => [...q, ...white, ...lower[i]!, ...white]));
      // She is what they look at: below.
      const [x, y] = to(195 + side * 28 - side * 1.5, SHUT + 0.2), r = Math.min(5.4, 6 * open + 1.4) * big;
      p.oval(x, y, 5.6 * big, r, rgb('#1a0c0c'));
      p.glow(x - 1.6 * big, y - 1.8 * big, 2.6 * big, '#ffffff', 0.95);
    }
    p.line(upper, 2.8 * big, line, 0.95);
    p.line(lower, 1.2 * big, line, 0.5);
  }
  if (o.mouth) { const [x, y] = to(195, 322); p.oval(x, y, 17 * o.mouth * big, 13 * o.mouth * big, rgb('#170404')); p.line(Array.from({ length: 25 }, (_, i) => { const a = (i / 24) * 6.2832; return [x + Math.cos(a) * 17 * o.mouth! * big, y + Math.sin(a) * 13 * o.mouth! * big] as [number, number]; }), 2 * big, line, 0.8 * o.mouth); }
}

/** Where the far hills end there is haze. */
const haze = (p: Painter, y: number, colour: string, alpha = 1): void => { const c = rgb(colour), w = p.wide + 10; p.strip('haze', [[y, 0], [y + 90, 1], [1000, 1]].flatMap(([q, a]) => [195 - w, q!, ...c, a!, 195 + w, q!, ...c, a!]), alpha); };

/** Two hands held as a bowl, and the water in them. `part`: how far they have opened again. */
export function hands(p: Painter, skin: 'handOld' | 'handNew', at: At, time: number, o: { full: number; part?: number }): void {
  const part = o.part ?? 0, deep = skin === 'handOld' ? '#6a2a14' : '#54303a';
  const bowl = (y: number, rx: number, ry: number, colour: string, alpha = 1) => { p.oval(at.x + 195 * at.sx, at.y + y * at.sy, rx * at.sx, ry * at.sy, rgb(colour), alpha); };
  if (part < 0.5) {
    bowl(830, 210, 190, deep, 1 - part * 2);
    // Her water, and the sky in it.
    const y = mix(860, 730, o.full), alpha = Math.min(1, o.full * 4) * (1 - part * 2);
    bowl(y, 190, 92, '#0f4a5c', alpha);
    bowl(y - 4, 176, 80, '#2c7f90', alpha);
    bowl(y - 14, 138, 52, '#69b6bd', alpha * 0.8);
    for (let k = 0; k < 4; k++) { const w = (time * 0.32 + k / 4) % 1, r = 20 + w * 150; p.line(Array.from({ length: 33 }, (_, i) => { const a = (i / 32) * 6.2832; return [at.x + (195 + Math.cos(a) * r) * at.sx, at.y + (y - 8 + Math.sin(a) * r * 0.46) * at.sy] as [number, number]; }), 1.8 * at.sx, '#eafcf6', (1 - w) * 0.6 * alpha); }
    p.glow(at.x + 195 * at.sx, at.y + (y - 8) * at.sy, 120 * at.sx, '#fff0c4', 0.75 * alpha, 0.55);
    p.glow(at.x + 195 * at.sx, at.y + (y - 8) * at.sy, 26 * at.sx, '#ffffff', alpha, 0.7);
  }
  const sway = Math.sin(time * 0.8) * 3;
  for (const side of [1, -1]) p.plate(skin, within(at, { x: (side > 0 ? 0 : 390) + side * (part * 190) + sway, y: part * 160 + Math.sin(time * 1.1 + side) * 2.5, sx: side, sy: 1 }));
  // What runs out between the fingers.
  for (let i = 0; i < 12; i++) {
    const w = (hash(i, 71) + time * (0.5 + hash(i, 72) * 0.4)) % 1, x = 195 + (hash(i, 73) - 0.5) * 250;
    p.glow(at.x + x * at.sx, at.y + (700 + w * w * 240) * at.sy, (4 + hash(i, 74) * 4) * at.sx, '#dff6f6', o.full * (1 - w) * 0.9, 1.8);
  }
}

const FIRE = ['#1c0a14', '#5a1c18', '#b9481e', '#f09a3e', '#ffcf80'].map(rgb), OUT = ['#6f9fbd', '#b9cdc6', '#f4dcb0', '#fbe9c6', '#e9dcb8'].map(rgb);
const INSIDE = rgb('#1c0706');
/** From 86 to 109. */
export function jahnu(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m;
  if (s < 93.3) drinks(p, m);
  else if (s < 102) within_(p, m);
  else {
    // By his ears she comes back into the world, and the gods see it.
    const back = ease(102, 105.2, s), off = ease(106.2, 109, s), size = mix(1.75, 0.62, back) * mix(1, 0.5, off);
    p.sky(OUT, [0.25, 0.45, 0.62]);
    p.glow(195, 300, 420, '#ffe9b4', 0.8, 1, { x: -look * 20, y: 0, sx: 1, sy: 1 });
    p.plate('far', { x: -look * 12, y: mix(150, 40, back), sx: 1, sy: 1 }, { alpha: 0.7 });
    haze(p, mix(560, 450, back), '#ecdcc0');
    const at = around(195, 270, size, -look * 26, mix(90, 0, back) + off * 60);
    at.y += Math.sin(time * 1.1) * 2;
    const joy = answer('gods');
    for (let i = 0; i < 6; i++) {
      const side = i % 2 ? 1 : -1, x = 195 + side * (120 + (i >> 1) * 74 + Math.sin(time * 0.5 + i) * 12) - look * (40 + i * 8), y = 96 + (i % 3) * 76 + Math.sin(time * 0.8 + i * 2) * 8 - joy * 12, tall = (74 + hash(i, 5) * 40) * back;
      if (tall < 4) continue;
      p.plate('vimana', { x, y: y + tall / 2, sx: -side, sy: 1 }, { part: [i % VIMANAS, VIMANAS], size: tall, fog: [OUT[2]!, 0.3], alpha: back * (1 - off) });
      if (i < 2) touchable('gods', x, y, 52);
      for (let k = 0; k < 7 + joy * 10; k++) { const w = (hash(k, i + 200) + time * (0.16 + hash(k, i + 210) * 0.1)) % 1; p.glow(x - side * w * 120 + Math.sin(time * 2 + k) * 8, y + 20 + w * 480, 4.4 + joy * 2, k % 3 ? '#ffb257' : '#ff7f6a', back * (1 - off) * Math.sin(w * 3.14)); }
    }
    face(p, 'jahnu', at, time, { open: 0.55 + 0.3 * answer('jahnu') });
    touchable('jahnu', 195 - look * 26, at.y + 300 * size, 60);
    const come = ease(102.2, 104.6, s), e = (x: number, y: number): [number, number] => [at.x + x * at.sx, at.y + y * at.sy];
    for (const side of [-1, 1]) {
      const [ex, ey] = e(195 + side * 68, 266), low = mix(620, 660, back);
      p.her(path([ex, ey, 2], [ex + side * 34 * size, ey - 10 * size, 7 * size], [ex + side * 74 * size, ey + 110 * size, 24 * size], [ex + side * 84 * size, ey + 330 * size, 40 * size], [195 + side * 90, low, 60], [195 + side * 40, 800, 120], [195, 960, 200]), { time: time * 1.3, alpha: 0.42 * (1 - off * 0.5), come, curl: 13, part: 0.6, width: 0.9 });
      p.glow(ex, ey, 70 * size, '#fff0c0', 0.9);
      p.glow(ex, ey, 14 * size, '#ffffff', 1);
    }
    for (let i = 0; i < 7; i++) p.glow(((i * 163 + time * 12) % (p.wide * 2 + 300)) + 45 - p.wide, 690 + (i % 3) * 40, 190, '#eef3ea', 0.34 * back, 0.3);
    p.wave(time, mix(980, 786, ease(103.4, 105.5, s)), 195, 0.8);
  }
  // In the throat it is dark, and out of the ear there is light.
  p.veil(INSIDE, ease(92.4, 93.3, s) * (1 - ease(93.3, 94.2, s)));
  p.veil(rgb('#fff6e2'), ease(101, 101.9, s) * (1 - ease(102.1, 103.4, s)));
}

function drinks(p: Painter, { s, time, look, answer }: Moving): void {
  const near = ease(90.4, 93.9, s), zoom = Math.exp(near * 2.9), at = around(195, 322, 1.16 * zoom, -look * 30 * (1 - near), mix(30, 70, near) + Math.sin(time * 1.3) * 4);
  p.sky(FIRE, [0.22, 0.42, 0.6]);
  const anger = 1 + answer('jahnu') * 0.6;
  // The fire of his sacrifice, behind him.
  for (let i = 0; i < 26; i++) {
    const w = (hash(i, 51) + time * (0.35 + hash(i, 52) * 0.3)) % 1, x = 195 + (hash(i, 53) - 0.5) * p.wide * 2.1 + Math.sin(time * 2 + i) * 14;
    p.glow(x, 640 - w * 560, (90 - w * 60) * anger, w < 0.4 ? '#ffb450' : '#e0502a', 0.5 * (1 - w) * (1 - near), 1.7);
    p.glow(x + 30, 620 - w * 620, 2.6, '#ffe0a0', 1 - w);
  }
  p.glow(195, 260, 300, '#ffb04a', 0.5 * anger, 1, at);
  const mouth = ease(89.6, 91.6, s);
  face(p, 'jahnu', at, time, { open: 1 + answer('jahnu') * 0.25, mouth });
  if (near < 0.6) touchable('jahnu', at.x + 195 * at.sx, at.y + 262 * at.sy, 80);
  // His hands bring her up.
  const lift = ease(87.2, 89.4, s), held: At = within(around(195, 322, zoom), { x: -look * 50, y: mix(430, 20, lift) - 90 * ease(89.6, 91.4, s), sx: 1, sy: 1 });
  const [mx, my] = [at.x + 195 * at.sx, at.y + 324 * at.sy];
  hands(p, 'handOld', held, time, { full: 1 - ease(90.6, 93, s) * 0.8 });
  p.her(path([mx, held.y + 720 * held.sy, 120 * zoom], [mx + 20, mix(held.y + 720 * held.sy, my, 0.4), 50 * zoom], [mx - 8, mix(held.y + 720 * held.sy, my, 0.8), 20 * zoom], [mx, my, 7 * zoom]), { time: time * 2, alpha: 0.5 * mouth, come: ease(89.8, 91, s), part: 0.7, width: 1 });
  // At first all the world is water. It runs down, and there he is.
  const level = mix(-130, 760, ease(86, 88.4, s)) + 260 * ease(88.6, 91, s);
  if (level < 980) p.wave(time * 1.4, level, 195, 1);
}

/** Inside him: warm, dark, round and round, and his heart beats. */
function within_(p: Painter, { s, time, spin, rich, look, answer }: Moving): void {
  const open = ease(99.2, 102, s) ** 1.6, x = 200 - look * 40 + Math.sin(s * 1.3) * 16 * (1 - open), y = 405 + Math.cos(s * 1.1) * 14 * (1 - open);
  const beat = Math.max(0, Math.sin(time * 5.4)) ** 6 + 0.6 * Math.max(0, Math.sin(time * 5.4 - 1.1)) ** 6, touch = answer('inside');
  p.sky(['#fff6dc', '#fff1cc', '#ffe9b8', '#ffe3a8', '#ffdc9a'].map(rgb), [0.3, 0.5, 0.7]);
  const size = open * 6.5;
  p.cave(x, y, size, 0, blend(INSIDE, rgb('#4a140c'), beat * 0.35), 1);
  p.glow(x, y, 330 * (1 + beat * 0.1), '#8a2a14', (0.55 + beat * 0.3) * (1 - open), 1.25);
  const round = (s - 93) * 0.2 + time * 0.03 + spin * 0.06;
  p.hair(x, y, size, { ice: 0, going: round, twist: 3.1, turn: 0, straight: 0, alpha: 0.95 * (1 - ease(101, 102, s)), floor: 0, part: rich * 0.75, warm: [rgb('#ff8a4a'), 0.8] });
  const outer = Math.log(p.wide * 1.5 + 800);
  p.coil(x, y, { twist: 5.45, turn: 2 - round * 5.45, spread: 0, straight: 0, from: mix(1.9, Math.log(Math.max(6.7, 76 * size)), open), to: outer, alpha: 0.26 * (1 - ease(100.6, 101.8, s)), time });
  for (let k = 0; k < 3; k++) { const w = ((time * 5.4) / 6.2832 / 1 + k) % 3 / 3; p.ring(x, y, 30 + w * 420, 26, '#ff6a3a', (1 - w) ** 2 * (0.4 + touch * 0.5) * (1 - open)); }
  for (let i = 0; i < 22; i++) { const w = (hash(i, 61) + time * 0.12) % 1, a = hash(i, 62) * 6.28 + time * 0.3 + w * 3; p.glow(x + Math.cos(a) * (400 * (1 - w) + 20), y + Math.sin(a) * (400 * (1 - w) + 20), 3.4, '#ffc27a', Math.sin(w * 3.14) * 0.9 * (1 - open)); }
  const her = 1 - ease(99, 100.6, s);
  p.glow(x, y, 110 * (1 + touch + beat * 0.14), '#ffe6a8', 0.8 * her);
  p.glow(x, y, 26, '#ffffff', her);
  if (s < 100) touchable('inside', x, y, 76);
}

const OLD = ['#7f8fb0', '#d7b39a', '#f7d09a', '#fbe0ae', '#f0cf98'].map(rgb), NOW = ['#4f8fc0', '#9cc6dc', '#dfeaea', '#f6efe0', '#e6e4dc'].map(rgb);
/** From 129.6 to 145. People lift her in their hands: first one of long ago, then one of today. */
export function lifted(p: Painter, { s, time, look, answer }: Moving): void {
  const cross = ease(135, 138.4, s), line = mix(195 + p.wide + 20, 195 - p.wide - 20, cross), fall = ease(142, 144.6, s);
  const one = (who: 'sage' | 'woman') => {
    const old = who === 'sage', at = around(195, 300, mix(1.3, 1.06, ease(129.6, 133, s)), -look * 30, mix(-240, 20, ease(129.6, 132, s)) + Math.sin(time * 0.9) * 4 - fall * 420);
    p.sky(old ? OLD : NOW, [0.25, 0.45, 0.62]);
    p.glow(195, 230, 360, old ? '#ffe2a0' : '#fff6dc', 0.8, 1, { x: -look * 14, y: 0, sx: 1, sy: 1 });
    p.plate('peaks', { x: -look * 14, y: 60 - fall * 260, sx: 1, sy: 1 }, { fog: [old ? OLD[2]! : NOW[2]!, 0.35] });
    haze(p, 510 - fall * 260, old ? '#f0cf98' : '#dfe6de');
    for (let i = 0; i < 4; i++) bird(p, 195 + Math.cos(time * 0.4 + i * 1.6) * (150 + i * 20), 110 + i * 22 + Math.sin(time * 0.5 + i) * 16, 8 + i, time * 5 + i * 2, old ? '#5a3a34' : '#3a4a5a');
    face(p, who, at, time, { open: mix(0.25, 0.85, answer(who === 'sage' ? 'sage' : 'woman')) + 0.25 * ease(133, 134, s) * (1 - ease(140.5, 141.5, s)) });
  };
  const held = (who: 'handOld' | 'handNew') => { hands(p, who, { x: -look * 52, y: mix(420, 0, ease(128.4, 131, s)) + fall * 80, sx: 1, sy: 1 }, time, { full: 1 - ease(142, 143.4, s) * 0.9, part: fall }); };
  if (s >= 129.6) {
    if (cross > 0 && cross < 1) {
      p.clip(195 - p.wide, line); one('sage'); held('handOld');
      p.clip(line, 195 + p.wide); one('woman'); held('handNew');
      p.clip();
      crossing(p, line, time);
    } else if (cross === 0) { one('sage'); p.veil(rgb('#eef6ee'), 1 - ease(129.8, 131.4, s)); held('handOld'); } else { one('woman'); held('handNew'); }
    if (s < 142.5 && s > 131) { const old = cross < 0.5; touchable(old ? 'sage' : 'woman', 195, 300, 80); touchable('hands', 195, 690, 90); }
  } else { p.veil(rgb('#eef6ee'), ease(128.8, 129.6, s)); held('handOld'); }
  // Given back to the river.
  if (fall > 0) p.wave(time * 1.3, mix(960, -130, ease(142.8, 144.9, s)), 195, 1);
}

/** The line of light that parts two times. */
export function crossing(p: Painter, x: number, time: number): void {
  p.glow(x, 422, 60, '#fff0c0', 0.8, 9);
  p.glow(x, 422, 9, '#ffffff', 1, 60);
  for (let i = 0; i < 16; i++) { const w = (hash(i, 81) + time * 0.5) % 1; p.glow(x + Math.sin(time * 3 + i * 2) * 16, w * 860, 5, '#fff6d8', Math.sin(w * 3.14)); }
}
/** A bird far off, beating its wings now and then. */
export function bird(p: Painter, x: number, y: number, size: number, beat: number, colour: string, alpha = 0.85): void {
  const wing = Math.sin(beat) * (Math.sin(beat * 0.13) > 0.2 ? 0.55 : 0.1) + 0.1, c = [...rgb(colour), alpha];
  p.strip('bird', [-1, -0.45, 0, 0.45, 1].flatMap((u) => { const a = Math.abs(u), up = y - size * (a ** 0.7) * wing * 1.3 + a * a * size * 0.25; return [x + u * size, up, ...c, x + u * size, up + size * 0.3 * (1 - a) + 0.5, ...c]; }));
}

/** The place of his sacrifice, in the way of her. Seen from the wave that is coming for it. */
export function altar(p: Painter, at: At, time: number, much: number): void {
  p.plate('altar', at);
  for (let i = 0; i < 12; i++) { const w = (hash(i, 41) + time * (0.9 + hash(i, 42) * 0.6)) % 1; p.glow((hash(i, 43) - 0.5) * 26 * (1 - w) + Math.sin(time * 6 + i) * 4 * w, -34 - w * 46, 11 - w * 7, w < 0.35 ? '#fff0b0' : w < 0.7 ? '#ffae4a' : '#e0502a', 0.9 * (1 - w) * (1 - much), 1.5, at, 0); }
  p.glow(0, -44, 90, '#ffa040', 0.5 * (1 - much), 1, at);
  for (let i = 0; i < 10; i++) { const w = (hash(i, 46) + time * 0.16) % 1; p.glow(Math.sin(w * 6 + i) * 14 + w * 40, -80 - w * 210, 18 + w * 46, much > 0.3 ? '#fff4e6' : '#b98a78', 0.32 * (1 - w) * (1 + much * 2), 1, at, 0); }
}
