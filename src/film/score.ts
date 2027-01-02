/** What the sound is made of besides the voices of nature: her own theme, the songs of those who sing in the picture, the drums, the silences, and the recordings. All in seconds of the film. */

/** What plays a tune: a plucked string, hammered strings, a flute, a bowl that is struck, and a bowed string, which comes nearest to somebody who sings. */
export type Tone = 'veena' | 'santoor' | 'flute' | 'bowl' | 'bow';
/** Each note and how long it lasts. A null is a breath. */
export type Tune = readonly (readonly [number | null, number])[];
export interface Song { from: number; to: number; tone: Tone; each: number; loud: number; tune: Tune; what: string }

/** Ganga's own phrase, made by us. She goes by three paths: three times it falls, each time from lower, and only the third time it reaches the ground. */
const HER: Tune = [[12, 1], [9, 0.5], [7, 1.5], [null, 0.4], [9, 1], [7, 0.5], [4, 1.5], [null, 0.4], [7, 0.7], [4, 0.5], [2, 0.8], [0, 3], [null, 6]];
/** The same where she is asked for something, or somebody is given up to her. */
const DARK: Tune = HER.map(([n, d]) => [n === 9 ? 8 : n === 4 ? 3 : n, d] as const);
/** And turned round, where she gives back: it rises. */
const RISING: Tune = [[0, 1], [4, 0.5], [7, 1.5], [null, 0.4], [4, 1], [7, 0.5], [9, 1.5], [null, 0.4], [7, 0.7], [9, 0.5], [12, 3.2], [null, 6]];
/** The Ganga Lahari is in the metre Shikharini: one short syllable, five long, five short, two long, three short, one long. The tune keeps to that. */
const LAHARI: Tune = [[7, 0.5], [9, 1], [12, 1], [12, 1], [9, 1], [7, 1], [9, 0.5], [9, 0.5], [7, 0.5], [7, 0.5], [4, 0.5], [7, 1], [4, 1], [4, 0.5], [2, 0.5], [2, 0.5], [0, 1.6], [null, 0.9]];
const WEAVER: Tune = [[0, 0.5], [2, 0.5], [4, 1], [4, 0.5], [5, 0.5], [4, 1], [2, 0.5], [0, 0.5], [2, 1.5], [null, 0.5], [7, 0.5], [7, 0.5], [5, 1], [4, 0.5], [2, 0.5], [4, 0.5], [2, 0.5], [0, 2], [null, 0.8]];
const PRASAD: Tune = [[7, 0.6], [7, 0.6], [9, 1.2], [12, 1.8], [10, 0.6], [9, 0.6], [7, 2], [null, 0.5], [7, 0.6], [5, 0.6], [4, 1.2], [5, 0.6], [7, 0.6], [4, 0.6], [2, 0.6], [0, 2.4], [null, 1]];
const KIRTAN: Tune = [[0, 1], [4, 1], [5, 1], [7, 2], [9, 1], [7, 1], [5, 1], [7, 1], [5, 1], [4, 1], [2, 2], [4, 1], [0, 3]];
const SUN: Tune = [[4, 1], [5, 0.5], [7, 1.5], [7, 0.5], [5, 0.5], [4, 1], [2, 0.5], [4, 1.5], [null, 0.5], [4, 0.5], [5, 0.5], [4, 0.5], [2, 1], [0, 0.5], [-1, 0.5], [0, 2.5], [null, 1]];

/** Where one of these plays, it takes the place of the tune that is made up as it goes. */
export const SONGS: readonly Song[] = [
  { what: 'her theme, the title', from: 1, to: 12.4, tone: 'flute', each: 0.72, loud: 0.5, tune: HER },
  { what: 'her theme, out through Gomukh', from: 60, to: 72, tone: 'santoor', each: 0.72, loud: 0.62, tune: HER },
  { what: 'her theme, in our hands', from: 130.6, to: 143, tone: 'veena', each: 0.8, loud: 0.5, tune: HER },
  { what: 'her theme, given back', from: 286, to: 298, tone: 'flute', each: 0.78, loud: 0.5, tune: RISING },
  { what: 'her theme, Sita asks', from: 355, to: 367, tone: 'flute', each: 0.78, loud: 0.5, tune: DARK },
  { what: 'her theme, where three meet', from: 494, to: 507, tone: 'veena', each: 0.8, loud: 0.5, tune: HER },
  { what: 'a song at the loom: Kabir', from: 648.6, to: 656, tone: 'bow', each: 0.42, loud: 0.42, tune: WEAVER },
  { what: 'her theme, in the metre of the Ganga Lahari', from: 681.4, to: 704.4, tone: 'bow', each: 0.5, loud: 0.46, tune: LAHARI },
  { what: 'the song of Chhath at evening', from: 941, to: 964, tone: 'bow', each: 0.5, loud: 0.46, tune: SUN },
  { what: 'the song of Chhath before sunrise', from: 967, to: 984, tone: 'bow', each: 0.5, loud: 0.42, tune: SUN },
  { what: 'her theme, into Bengal', from: 1349, to: 1362, tone: 'flute', each: 0.8, loud: 0.52, tune: HER },
  { what: 'kirtan: Nimai sings in the street', from: 1589.4, to: 1594, tone: 'bow', each: 0.3, loud: 0.42, tune: KIRTAN },
  { what: 'kirtan on his birthday', from: 1700, to: 1716.4, tone: 'bow', each: 0.29, loud: 0.5, tune: KIRTAN },
  { what: 'songs in the river: Ramprasad', from: 2025.6, to: 2041, tone: 'bow', each: 0.62, loud: 0.5, tune: PRASAD },
  { what: 'his last songs', from: 2062.4, to: 2075, tone: 'bow', each: 0.74, loud: 0.5, tune: PRASAD },
  { what: 'her theme, no deep water', from: 2411.6, to: 2419, tone: 'veena', each: 0.5, loud: 0.5, tune: RISING },
  { what: 'her theme, in a lake beyond the sea', from: 2954.6, to: 2965, tone: 'veena', each: 0.78, loud: 0.5, tune: RISING },
  { what: 'her theme, near her own sea', from: 2967.6, to: 2980.1, tone: 'flute', each: 0.8, loud: 0.5, tune: HER },
];

