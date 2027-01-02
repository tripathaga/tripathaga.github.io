import { mix } from './numbers.ts';
import { ease, hash } from './brush.ts';
import { around, blend, HERE, rgb, within, type At, type Rgb } from './gl.ts';
import { between, path, type Painter } from './painter.ts';
import { clouds, fall, fallenAt, FALLS } from './fall.ts';
import { add, CROWD, LOOK, MAN, TOE, type PlateName } from './plates.ts';
import { altar, drinks, hold, inside, lifted, outside } from './jahnu.ts';
import { ride } from './ride.ts';
import { ghat } from './ghat.ts';
import { plain, risen } from './plain.ts';
import { shantanu } from './shantanu.ts';
import { hastina } from './hastina.ts';
import { crossed, ferry, nowadays, prays } from './sita.ts';
import { days } from './days.ts';
import { HARIDWAR, RUNS } from './times.ts';
import { things, touchable, type Moving } from './things.ts';

/**
 * The film as one shot, without a cut. The visitor's finger moves it.
 * Everything below depends only on `s`, where the film is, and `time`, which makes water shimmer and stars twinkle while it rests.
 */
/** The fall takes this much longer than the same stretch would without it, so everything after it is counted from here. */
export const SHIFT = 5.5;
/** In his hair the finger turns her round and round, and hardly brings her on. So it is again inside Jahnu, for a shorter while. */
export const lost = (s: number): number => Math.max(ease(36, 37.5, s - SHIFT) * (1 - ease(43, 45, s - SHIFT)), 0.7 * ease(94.5, 95.5, s) * (1 - ease(98, 99, s)));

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
const HAZE: Rgb = rgb('#eebf98');

/** Which plates each part needs, so that they are painted before they are seen. */
export const NEEDS: readonly PlateName[] = ['foot', 'shell', 'crack', 'vimana', 'moon', 'land', 'man', 'shadow', 'crescent', 'outside', 'rocks', 'far', 'crowd', 'chariot', 'horse',
  'altar', 'jahnu', 'handOld', 'peaks', 'deodar', 'sangam', 'sage', 'woman', 'handNew', 'broad', 'boat', 'low', 'grove', 'maitreya', 'vidura', 'deer', 'town', 'steps', 'gates', 'folk', 'today', 'priest',
  'dolphin', 'gharial', 'hut', 'melons', 'reeds', 'king', 'kingSpeaks', 'devi', 'archer', 'youth', 'city', 'balarama', 'mound', 'forest', 'ferry', 'sita', 'palms',
  'fort', 'trunk', 'walkers', 'ashram', 'pushpaka', 'swan', 'harsha', 'harshaPlain', 'diadem', 'hall', 'heap', 'monkey', 'tents', 'bathers', 'pours',
  'houses', 'parasol', 'harishchandra', 'queen', 'queenGlad', 'rohita', 'gods', 'ramananda', 'kabirLies', 'kabirSits', 'poet', 'pyre', 'wood', 'tends', 'gateway',
  'bay', 'raja', 'rajaPlain', 'asks', 'mother', 'buyer', 'keeper', 'loom', 'talkers', 'embrace', 'arch', 'emperor', 'courtiers', 'reciter', 'pair', 'doors',
  'buddha', 'buddhaReach', 'monks', 'nun', 'cottage', 'stakes', 'tower', 'labour', 'ashoka', 'ashokaLifts', 'ashokaParts', 'bodhi', 'branch', 'vase', 'ship', 'rack', 'climber', 'store', 'patela', 'drum', 'keepers', 'cane', 'lifts', 'liftsRed', 'liftsGold', 'skyline', 'roofs',
  'rock', 'blocks', 'carving', 'bearers', 'palmTrees', 'nouka', 'bhagiLooks', 'bhagiPrays', 'padma', 'sluice', 'bangla',
  'kash', 'clay', 'puja', 'himavat', 'mena', 'gangaGirl', 'umaGirl', 'shiva', 'uma', 'menaAsks', 'children', 'lashed', 'suratha', 'samadhi', 'medhas', 'rides', 'buffalo', 'durga', 'eyes', 'earthen', 'surathaPrays', 'samadhiPrays', 'mansion', 'protima', 'strawed', 'clayed', 'potter', 'pandal', 'lampstand', 'boron', 'crane', 'frame',
  'lamplit', 'kalika', 'golden', 'asuras', 'kaliWild', 'lies', 'kaliAlone', 'pot', 'scholar', 'scholarMakes', 'plasterer', 'kaliClay', 'liesClay', 'kali', 'clerk', 'page', 'bajra', 'singer', 'prasad', 'girl', 'prasadPrays', 'trolley', 'kalighat', 'hall', 'kaliQuiet',
  'launch', 'mandir', 'advaitaGives', 'advaita', 'singers', 'shachiGlad', 'boyUp', 'boyOpen', 'offerings', 'shachiLaughs', 'gaj', 'victorSits', 'teaches', 'pupils', 'nitai', 'madhai', 'madhaiPrays', 'jagai', 'gauraOpen', 'shachiHolds', 'shachiWeeps', 'gauraPrays', 'barber', 'monkPrays', 'monkStaff', 'bharati', 'monkUp', 'nitaiAsks', 'dola', 'digs'];

