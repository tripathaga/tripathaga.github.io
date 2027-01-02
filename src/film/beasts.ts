import { mix } from './numbers.ts';
import { blend, rgb, type At, type Rgb } from './gl.ts';
import type { Painter } from './painter.ts';
import { actor, inPicture, joints, LAID, smooth, thing, type Joints, type Lit, type Look, type Pose } from './act.ts';

/**
 * Animals, and the goddess who rides, in the same stuff as the people of the stories: dark shapes that move, with the light of their scene along one edge.
 * Lion and buffalo look to the right. Their feet stand at 0, 0, and a person beside them would be 206 high.
 */
type Q = readonly [number, number];
const INK: Rgb = [0.05, 0.03, 0.05], dark = (c: Rgb, t: number): Rgb => blend(c, INK, t), pale = (c: Rgb, t: number): Rgb => blend(c, [1, 0.86, 0.6], t);

/** A lion. `run` is how far it has gone in its stride; `leap` from 0, standing, to 1, in the air; `roar` opens the mouth. */
export function lion(p: Painter, at: At, lit: Lit, o: { run?: number; leap?: number; roar?: number; time?: number; alpha?: number; colour?: string; mane?: string } = {}): void {
  const { run = 0, leap = 0, roar = 0.5, time = 0, alpha = 1 } = o, c = rgb(o.colour ?? '#8c5426'), hair = rgb(o.mane ?? '#4c2414'), a = Math.sin(run), b = Math.cos(run), up = leap * 26 + Math.abs(a) * 3;
  const leg = (x: number, y: number, kx: number, fx: number, fy: number, back: boolean): readonly Q[] => back ? [[x, y], [x + 12 + kx * 0.3, y + 26], [x - 14 + kx * 0.6, (y + 26 + fy) / 2 + 4], [x + fx, fy - 4], [x + fx + 13, fy - 2]] : [[x, y], [x + 4 + kx * 0.5, (y + fy) / 2 - 4], [x + fx, fy - 5], [x + fx + 14, fy - 2]];
  thing(p, { ...at, y: at.y - up * at.sy }, lit, (s) => {
    const legs = (far: boolean): void => { const sg = far ? -1 : 1, t = far ? dark(c, 0.45) : c, sw = sg * a; s.limb(leg(-78 + (far ? 10 : 0), -64, mix(sw * 12, -26, leap), mix(sw * 24 - 4, -58 - (far ? 14 : 0), leap), mix(Math.min(0, -sg * b * 8 - 2), 12, leap), true), [20, 15, 8, 6, 5], t, { rim: far ? 0.4 : 1, round: [0.4, 1] }); s.limb(leg(40 + (far ? 10 : 0), -62, mix(-sw * 14, 40, leap), mix(-sw * 24, 66 + (far ? 16 : 0), leap), mix(Math.min(0, sg * b * 8 - 2), -34 - (far ? 10 : 0), leap), false), [17, 10, 6.5, 5.5], t, { rim: far ? 0.4 : 1, round: [0.4, 1] }); };
    s.limb([[-98, -72], [-128, -84 - 10 * Math.sin(time * 2)], [-142, -116], [-128, -146 - 8 * Math.sin(time * 2.4)]], [5, 4, 3, 3], c, { steps: 7 }); s.limb([[-132, -138], [-124, -152 - 8 * Math.sin(time * 2.4)], [-112, -160]], [3, 8, 2], hair);
    legs(true);
    s.loft(smooth([[-104, -66], [-92, -88], [-44, -94], [14, -98], [50, -112], [78, -126]]), smooth([[-102, -60], [-86, -42], [-38, -50], [14, -40], [46, -46], [74, -84]]), c);
    for (let i = 0; i < 4; i++) s.line([[2 + i * 5, -86 + i * 3], [8 + i * 5, -68], [2 + i * 6, -50 - i]], 1.3, dark(c, 0.5), 0.35);
    legs(false);
    // The mane: lock over lock, blown back.
    const hx = 88, hy = -124; for (let r = 2; r >= 0; r--) for (let i = 0; i < 11; i++) { const u = 1.75 + (i / 10) * 3.9, w = Math.sin(time * 2.2 + i + r) * 3, l = 26 + r * 13; s.limb([[hx + Math.cos(u) * 12, hy + Math.sin(u) * 12], [hx + Math.cos(u) * l * 0.7 - 4, hy + Math.sin(u) * l * 0.7], [hx + Math.cos(u) * l - 10 - r * 3 + w, hy + Math.sin(u) * l + 5]], [9, 7, 0.8], blend(hair, c, 0.1 + 0.16 * ((i + r) % 3)), { steps: 3, rim: r === 2 ? 0.9 : 0.35 }); }
    // The head: brow, muzzle and an open jaw.
    const open = 13 * roar; s.limb([[hx + 2, hy + 12], [hx + 20, hy + 19 + open * 0.7], [hx + 34, hy + 16 + open]], [8, 6, 3], dark(c, 0.3)); if (roar > 0.2) s.loft([[hx + 12, hy + 10], [hx + 26, hy + 8], [hx + 38, hy + 8]], [[hx + 12, hy + 12], [hx + 25, hy + 11 + open * 0.7], [hx + 33, hy + 12 + open * 0.8]], rgb('#6c1420'), { rim: 0 });
    s.loft(smooth([[hx - 14, hy - 12], [hx - 2, hy - 22], [hx + 13, hy - 17], [hx + 24, hy - 9], [hx + 38, hy - 6], [hx + 42, hy + 1]]), smooth([[hx - 14, hy + 6], [hx - 2, hy + 14], [hx + 12, hy + 14], [hx + 24, hy + 11], [hx + 36, hy + 9], [hx + 41, hy + 5]]), c);
    s.limb([[hx - 9, hy - 16], [hx - 14, hy - 26]], [6, 3], dark(c, 0.2), { steps: 3 }); s.line([[hx + 9, hy - 8], [hx + 15, hy - 5], [hx + 21, hy - 5]], 2.2, rgb('#ffe2a0'), 0.95, 3); s.line([[hx + 5, hy - 13], [hx + 14, hy - 11], [hx + 22, hy - 8]], 2, dark(c, 0.6), 0.8, 3); s.limb([[hx + 37, hy - 4], [hx + 42, hy - 1]], [3, 2.4], INK, { steps: 2, rim: 0 }); for (const x of [25, 35]) s.limb([[hx + x, hy + 9], [hx + x + 0.5, hy + 15]], [1.9, 0.5], rgb('#f8ecd0'), { steps: 2, rim: 0 });
  }, alpha);
}
/** A buffalo: a dark mountain of a back, and horns like a crescent Moon. `low` is how far the head goes down. */
export function buffalo(p: Painter, at: At, lit: Lit, o: { run?: number; low?: number; alpha?: number; time?: number } = {}): void {
  const { run = 0, low = 0.5, alpha = 1, time = 0 } = o, c = rgb('#1c1620'), hx = 124, hy = mix(-136, -74, low), a = Math.sin(run);
  thing(p, { ...at, y: at.y - Math.abs(a) * 4 * at.sy }, lit, (s) => {
    for (const far of [true, false]) { const g = far ? -1 : 1, t = far ? dark(c, 0.4) : c, d = far ? 14 : 0; s.limb([[-84 + d, -84], [-78 + d + g * a * 12, -46], [-90 + d + g * a * 24, -20], [-84 + d + g * a * 30, -3]], [26, 14, 8, 8], t, { rim: far ? 0.4 : 1, round: [0.4, 0.6] }); s.limb([[62 + d, -82], [64 + d - g * a * 16, -40], [62 + d - g * a * 26, -3]], [24, 10, 8], t, { rim: far ? 0.4 : 1, round: [0.4, 0.6] }); if (far) s.loft(smooth([[-116, -84], [-100, -124], [-40, -130], [20, -150], [62, -160], [98, hy - 18]]), smooth([[-112, -72], [-96, -50], [-30, -52], [30, -44], [74, -58], [102, hy + 26]]), c); }
    s.limb([[-114, -100], [-128, -70], [-122 + 6 * Math.sin(time * 2), -40]], [3, 2, 4], c);
    for (const far of [true, false]) { const d = far ? 10 : 0; s.limb([[hx - 14 + d, hy - 20], [hx - 44 + d, hy - 44], [hx - 52 + d, hy - 84], [hx - 24 + d, hy - 108]], [9, 8, 5, 1], rgb(far ? '#4a3c38' : '#8c7460'), { steps: 7 }); }
    s.loft(smooth([[hx - 30, hy - 26], [hx - 2, hy - 26], [hx + 22, hy + 4], [hx + 32, hy + 28]]), smooth([[hx - 24, hy + 22], [hx - 6, hy + 24], [hx + 8, hy + 34], [hx + 26, hy + 40]]), c); s.limb([[hx - 22, hy - 12], [hx - 44, hy - 4]], [6, 3], dark(c, 0.2), { steps: 3 }); s.line([[hx - 3, hy - 6], [hx + 4, hy - 1], [hx + 7, hy + 4]], 2.4, rgb('#ff8c50'), 0.95, 3);
  }, alpha);
}
/** An elephant, with a cloth and a seat on its back when `seat` is given. `walk` is how far it has gone. */
export function elephant(p: Painter, at: At, lit: Lit, o: { walk?: number; time?: number; alpha?: number; seat?: boolean; /** Where the tip of the trunk reaches, and how far it has got there, from 0 to 1. */ trunk?: readonly [number, number, number] } = {}): void {
  const { walk = 0, time = 0, alpha = 1, seat = true } = o, [tx, ty, tm] = o.trunk ?? [0, 0, 0], to = (x: number, y: number, u: number): [number, number] => [x + (200 + (tx - 200) * u - x) * tm, y + (-168 + (ty + 168) * u - Math.sin(u * 3.14) * 26 - y) * tm], c = rgb('#4a4048'), flap = Math.sin(time * 1.6) * 7, sway = Math.sin(time * 0.9) * 12;
  thing(p, at, lit, (s) => {
    const leg = (x: number, far: boolean, ph: number): void => { const w = Math.sin(walk + ph), l = Math.max(0, Math.cos(walk + ph)) * 8, t = far ? dark(c, 0.46) : c; s.limb([[x, -170], [x + 4 + w * 8, -90], [x + w * 20, -14 - l]], [33, 24, 22], t, { rim: far ? 0.35 : 1, round: [0.3, 0.5] }); for (let i = -1; i < 3; i++) s.line([[x + w * 20 - 10 + i * 9, -5 - l], [x + w * 20 - 6 + i * 9, -9 - l], [x + w * 20 - 2 + i * 9, -5 - l]], 2, pale(c, 0.5), 0.6, 2); };
    leg(-96, true, 1.6); leg(70, true, 4.7);
    s.limb([[-142, -206], [-160, -150], [-156 + sway * 0.3, -96]], [5, 4, 3], dark(c, 0.2)); s.limb([[-156 + sway * 0.3, -98], [-156 + sway * 0.4, -78]], [5, 1], INK);
    s.loft(smooth([[-144, -190], [-132, -244], [-70, -276], [0, -280], [64, -266], [110, -250]]), smooth([[-140, -176], [-124, -116], [-60, -98], [10, -98], [70, -112], [112, -160]]), c);
    for (let i = 0; i < 5; i++) s.line([[-120 + i * 8, -190 + i * 12], [-112 + i * 9, -160 + i * 10], [-118 + i * 12, -130 + i * 5]], 1.3, dark(c, 0.5), 0.34);
    leg(-112, false, 0); leg(56, false, 3.1);
    // The head, and a trunk that swings.
    const tusk = (d: number, t: Rgb): void => s.limb([[168 + d, -196], [190 + d, -176], [222 + d, -184]], [7, 5, 1], t); tusk(8, rgb('#a8947c'));
    s.limb([[176, -214], [200, -168], to(198 + sway * 0.4, -104, 0.4), to(204 + sway, -52, 0.76), to(226 + sway * 1.4, -36, 1)], [26, 17, 11, 8, 6], c, { right: [22, 15, 10, 7, 5], steps: 9 }); if (tm < 0.05) for (let i = 0; i < 9; i++) { const y = -176 + i * 13; s.line([[192 - i * 0.6, y], [200, y + 3], [209 - i * 0.9, y]], 1.2, dark(c, 0.5), 0.5, 3); }
    s.loft(smooth([[92, -262], [116, -302], [150, -308], [182, -282], [200, -236]]), smooth([[96, -170], [122, -164], [152, -172], [176, -182], [192, -206]]), c); tusk(0, rgb('#f0e0c0'));
    s.line([[166, -232], [173, -228], [181, -230]], 2, rgb('#ffe0b0'), 0.9, 3); s.line([[162, -240], [172, -240], [182, -236]], 1.6, dark(c, 0.6), 0.6, 3);
    s.loft(smooth([[138, -282], [112 - flap * 0.4, -286], [82 - flap, -256], [78 - flap, -214], [96 - flap * 0.6, -180]]), smooth([[138, -270], [134, -244], [126, -218], [118, -196], [102 - flap * 0.6, -178]]), dark(c, 0.2));
    // Painted brow, cloth and seat.
    for (let i = 0; i < 7; i++) { const u = i / 6; s.limb([[126 + u * 62, -296 + Math.abs(u - 0.4) * 30 + u * 26], [127 + u * 62, -295 + Math.abs(u - 0.4) * 30 + u * 26]], [3, 3], rgb(i % 2 ? '#e8b45a' : '#c8445c'), { steps: 1, rim: 0 }); }
    if (seat) { const red = rgb('#8c2430'), gold = rgb('#e8b45a'); s.loft(smooth([[-92, -276], [-94, -230], [-90, -170], [-88, -128]]), smooth([[34, -280], [44, -236], [46, -176], [42, -130]]), red); for (let i = 0; i < 6; i++) s.line([[-76 + i * 20, -270], [-74 + i * 20, -200], [-70 + i * 20, -136]], 1.4, i % 2 ? dark(red, 0.5) : pale(red, 0.3), 0.5); for (const y of [-142, -152, -262]) s.line([[-90, y], [-24, y + 3], [42, y]], y === -142 ? 5 : 2, gold, 0.9); for (let i = 0; i < 16; i++) s.limb([[-84 + i * 8.2, -128], [-84 + i * 8.2, -116 + 2 * Math.sin(time * 3 + i)]], [1.4, 2.4], gold, { steps: 1, rim: 0.4 });
      s.loft([[-66, -318], [-64, -300], [-58, -276]], [[18, -318], [16, -300], [10, -276]], rgb('#9c6a30')); s.line([[-66, -316], [-24, -313], [18, -316]], 3, gold, 1); for (const x of [-60, 12]) s.limb([[x, -314], [x, -388]], [2, 2], gold, { steps: 2 }); s.loft(smooth([[-24, -424], [-44, -412], [-64, -396], [-74, -380]]), smooth([[-24, -424], [-4, -412], [16, -396], [26, -380]]), red); s.line([[-74, -381], [-24, -376], [26, -381]], 3.4, gold, 1); s.limb([[-24, -424], [-24, -436]], [4, 1], gold, { steps: 3 }); }
  }, alpha);
}
/** A crocodile that lies in the water like a log: little of it shows, and a slit of an eye. `gape` opens the jaws. It looks to the left. */
export function crocodile(p: Painter, at: At, lit: Lit, o: { gape?: number; time?: number; alpha?: number } = {}): void {
  const { gape = 0, time = 0, alpha = 1 } = o, c = rgb('#232a24'), w = Math.sin(time * 1.4) * 4;
  thing(p, { ...at, sx: -at.sx }, lit, (s) => {
    s.loft(smooth([[-196, -10 + w], [-150, -22 + w * 0.6], [-90, -36], [-10, -44], [50, -38], [84, -40]]), smooth([[-196, -6 + w], [-150, -2 + w * 0.5], [-90, 2], [-10, 4], [50, 2], [84, -10]]), c);
    for (let i = 0; i < 17; i++) { const x = -170 + i * 13.4, y = -14 - 30 * Math.sin(Math.min(1, (i + 2) / 13) * 1.57) + w * Math.max(0, 1 - i / 6) * 0.7; s.limb([[x, y + 3], [x + 1, y - 6 - (i % 2) * 2.4]], [5.4, 0.8], dark(c, 0.1), { steps: 2, rim: 0.9 }); }
    for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) s.line([[-110 + i * 15, -24 + r * 11], [-104 + i * 15, -28 + r * 11], [-98 + i * 15, -24 + r * 11]], 1.3, pale(c, 0.3), 0.4, 2);
    const j = gape * 30; s.loft(smooth([[72, -12], [110, -8 + j * 0.3], [158, -4 + j * 0.8]]), smooth([[72, 0], [110, 2 + j * 0.4], [156, 1 + j * 0.9]]), dark(c, 0.15));
    s.loft(smooth([[70, -38], [90, -47], [102, -40], [130, -27 - j * 0.3], [164, -22 - j * 0.5], [170, -14 - j * 0.5]]), smooth([[70, -10], [90, -8], [104, -9], [130, -11 - j * 0.2], [160, -11 - j * 0.45], [169, -12 - j * 0.5]]), c);
    for (let i = 0; i < 9; i++) { const x = 110 + i * 6.2; s.limb([[x, -11 - j * 0.2 * (i / 8) * 2], [x + 0.6, -5 - j * 0.2 * (i / 8) * 2]], [1.6, 0.4], rgb('#d8ccb0'), { steps: 1, rim: 0 }); }
    s.line([[84, -41], [90, -43.6], [96, -41]], 2.6, rgb('#ffcf70'), 0.95, 3); s.line([[82, -45], [90, -48], [99, -43]], 2, dark(c, 0.5), 0.9, 3);
  }, alpha);
}

