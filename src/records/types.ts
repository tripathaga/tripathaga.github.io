/** The one format of everything the site tells. `check.ts` holds every record to it. */
export type Kind = 'shastra' | 'tradition' | 'history' | 'computed';
export interface Both { en: string; bn: string }

export interface Claim {
  kind: Kind;
  verse?: string;
  says: Both;
  source: { id: string; ref: Both; url: string };
}

export type Time =
  | { stretch: 'always' }
  | { stretch: 'before-kali'; after?: string; before?: string }
  | { stretch: 'years'; from: string; to?: string; sure: 'day' | 'month' | 'year' | 'about' };

export type Place = { world: 'earth'; lat: number; lon: number } | { world: 'earth'; along: [string, string] } | { world: 'above' | 'below' } | { world: 'unknown' };

interface Named {
  id: string;
  kind: 'place' | 'event';
  name: Both;
  line: Both;
}
/** A record in the film. */
export interface Scene extends Named {
  /** When it is best seen, in seconds of the film. */
  at: number;
  /** When it begins. It lasts until the next one begins. */
  from: number;
  /** From when to when its line is written over the picture. Most need none. */
  said?: [number, number];
  /** More lines over the picture, one at a time, that lead the visitor through the moment. Each says what its story says. */
  lines?: { said: [number, number]; line: Both }[];
  /** Where one place is shown at several times and this one begins here: its yuga, which part of it, and what is said on the way to it. */
  age?: { name: Both; when: Both; go: Both };
  /** What can be touched in its picture, and what it then says in one line. */
  things?: Touchable[];
}
export interface Touchable { id: string; name: Both; says: Both; /** Left out when the thing is only our drawing, and then its line says so. */ kind?: Kind }

interface Told {
  story: { en: string[]; bn: string[] };
  withoutHer: string;
  place: Place;
  time: Time;
  people: string[];
  claims: Claim[];
  unknown: Both;
  ours: Both;
  media: string[];
}

export interface Medium {
  type: 'photo' | 'sound';
  file: string;
  width?: number;
  height?: number;
  alt?: Both;
  label: Both;
  note: Both;
  credit: Both;
  url: string;
}

export type SceneRecord = Scene & Told;