/** Going to another time: from where, how far on, and whether it is back. The film itself already stands where it goes. */
export interface Trip { from: number; t: number; back: boolean }
export function shoot(p: Painter, m: Moving, trip?: Trip | null): void {
  p.begin();
  things.length = 0;
  let [dark, grain] = [0.35, 0.15];
  if (trip) {
    const k = ease(0.34, 0.66, trip.t);
    if (k < 1) picture(p, { ...m, s: trip.from });
    if (k > 0) { if (k < 1) p.keep(); things.length = 0; picture(p, m); if (k < 1) p.lay(1 - k); }
    things.length = 0;
    days(p, m, trip.t, trip.back);
  } else {
    [dark, grain] = picture(p, m);
    const run = RUNS.find((x) => m.s > x.from && m.s < x.to);
    if (run) days(p, m, (m.s - run.from) / (run.to - run.from), run.back);
    glints(p, m.time);
  }
  p.finish(dark, grain);
}
/** The film at one second. Says how dark the edges of the picture are, and how strong its grain. */
function picture(p: Painter, m: Moving): [number, number] {
  const film = m.s;
  // The way after the chariot is counted in seconds of the whole film.
  if (film >= 86.4) {
    const k = WAY.findIndex((x) => film < x.to + x.over), now = WAY[k]!, next = WAY[k + 1];
    join(p, next && now.over ? ease(now.to - now.over, now.to + now.over, film) : 0, () => { now.draw(p, m); }, () => { next?.draw(p, m); });
    return [mix(0.4, 0.3, ease(106, 109, film)) + 0.06 * ease(182, 185, film) * (1 - ease(217, 222, film)) + 0.06 * ease(240, 245, film) * (1 - ease(280, 284, film)), 0.15];
  }
  const falling = film > FALLS.from && film < FALLS.to;
  if (falling) fall(p, m);
  m = { ...m, s: film < FALLS.to ? Math.min(film, 13.4) : film - SHIFT };
  const { s } = m;
  if (film < 13.4 || (!falling && s < 36.5)) above(p, m);
  clouds(p, film, m.time);
  // Out of the cave, and the valley is there.
  join(p, ease(54, 56.2, s), () => {
    if (s > 46) light(p, m);
    if (s > 33.5) hair(p, m);
  }, () => { valley(p, m); });
  return [0.46 - 0.14 * ease(15, 20, film) + 0.1 * ease(34, 38, s) - 0.1 * ease(50, 56, s), 0.12 + 0.05 * ease(55, 58, s)];
}

type Later = typeof import('./later.ts');
let later: Later | null = null;
/** Until the later stretches have come, the film goes only this far: just before today's Shringverpur melts into Prayag. */
export const EDGE = 387.9;
export async function fetchLater(learn?: (words: Later['words']) => void): Promise<void> { const first = !later; later = await import('./later.ts'); add(later); if (first) learn?.(later.words); }
const then = (name: Exclude<keyof Later, 'plates' | 'even' | 'larger' | 'words'>) => (p: Painter, m: Moving): void => { later?.[name](p, m); };