const arm = (from: Q, angle: number, long = 62): readonly Q[] => { const e: Q = [from[0] + Math.cos(angle - 0.34) * long * 0.52, from[1] - Math.sin(angle - 0.34) * long * 0.52]; return [from, e, [from[0] + Math.cos(angle) * long, from[1] - Math.sin(angle) * long]]; };
export const DURGA: Look = { dress: 'sari', cloth: '#8c1c30', hem: '#f0c068', over: '#a8283c', style: 'crown', gold: true, skin: '#a86a28', hair: '#1a0c14' };
/** More arms than two: fans of them on both sides of the body, each with its weapon. */
export function arms(p: Painter, at: At, j: Joints, lit: Lit, skin: string, far: boolean, o: { time?: number; alpha?: number; n?: number } = {}): void {
  const c = far ? dark(rgb(skin), 0.3) : rgb(skin), steel = rgb('#c8ccd8'), gold = rgb('#e8b45a'), wood = rgb('#5c3420'), n = o.n ?? 4, time = o.time ?? 0, from = far ? j.shoulder2 : j.shoulder;
  thing(p, at, lit, (s) => {
    for (let i = 0; i < n; i++) {
      const a = (far ? 0.35 : 1.45) + (i / Math.max(1, n - 1)) * 1.5 + Math.sin(time * 1.1 + i) * 0.03, q = arm(from, a, 66), h = q[2]!, d: Q = [Math.cos(a), -Math.sin(a)], kind = (i + (far ? 4 : 0)) % 8, pt = (u: number, v = 0): Q => [h[0] + d[0] * u - d[1] * v, h[1] + d[1] * u + d[0] * v];
      if (kind === 0) { s.limb([pt(-30), pt(50)], [1.8, 1.6], wood, { steps: 2 }); for (const v of [-8, 0, 8]) s.limb([pt(50, v * 0.5), pt(60, v), pt(76 - Math.abs(v), v)], [2, 1.8, 0.4], steel, { steps: 3 }); }
      else if (kind === 1 || kind === 5) s.limb([pt(2), pt(28, 2), pt(56, 9)], [2, 4.4, 0.6], steel, { steps: 5 });
      else if (kind === 2) for (let k = 0; k < 12; k++) { const u = (k / 12) * 6.283 + time * 2, v = u + 0.56; s.limb([[h[0] + d[0] * 14 + Math.cos(u) * 12, h[1] + d[1] * 14 + Math.sin(u) * 12], [h[0] + d[0] * 14 + Math.cos(v) * 12, h[1] + d[1] * 14 + Math.sin(v) * 12]], [2, 2], gold, { steps: 1 }); }
      else if (kind === 3) s.loft(smooth([pt(-4, -2), pt(8, -9), pt(20, -5), pt(26, 0)]), smooth([pt(-4, 2), pt(8, 8), pt(20, 4), pt(26, 1)]), rgb('#e8dcc8'));
      else if (kind === 4) { s.line([pt(6, -40), pt(14, -14), pt(14, 14), pt(6, 40)], 3.4, wood, 1, 5); s.line([pt(6, -39), pt(4, 0), pt(6, 39)], 1, rgb('#f0e0c0'), 0.8, 2); }
      else if (kind === 6) s.limb([pt(-6), pt(24), pt(42)], [2.4, 4, 8], rgb('#7c5a38'), { steps: 3 });
      else s.limb([pt(-20), pt(40), pt(52)], [1.3, 1.3, 0.4], steel, { steps: 2 });
      s.limb(q, [6.6, 5, 3.2], c, { rim: far ? 0.7 : 1 }); s.line([pt(-10, -4.4), pt(-10, 4.4)], 2.2, gold, 1, 1);
    }
  }, o.alpha ?? 1);
}
/** Durga on her lion. `pose` is what her own two arms do. */
export function rides(p: Painter, at: At, lit: Lit, o: { time?: number; run?: number; leap?: number; roar?: number; alpha?: number; pose?: Pose; look?: Look; fog?: readonly [Rgb, number] } = {}): Joints {
  const { time = 0, leap = 0.6, alpha = 1 } = o, k = 1.3, up = (leap * 26 + Math.abs(Math.sin(o.run ?? 0)) * 3) * k, look = { ...DURGA, ...o.look }, seat: At = { x: at.x - 14 * at.sx, y: at.y - (up + 50) * at.sy, sx: at.sx * 1.28, sy: at.sy * 1.28 };
  const pose: Pose = { hip: [-4, -52], knee: [34, -46], foot: [30, -2], knee2: [28, -44], foot2: [20, -4], lean: 0.02, curl: 0.06, head: 0.1, near: [66, -120], far: [44, -150], open: 0.2, ...o.pose }, j = joints(pose, look), skin = look.skin!;
  // Her hair flies behind her.
  thing(p, seat, lit, (s) => { for (let i = 0; i < 9; i++) { const w = Math.sin(time * 2.6 + i * 0.7) * 9; s.limb([[j.head[0] - 8, j.head[1] - 4 + i * 2], [j.head[0] - 44, j.head[1] + i * 6 + w * 0.4], [j.head[0] - 86 - i * 3, j.head[1] - 6 + i * 11 + w]], [4, 5, 0.8], i % 2 ? [0.08, 0.04, 0.07] : [0.14, 0.07, 0.08], { steps: 5, rim: 0.5 }); } }, alpha);
  arms(p, seat, j, lit, skin, true, { time, alpha });
  lion(p, { x: at.x, y: at.y, sx: at.sx * k, sy: at.sy * k }, lit, { ...(o.run !== undefined ? { run: o.run } : {}), leap, roar: o.roar ?? 0.6, time, alpha });
  arms(p, seat, j, lit, skin, false, { time, alpha });
  return actor(p, seat, look, pose, lit, { time, alpha, ...(o.fog ? { fog: o.fog } : {}) });
}

