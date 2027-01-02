/** One time of a place: from which second of the film to which, and where the film goes when somebody chooses it. Its name is in the record `id`. */
export interface Age { id: string; from: number; to: number; start: number }
/** A place that is shown at several times. From `opens` to `closes` the visitor can choose one. The last time is today: the film comes there from today, and goes back to it. At each of `wipes` one time turns into the next. */
export interface Place { from: number; opens: number; closes: number; wipes: readonly (readonly [number, number])[]; ages: readonly Age[] }
export const HARIDWAR: Place = { from: 158, opens: 150, closes: 206, wipes: [[169, 172], [181, 184], [194, 198]], ages: [
  { id: 'vidura-asks-maitreya', from: 156.5, to: 169, start: 158.8 }, { id: 'the-canal', from: 170.5, to: 181, start: 172.2 }, { id: 'this-evening', from: 182.5, to: 206, start: 184.2 }] };
export const HASTINAPURA: Place = { from: 302, opens: 231, closes: 340.6, wipes: [[314, 317], [326, 329]], ages: [
  { id: 'never-ask', from: 238.6, to: 314, start: 240.2 }, { id: 'the-river-takes-the-city', from: 315.5, to: 326, start: 317.2 }, { id: 'the-mound-today', from: 327.5, to: 340.6, start: 329.2 }] };
const SHRINGAVERAPURA: Place = { from: 343.5, opens: 341, closes: 388, wipes: [], ages: [
  { id: 'sita-asks', from: 343.5, to: 376.5, start: 345 }, { id: 'shringverpur-today', from: 376.6, to: 388, start: 380.6 }] };
const PRAYAG: Place = { from: 408.9, opens: 392, closes: 506, wipes: [], ages: [
  { id: 'the-sound-of-two-waters', from: 408.9, to: 445.3, start: 410.6 }, { id: 'harsha-gives', from: 447.9, to: 466.5, start: 449.6 }, { id: 'city-of-tents', from: 469.1, to: 506, start: 470.8 }] };
const KASHI: Place = { from: 531.1, opens: 509, closes: 745.6, wipes: [], ages: [
  { id: 'harishchandra', from: 531.1, to: 603.6, start: 533.8 }, { id: 'kabir-on-the-steps', from: 606.1, to: 653.6, start: 608.8 }, { id: 'ganga-lahari', from: 656.1, to: 705.6, start: 658.8 }, { id: 'fires-of-manikarnika', from: 708.1, to: 745.6, start: 710.8 }] };
const PATNA: Place = { from: 766.1, opens: 747.3, closes: 985.8, wipes: [], ages: [
  { id: 'gotamas-ferry', from: 766.1, to: 827.6, start: 768.8 }, { id: 'the-tree-goes', from: 830.1, to: 898.6, start: 832.8 }, { id: 'opium-boats', from: 901.1, to: 937.6, start: 903.8 }, { id: 'chhath', from: 940.1, to: 985.8, start: 942.8 }] };
const PARTING: Place = { from: 1043.5, opens: 1031, closes: 1187.4, wipes: [], ages: [
  { id: 'padma-the-sage', from: 1043.5, to: 1093.5, start: 1046.2 }, { id: 'the-stream-turns', from: 1096, to: 1115.5, start: 1098.7 }, { id: 'farakka', from: 1118, to: 1187.4, start: 1120.7 }] };
const PADMA: Place = { from: 1190, opens: 1187.5, closes: 1363, wipes: [], ages: [
  { id: 'three-in-one-house', from: 1190, to: 1239.5, start: 1192.7 }, { id: 'a-song-at-two', from: 1242, to: 1287.5, start: 1244.7 }, { id: 'the-silver-crowd', from: 1290, to: 1363, start: 1292.7 }] };
const PLASSEY: Place = { from: 1377.6, opens: 1364, closes: 1464.4, wipes: [], ages: [
  { id: 'boats-against-the-stream', from: 1377.6, to: 1449.5, start: 1380.3 }, { id: 'she-ate-the-grove', from: 1452, to: 1464.4, start: 1454.7 }] };
