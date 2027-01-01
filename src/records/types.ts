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
/** A record on the measured river. */
export interface Card extends Named {
  /** Where on the way the visitor meets it, in km from Gomukh. */
  km: number;
  scene?: { drawing: string; from: number; to: number };
}

/** A record in the film. */
export interface Scene extends Named {
  /** When it is best seen, in seconds of the film. */
  at: number;
  /** When it begins. It lasts until the next one begins. */
  from: number;
  /** From when to when its line is written over the picture. Most need none. */
  said?: [number, number];
}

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

export type TheRecord = Card & Told;
export type SceneRecord = Scene & Told;
