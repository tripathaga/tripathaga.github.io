import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { blend, rgb, type At, type Rgb } from './gl.ts';
import { path, type Painter } from './painter.ts';
import { TREES } from './plates2.ts';
import { bird } from './jahnu.ts';
import { DUSK, river, spot, wrap, type Eye } from './plain.ts';
import { ages, approach, LATE } from './hastina.ts';
import { touchable, type Moving } from './things.ts';

/** The king and the river. `s` is the second of the whole film. */
const sky = (...c: string[]) => c.map(rgb);
const MOONLIT = sky('#070c26', '#121f48', '#29396a', '#55608c', '#55608c'), GREY = sky('#3f5878', '#8a98a8', '#d8c8b4', '#f2dcb4', '#f2dcb4');
const HER = 264, WATER = 662, HANDS = WATER - 203 * 0.92;
/** Seven times she goes to the water, and each time takes so long. */
const FIRST = 254, EACH = 2.1;
const place = (i: number): [number, number] => [195 + (i - 3) * 47, 196 - Math.cos((i - 3) * 0.42) * 62];

export function shantanu(p: Painter, m: Moving): void {
  const { s, time, look, answer } = m;
  const night = ease(240, 245.5, s) * (1 - ease(280, 284.5, s)), later = ease(280, 284.5, s), late = ease(296, 300, s), gone = 49.5 + (s - 239) * 0.25 + time * 0.1;
  const eye: Eye = { x: 195 - look * 50, pitch: 0 }, round = Math.min(7, Math.max(0, (s - FIRST) / EACH));
  // The eye comes slowly nearer to the two, and goes back when he is left alone.
  const close = (0.5 * ease(250, 268, s) + 0.5 * ease(269, 272.5, s)) * (1 - ease(277, 283, s));
  p.near(195 + Math.sin((s - 250) * 0.3) * 16, 404, 1 + 0.21 * close, close);
  const tone = (a: Rgb, b: Rgb, c: Rgb) => blend(blend(a, b, ease(240, 245.5, s)), c, later);
  p.sky(DUSK.map((c, i) => blend(tone(c, MOONLIT[i]!, GREY[i]!), LATE[i]!, late)), [0.24, 0.44, 0.58]);
  // The sun has gone down in the middle of the river, and there the Moon comes up.
  p.glow(eye.x + 20, 550, 340, '#ff9a50', 0.7 * (1 - ease(239, 243, s)));
  const moon = mix(540, 318, ease(241, 248.5, s)) - ease(248, 282, s) * 44;
  if (night > 0) {
    for (let i = 0; i < 60; i++) p.glow(195 + (hash(i, 11) - 0.5) * p.wide * 2.1 - look * 10, hash(i, 12) ** 1.3 * 430, 1.4 + hash(i, 13) * 1.8, '#e6ecff', night * (0.3 + 0.5 * Math.sin(time * (1 + hash(i, 14)) + i) ** 2));
    p.glow(eye.x + 69, moon, 240, '#cfdcff', 0.5 * night); phase(p, eye.x + 69, moon, 30, round % 1, night);
  }
  const dry = ease(284.5, 288.4, s) * (1 - ease(292, 295, s));
  const haze = blend(tone(rgb('#a85e5c'), rgb('#3c4870'), rgb('#cfc4b0')), rgb('#f2dcaa'), late);
  const land: [Rgb, Rgb, Rgb] = [haze, tone(rgb('#5a4650'), rgb('#26345a'), rgb('#93986c')), tone(rgb('#33283c'), rgb('#101a38'), rgb('#5f6c40'))];
  river(p, eye, { gone, time, half: 620, far: tone(rgb('#f0a468'), rgb('#5a6a98'), rgb('#dcd8c4')), mid: tone(rgb('#8a5a70'), rgb('#24356a'), rgb('#7aa4a2')), deep: tone(rgb('#241f4a'), rgb('#0a1230'), rgb('#215a66')), light: tone(rgb('#ffe0b0'), rgb('#cfe0ff'), rgb('#ffffff')), land, sand: 420, night: Math.max(0.4 * (1 - later), 0.84 * night), marks: 1 - dry });
  trees(p, eye, gone, time, haze, 0.35 + 0.3 * night);
  // The Moon's path on the water.
  if (night > 0) for (let i = 0; i < 46; i++) { const d = ((i + 0.5) / 46) ** 1.6, y = 504 + d * 330, w = (8 + d * 64) * (0.5 + hash(i, 15)); p.glow(eye.x + 69 + Math.sin(time * 1.2 + i * 2.4) * w * 0.5, y, w, '#e8eeff', night * ease(242, 247, s) * (0.24 + 0.4 * Math.sin(time * (1.6 + hash(i, 16)) + i) ** 2), 0.09, undefined, 0); }
  const g: At = { x: -look * 36, y: 0, sx: 1, sy: 1 };
  if (dry > 0) { bed(p, eye, dry, time); wall(p, m, g, dry); }
  if (s > 296.5) approach(p, m, g, haze);
  // King and son are left behind with their bank, as far as the picture is wide.
  const stay = 1 - ease(297, 300, s), slide = -(p.wide + 200) * ease(297, 301, s);
  spit(p, g, tone(rgb('#9a6a5c'), rgb('#3a466a'), rgb('#d9bf8c')), tone(rgb('#4a3038'), rgb('#161f40'), rgb('#8f744c')), slide);

  // He speaks only the eighth time.
  const speaks = Math.max(ease(271, 271.8, s) * (1 - ease(281.6, 282.6, s)), answer('king') * 0.9 * (s < 254 ? 0 : 1));
  const kx = 76 + g.x * 1.1 + round * 2.4 + 26 * ease(271, 272, s) * (1 - ease(283, 285, s)) + slide, him: At = { x: kx, y: 676, sx: 0.96, sy: 0.96 * (1 + Math.sin(time * 1.3) * 0.005) }, dusk: readonly [Rgb, number] = [rgb('#1a2450'), 0.2 * night];
  p.glow(kx, 590, 150, night > 0.5 ? '#8fb0ff' : '#ffe0b0', 0.16);
  p.plate('king', him, { alpha: 1 - speaks, fog: dusk }); p.plate('kingSpeaks', him, { alpha: speaks, fog: dusk });
  if (stay > 0.5) touchable('king', kx, 590, 62);
  if (speaks > 0 && s > 270.5 && s < 276) for (let k = 0; k < 3; k++) { const w = ((s - 271) / 2.4 - k * 0.22); if (w > 0 && w < 1) p.ring(kx + 60, 520, 20 + w * 420, 7, '#ffe0a0', (1 - w) * 0.5); }

  if (s < 284) { herself(p, m, g, speaks); } else if (s < 301) given(p, m, g, slide);
  ages(p, m);
}

