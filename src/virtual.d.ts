declare module 'virtual:records' {
  import type { Card, Medium, TheRecord } from './records/types.ts';
  /** What the journey needs of every record, in the order of the river. */
  export const cards: Card[];
  /** The rest of each, fetched when it is opened. */
  export const open: Readonly<Record<string, () => Promise<{ default: TheRecord }>>>;
  export const media: Readonly<Record<string, Medium>>;
}