/** What follows what after the chariot. Around `to` one scene melts into the next, from `over` seconds before it to as many after. */
const WAY: readonly { to: number; over: number; draw: (p: Painter, m: Moving) => void }[] = [
  { to: 93.3, over: 0, draw: drinks }, { to: 101.9, over: 1.1, draw: inside }, { to: 108.6, over: 1.2, draw: outside },
  { to: 129.7, over: 1.1, draw: (p, m) => { ride(p, m); if (m.s > 128.3) hold(p, m); } }, { to: 144.9, over: 0, draw: lifted }, { to: HARIDWAR.from, over: 0, draw: ride },
  { to: 209.8, over: 0, draw: leaves }, { to: 238.6, over: 1.4, draw: plain }, { to: 302, over: 0, draw: shantanu }, { to: 343.5, over: 1.2, draw: hastina },
  { to: 356.6, over: 1.1, draw: ferry }, { to: 367.4, over: 1.4, draw: prays }, { to: 378.2, over: 1.5, draw: crossed }, { to: 389.4, over: 1.4, draw: nowadays },
  { to: 408.9, over: 1.2, draw: then('meeting') }, { to: 428, over: 1.4, draw: then('walk') }, { to: 447.9, over: 1.2, draw: then('flight') }, { to: 469.1, over: 1.2, draw: then('gives') }, { to: 487, over: 1.6, draw: then('tents') }, { to: 507.2, over: 1.6, draw: then('bathe') },
  { to: 531.1, over: 1.2, draw: then('kashi') }, { to: 546.8, over: 1.3, draw: then('gift') }, { to: 559.2, over: 1.3, draw: then('exile') }, { to: 573.6, over: 1.3, draw: then('parting') }, { to: 606.1, over: 1.2, draw: then('burning') },
  { to: 622.6, over: 1.3, draw: then('loom') }, { to: 656.1, over: 1.2, draw: then('steps') }, { to: 669, over: 1.3, draw: then('court') }, { to: 681.4, over: 1.3, draw: then('lane') }, { to: 708.1, over: 1.2, draw: then('verses') }, { to: 745.6, over: 1.5, draw: then('tonight') },
  { to: 766.1, over: 1.2, draw: then('east') }, { to: 782, over: 1.3, draw: then('village') }, { to: 797.5, over: 1.3, draw: then('builders') }, { to: 830.1, over: 1.2, draw: then('crosses') }, { to: 845.5, over: 1.3, draw: then('remorse') }, { to: 861, over: 1.3, draw: then('daughter') },
  { to: 873, over: 1.3, draw: then('branch') }, { to: 886.6, over: 1.3, draw: then('ship') }, { to: 901.1, over: 1.2, draw: then('parts') }, { to: 920, over: 1.3, draw: then('godown') }, { to: 940.1, over: 1.2, draw: then('fleet') }, { to: 965, over: 1.5, draw: then('evening') }, { to: 985.8, over: 1.4, draw: then('dawn') },
  { to: 1000, over: 1.3, draw: then('rock') }, { to: 1010, over: 1.3, draw: then('stone') }, { to: 1030, over: 1.3, draw: then('carry') }, { to: 1043.5, over: 1.2, draw: then('fork') }, { to: 1056, over: 1.3, draw: then('led') }, { to: 1068, over: 1.3, draw: then('mistakes') }, { to: 1081, over: 1.3, draw: then('calls') },
  { to: 1096, over: 1.2, draw: then('turns') }, { to: 1118, over: 1.2, draw: then('bed') }, { to: 1134, over: 1.4, draw: then('gates') }, { to: 1150.6, over: 1.4, draw: then('bengal') },
  { to: 1171, over: 1.2, draw: then('autumn') }, { to: 1185.4, over: 1.3, draw: then('sisters') }, { to: 1197.2, over: 1.3, draw: then('taken') }, { to: 1210, over: 1.3, draw: then('kailasa') }, { to: 1220, over: 1.3, draw: then('asks') }, { to: 1233, over: 1.2, draw: then('comesHome') },
  { to: 1253.6, over: 1.3, draw: then('wood') }, { to: 1262, over: 1.2, draw: then('light') }, { to: 1275.2, over: 1.3, draw: then('slays') }, { to: 1299, over: 1.2, draw: then('sandbank') }, { to: 1320, over: 1.2, draw: then('regatta') },
  { to: 1338.4, over: 1.3, draw: then('maker') }, { to: 1354, over: 1.3, draw: then('nine') }, { to: 1372, over: 1.3, draw: then('nights') }, { to: 1381.2, over: 1.3, draw: then('farewell') }, { to: 1391, over: 1.3, draw: then('into') }, { to: 1405, over: 1.3, draw: then('after') },
  { to: 1424, over: 1.3, draw: then('wanes') }, { to: 1443.6, over: 1.3, draw: then('bathes') }, { to: 1457, over: 1.3, draw: then('fury') }, { to: 1473, over: 1.3, draw: then('blood') }, { to: 1491, over: 1.3, draw: then('dances') }, { to: 1504, over: 1.3, draw: then('scholar') }, { to: 1521.4, over: 1.3, draw: then('wall') },
  { to: 1542, over: 1.3, draw: then('shapes') }, { to: 1557, over: 1.3, draw: then('ledger') }, { to: 1573.6, over: 1.3, draw: then('sings') }, { to: 1587.6, over: 1.3, draw: then('fence') }, { to: 1612, over: 1.3, draw: then('enters') }, { to: 1627, over: 1.3, draw: then('tall') }, { to: 1642.6, over: 1.3, draw: then('oldbed') },
  { to: 1655.4, over: 1.3, draw: then('pyres') }, { to: 1672, over: 1.3, draw: then('given') },
  // Nabadwip: today, before his birth and as a boy, as a teacher, as a monk, and today again.
  { to: 1691, over: 1.3, draw: then('waters') }, { to: 1709, over: 1.3, draw: then('shout') }, { to: 1732, over: 1.3, draw: then('eclipse') }, { to: 1754, over: 1.3, draw: then('mischief') },
  { to: 1768, over: 1.3, draw: then('victory') }, { to: 1797, over: 1.3, draw: then('praise') }, { to: 1811, over: 1.3, draw: then('blow') }, { to: 1823, over: 1.3, draw: then('spade') },
  { to: 1841, over: 1.3, draw: then('leaves') }, { to: 1859, over: 1.3, draw: then('shaven') }, { to: 1876, over: 1.3, draw: then('yamuna') }, { to: 1893, over: 1.3, draw: then('motherComes') },
  { to: 1911, over: 1.3, draw: then('pond') }, { to: 1925, over: 1.3, draw: then('banks') }, { to: Infinity, over: 0, draw: then('dol') },
];