const NABADWIP: Place = { from: 1483, opens: 1464.6, closes: 1715.6, wipes: [], ages: [
  { id: 'advaita-calls', from: 1483, to: 1543.5, start: 1485.7 }, { id: 'the-proud-scholar', from: 1546, to: 1612.5, start: 1548.7 }, { id: 'he-leaves-at-night', from: 1615, to: 1682.5, start: 1617.7 }, { id: 'two-birthplaces', from: 1685, to: 1715.6, start: 1687.7 }] };
const KALI: Place = { from: 1736, opens: 1718.4, closes: 1867.4, wipes: [], ages: [
  { id: 'kali-steps-out', from: 1736, to: 1800.5, start: 1738.7 }, { id: 'the-first-image', from: 1803, to: 1851.5, start: 1805.7 }, { id: 'tribeni', from: 1854, to: 1867.4, start: 1856.7 }] };
const TRIBENI: Place = { from: 1870, opens: 1867.5, closes: 2007.4, wipes: [], ages: [
  { id: 'the-iron-room', from: 1870, to: 1927.5, start: 1872.7 }, { id: 'neta-washes', from: 1930, to: 1989.5, start: 1932.7 }, { id: 'a-handful-of-earth', from: 1992, to: 2007.4, start: 1994.7 }] };
const HALISAHAR: Place = { from: 2010, opens: 2007.5, closes: 2139.9, wipes: [], ages: [
  { id: 'songs-in-the-ledger', from: 2010, to: 2077.5, start: 2012.7 }, { id: 'boro-ma', from: 2080, to: 2139.9, start: 2082.7 }] };
const TOWNS: Place = { from: 2154, opens: 2140.6, closes: 2228.4, wipes: [], ages: [
  { id: 'the-leap', from: 2154, to: 2197.5, start: 2156.7 }, { id: 'first-bengali-page', from: 2200, to: 2213.5, start: 2202.7 }, { id: 'the-flags-are-gone', from: 2216, to: 2228.4, start: 2218.7 }] };
const DAKSHINESWAR: Place = { from: 2248, opens: 2228.6, closes: 2531.9, wipes: [], ages: [
  { id: 'rashmonis-chain', from: 2248, to: 2324.5, start: 2250.7 }, { id: 'another-day-gone', from: 2327, to: 2416.5, start: 2329.7 }, { id: 'lantern-on-the-steps', from: 2419, to: 2506.5, start: 2421.7 }, { id: 'the-first-of-january', from: 2509, to: 2531.9, start: 2511.7 }] };
const WIDOWS: Place = { from: 2542, opens: 2532.4, closes: 2614.4, wipes: [], ages: [
  { id: 'drums-for-a-widow', from: 2542, to: 2599.5, start: 2544.7 }, { id: 'she-lives', from: 2602, to: 2614.4, start: 2604.7 }] };
const PUJA: Place = { from: 2634, opens: 2614.6, closes: 2868.3, wipes: [], ages: [
  { id: 'two-sisters', from: 2634, to: 2693.5, start: 2636.7 }, { id: 'king-and-merchant', from: 2696, to: 2759.5, start: 2698.7 }, { id: 'image-on-two-boats', from: 2762, to: 2780.5, start: 2764.7 }, { id: 'the-eyes-last', from: 2783, to: 2868, start: 2785.7 }] };
const SHIPS: Place = { from: 2880, opens: 2868.6, closes: 2980, wipes: [], ages: [
  { id: 'five-years', from: 2880, to: 2945.5, start: 2882.7 }, { id: 'a-lake-over-the-sea', from: 2948, to: 2963.5, start: 2950.7 }, { id: 'salt-in-the-wind', from: 2966, to: 2980, start: 2968.7 }] };