/** With every child the Moon goes from full to dark and back to full. */
function phase(p: Painter, x: number, y: number, r: number, f: number, alpha: number): void {
  const lit = Math.cos(f * 6.2832), out: number[] = [], c = [...rgb('#fdf6e2'), 1];
  p.glow(x, y, 60, '#fff6dc', 0.8 * alpha * (0.5 + 0.5 * lit), 1, undefined, 0);
  p.oval(x, y, r, r, rgb('#2c3a6c'), alpha * 0.75);
  for (let i = 0; i <= 32; i++) { const a = -Math.cos((i / 32) * Math.PI), h = Math.sqrt(1 - a * a) * r; out.push(x + (f < 0.5 ? -h : -h * lit), y + a * r, ...c, x + (f < 0.5 ? h * lit : h), y + a * r, ...c); }
  p.strip('phase', out, alpha);
}
function trees(p: Painter, eye: Eye, gone: number, time: number, haze: Rgb, much: number): void {
  for (let i = 33; i >= 0; i--) { const side = i % 2 ? 1 : -1, z = 2.4 + wrap((i / 34) * 11 - gone, 11), at = spot(eye, side * (1150 + hash(i, 42) * 1300), z); if (Math.abs(at.x - 195) > p.wide + 80) continue; p.plate('broad', { x: at.x, y: at.y + 2, sx: side * (1 + Math.sin(time + i) * 0.01), sy: 1 }, { part: [i % TREES, TREES], size: (250 + hash(i, 43) * 120) * at.size, fog: [haze, Math.min(0.9, much + z / 16)], alpha: Math.min(1, (13.4 - z) * 0.6, (z - 2.4) * 3) }); }
}
/** The tongue of sand where he stands. */
function spit(p: Painter, g: At, light: Rgb, dark: Rgb, slide: number): void {
  const left = 195 - p.wide - 20, tip = 172 + g.x * 1.1 + slide, out: number[] = [];
  if (tip <= left) return;
  for (let i = 0; i <= 22; i++) { const u = i / 22, x = mix(left, tip, u), k = (1 - u ** 3) ** 0.5; out.push(x, 678 - 16 * k + Math.sin(u * 14) * 2, ...light, 1, x, 680 + 34 * k + Math.sin(u * 9) * 3, ...dark, 1); }
  p.strip('spit', out);
  p.line(out.filter((_, i) => i % 12 === 0).map((x, i) => [x, out[i * 12 + 7]! + 1] as const), 2, '#fff2d0', 0.5);
}