/** One scene, with a camera of its own. What is seen from near is also touched there. */
function scene(p: Painter, draw: () => void): void {
  const from = things.length;
  p.camera = { x: 0, y: 0, size: 1 };
  draw();
  const { x, y, size } = p.camera;
  for (const q of things.slice(from)) { q.x = (q.x - 195) * size + 195 + x; q.y = (q.y - 422) * size + 422 + y; q.r *= size; }
  p.camera = { x: 0, y: 0, size: 1 };
}
/** One picture melts into another. Of the two, the one that is seen more can be touched. */
function join(p: Painter, t: number, a: () => void, b: () => void): void {
  if (t < 1) scene(p, a);
  if (t <= 0) return;
  const before = things.splice(0);
  if (t < 1) p.keep();
  scene(p, b);
  if (t < 1) p.lay(1 - t);
  if (t < 0.5) things.splice(0, things.length, ...before);
}

/** Haridwar. At the end its steps go up out of the picture, and the eye goes down to the water. */
function leaves(p: Painter, m: Moving): void {
  const up = risen(m.s);
  p.camera = { x: 0, y: -up, size: 1 };
  ghat(p, m);
  p.camera = { x: 0, y: 0, size: 1 };
  if (m.s > 206) { things.length = 0; plain(p, m, 606 - up); }
}

/** A small ring passes over whatever answers a touch, one at a time, so that the visitor sees where to put a finger. */
function glints(p: Painter, time: number): void {
  const kinds = [...new Set(things.map((x) => x.id))], turn = time / 2.6, id = kinds[Math.floor(turn) % Math.max(1, kinds.length)];
  const at = things.findLast((x) => x.id === id && Math.abs(x.x - 195) < p.wide && x.y > 40 && x.y < 760), w = turn % 1;
  if (at) p.ring(at.x, at.y, 12 + w * Math.min(70, at.r * 0.8), 1.8, '#ffe9b8', Math.sin(w * Math.PI) ** 2 * 0.42);
}

/** Fire: tongues that lean and leap, and sparks. */
function fires(p: Painter, at: At, time: number, leap: number): void {
  for (const [k, [x, y]] of ([[-42, -5], [40, -6], [-23, 9], [25, 10]] as const).entries()) {
    p.glow(x, y - 6, 34 + leap * 20 + 3 * Math.sin(time * 9 + k), '#ff8a3a', 0.55, 0.8, at, 0);
    p.glow(x, y + 1, 30, '#ffb060', 0.4, 0.25, at, 0);
    for (let i = 0; i < 9; i++) {
      const w = (hash(i, 90 + k) + time * (1.1 + hash(i, 95 + k) * 0.8)) % 1, high = (17 + leap * 22) * (0.7 + hash(k, 99) * 0.5);
      p.glow(x + Math.sin(time * 6 + i * 2 + w * 5) * 2.6 * w + (hash(i, 97) - 0.5) * 7 * (1 - w), y - w * high, (7 - w * 4.5) * (1 + leap * 0.4), w < 0.35 ? '#fff0b0' : w < 0.7 ? '#ffae4a' : '#e0502a', 0.85 * (1 - w * 0.8), 1.5, at, 0);
    }
    for (let i = 0; i < 3; i++) { const w = (hash(i, 101 + k) + time * 0.45) % 1; p.glow(x + Math.sin(w * 9 + i) * 7, y - 12 - w * (50 + leap * 50), 1.8, '#ffc070', 1 - w, 1, at); }
  }
}
/** A kite far off, beating its wings now and then. */
function bird(p: Painter, x: number, y: number, size: number, beat: number, alpha: number): void {
  const wing = Math.sin(beat) * (Math.sin(beat * 0.13) > 0.2 ? 0.55 : 0.1) + 0.1, c = [...rgb('#2a1a2a'), 0.85 * alpha];
  p.strip('bird', [-1, -0.45, 0, 0.45, 1].flatMap((u) => { const a = Math.abs(u), up = y - size * (a ** 0.7) * wing * 1.3 + a * a * size * 0.25; return [x + u * size, up, ...c, x + u * size, up + size * 0.3 * (1 - a) + 0.5, ...c]; }));
}

