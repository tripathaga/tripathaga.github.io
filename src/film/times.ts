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
const NABADWIP: Place = { from: 1384, opens: 1365.6, closes: 1616.6, wipes: [], ages: [
  { id: 'advaita-calls', from: 1384, to: 1444.5, start: 1386.7 }, { id: 'the-proud-scholar', from: 1447, to: 1513.5, start: 1449.7 }, { id: 'he-leaves-at-night', from: 1516, to: 1583.5, start: 1518.7 }, { id: 'two-birthplaces', from: 1586, to: 1616.6, start: 1588.7 }] };
const KALI: Place = { from: 1637, opens: 1619.4, closes: 1768.4, wipes: [], ages: [
  { id: 'kali-steps-out', from: 1637, to: 1701.5, start: 1639.7 }, { id: 'the-first-image', from: 1704, to: 1752.5, start: 1706.7 }, { id: 'tribeni', from: 1755, to: 1768.4, start: 1757.7 }] };
const TRIBENI: Place = { from: 1771, opens: 1768.5, closes: 1908.4, wipes: [], ages: [
  { id: 'the-iron-room', from: 1771, to: 1828.5, start: 1773.7 }, { id: 'neta-washes', from: 1831, to: 1890.5, start: 1833.7 }, { id: 'a-handful-of-earth', from: 1893, to: 1908.4, start: 1895.7 }] };
const HALISAHAR: Place = { from: 1911, opens: 1908.5, closes: 2040.9, wipes: [], ages: [
  { id: 'songs-in-the-ledger', from: 1911, to: 1978.5, start: 1913.7 }, { id: 'boro-ma', from: 1981, to: 2040.9, start: 1983.7 }] };
const DAKSHINESWAR: Place = { from: 2061, opens: 2041.6, closes: 2344.9, wipes: [], ages: [
  { id: 'rashmonis-chain', from: 2061, to: 2137.5, start: 2063.7 }, { id: 'another-day-gone', from: 2140, to: 2229.5, start: 2142.7 }, { id: 'lantern-on-the-steps', from: 2232, to: 2319.5, start: 2234.7 }, { id: 'the-first-of-january', from: 2322, to: 2344.9, start: 2324.7 }] };
const PUJA: Place = { from: 2365, opens: 2345.6, closes: 2599, wipes: [], ages: [
  { id: 'two-sisters', from: 2365, to: 2424.5, start: 2367.7 }, { id: 'king-and-merchant', from: 2427, to: 2490.5, start: 2429.7 }, { id: 'image-on-two-boats', from: 2493, to: 2511.5, start: 2495.7 }, { id: 'the-eyes-last', from: 2514, to: 2599, start: 2516.7 }] };
export const PLACES: readonly Place[] = [HARIDWAR, HASTINAPURA, SHRINGAVERAPURA, PRAYAG, KASHI, PATNA, PARTING, PADMA, NABADWIP, KALI, TRIBENI, HALISAHAR, DAKSHINESWAR, PUJA];
/** Where the film goes to another time by itself, so many days and nights fly by. */
export const RUNS: readonly { from: number; to: number; back: boolean }[] = [{ from: 153.4, to: 158.6, back: true }, { from: 236, to: 241, back: true }, { from: 340.6, to: 345, back: true }, { from: 375.8, to: 380.4, back: false },
  { from: 406.4, to: 411.4, back: true }, { from: 445.4, to: 450.4, back: false }, { from: 466.6, to: 471.6, back: false },
  { from: 528.6, to: 533.6, back: true }, { from: 603.6, to: 608.6, back: false }, { from: 653.6, to: 658.6, back: false }, { from: 705.6, to: 710.6, back: false },
  { from: 763.6, to: 768.6, back: true }, { from: 827.6, to: 832.6, back: false }, { from: 898.6, to: 903.6, back: false }, { from: 937.6, to: 942.6, back: false },
  { from: 1041, to: 1046, back: true }, { from: 1093.5, to: 1098.5, back: false }, { from: 1115.5, to: 1120.5, back: false },
  { from: 1187.5, to: 1192.5, back: true }, { from: 1239.5, to: 1244.5, back: false }, { from: 1287.5, to: 1292.5, back: false },
  { from: 1381.5, to: 1386.5, back: true }, { from: 1444.5, to: 1449.5, back: false }, { from: 1513.5, to: 1518.5, back: false }, { from: 1583.5, to: 1588.5, back: false }, { from: 1634.5, to: 1639.5, back: true }, { from: 1701.5, to: 1706.5, back: false }, { from: 1752.5, to: 1757.5, back: false },
  { from: 1768.5, to: 1773.5, back: true }, { from: 1890.5, to: 1895.5, back: false },
  { from: 1908.5, to: 1913.5, back: true }, { from: 1978.5, to: 1983.5, back: false }, { from: 2058.5, to: 2063.5, back: true }, { from: 2137.5, to: 2142.5, back: false }, { from: 2229.5, to: 2234.5, back: false }, { from: 2319.5, to: 2324.5, back: false },
  { from: 2362.5, to: 2367.5, back: true }, { from: 2424.5, to: 2429.5, back: true }, { from: 2490.5, to: 2495.5, back: false }, { from: 2511.5, to: 2516.5, back: false }];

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