export const PLACES: readonly Place[] = [HARIDWAR, HASTINAPURA, SHRINGAVERAPURA, PRAYAG, KASHI, PATNA, PARTING, PADMA, PLASSEY, NABADWIP, KALI, TRIBENI, HALISAHAR, TOWNS, DAKSHINESWAR, WIDOWS, PUJA, SHIPS];
/** Where the film goes to another time by itself, so many days and nights fly by. */
export const RUNS: readonly { from: number; to: number; back: boolean }[] = [
  { from: 153.4, to: 158.6, back: true }, { from: 236, to: 241, back: true }, { from: 340.6, to: 345, back: true }, { from: 375.8, to: 380.4, back: false },
  { from: 406.4, to: 411.4, back: true }, { from: 445.4, to: 450.4, back: false }, { from: 466.6, to: 471.6, back: false }, { from: 528.6, to: 533.6, back: true },
  { from: 603.6, to: 608.6, back: false }, { from: 653.6, to: 658.6, back: false }, { from: 705.6, to: 710.6, back: false }, { from: 763.6, to: 768.6, back: true },
  { from: 827.6, to: 832.6, back: false }, { from: 898.6, to: 903.6, back: false }, { from: 937.6, to: 942.6, back: false }, { from: 1041, to: 1046, back: true },
  { from: 1093.5, to: 1098.5, back: false }, { from: 1115.5, to: 1120.5, back: false }, { from: 1187.5, to: 1192.5, back: true }, { from: 1239.5, to: 1244.5, back: false },
  { from: 1287.5, to: 1292.5, back: false }, { from: 1375.1, to: 1380.1, back: true }, { from: 1449.5, to: 1454.5, back: false }, { from: 1480.5, to: 1485.5, back: true },
  { from: 1543.5, to: 1548.5, back: false }, { from: 1612.5, to: 1617.5, back: false }, { from: 1682.5, to: 1687.5, back: false }, { from: 1733.5, to: 1738.5, back: true },
  { from: 1800.5, to: 1805.5, back: false }, { from: 1851.5, to: 1856.5, back: false }, { from: 1867.5, to: 1872.5, back: true }, { from: 1989.5, to: 1994.5, back: false },
  { from: 2007.5, to: 2012.5, back: true }, { from: 2077.5, to: 2082.5, back: false }, { from: 2151.5, to: 2156.5, back: true }, { from: 2197.5, to: 2202.5, back: false },
  { from: 2213.5, to: 2218.5, back: false }, { from: 2245.5, to: 2250.5, back: true }, { from: 2324.5, to: 2329.5, back: false }, { from: 2416.5, to: 2421.5, back: false },
  { from: 2506.5, to: 2511.5, back: false }, { from: 2539.5, to: 2544.5, back: true }, { from: 2599.5, to: 2604.5, back: false }, { from: 2631.5, to: 2636.5, back: true },
  { from: 2693.5, to: 2698.5, back: true }, { from: 2759.5, to: 2764.5, back: false }, { from: 2780.5, to: 2785.5, back: false }, { from: 2877.5, to: 2882.5, back: true },
  { from: 2945.5, to: 2950.5, back: false }, { from: 2963.5, to: 2968.5, back: false }];

/** The place with several times where the film is now. There a time can be chosen. */
export const placeAt = (s: number): Place | undefined => PLACES.find((x) => s >= x.opens && s <= x.closes);
/** Which time of its place the film is in. Before the first of them it is still today. */
export const timeAt = (s: number): number => { const ages = placeAt(s)?.ages; return !ages ? -1 : s < ages[0]!.from ? ages.length - 1 : ages.findLastIndex((x) => s >= x.from); };
/** Whoever has chosen a time sees its story to the end, and is then brought back to today, unless the film comes there next by itself. */
export const backAt = (s: number, place: Place, chosen: number): 'stay' | 'back' | 'over' => {
  const { from, to } = place.ages[chosen]!;
  if (chosen >= place.ages.length - 2 || s < from - 3 || s > to + 4) return 'over';
  return s >= to ? 'back' : 'stay';
};