/** She stands up out of the water; seven lights go down and come up as stars; the eighth she keeps. */
function herself(p: Painter, { s, time, answer }: Moving, g: At, speaks: number): void {
  const up = ease(243.8, 248.6, s), off = ease(277.6, 281.8, s), here = up * (1 - off), x = HER + g.x * 0.8, grace = answer('devi');
  if (here > 0) {
    // First a column of water, then a woman.
    const column = Math.max(1 - ease(246, 249, s), off);
    p.glow(x, 500, 260, '#bfe6ff', 0.5 * here * (1 + grace * 0.6), 1.2);
    p.her(path([x - 90, 700, 90], [x - 40, 660, 60], [x + 24, 600, 44], [x - 16, 520, 34], [x + 12, 440, 26], [x - 6, mix(660, 360, here), 14], [x, mix(650, 330, here), 4]), { time: time * 1.4, alpha: 0.34 * column * here, come: 1, curl: 12, part: 0.5 });
    p.plate('devi', { x: x + Math.sin(time * 0.8) * 2, y: WATER + 4, sx: 0.92 * mix(1.5, 1, here), sy: 0.92 * here * (1 + Math.sin(time * 1.2) * 0.006) }, { alpha: here * Math.min(1, here * 1.6) });
    for (let k = 0; k < 3; k++) { const w = (time * 0.24 + k / 3) % 1; p.glow(x, WATER + 6, 60 + w * 170, '#dff2ff', 0.3 * (1 - w) * here, 0.13, undefined, 0); }
    for (let i = 0; i < 16; i++) { const w = (hash(i, 31) + time * 0.2) % 1; p.glow(x + (hash(i, 32) - 0.5) * 170, WATER - w * 330, 3.4, '#e4f6ff', Math.sin(w * 3.14) * here * (0.6 + grace)); }
    if (up > 0.7 && off < 0.3) touchable('devi', x, 440, 84);
  }
  const star = (i: number, a: number) => { const [sx, sy] = place(i); p.glow(sx + g.x * 0.3, sy, 26, '#bcd6ff', 0.6 * a); p.glow(sx + g.x * 0.3, sy, 7 + Math.sin(time * 2 + i) * 1.2, '#ffffff', a, 1.4); };
  const end = 1 - ease(281, 284, s), joy = answer('seven');
  for (let i = 0; i < 7; i++) {
    const u = (s - FIRST - i * EACH) / EACH;
    if (u <= 0) break;
    if (u >= 1) { star(i, end * (1 + joy)); continue; }
    const hold = ease(0, 0.25, u), sink = ease(0.3, 0.62, u), rise = ease(0.68, 1, u), [sx, sy] = place(i);
    if (u < 0.66) { const y = mix(HANDS, WATER + 4, sink), a = hold * (1 - ease(0.58, 0.66, u)); p.glow(x, y, 60, '#ffe2a0', 0.8 * a); p.glow(x, y, 15, '#ffffff', a); }
    if (u > 0.56) { const w = (u - 0.56) / 0.44; for (const late of [0, 0.25]) if (w > late) p.glow(x, WATER + 6, 30 + (w - late) * 190, '#fff0cc', 0.55 * (1 - w), 0.16, undefined, 0); }
    if (rise > 0) { for (let k = 0; k < 9; k++) { const v = Math.max(0, rise - k * 0.035); p.glow(mix(x, sx + g.x * 0.3, v) + Math.sin(v * 3.14) * 30, mix(WATER, sy, v), 15 - k * 1.2, k ? '#9fc8ff' : '#ffffff', (1 - k / 9) * 0.9); } }
    seasons(p, i, Math.sin(u * 3.14), time);
  }
  if (s > FIRST + EACH && s < 281) touchable('seven', place(1)[0], place(1)[1] + 14, 70);
  // The eighth.
  const eighth = ease(269, 270.4, s);
  if (eighth > 0 && s < 284) {
    const away = ease(278, 283, s), ex = mix(x, 195 + 40, away), ey = mix(HANDS, 506, away), k = mix(1, 0.24, away), shake = speaks * (1 - ease(273, 276, s)) * Math.sin(time * 17) * 2;
    p.glow(ex + shake, ey, 110 * k, '#ffcf70', 0.85 * eighth); p.glow(ex + shake, ey, 22 * k, '#ffffff', eighth * (1 - ease(282.4, 284, s)));
    for (let i = 0; i < 8; i++) { const a = time * 0.9 + i * 0.785; p.glow(ex + Math.cos(a) * 34 * k, ey + Math.sin(a) * 12 * k, 4 * k + 1, '#ffe8b0', eighth * 0.8 * (1 - away)); }
  }
}
/** A year goes by: flowers, rain, mist. */
function seasons(p: Painter, i: number, much: number, time: number): void {
  const w = p.wide * 2 + 60, kind = i % 3;
  for (let k = 0; k < (kind === 2 ? 7 : 26); k++) {
    const u = (hash(k, 51 + i) + time * (kind === 1 ? 1.5 : 0.14)) % 1, x = 195 - w / 2 + hash(k, 61 + i) * w;
    if (kind === 1) p.line([[x - u * 40, u * 760 - 30], [x - u * 40 - 4, u * 760 + 24]], 1.3, '#cfe0ff', 0.42 * much);
    else if (kind === 0) p.glow(x + Math.sin(time + k) * 20, u * 700, 5, k % 2 ? '#ffb0a0' : '#ffe0a0', 0.8 * much * Math.sin(u * 3.14));
    else p.glow(195 - w / 2 + wrap(hash(k, 71) * w + time * 20, w), 500 + (k % 4) * 40, 190, '#aebfe0', 0.34 * much, 0.24, undefined, 0);
  }
}