export const SHIVA: Look = { dress: 'dhoti', cloth: '#a8642c', hem: '#3c1c10', top: 'bare', style: 'locks', skin: '#8c98b4', hair: '#2c1c1c' };
/** Shiva as he lies down before her: on his back, the ash on his skin, a snake, the crescent in his hair, his eyes half closed. `eyes` from 0 to 1 opens them a little. */
export function shivaLies(p: Painter, at: At, lit: Lit, o: { time?: number; alpha?: number; lift?: number } = {}): void {
  const { time = 0, alpha = 1, lift = 0 } = o, breath = Math.sin(time * 0.9) * 0.6, pose: Pose = { ...LAID, hip: [0, -13], lean: -1.52, curl: 0.03 + lift * 0.1, head: 0.04 + lift * 0.3, near: [-30, -6], far: [-52, -40 - lift * 14], open: 0.8 };
  // The trident lies behind him.
  thing(p, at, lit, (s) => { const wood = rgb('#6c4428'), iron = rgb('#b8c0cc'); s.limb([[-150, -2], [0, -4], [150, -2]], [2.2, 2.2, 2.2], wood, { steps: 3 }); for (const v of [-1, 0, 1]) s.limb([[150, -2 + v * 2], [166, -2 + v * 11], [190 - Math.abs(v) * 8, -2 + v * 10]], [2.2, 2, 0.5], iron, { steps: 4 }); }, alpha);
  actor(p, { ...at, y: at.y - breath * at.sy }, SHIVA, pose, lit, { time, alpha, between: () => { thing(p, at, lit, (s) => {
    const j = joints(pose, SHIVA), skin = rgb('#3c2414'); for (let i = 0; i < 5; i++) s.line([[j.hip[0] + 2 + i * 9, -25 + i * 0.6], [j.hip[0] + 6 + i * 9, -14], [j.hip[0] + 1 + i * 9, -3]], 3, skin, 0.8);
    s.line([[j.chest[0] + 10, j.chest[1] - 13], [j.neck[0] + 8, j.neck[1] - 4], [j.neck[0] + 4, j.neck[1] + 8]], 4.6, rgb('#1c4034'), 1); s.limb([[j.chest[0] + 10, j.chest[1] - 13], [j.chest[0] + 20, j.chest[1] - 24 + Math.sin(time) * 2], [j.chest[0] + 14, j.chest[1] - 32]], [2.6, 3, 4], rgb('#1c4034'));
    for (let i = 0; i < 7; i++) s.limb([[j.chest[0] + 20 - i * 3, j.chest[1] - 12 + i * 3.4], [j.chest[0] + 20.6 - i * 3, j.chest[1] - 12 + i * 3.4]], [2.1, 2.1], rgb('#6c3420'), { steps: 1, rim: 0.6 });
    s.line([[j.head[0] - 20, j.head[1] - 20], [j.head[0] - 30, j.head[1] - 12], [j.head[0] - 30, j.head[1]]], 4, rgb('#fff4d0'), 1); }, alpha); } });
}

