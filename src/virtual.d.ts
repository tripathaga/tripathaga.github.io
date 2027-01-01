declare module 'virtual:opening' {
  export const scenes: import('./records/types.ts').Scene[];
  export const open: Readonly<Record<string, () => Promise<{ default: import('./records/types.ts').SceneRecord }>>>;
  export const media: Readonly<Record<string, import('./records/types.ts').Medium>>;
}
declare module 'virtual:later' {
  export const words: Readonly<Record<string, Pick<import('./records/types.ts').Scene, 'lines' | 'things'>>>;
}
