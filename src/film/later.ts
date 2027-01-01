import { KASHI, KASHI_EVEN, KASHI_LARGER } from './plates5.ts';
import { PRAYAG, PRAYAG_EVEN, PRAYAG_LARGER } from './plates4.ts';

/**
 * The film from Prayag on: a file of its own, which comes once the beginning stands painted.
 * So the first picture does not wait for what is seen ten minutes later, however long the film grows.
 */
export { flight, meeting, walk } from './prayag.ts';
export { bathe, gives, tents } from './sand.ts';
export { kashi, tonight } from './kashi.ts';
export { burning, steps, verses } from './kashi-then.ts';
export const plates = { ...PRAYAG, ...KASHI }, even = { ...PRAYAG_EVEN, ...KASHI_EVEN }, larger = { ...PRAYAG_LARGER, ...KASHI_LARGER };