/** The bed, when something holds her back. Only threads of her are left in it. */
function bed(p: Painter, eye: Eye, dry: number, time: number): void {
  const w = p.wide + 20, a = Math.min(1, dry * 1.3), c = (x: string) => [...rgb(x), a];
  p.strip('dry', ([['#d9c08c', 584], ['#c9a468', 640], ['#a87c4c', 760], ['#7a5636', 1000]] as const).flatMap(([x, y]) => [195 - w, y, ...c(x), 195 + w, y, ...c(x)]));
  for (let i = 0; i < 40 * Math.min(2.6, p.wide / 195); i++) { const d = hash(i, 81), y = 592 + d ** 1.3 * 240, x = 195 + (hash(i, 82) - 0.5) * w * 2; p.line([[x, y], [x + 14 + d * 40, y + 1 + hash(i, 83) * 3]], 1 + d * 1.6, i % 2 ? '#8a6238' : '#f4e2b0', 0.5 * a); }
  for (const k of [-1, 0.2, 1.3]) p.line(Array.from({ length: 16 }, (_, i) => { const u = i / 15, y = 586 + u * u * 270; return [eye.x + (k * 120 + Math.sin(u * 7 + k * 3) * 30) * (1 + u * 1.3), y] as const; }), 5, '#9fd0d4', a * (0.7 + 0.2 * Math.sin(time * 2 + k)));
}

