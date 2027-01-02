declare module 'virtual:opening' {
  type Part = () => Promise<{ words: Readonly<Record<string, Pick<import('./records/types.ts').Scene, 'lines' | 'things'>>> }>;
  export const scenes: import('./records/types.ts').Scene[];
  /** The further words of the later stretches: from which second to which, and how each language fetches them. */
  export const words: readonly { from: number; to: number; en: Part; bn: Part }[];
  export const open: Readonly<Record<string, () => Promise<{ default: import('./records/types.ts').SceneRecord }>>>;
  export const media: Readonly<Record<string, import('./records/types.ts').Medium>>;
}
