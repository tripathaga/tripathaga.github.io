/** Something in the picture that answers a touch: what it is, and where it stands now, in the units of the drawings. */
export interface Thing { id: string; x: number; y: number; r: number }
export interface Moving {
  s: number;
  time: number;
  /** Turns that the finger added in the hair. */
  spin: number;
  /** From 0 to 1: how much of the detail is drawn. */
  rich: number;
  /** From -1 to 1: how far the visitor looks aside. */
  look: number;
  /** How strongly a thing still answers a touch, from 1 down to 0. */
  answer: (id: string) => number;
}
/** What can be touched in the picture that was drawn last. The nearest to the eye comes last. */
export const things: Thing[] = [];
export const touchable = (id: string, x: number, y: number, r: number): void => { things.push({ id, x, y, r }); };
