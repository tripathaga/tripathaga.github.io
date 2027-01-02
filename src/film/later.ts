import { KASHI, KASHI_EVEN, KASHI_LARGER } from './plates5.ts';
import { STORIES, STORIES_EVEN, STORIES_LARGER } from './plates6.ts';
import { PRAYAG, PRAYAG_EVEN, PRAYAG_LARGER } from './plates4.ts';
import { PATNA, PATNA_EVEN, PATNA_LARGER } from './plates7.ts';
import { DURGA, DURGA_EVEN, DURGA_LARGER } from './plates9.ts';
import { SHYAMA, SHYAMA_EVEN, SHYAMA_LARGER } from './plates10.ts';
import { NADIA, NADIA_EVEN, NADIA_LARGER } from './plates11.ts';
import { RASHMONI, RASHMONI_EVEN, RASHMONI_LARGER } from './plates12.ts';
import { PEOPLE, PEOPLE_EVEN, PEOPLE_LARGER } from './plates13.ts';
import { PARTING, PARTING_EVEN, PARTING_LARGER } from './plates8.ts';

/**
 * The film from King Shantanu on: a file of its own, which comes once the beginning stands painted.
 * So the first picture does not wait for what is seen ten minutes later, however long the film grows.
 */
export { cast } from './cast.ts';
export { shantanu } from './shantanu.ts';
export { hastina } from './hastina.ts';
export { crossed, ferry, nowadays, prays } from './sita.ts';
export { flight, meeting, walk } from './prayag.ts';
export { bathe, gives, tents } from './sand.ts';
export { kashi, tonight } from './kashi.ts';
export { court, lane, loom } from './kashi-before.ts';
export { steps, verses } from './kashi-then.ts';
export { burning, exile, gift, parting } from './harishchandra.ts';
export { dawn, east, evening } from './patna.ts';
export { branch, builders, crosses, daughter, fleet, godown, parts, remorse, ship, village } from './patna-then.ts';
export { bed, bengal, calls, carry, fork, gates, led, mistakes, rock, stone, turns } from './parting.ts';
export { after, autumn, farewell, into, maker, nights, nine } from './puja.ts';
export { asks, comesHome, kailasa, light, regatta, sandbank, sisters, slays, taken, wood } from './puja-then.ts';
export { given, oldbed, pyres, tall, wanes } from './kali.ts';
export { bathes, blood, dances, enters, fence, fury, ledger, scholar, shapes, sings, wall } from './kali-then.ts';
export { banks, dol, pond, waters } from './nadia.ts';
export { blow, eclipse, leaves, mischief, motherComes, praise, shaven, shout, spade, victory, yamuna } from './nadia-then.ts';
export { across, arrives, vesper } from './dakshineswar.ts';
export { carries, chains, dreams, formless, lantern, longs, melts, raises, rupee, salt, steams, struck, wadesIn } from './dakshineswar-then.ts';
export { eats, laysDown, padmaWide, postman, quarrel, shoal, spared, threeFall, upstream, window } from './padma.ts';
export { bridal, dancing, floats, homeward, iron, joins, tribeni, wash } from './behula.ts';
export { alone, eaten, field, idle, palashi, silver, towed, turban } from './plassey.ts';
export { dims, leaps, returns, sail, spares, types } from './towns.ts';
export { burningGhat, counted, forbidden, lives, pleads, procession } from './rammohun.ts';
export { blackWater, boards, cane, depot, farLake, recruiter, statue, widens } from './ships.ts';
export const plates = { ...PRAYAG, ...KASHI, ...STORIES, ...PATNA, ...PARTING, ...DURGA, ...SHYAMA, ...NADIA, ...RASHMONI, ...PEOPLE }, even = { ...PRAYAG_EVEN, ...KASHI_EVEN, ...STORIES_EVEN, ...PATNA_EVEN, ...PARTING_EVEN, ...DURGA_EVEN, ...SHYAMA_EVEN, ...NADIA_EVEN, ...RASHMONI_EVEN, ...PEOPLE_EVEN }, larger = { ...PRAYAG_LARGER, ...KASHI_LARGER, ...STORIES_LARGER, ...PATNA_LARGER, ...PARTING_LARGER, ...DURGA_LARGER, ...SHYAMA_LARGER, ...NADIA_LARGER, ...RASHMONI_LARGER, ...PEOPLE_LARGER };