/** From the first thread of light down to the man who asked for her. */
function above(p: Painter, { s, time, look, answer }: Moving): void {
  let k = skies.findIndex(([at]) => at > s);
  if (k < 1) k = k === 0 ? 1 : skies.length - 1;
  const [a, b] = [skies[k - 1]!, skies[k]!], f = ease(a[0], b[0], s);
  // While she still falls, the sky belongs to the fall.
  if (s <= 11.4 || s >= 23.5) p.sky(a[1].map((c, i) => blend(rgb(c), rgb(b[1][i]!), f)), [0, 1, 2].map((i) => mix(a[2][i]!, b[2][i]!, f)) as [number, number, number]);

  // The eye draws back from the toe; then the toe is left far above, until only its light remains: there Dhruva stands.
  const leave = s >= 20 ? 1 : 0, small = mix(1, 0.025, leave ** 0.55);
  const source: [number, number] = [mix(TOE[0], 226, leave), mix(TOE[1], 46, leave)];
  // The ground trembles when the foot touches it. Then all this is left above, faster and faster.
  const hit = Math.max(0, s - 8.4), tremble = s > 8.4 ? Math.exp(-hit * 1.5) * 9 : 0, left = s > 11.4 && s < 20 ? fallenAt(s) * 104 : 0;
  const view: At = within({ x: source[0] - TOE[0] * small - look * 46 + Math.sin(hit * 46) * tremble, y: source[1] - TOE[1] * small + Math.cos(hit * 39) * tremble - left, sx: small, sy: small }, around(TOE[0], TOE[1], mix(1.5, 1, ease(4, 10, s)) + 0.06 * ease(8.4, 8.7, s) * Math.exp(-hit)));
  const lit = s < 20 ? ease(4.2, 7, s) : 0;
  const open = ease(8.4, 9.6, s);
  p.plate('shell', view, { alpha: s < 20 ? ease(4.6, 8, s) : 0 });
  // The foot comes down from far above, and touches.
  const down = -560 * (1 - ease(4.2, 8.4, s)) ** 1.4 * (s < 8.4 ? 1 : 0) + Math.sin(hit * 9) * Math.exp(-hit * 2.2) * 5;
  p.plate('foot', within(view, { x: 0, y: down, sx: 1, sy: 1 }), { alpha: lit });
  p.plate('crack', view, { alpha: (s < 20 ? open : 0) * (0.85 + 0.15 * Math.sin(time * 5)), show: [0.5, 0.5, 0.05 + open * 0.75] });

  // The first thread. It stops, waits, and is the light in which the foot is seen.
  const come = mix(0.68, 1, ease(0, 4.2, s)), tip = along(THREAD, come);
  const touch: [number, number] = [view.x + TOE[0] * view.sx, view.y + TOE[1] * view.sy];
  const hang = 1 - ease(4.6, 7, s);
  p.glow(tip[0], tip[1] * 0.62, 190, '#2a4a66', 0.35 * hang, 1.8);
  p.her(THREAD, { time, alpha: 0.42 * hang, come, whole: true, part: 0.24 });

  // She: poured from the toe, falling through the sky, then far off above the dry land.
  const turn = s >= 20 ? 1 : 0, far = ease(21.5, 27.5, s), poured = s < 20 ? 1 - ease(12.3, 13.3, s) : 1;
  const here = touch[1];
  let way = between(POUR.map(([x, y, w]) => [x + (touch[0] - TOE[0]), y + (here - TOE[1]), w] as const), FALL, turn);
  const near = ease(26, 34.4, s);
  // The light stands over the man, and comes nearer.
  const drop: [number, number] = [mix(214, 206, near), mix(232, 300, near)];
  const front = path([mix(300, 330, near), -60, mix(36, 120, near)], [mix(262, 290, near), 40, mix(20, 80, near)], [226, mix(140, 170, near), mix(8, 34, near)], [drop[0], drop[1], 1]);
  way = between(way, front, far);
  // Whatever she is turning into, she begins at her light.
  const [ox, oy] = [(touch[0] - way[0]![0]) * (1 - far), (touch[1] - way[0]![1]) * (1 - far)];
  way = way.map(([x, y, w], i) => [x + ox * (1 - i / 7) + (1 - turn) * ((view.x + TOE[0] * view.sx) - TOE[0]), y + oy * (1 - i / 7), w] as const);
  const end = way[7]!;
  if (open > 0 && turn < 1) p.glow(touch[0], touch[1] - 4, 150, '#ffcf78', 0.75 * open * (1 - turn * 0.5));
  const spark = s < 11.8 ? mix(1, 1.5, open) : 1;
  const [hx, hy] = s < 5 ? tip : touch;
  p.glow(hx, hy, 62 * spark, '#ffe9b0', 0.6 * (1 - far));
  p.glow(hx, hy, 17 * spark, '#ffffff', 1 - far);

  if (s < 20) {
    // Water bursts through the crack, and light with it.
    const burst = Math.max(answer('foot') * 0.7, open * Math.exp(-hit * 0.16));
    if (burst > 0.02) for (let i = 0; i < 46; i++) {
      const life = (hash(i, 31) + time * (0.5 + hash(i, 32) * 0.6)) % 1, a = (hash(i, 33) - 0.5) * 2.5, v = 120 + hash(i, 34) * 320;
      p.glow(touch[0] + Math.sin(a) * v * life, touch[1] - Math.cos(a) * v * 0.55 * life + 420 * life * life, 9 + hash(i, 35) * 9, i % 3 ? '#fff2cc' : '#9fdcf0', burst * (1 - life) * 0.9);
    }
    if (lit > 0.3) {
      // Light runs round the gold at his ankle when he is touched.
      const ring = answer('foot');
      if (ring > 0) for (let i = 0; i < 26; i++) { const u = i / 25; p.glow(view.x + mix(104, 262, u) * view.sx, view.y + (118 + down + Math.sin(u * Math.PI) * 26) * view.sy, 26, '#ffdf90', ring * (0.5 + 0.5 * Math.sin(time * 16 - i * 0.9))); }
      touchable('foot', view.x + 200 * view.sx, view.y + (230 + down) * view.sy, 130);
    } else if (s < 5) touchable('thread', tip[0], tip[1] * 0.6, 90);
  }

  // A dry land rises, and one man on it.
  const land = ease(22, 27, s);
  if (land > 0) {
    const close = mix(1.02, 1.62, near), at = around(MAN[0], MAN[1] - 20, close, -look * 70, mix(620, 0, land) - 30 * near);
    p.plate('land', at);
    const his = within(at, { x: MAN[0], y: MAN[1], sx: 1, sy: 1 });
    // As the light comes nearer, his shadow grows darker and shorter.
    p.plate('shadow', within(his, { x: 0, y: 0, sx: mix(1, 0.72, near), sy: mix(1, 0.9, near) }), { alpha: mix(0.5, 0.66, near) });
    fires(p, his, time, answer('bhagiratha'));
    // He stands, and sways a little with the wind and the years.
    p.plate('man', within(his, { x: Math.sin(time * 0.9) * 0.7, y: 0, sx: 1, sy: 1 + Math.sin(time * 1.7) * 0.008 + answer('bhagiratha') * 0.05 }));
    touchable('bhagiratha', his.x, his.y - 26 * his.sy, 92);
    // Evening clouds go over, and kites turn in the last light.
    for (let i = 0; i < 7; i++) { const w = 130 + hash(i, 41) * 170, x = ((hash(i, 42) * 1400 + time * (5 + hash(i, 43) * 9)) % (p.wide * 2 + 700)) - p.wide - 155; p.glow(x - look * 40, 90 + i * 34, w, i % 2 ? '#e08a6a' : '#8a5a78', 0.2 * land, 0.16, HERE, 0); }
    for (let i = 0; i < 5; i++) bird(p, 250 - look * 55 + Math.cos(time * 0.32 + i * 1.3) * (90 + i * 26), 250 + i * 17 + Math.sin(time * 0.32 + i * 1.3) * 22, 7 + i, time * 4 + i * 2, land);
    // Dust on the dry wind.
    for (let i = 0; i < 9; i++) { const x = ((hash(i, 4) * 900 + time * (26 + i * 11)) % (p.wide * 2 + 300)) + 45 - p.wide; p.glow(x, 450 + i * 42 + (1 - land) * 620, 130, '#f2c48a', 0.09 * land, 0.2); }
  }
  p.her(way, { time, alpha: mix(0.5, 0.46, turn) * ease(8.8, 9.8, s) * poured, come: ease(8.8, 12.4, s) ** 0.8, curl: mix(12, 16, turn), part: mix(1, 0.4, far), width: mix(0.85, 1, near) });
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

let unwound = Infinity;
/** His hair closes over her. Round and round. Then one lock opens, and the hair is ice. */
function hair(p: Painter, { s, time, spin, rich, look, answer }: Moving): void {
  const caught = ease(33.8, 37, s), free = ease(44.6, 49.4, s);
  const swim = caught * (1 - free), x = mix(mix(206, MIDDLE[0], caught), 207, free) - look * 40 * caught + Math.sin(s * 1.1 + time * 0.25) * 16 * swim, y = mix(mix(300, MIDDLE[1], caught), 452, free) + Math.cos(s * 0.8 + time * 0.2) * 14 * swim;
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

  const round = (s - 34) * 0.115 + time * 0.02 + spin * 0.06;
  const twist = mix(3.8, 0.24, free);
  const going = round + Math.max(0, s - 48) ** 1.6 * 0.3;
  p.hair(x, y, size, { ice: ease(46, 50, s), going, twist, turn: 0, straight: free, alpha: on * (1 - ease(54.2, 55.4, s)), floor: ease(47.5, 49.5, s), part: rich });

  // The river floor of the cave is she herself, unwound.
  const river = ease(47.4, 50.4, s);
  if (river > 0) floor(p, s, time, x, size, river);
  const inner = mix(1.9, Math.log(Math.max(6.7, 76 * size)), ease(44.4, 48, s));
  const outer = Math.log(p.wide * 1.5 + 800);
  const turns = -going * 5.45;
  // To which side she unwinds is chosen once, when the lock begins to open. Chosen anew in each picture it would leap.
  if (free === 0 || Math.abs(unwound - turns) > 12.6) unwound = nearest(-1 + turns, Math.PI / 2);
  p.coil(x, y + 24 * free, {
    twist: mix(5.45, 0, free), turn: mix(-1 + turns, unwound, free), spread: mix(0, 0.62, free), straight: free,
    from: mix(outer - 0.05, inner, ease(34.4, 38.6, s)), to: outer, alpha: mix(0.24, 0.16, river) * ease(34, 35.4, s) * (1 - ease(51.5, 54, s)), time,
  });
  const wake = answer('caught');
  if (s > 36 && s < 47) {
    touchable('caught', x, y, 70);
    if (wake > 0) for (let k = 0; k < 4; k++) { const w = (1 - wake + k / 4) % 1; p.ring(x, y, 20 + w * 330, 5, '#ffe6a8', (1 - w) * wake * 0.6); }
  }
  p.glow(x, y, 100 * (1 + wake), '#ffe6a8', 0.62 * ease(35.5, 38, s) * (1 - ease(46.5, 49, s)));

  // The young Moon he wears.
  const young = ease(36.6, 39, s) * (1 - ease(45, 46.6, s)), away = ease(44.4, 46.8, s);
  if (young > 0) {
    const at: At = { x: 296 + away * 150, y: 196 - away * 160 + Math.sin(time * 0.6) * 2, sx: 1 + away * 0.6, sy: 1 + away * 0.6 };
    const shine = answer('crescent');
    at.x -= look * 24;
    p.glow(at.x, at.y, 100 * (1 + shine), '#dbe8ff', (0.6 + shine * 0.4) * young);
    if (shine > 0) { p.glow(at.x, at.y, 190 * shine, '#ffffff', shine, 0.03); p.glow(at.x, at.y, 7, '#ffffff', shine, 24 * shine); }
    if (young > 0.5) touchable('crescent', at.x, at.y, 52);
    p.plate('crescent', at, { alpha: young });
  }
  const ice = ease(47.5, 49.5, s) * (1 - ease(54, 55.2, s));
  p.icicles(x, y, size, ice);
  if (ice > 0) {
    // Drops fall from the icicles and catch the light. Touched, they all ring and shed a shower.
    const chime = answer('ice'), wide = 62 * Math.min(size, 3.2);
    for (let i = 0; i < 16 + chime * 30; i++) {
      const u = hash(i, 111) * 2 - 1, w = (hash(i, 112) + time * (0.6 + hash(i, 113) * 0.5)) % 1, top = y - Math.sqrt(1 - u * u * 0.9) * wide * 1.1 + 20 * size;
      p.glow(x + u * wide, top + w * w * 420, 5 + chime * 4, '#f2fcff', ice * (1 - w) * 0.9, 1 + w * 3);
      if (chime > 0) p.glow(x + u * wide, top, 26 * chime, '#ffffff', chime * Math.max(0, Math.sin(time * 14 + i * 2)));
    }
    if (ice > 0.6) touchable('ice', x, y - wide, Math.max(60, wide * 0.7));
  }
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
function light(p: Painter, { s, time, look }: Moving): void {
  p.sky(['#cfe4ee', '#dfe6e4', '#f7e6cf', '#e9f1f2', '#cfe0e2'].map(rgb), [0.3, 0.46, 0.62]);
  const near = around(207, 440, mix(0.9, 1.5, ease(46, 55, s)), -look * 20);
  p.plate('outside', near);
  p.glow(214, 392, 150, '#fff0c8', mix(0.2, 0.7, ease(51, 54, s)) + 0.03 * Math.sin(time), 1, near);
}

const EYE = 240, LEVEL = 500, VX = 206;
/** A dry valley. He drives ahead, she fills it behind him, and people come to see. */
function valley(p: Painter, { s, time, look, answer }: Moving): void {
  const t = s - 55.2, gone = t * 2, sway = Math.sin(t * 0.62) * 30, rest = ease(68, 72, s), coming = (84.4 - s - SHIFT) * 2 + 1.2, drown = ease(77.8, 80.7, s);
  const bob = Math.sin(time * 1.1) * 2.5 + Math.sin(t * 2.1) * 2 + Math.sin(time * 30) * 3 * drown;
  p.sky(DAWN, [0.3, 0.5, 0.72]);
  const back: At = { x: sway * 0.5 - look * LOOK * 0.5, y: bob * 0.4 - 6, sx: 1, sy: 1 }, sun = mix(0.55, 0.8, rest);
  p.glow(206, 350, 300, '#ffd38c', sun, 1, back);
  p.glow(206, 352, 40, '#fff3d2', 1, 1, back);
  p.plate('far', back);
  p.glow(206, 400, 330, '#ffd9a0', 0.5 + 0.35 * rest, 0.9, back, 0);
  const level = LEVEL + bob, vx = VX + sway - look * 80, w = p.wide + 10;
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
  const row: { z: number; draw: (z: number) => void }[] = [];
  const DEPTH = 15, EACH = 2.5;
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1, z = 0.36 + ((i * EACH * 0.5 - gone) % DEPTH + DEPTH) % DEPTH;
    row.push({ z, draw: () => {
      const size = 1 / z, much = Math.min(0.86, Math.max(0, (z - 1.4) / 12) ** 0.62), at: At = { x: vx + side * (250 + hash(i, 2) * 90) * size, y: level + (EYE + 6) * size, sx: side * size, sy: size * (0.82 + hash(i, 6) * 0.3) };
      if (Math.abs(at.x - 195) > p.wide + 12 && Math.sign(at.x - 195) === side) return;
      p.spur(i, at, HAZE, much, Math.min(1, (DEPTH - z) * 0.9));
    } });
  }
  const PEOPLE = 26, WAY = 13;
  for (let i = 0; i < PEOPLE; i++) {
    const side = hash(i, 11) < 0.5 ? -1 : 1, z = 0.55 + ((hash(i, 12) * 0.9 + i) / PEOPLE * WAY - gone + WAY * 9) % WAY;
    row.push({ z, draw: () => {
      // They come down towards her as she passes.
      const x = vx + (side * (238 + hash(i, 13) * 120 + Math.max(0, z - 2) * 16)) / z;
      const tall = 172 * (0.86 + hash(i, 14) * 0.26) / z;
      const foot = level + EYE / z + 2, hop = joy * Math.abs(Math.sin(time * (5 + hash(i, 15) * 2) + i)) * 22;
      if (joy > 0) for (let k = 0; k < 4; k++) { const w = (hash(k, i) + time * 0.7) % 1; p.glow(x - side * w * 90 / z, foot - tall * 0.8 - Math.sin(w * 3.14) * 70 / z + w * tall * 0.7, 9 / z + 2, k % 2 ? '#ff9a5a' : '#ffe27a', joy * (1 - w)); }
      if (z < 4 && z > 0.8) touchable('people', x, foot - tall * 0.5, tall * 0.4);
      p.plate('crowd', { x, y: foot - hop / z + Math.sin(time * (1.3 + hash(i, 15)) + i) * 0.8 / z, sx: -side, sy: 1 }, { part: [Math.floor(hash(i, 16) * CROWD) % CROWD, CROWD], size: tall, fog: [HAZE, Math.min(0.6, Math.max(0, (z - 2) / 12))], alpha: Math.min(1, (WAY - z) * 0.8) * Math.min(1, (z - 0.55) * 6) });
    } });
  }
  // He has driven past the place of a sacrifice. She does not.
  const ahead = mix(mix(mix(1.5, 1.86, ease(57, 61, s)), 4.2, rest), 12, ease(71.5, 77, s));
  if (coming > 0.5 && coming < 14) row.push({ z: coming, draw: (z) => {
    const at: At = { x: vx + 24 / z, y: level + EYE / z, sx: 1.3 / z, sy: 1.3 / z }, lit = 1 + answer('altar') * 0.06;
    altar(p, { ...at, sx: at.sx * lit, sy: at.sy * lit }, time, drown);
    if (z < 9) touchable('altar', at.x, at.y - 80 * at.sy, 90 * at.sx + 20);
  } });
  const joy = answer('people'), leap = answer('horses');
  row.push({ z: ahead, draw: (z) => {
    const at: At = { x: vx + (Math.sin(t * 0.8) * 10 - 300 * ease(69, 73, s)) / z, y: level + EYE / z, sx: 2.05 / z, sy: 2.05 / z };
    drive(p, at, gone + time * 0.35, time, leap);
    if (z < 8) touchable('horses', at.x, at.y - 50 * at.sy, 60 * at.sx + 20);
  } });
  row.sort((a, b) => b.z - a.z);
  for (const { z, draw } of row) draw(z);

  // And behind him, she.
  const rise = ease(73, 78, s) * 40 + ease(77.4, 80.9, s) ** 1.8 * 830;
  p.wave(time + t * 0.35, mix(900, 716, ease(56.4, 60, s)) + bob * 1.6 - rise, 196 + sway * 0.8 - look * 30, mix(0.55, 1, Math.min(1, t / 6)) * (1 - rest * 0.5 + drown));
  // Where she meets the fire, steam.
  for (let i = 0; i < 9; i++) { const w = (hash(i, 171) + time * 0.5) % 1; p.glow(196 + (hash(i, 172) - 0.5) * 360, 690 - rise - w * 190, 60 + w * 90, '#fff2e2', 0.5 * (1 - w) * ease(76.6, 78.4, s), 0.8, HERE, 0); }
  p.glow(196, 760, 260, '#ffe2b0', 0.1, 0.4);
}

/** He drives: two horses at a gallop, turning wheels, dust in the light. */
function drive(p: Painter, at: At, gone: number, time: number, leap: number): void {
  const beat = gone * 5.2, shake = Math.sin(beat * 2) * 0.9;
  for (let i = 0; i < 9; i++) {
    const k = (hash(i, 21) + gone * 0.9 + time * 0.04) % 1, side = i % 2 ? 1 : -1;
    p.glow(side * (26 + k * 46), -6 - k * 22, 16 + k * 34, '#ffcf94', 0.24 * (1 - k), 0.7, at);
  }
  for (const side of [-1, 1]) {
    const hop = Math.abs(Math.sin(beat + (side > 0 ? 0.9 : 0))) * (5 + leap * 26);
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