/** Somebody made of salt: only the shape of a person, without a face, and a thousand grains that catch the light. `gone` from 0 to 1: the grains leave it and there is water. */
export function salt(p: Painter, at: At, lit: Lit, pose: Pose, o: { gone?: number; time?: number; alpha?: number } = {}): void {
  const { gone = 0, time = 0, alpha = 1 } = o, j = joints(pose), c: Rgb = [0.84, 0.88, 0.94], g = 1 - gone * 0.55, r = (n: number): number => { const q = Math.sin(n * 127.1) * 43758.5; return q - Math.floor(q); };
  const parts: readonly [readonly Q[], readonly number[]][] = [[[j.shoulder2, j.elbow2, j.far], [7, 5, 3.4]], [[j.hip, j.knee2, j.foot2, [j.foot2[0] + 12, j.foot2[1] + 3]], [12, 8, 5, 3]], [[j.hip, j.waist, j.chest, j.neck], [13, 11, 15, 6]], [[j.neck, j.head, j.top], [6, 12, 7]], [[j.hip, j.knee, j.foot, [j.foot[0] + 12, j.foot[1] + 3]], [13, 9, 5.4, 3]], [[j.shoulder, j.elbow, j.near], [7.6, 5.6, 3.6]]];
  thing(p, at, lit, (s) => { for (const [q, w] of parts) s.limb(q, w.map((v) => v * g), c, { alpha: 1 - gone }); }, alpha);
  let n = 0; for (const [q, w] of parts) for (let i = 0; i < q.length - 1; i++) for (let m = 0; m < 9; m++) { n++; const t = r(n), side = (r(n + 0.3) - 0.5) * 1.7, x = mix(q[i]![0], q[i + 1]![0], t) + side * mix(w[i]!, w[i + 1]!, t) * (1 + gone * 4), y = mix(q[i]![1], q[i + 1]![1], t) + side * 3 + gone * gone * 60 * r(n + 0.7), [u, v] = inPicture(at, [x, y]); p.glow(u, v, (1.6 + 2.4 * r(n + 0.5)) * at.sy, '#ffffff', alpha * (1 - gone) * (0.35 + 0.65 * Math.max(0, Math.sin(time * 2.2 + n * 1.7))), 1.4); }
}