/** At the height of a story nothing plays: only fire, water or wind. */
export const HUSH: readonly (readonly [number, number])[] = [[271, 275], [589.6, 593.4], [837.4, 841.6], [894.4, 897.8], [1071, 1074.4], [1421.6, 1424.8], [1623.4, 1627], [1636, 1639], [1793.4, 1797], [2075.4, 2079.4], [2165.4, 2168.6], [2342.4, 2345.6], [2405, 2409], [2478.6, 2481.6], [2556, 2559.4], [2914.8, 2917.8]];
/** How much of the music is left at a second: none in a hush. */
export function music(s: number): number { const h = HUSH.find(([a, b]) => s > a - 0.8 && s < b + 1.2); return h ? Math.min(1, Math.max(0, (h[0] - s) / 0.8, (s - h[1]) / 1.2)) : 1; }

/** The dhak, in sixteenths of a round of four beats. d the deep skin, b deep and cane together, t the cane, k the cane softly, r two quick ones. */
const DHAK = { walk: 'b.tkd.tkb.tkd.tt', answer: 'b.kkb.kkbkbkb.k.', dance: 'd..td..tdtdtr.r.', roll: 'rrrrrrrrrrrrb.b.', stop: 'b...b...b.......', fast: 'bktkbktkdktkbtrr', turn: 'b.tb.tb.dktkb.rr' } as const;
/** In which order they come. A number is how fast: 1 is the step of the drummers in the picture. */
const WALK = 1, RUN = 0.74;
export const ROUNDS: readonly (readonly [keyof typeof DHAK, number])[] = [['walk', WALK], ['answer', WALK], ['walk', WALK], ['roll', WALK], ['fast', RUN], ['turn', RUN], ['fast', RUN], ['stop', RUN], ['dance', WALK], ['answer', WALK], ['dance', WALK], ['roll', RUN], ['turn', RUN], ['turn', RUN], ['fast', RUN], ['roll', RUN], ['stop', WALK]];
export const round = (name: keyof typeof DHAK): string => DHAK[name];
/** Khol and kartal: l the deep left side of the drum, which glides, h the high right side, o both, and the cymbals on every second step. */
export const KHOL: readonly string[] = ['o.hhl.h.o.h.l.hh', 'o.h.l.hho.hhlhh.', 'ohh.lhh.ohh.lhhh', 'o.h.l.h.ohhhlhhh'];

/** Recordings. Each plays from its own place, once: no second of one is heard twice in a scene. `over`: how much it takes the place of what we make ourselves. */
export interface Take { file: 'dhak-nights' | 'dhak-morning' | 'dhak-farewell' | 'dhak-naihati' | 'kalighat' | 'puja' | 'oars' | 'loom'; from: number; to: number; loud: number; drum?: boolean }
export const TAKES: readonly Take[] = [
  { file: 'oars', from: 508, to: 530.4, loud: 0.8 },
  { file: 'loom', from: 648.2, to: 656.4, loud: 0.5 },
  { file: 'puja', from: 725.6, to: 745, loud: 0.5 },
  { file: 'dhak-naihati', from: 2080.4, to: 2094.6, loud: 0.66, drum: true },
  { file: 'kalighat', from: 2096, to: 2110, loud: 0.5 },
  { file: 'dhak-morning', from: 2802, to: 2816.6, loud: 0.6, drum: true },
  { file: 'dhak-nights', from: 2817.4, to: 2834.6, loud: 0.74, drum: true },
  { file: 'dhak-farewell', from: 2835.4, to: 2853, loud: 0.62, drum: true },
];