/** Years later her water stands still, and behind a wall of arrows there is a boy. */
function wall(p: Painter, { s, time, answer }: Moving, g: At, dry: number): void {
  const w = p.wide + 20, fell = ease(292, 294.4, s), n = Math.round(54 * (w / 195)), glad = answer('arrows');
  if (s > 284.8 && fell < 1) {
    // She is held back: her water stands high behind the arrows.
    const high = 46 * dry, c = (x: string, a = 1) => [...rgb(x), a * Math.min(1, dry * 2)];
    p.strip('held', [195 - w, 584 - high, ...c('#d4ece6'), 195 + w, 584 - high, ...c('#d4ece6'), 195 - w, 586 - high * 0.6, ...c('#6fb0b4'), 195 + w, 586 - high * 0.6, ...c('#6fb0b4'), 195 - w, 588, ...c('#2c6c78'), 195 + w, 588, ...c('#2c6c78')]);
    for (let i = 0; i < 26; i++) p.glow(195 + (hash(i, 91) - 0.5) * 2 * w, 588 - high * hash(i, 92), 10, '#ffffff', dry * 0.6 * Math.sin(time * 2 + i) ** 2, 0.3);
    for (let i = 0; i < n; i++) {
      // From his side to the other, one after another. At the end the river takes them.
      const u = (i + 0.5) / n, x = 195 + w - u * 2 * w + g.x, flew = Math.min(1, Math.max(0, (s - 285 - u * 4.2) / 0.3)), lean = (hash(i, 93) - 0.5) * 9, top = 496 + hash(i, 94) * 18, away = fell * (0.6 + hash(i, 95));
      if (flew <= 0) continue;
      const dy = (1 - flew) * -120 + away * 70, dx = (1 - flew) * 110 + away * (hash(i, 96) - 0.5) * 90, a = flew * (1 - fell), quiver = Math.sin(time * 30 + i) * (1 - Math.min(1, (s - 285 - u * 4.2) / 1.2)) * 3 + glad * Math.sin(time * 26 + i) * 4;
      p.line([[x + dx, 590 + dy], [x + dx + lean + quiver, top + dy]], 2, i % 2 ? '#6a4028' : '#4a2a20', a);
      for (const k of [-1, 1]) p.line([[x + dx + lean + quiver, top + dy + 13], [x + dx + lean + quiver + k * 4, top + dy]], 2.2, '#fff0d0', a);
    }
    if (s > 286.4 && s < 291.6) touchable('arrows', 130 + g.x, 548, 60);
  }
}
/** His father sees him, and she brings him by the hand. */
function given(p: Painter, { s, time }: Moving, g: At, slide: number): void {
  const shown = ease(284.6, 285.4, s) * (1 - ease(290.2, 291, s)), bx = 312 + g.x;
  if (shown > 0) { p.glow(bx, 570, 110, '#ffe6b0', 0.4 * shown); p.plate('archer', { x: bx - Math.max(0, Math.sin(time * 7)) * 2, y: 660, sx: -0.98, sy: 0.98 }, { alpha: shown }); touchable('son', bx, 585, 54); }
  // When he sees his father he is gone. Then she brings him by the hand.
  if (s > 290.2 && s < 292) for (let i = 0; i < 22; i++) { const v = (s - 290.2) / 1.8, a = i * 0.285; p.glow(bx + Math.cos(a) * v * 90, 585 + Math.sin(a) * v * 90, 7 * (1 - v) + 1, '#fff0c0', 1 - v); }
  const up = ease(291.2, 293, s) * (1 - ease(296.4, 298.4, s)), x = 276 + g.x * 0.8;
  if (up > 0) {
    p.glow(x, 480, 250, '#dff6ff', 0.55 * up, 1.2);
    p.plate('devi', { x: x + 20 + Math.sin(time * 0.8) * 2, y: WATER + 6, sx: 0.92 * mix(1.5, 1, up), sy: 0.92 * up }, { alpha: Math.min(1, up * 1.5) });
    for (let k = 0; k < 3; k++) { const v = (time * 0.24 + k / 3) % 1; p.glow(x + 20, WATER + 8, 60 + v * 170, '#ffffff', 0.3 * (1 - v) * up, 0.13, undefined, 0); }
    touchable('devi', x + 20, 430, 76);
  }
  const come = ease(292, 293, s), walk = ease(293.8, 296.6, s), yx = mix(x - 52, 142 + g.x, walk) + slide;
  if (come > 0) { p.plate('youth', { x: yx, y: 680 - Math.abs(Math.sin(time * 6)) * 4 * (walk > 0 && walk < 1 ? 1 : 0), sx: -1, sy: 1 }, { alpha: come }); touchable('son', yx, 600, 50); }
  for (let i = 0; i < 4; i++) bird(p, 120 + Math.cos(time * 0.35 + i * 1.5) * (110 + i * 30), 230 + i * 20 + Math.sin(time * 0.4 + i) * 16, 8 + i, time * 4.4 + i * 2, '#4a5458', ease(284, 286, s) * 0.8);
}
