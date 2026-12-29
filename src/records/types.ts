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

export interface Card {
  id: string;
  kind: 'place' | 'event';
  /** Where on the way the visitor meets it, in km from Gomukh. */
  km: number;
  name: Both;
  line: Both;
  scene?: { drawing: string; from: number; to: number };
}

export interface TheRecord extends Card {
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
