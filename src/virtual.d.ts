declare module 'virtual:records' {
  /** What the journey needs of every record, in the order of the river. */
  export const cards: import('./records/types.ts').Card[];
  /** The rest of each, fetched when it is opened. */
  export const open: Readonly<Record<string, () => Promise<{ default: import('./records/types.ts').TheRecord }>>>;
  export const media: Readonly<Record<string, import('./records/types.ts').Medium>>;
}
declare module 'virtual:opening' {
  export const scenes: import('./records/types.ts').Scene[];
  export const open: Readonly<Record<string, () => Promise<{ default: import('./records/types.ts').SceneRecord }>>>;
  export const media: Readonly<Record<string, import('./records/types.ts').Medium>>;
}
