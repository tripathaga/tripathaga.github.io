declare module 'virtual:records' {
  import type { Card, Medium, TheRecord } from './records/types.ts';
  /** What the journey needs of every record, in the order of the river. */
  export const cards: Card[];
  /** The rest of each, fetched when it is opened. */
  export const open: Readonly<Record<string, () => Promise<{ default: TheRecord }>>>;
  export const media: Readonly<Record<string, Medium>>;
}
declare module 'virtual:opening' {
  import type { Medium, Scene, SceneRecord } from './records/types.ts';
  export const scenes: Scene[];
  export const open: Readonly<Record<string, () => Promise<{ default: SceneRecord }>>>;
  export const media: Readonly<Record<string, Medium>>;
}
