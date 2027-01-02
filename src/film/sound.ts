import { t } from '../text/t.ts';
import { ease } from './brush.ts';

/** How loud each voice is at each moment: `[second of the film, loudness]`, and in between a straight line. */
type Curve = readonly (readonly [number, number])[];
export const at = (curve: Curve, s: number): number => {
  const k = curve.findIndex(([x]) => x > s);
  if (k === 0) return curve[0]![1];
  if (k < 0) return curve.at(-1)![1];
  const [a, b] = [curve[k - 1]!, curve[k]!];
  return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0]);
};

/** How high each thing rings, in turns a second. Sa, and the notes that go well with it. */
const RINGS: Readonly<Record<string, number>> = { thread: 440, foot: 220, dhruva: 660, rishis: 880, vimanas: 550, moon: 330, bhagiratha: 275, caught: 440, crescent: 990, ice: 1320, horses: 247, people: 495,
  altar: 294, jahnu: 196, inside: 440, gods: 880, bridge: 330, town: 392, waters: 294, hands: 440, sage: 330, platform: 392, woman: 495, boat: 247, deer: 660, vidura: 330, maitreya: 220, gates: 196, steps: 294, aarti: 587, diya: 880, empty: 440,
  lamps: 880, dolphin: 660, gharial: 165, melons: 392, king: 247, devi: 587, seven: 990, arrows: 784, son: 330, plough: 147, city: 196, leaving: 440, cut: 220, oldbed: 294, far: 660, sita: 495, ferry: 247, guha: 262, ways: 440,
  fort: 196, boats: 247, sound: 294, rama: 330, lakshmana: 262, ashram: 392, below: 440, swans: 880, chariot: 587, harsha: 220, xuanzang: 330, heap: 990, halls: 247, crowd: 495, monkeys: 784, tents: 392, lights: 880, pilgrims: 495, pours: 660, bathers: 440, third: 990,
  ghats: 294, parasol: 660, harishchandra: 196, queen: 330, fires: 165, ramananda: 262, kabir: 440, name: 880, threads: 1320, poet: 392, lavangi: 587, ganga: 495, water: 294, wood: 220, doms: 247,
  vishvamitra: 165, hall: 392, buyer: 220, keeper: 147, loom: 660, mockers: 294, dismayed: 247, shahjahan: 330, courtiers: 440, pandits: 196, doors: 147,
  patna: 294, buddha: 220, monks: 330, village: 392, lamp: 880, posts: 165, builders: 247, rafts: 294, ashoka: 196, sanghamitta: 495, towers: 220, tree: 262, branch: 660, ship: 330, balls: 147, boys: 392, workers: 220, company: 165, fleet: 196, drum: 110, keepers: 440, baskets: 587, kosi: 784, sun: 523, soop: 660,
  rock: 196, shrine: 587, carving: 392, bearers: 440, yoke: 660, fills: 523, padma: 294, bhagirathi: 440, her: 495, newbed: 294, silt: 165, stranded: 220, barrage: 147, fishers: 330, canal: 392, boatman: 330, homes: 523,
  kash: 880, cutters: 247, clay: 165, mountain: 147, mena: 392, uma: 587, shiva: 220, children: 784, merchant: 294, mahisha: 110, goddess: 587, image: 440, house: 262, ward: 196, eyes: 990, potter: 330, drums: 131, women: 495, plants: 523, pandal: 392, smoke: 294, mother: 440, sindur: 660, colours: 784, men: 220, crane: 165, frame: 196, flowers: 880,
  parvati: 587, golden: 784, demons: 110, raktabija: 123, kali: 220, pot: 440, window: 660, scholar: 262, wall: 165, ramprasad: 330, ledger: 523, master: 196, nawab: 247, girl: 784, daughter: 660, fence: 392, boroma: 220, trolley: 147, temple: 294, drain: 110, pillars: 131, pyre: 147,
  jalangi: 392, advaita: 220, tulsi: 880, heaven: 990, eclipse: 165, nimai: 587, offerings: 784, girls: 660, shachi: 495, victor: 247, elephants: 110, verse: 880, pupils: 392, nityananda: 294, madhai: 147, jagai: 131, river: 294, barber: 330, chaitanya: 440, curls: 262, monk: 196, litter: 262, pond: 523, mayapur: 587, nabadwip: 440, singers: 660,
  shivas: 440, ghat: 330, rashmoni: 330, fishermen: 392, officer: 196, chain: 165, ships: 220, learned: 147, ramkumar: 262, gadadhar: 440, sea: 990, rupee: 1320, earth: 147, boatmen: 196, mark: 131, tota: 165, formless: 880, sarada: 495, lantern: 880, crocodile: 131, steamer: 147, keshab: 294, ramakrishna: 440, guests: 330, doll: 1320, vivekananda: 294, urn: 523, arati: 880, belur: 392 };

/** Where the way leads through her (`WAY` in shots.ts) she closes over the ear as well. */
const THROUGH = [238.6, 378.2, 708.1, 1081, 1423, 1930];
const under = (s: number): [number, number][] => [[s - 1.6, 0], [s - 0.5, 0.36], [s + 0.5, 0.36], [s + 1.6, 0]];

/** Where a story ends and the visitor is back on her for a while (`via` in shots.ts), her water is heard at the boat. */
const ONWARD = [343.5, 606.1, 656.1, 901.1, 1490, 1541, 1559, 1788];
const withHer = (base: [number, number][]): [number, number][] => {
  const before = (s: number): number => { const k = Math.max(1, base.findIndex(([at]) => at > s)), [a, x] = base[k - 1]!, [b, y] = base[k]!; return s >= b ? y : x + ((y - x) * Math.max(0, s - a)) / (b - a); };
  return [...base.filter(([s]) => !ONWARD.some((k) => Math.abs(s - k) < 2.4)), ...ONWARD.flatMap((k): [number, number][] => [[k - 2.4, before(k - 2.4)], [k - 1.2, 0.46], [k + 1.2, 0.46], [k + 2.4, before(k + 2.4)]])].sort((a, b) => a[0] - b[0]);
};

/** Her voices, made here from noise and a few low notes. */
export const VOICES = {
  /** One deep note in the dark, fullest where the toe touches. */
  note: [[0, 0.1], [4, 0.14], [8.2, 0.34], [10, 0.5], [12, 0.16], [25.5, 0.07], [31.5, 0.03], [39.5, 0.08], [42.5, 0.2], [49.5, 0.16], [55.5, 0.04], [61.5, 0], [86, 0], [89, 0.3], [93, 0.3], [95, 0.14], [100, 0.1], [103, 0.24], [108, 0], [129, 0], [132, 0.16], [141, 0.16], [145, 0], [194.5, 0], [198, 0.14], [206, 0.16], [212, 0.16], [220, 0], [243, 0], [247, 0.2], [254, 0.14], [269, 0.2], [272, 0.42], [276, 0.14], [283, 0], [303, 0], [306, 0.34], [312, 0.1], [316, 0.1], [325, 0.16], [328, 0], [366, 0], [369, 0.16], [373, 0.34], [376, 0.34], [379.6, 0], [432, 0], [436, 0.14], [445, 0.1], [447, 0], [493, 0], [498, 0.28], [507, 0.26], [511, 0], [531, 0], [534, 0.1], [545, 0.1], [548, 0], [564, 0], [568, 0.16], [573, 0.18], [586, 0.16], [592, 0], [621.5, 0], [624.5, 0.16], [633.6, 0.1], [634.6, 0.34], [639, 0.1], [643, 0], [694, 0], [699, 0.16], [702, 0.3], [706, 0.16], [713.6, 0.14], [723.6, 0.1], [726.6, 0], [829, 0], [833, 0.16], [842, 0.1], [845, 0], [886, 0], [890, 0.2], [899, 0.16], [901.5, 0], [903, 0], [906, 0.16], [918, 0.14], [921, 0], [1043, 0], [1047, 0.12], [1055, 0.1], [1068, 0.05], [1070, 0.16], [1078, 0.16], [1082, 0.24], [1088, 0.2], [1094, 0.1], [1097, 0], [1134, 0], [1144, 0.16], [1149, 0.18], [1149.3, 0.17], [1152.3, 0], [1170, 0], [1173, 0.14], [1181, 0.12], [1183, 0.3], [1187, 0.1], [1191, 0.2], [1202, 0.16], [1206, 0], [1257, 0], [1260, 0.2], [1265, 0.1], [1268, 0], [1276, 0], [1279, 0.2], [1282, 0.34], [1286, 0.14], [1290, 0], [1332, 0], [1334, 0.3], [1337, 0.1], [1339, 0], [1402.7, 0], [1405.3, 0.18], [1413, 0.16], [1420, 0.1], [1423, 0], [1445, 0], [1448, 0.26], [1453, 0.2], [1456, 0], [1489, 0], [1492, 0.16], [1501, 0.12], [1504, 0], [1531, 0], [1534, 0.16], [1539, 0.14], [1539.7, 0.11], [1542.3, 0], [1547, 0], [1550, 0.18], [1556, 0.12], [1557.7, 0.05], [1560.3, 0], [1606, 0], [1610, 0.16], [1623, 0.24], [1627, 0.1], [1630, 0], [1658, 0], [1661, 0.18], [1670, 0.16], [1673, 0], [1687.7, 0], [1746, 0], [1750, 0.16], [1758, 0.16], [1762, 0], [1806, 0], [1810, 0.3], [1819, 0.3], [1824, 0], [1872, 0], [1875, 0.24], [1880, 0.1], [1883, 0], [1938, 0], [1941, 0.18], [1948, 0.1], [1951, 0], [1990, 0], [1994.3, 0.03], [1995, 0], [2027, 0], [2030, 0.16], [2038, 0.14], [2041, 0], [2094, 0], [2097, 0.24], [2104, 0.3], [2110, 0.16], [2115, 0.34], [2119, 0], [2128, 0], [2131, 0.3], [2139, 0.24], [2142, 0], [2173, 0], [2176, 0.3], [2180, 0.1], [2182, 0], [2223, 0], [2227, 0.3], [2232, 0.16], [2235, 0], [2242, 0], [2245.7, 0.15]],
  /** Thin water falling a long way off, and the rain of the last night of Hastinapura. */
  fall: [[8.4, 0], [10, 0.2], [13, 0.34], [17, 0.42], [26, 0.4], [29.2, 0.12], [29.5, 0.07], [33.5, 0.05], [39, 0.3], [41, 0.05], [42.5, 0], [314.6, 0], [317, 0.24], [325, 0.24], [328, 0], [985.5, 0], [989, 0.16], [1000, 0.18], [1010, 0.16], [1018, 0.1], [1026, 0], [1100, 0], [1102, 0.1], [1112, 0.1], [1115.5, 0], [1256.6, 0], [1259, 0.24], [1264, 0.2], [1266.6, 0]],
  /** The dry wind where he stands. */
  wind: [[25.5, 0], [31.5, 0.34], [36.5, 0.28], [40, 0.1], [42.5, 0], [108, 0], [112, 0.16], [124, 0.12], [128, 0], [158, 0], [161, 0.07], [169, 0.07], [171.5, 0], [283, 0], [286, 0.16], [292, 0], [314.4, 0], [317, 0.3], [326, 0.28], [328.6, 0.1], [340, 0.1], [343.6, 0], [427, 0], [430, 0.3], [444, 0.26], [448, 0.04], [466, 0.04], [469, 0], [471.5, 0.16], [484, 0.16], [487, 0], [545, 0], [548.5, 0.16], [557, 0.14], [561, 0.05], [572, 0.06], [576, 0.14], [590, 0.12], [594, 0], [829, 0], [832, 0.2], [840, 0.1], [845, 0], [885, 0], [888, 0.16], [899, 0.12], [902, 0], [1054, 0], [1058, 0.1], [1066, 0.12], [1070, 0.24], [1078, 0.2], [1083, 0], [1314, 0], [1317, 0.14], [1320, 0.05], [1322, 0], [1370.7, 0], [1373.3, 0.14], [1384, 0.12], [1387, 0], [1440, 0], [1444, 0.2], [1454, 0.2], [1469, 0.16], [1473, 0.1], [1483, 0.04], [1486, 0], [1546.6, 0], [1549, 0.16], [1556, 0.12], [1557.7, 0.05], [1560.3, 0], [1651, 0], [1655, 0.14], [1668, 0.1], [1672, 0], [1840.5, 0], [1842.2, 0.2], [1844, 0], [1915, 0], [1918, 0.14], [1927, 0.12], [1930, 0], [2038, 0], [2041, 0.24], [2051, 0.22], [2055, 0], [2094, 0], [2097, 0.16], [2116, 0.14], [2119, 0]],
  /** Water heard from inside. */
  within: [[39.5, 0], [42.5, 0.5], [49.5, 0.5], [52.5, 0.6], [56.5, 0.3], [59.5, 0], [84.6, 0], [86, 0.4], [87.5, 0.1], [92, 0], [94, 0.36], [100, 0.34], [102, 0], [143.5, 0], [145, 0.4], [147, 0], ...THROUGH.filter((k) => k < 1900).flatMap(under), [1921, 0], [1924, 0.3], [1928.4, 0.3], [1929.5, 0.36], [1930.5, 0.36], [1931.6, 0], [2225, 0], [2227.5, 0.4], [2232, 0.3], [2234, 0]],
  /** The ice opens: a roar. */
  roar: [[51, 0], [54.5, 0.14], [57.5, 0.42], [60.1, 0.5], [62.5, 0.24], [68.5, 0.16], [77.5, 0.08], [81, 0.16], [84.5, 0.38], [87, 0.28], [89, 0.04], [93.5, 0], [101.5, 0], [103.5, 0.34], [108, 0.16], [126, 0.12], [129, 0.02], [143, 0.03], [144.5, 0.3], [147, 0.05], [152, 0], [173, 0], [177, 0.18], [181.4, 0.14], [183.4, 0], [291.5, 0], [293, 0.24], [296, 0], [304, 0], [306.5, 0.28], [311, 0.16], [315, 0.06], [319, 0.3], [324, 0.42], [327, 0.2], [329, 0], [411.5, 0], [415, 0.22], [420, 0.12], [427, 0.05], [429, 0], [687, 0], [690, 0.08], [699, 0.14], [702.4, 0.24], [707, 0], [796, 0], [799, 0.14], [808, 0.1], [813, 0], [985, 0], [990, 0.06], [998, 0.16], [1003, 0.1], [1010, 0.05], [1013, 0], [1081, 0], [1086, 0.12], [1093, 0.08], [1097, 0.02], [1101, 0.1], [1110, 0.16], [1115, 0], [1118, 0], [1122, 0.1], [1130, 0.05], [1134, 0], [1191, 0], [1196, 0.1], [1202, 0.12], [1205, 0], [1447, 0], [1450.4, 0.3], [1454, 0.14], [1463, 0.1], [1467, 0.24], [1472, 0.14], [1481, 0.16], [1482.6, 0], [1806, 0], [1809, 0.22], [1816, 0.3], [1821, 0.1], [1824, 0], [2095, 0], [2098, 0.14], [2103, 0.2], [2108, 0.24], [2115, 0.3], [2119, 0]],
  /** Inside Jahnu: his heart. */
  heart: [[92.5, 0], [94.5, 0.6], [99.5, 0.6], [101.5, 0], [919.5, 0], [923.5, 0.42], [934, 0.42], [939, 0], [1482.4, 0], [1484, 0.4], [1487.6, 0.36], [1490, 0], [1842, 0], [1843, 0.4], [1848, 0.3], [1850, 0], [2102, 0], [2104, 0.34], [2115, 0.4], [2117.5, 0]],
  /** The bells of the evening. */
  bells: [[181.4, 0], [183.6, 0.8], [194.4, 0.8], [197.6, 0.05], [205, 0.05], [207.5, 0], [470.5, 0], [473, 0.24], [484, 0.24], [488, 0], [516, 0], [519, 0.1], [527, 0.1], [530, 0], [725.6, 0], [728.6, 0.14], [745.6, 0.14], [748.6, 0], [970, 0], [973, 0.12], [984, 0.1], [986, 0.08], [989, 0], [1009, 0], [1013, 0.1], [1026, 0.1], [1030, 0], [1194, 0], [1197, 0.12], [1202, 0.1], [1206, 0], [1296, 0], [1298, 0.1], [1301, 0], [1385, 0], [1388, 0.16], [1397, 0.12], [1402.7, 0.09], [1405.3, 0], [1629, 0], [1632, 0.16], [1641, 0.14], [1645, 0.05], [1649, 0], [1780, 0], [1782.4, 0.2], [1786, 0.14], [1788, 0], [1798.6, 0], [1800.4, 0.3], [1805, 0.24], [1808, 0], [1953, 0], [1955, 0.1], [1966, 0.1], [1970, 0.1], [1973, 0.24], [1981, 0.2], [1984, 0.3], [1990, 0.24], [1993, 0], [2124, 0], [2126, 0.1], [2133, 0.1], [2136, 0], [2196, 0], [2199, 0.3], [2209, 0.3], [2213, 0]],
  /** The conch that is blown with them. */
  conch: [[182.6, 0], [184, 0.6], [193, 0.6], [195, 0], [486.5, 0], [489, 0.4], [493, 0.4], [495, 0], [592.4, 0], [594.6, 0.36], [600, 0.3], [603, 0], [726.1, 0], [728.6, 0.3], [733.6, 0.26], [736.6, 0], [971, 0], [973, 0.3], [978, 0.24], [981, 0], [1081, 0], [1083.5, 0.3], [1087, 0.26], [1090, 0], [1182, 0], [1183.4, 0.2], [1186, 0], [1195, 0], [1197, 0.3], [1201, 0.24], [1204, 0], [1391, 0], [1393, 0.24], [1397, 0], [1437, 0], [1439, 0.22], [1442, 0], [1529, 0], [1531, 0.24], [1534, 0], [1673, 0], [1675, 0.26], [1679, 0], [1779.6, 0], [1781.6, 0.3], [1785, 0.24], [1787, 0], [1798.4, 0], [1800, 0.3], [1804, 0.24], [1806, 0], [1952.6, 0], [1954.6, 0.3], [1959, 0.2], [1962, 0], [1964, 0], [1965.4, 0.24], [1968, 0], [1982, 0], [1984, 0.3], [1988, 0], [2028, 0], [2031, 0.24], [2036, 0.2], [2039, 0], [2181, 0], [2184, 0.3], [2190, 0.26], [2193, 0], [2223, 0], [2225, 0.24], [2228, 0]],
  /** A tanpura, where two people stand near to each other, or someone speaks to her. */
  strings: [[129, 0], [132, 0.3], [142, 0.3], [144.6, 0], [157.5, 0], [160, 0.32], [168.8, 0.32], [171.6, 0], [194.6, 0], [198, 0.34], [205, 0.3], [210, 0.14], [216, 0.14], [221, 0], [245, 0], [248, 0.3], [253, 0.26], [268, 0.12], [270.6, 0], [291.4, 0], [293.6, 0.3], [296.6, 0.24], [299, 0], [355.6, 0], [358, 0.34], [376, 0.3], [379, 0], [411, 0], [413, 0.2], [427, 0.28], [440, 0.3], [446, 0.2], [448, 0], [458, 0], [461, 0.3], [467, 0.26], [469.5, 0], [492, 0], [496, 0.3], [507, 0.3], [511, 0.2], [516, 0], [532.5, 0], [535, 0.22], [545, 0.18], [548, 0], [584.5, 0], [587.5, 0.26], [603, 0.24], [605.5, 0], [635, 0], [638, 0.3], [653, 0.26], [655.5, 0], [657, 0], [659.5, 0.28], [667, 0.24], [669.5, 0], [681.5, 0], [684.5, 0.3], [705, 0.28], [708.5, 0], [766, 0], [770, 0.24], [781, 0.2], [784, 0], [845, 0], [848, 0.28], [860, 0.26], [863, 0], [888, 0], [891, 0.3], [899, 0.26], [902, 0], [955, 0], [958.6, 0.28], [965, 0.24], [968, 0], [1028, 0], [1032, 0.22], [1041, 0.2], [1044, 0], [1068, 0], [1073, 0.26], [1092, 0.28], [1096, 0], [1134, 0], [1138, 0.28], [1149, 0.24], [1149.3, 0.22], [1152.3, 0.15], [1154, 0], [1171, 0], [1174, 0.28], [1181, 0.24], [1183, 0], [1247, 0], [1250, 0.28], [1257, 0.2], [1265, 0.26], [1275, 0.26], [1278, 0], [1303, 0], [1306, 0.3], [1314, 0.28], [1317, 0], [1355, 0], [1358, 0.28], [1370, 0.26], [1370.7, 0.2], [1373.3, 0], [1397, 0], [1401, 0.26], [1402.7, 0.26], [1405.3, 0], [1408, 0], [1412, 0.22], [1420, 0.2], [1423, 0], [1503, 0], [1506, 0.26], [1518, 0.24], [1521, 0], [1547, 0], [1550, 0.26], [1557, 0.2], [1557.7, 0.15], [1560.3, 0], [1573, 0], [1576, 0.3], [1589, 0.3], [1592, 0], [1612, 0], [1615, 0.28], [1624, 0.24], [1628, 0], [1678, 0], [1682, 0.28], [1687.7, 0.26], [1691, 0], [1748, 0], [1751, 0.28], [1759, 0.24], [1762, 0], [1788, 0], [1791, 0.26], [1798, 0.2], [1800, 0], [1851, 0], [1853, 0.26], [1860, 0.2], [1862, 0], [1893.5, 0], [1896, 0.3], [1901, 0.2], [1903, 0], [1930, 0], [1933, 0.28], [1941, 0.24], [1945, 0], [1994.3, 0], [2052, 0], [2055, 0.3], [2071, 0.3], [2074, 0], [2126, 0], [2129, 0.3], [2138, 0.3], [2141, 0], [2164, 0], [2168, 0.24], [2177, 0.28], [2181, 0], [2213, 0], [2216, 0.3], [2223, 0.28], [2226, 0]],
  /** Quick water over stones, in the mountains and down to Haridwar. */
  stream: [[59, 0], [62.5, 0.4], [71.5, 0.6], [84, 0.6], [86.5, 0], [103, 0], [106, 0.45], [112, 0.6], [127, 0.6], [130.2, 0], [143.5, 0], [147, 0.5], [155, 0.34], [161, 0.2], [169, 0.2], [172, 0.3], [180, 0.28], [183, 0], [195, 0], [198, 0.14], [204, 0.14], [207, 0], [396, 0], [399, 0.34], [406, 0.34], [410, 0], [412, 0], [416, 0.26], [426, 0.16], [428.6, 0], [1043, 0], [1046, 0.3], [1055, 0.3], [1067, 0.24], [1069, 0], [1081, 0], [1084, 0.34], [1094, 0.3], [1097, 0], [1370.7, 0], [1373.3, 0.07], [1375, 0.16], [1384, 0.16], [1387, 0], [1423, 0], [1426, 0.3], [1440, 0.26], [1443, 0], [1907, 0], [1909, 0.24], [1912, 0.2], [1914, 0], [2013, 0], [2016, 0.24], [2026, 0.24], [2032, 0.36], [2039, 0.2], [2042, 0]],
  /** The wide slow river of the plain, as it laps at a bank or a boat. */
  laps: withHer([[206, 0], [209, 0.3], [217, 0.3], [222, 0.5], [235, 0.45], [239, 0], [243, 0], [247, 0.2], [265, 0.24], [280, 0.2], [284, 0], [292, 0], [294.6, 0.4], [301, 0.3], [303, 0], [342.6, 0], [345.5, 0.45], [356, 0.42], [359, 0.26], [374, 0.26], [377.4, 0], [378.6, 0], [382, 0.45], [396, 0.4], [400, 0.24], [408, 0.2], [410, 0], [449, 0], [452, 0.12], [466, 0.1], [469, 0], [486, 0], [489, 0.36], [498, 0.45], [507, 0.45], [529, 0.4], [546, 0], [549, 0.34], [557.5, 0.3], [560, 0], [607, 0], [610, 0.1], [620.5, 0.14], [623.5, 0.34], [652.5, 0.34], [655.5, 0], [680.5, 0], [684, 0.4], [705, 0.36], [708.6, 0.3], [715.6, 0.28], [719.6, 0], [723.6, 0], [726.6, 0.24], [745.6, 0.34], [748, 0.4], [763, 0.36], [767, 0], [796, 0], [799, 0.3], [828, 0.3], [831, 0.12], [843, 0.1], [846, 0], [871, 0], [874, 0.4], [899, 0.36], [902, 0], [919, 0], [922, 0.36], [938, 0.34], [941, 0.24], [950, 0.24], [954, 0], [964, 0], [967, 0.34], [986, 0.4], [998, 0.4], [1000, 0.5], [1009, 0.5], [1014, 0], [1027, 0], [1030, 0.3], [1041, 0.3], [1044, 0], [1095, 0], [1098, 0.3], [1112, 0.2], [1117, 0], [1120, 0.36], [1134, 0.34], [1149.3, 0.4], [1152.3, 0.4], [1167, 0.4], [1169, 0], [1171, 0], [1173, 0.34], [1187, 0.3], [1191, 0.24], [1203, 0.24], [1207, 0.1], [1212, 0.44], [1220, 0.44], [1227, 0.16], [1231, 0], [1248, 0], [1251, 0.3], [1274, 0.28], [1277, 0], [1290, 0], [1293, 0.36], [1300, 0.4], [1303, 0], [1314, 0], [1317, 0.4], [1321, 0.3], [1324, 0], [1326, 0], [1328, 0.4], [1332, 0.36], [1336, 0.1], [1339, 0], [1343, 0], [1346, 0.4], [1353, 0.36], [1356, 0], [1386, 0], [1389, 0.2], [1402.7, 0.33], [1405.3, 0.34], [1420, 0.3], [1423, 0], [1519, 0], [1522, 0.24], [1533, 0.24], [1539.7, 0.34], [1542.3, 0], [1557.7, 0], [1560.3, 0.04], [1560.6, 0], [1573, 0], [1576, 0.42], [1589, 0.38], [1592, 0], [1606, 0], [1613, 0.4], [1628, 0.36], [1630.6, 0], [1642, 0], [1645, 0.34], [1650, 0.26], [1655, 0.04], [1658, 0], [1671, 0], [1674, 0.36], [1687.7, 0.4], [1690.3, 0.39], [1706, 0.34], [1709, 0.24], [1722, 0.2], [1726, 0.2], [1728, 0], [1731, 0], [1733, 0.3], [1740, 0.3], [1744, 0.36], [1759, 0.3], [1763, 0], [1786, 0], [1789, 0.3], [1800, 0.24], [1806, 0], [1822, 0], [1825, 0.3], [1838, 0.34], [1848, 0.24], [1851, 0], [1860, 0], [1863, 0.4], [1872, 0.4], [1876, 0.2], [1880, 0.14], [1883, 0.3], [1892, 0.24], [1899, 0.3], [1903, 0], [1911, 0], [1914, 0.4], [1926, 0.4], [1931, 0.24], [1946, 0.34], [1951, 0], [1971, 0], [1974, 0.16], [1984, 0.24], [1991, 0.2], [1993, 0], [1994.3, 0.39], [2010, 0.34], [2013, 0], [2061, 0], [2064, 0.4], [2073, 0.36], [2076, 0], [2116, 0], [2119, 0.34], [2140, 0.34], [2143, 0.4], [2160, 0.34], [2163, 0], [2179, 0], [2182, 0.3], [2195, 0.24], [2197, 0], [2221, 0], [2224, 0.34], [2227, 0.1], [2233, 0.3], [2236, 0.4], [2245.7, 0.35]]),
  /** Birds by day, on her banks. */
  birds: [[109, 0], [112, 0.14], [126, 0.12], [129, 0], [146, 0], [149, 0.2], [160, 0.28], [168.8, 0.28], [171.6, 0.1], [181, 0.1], [183, 0], [220.4, 0], [224, 0.26], [234, 0.22], [238.6, 0], [284, 0], [286.5, 0.14], [302, 0.14], [305.5, 0], [326.4, 0], [328.8, 0.3], [341, 0.26], [355, 0.22], [357.4, 0], [387, 0], [390, 0.24], [405, 0.24], [408, 0.06], [411, 0.12], [417, 0.1], [420, 0], [448, 0], [451, 0.14], [466, 0.14], [469, 0], [487.5, 0], [491, 0.26], [528, 0.26], [531, 0], [534, 0.14], [539, 0.14], [543, 0], [548, 0.1], [556, 0.1], [559, 0], [608, 0], [610.5, 0.14], [615, 0.12], [618.5, 0], [643, 0], [647, 0.12], [653.5, 0.12], [655.5, 0], [657, 0], [660, 0.16], [667, 0.14], [669.5, 0], [746, 0], [750, 0.24], [763, 0.22], [767, 0.12], [773, 0], [782, 0], [785, 0.16], [795, 0.14], [798, 0], [860, 0], [863, 0.24], [872, 0.2], [875, 0.08], [885, 0], [967, 0], [971, 0.24], [986, 0.26], [989, 0.1], [999, 0], [1016, 0], [1022, 0.2], [1040, 0.24], [1044, 0], [1117, 0], [1121, 0.18], [1138, 0.2], [1145, 0.04], [1149.3, 0.01], [1152.3, 0.1], [1154, 0.24], [1166, 0.2], [1170, 0], [1211, 0], [1214, 0.16], [1229, 0.2], [1233, 0], [1290, 0], [1293, 0.2], [1300, 0.16], [1303, 0], [1320, 0], [1322, 0.12], [1325, 0], [1355, 0], [1358, 0.18], [1367, 0.06], [1370, 0], [1370.7, 0], [1373.3, 0.02], [1376, 0.16], [1384, 0.1], [1387, 0], [1402.7, 0], [1405.3, 0.02], [1406, 0], [1424, 0], [1427, 0.16], [1435, 0.1], [1440, 0], [1502, 0], [1505, 0.24], [1517, 0.2], [1520, 0], [1539.7, 0], [1542.3, 0.16], [1543, 0.24], [1546, 0.22], [1549, 0], [1557.7, 0], [1560.3, 0.01], [1563, 0.08], [1572, 0.1], [1577, 0.18], [1588, 0.16], [1592, 0.22], [1603, 0.2], [1606, 0], [1687.7, 0], [1690.3, 0.2], [1706, 0.22], [1712, 0.16], [1738, 0.18], [1742, 0], [1762, 0], [1765, 0.16], [1778, 0.1], [1781, 0], [1788, 0], [1790, 0.16], [1795, 0.14], [1799, 0], [1823, 0], [1826, 0.24], [1838, 0.18], [1841, 0], [1951, 0], [1954, 0.24], [1966, 0.2], [1969, 0], [1991.7, 0], [1994.3, 0.2], [1995, 0.26], [2010, 0.24], [2013, 0], [2016, 0.2], [2026, 0.14], [2029, 0], [2051, 0], [2054, 0.18], [2071, 0.2], [2074, 0], [2117, 0], [2120, 0.12], [2124, 0], [2161, 0], [2165, 0.12], [2174, 0.1], [2177, 0], [2180, 0], [2183, 0.16], [2195, 0.12], [2197, 0], [2233, 0], [2237, 0.26], [2245.7, 0.11]],
  /** Crickets by night. */
  crickets: [[206, 0], [209, 0.2], [216, 0.2], [219.6, 0], [242.5, 0], [246.5, 0.16], [280, 0.16], [283.6, 0], [298.6, 0], [299.6, 0.14], [300.6, 0], [301.6, 0.14], [302.6, 0], [366.6, 0], [369.4, 0.16], [376, 0.16], [378.6, 0], [418, 0], [422, 0.18], [427, 0.18], [429, 0], [469.5, 0], [473, 0.14], [483, 0.1], [487, 0], [568, 0], [574, 0.12], [591, 0.1], [594, 0], [617.5, 0], [621, 0.18], [634, 0.16], [640, 0], [669, 0], [673, 0.12], [697, 0.1], [701, 0], [709.6, 0], [713.6, 0.12], [722.6, 0.1], [725.6, 0], [771.5, 0], [775.5, 0.16], [781, 0.14], [784, 0], [951, 0], [955, 0.14], [963, 0.12], [967, 0], [1139, 0], [1146, 0.16], [1149, 0.14], [1149.3, 0.13], [1152.3, 0.05], [1153, 0], [1188, 0], [1191, 0.14], [1208, 0.12], [1211, 0], [1247, 0], [1250, 0.14], [1268, 0.14], [1274, 0], [1302, 0], [1305, 0.16], [1318, 0.14], [1321, 0], [1393, 0], [1399, 0.12], [1402.7, 0.13], [1405.3, 0.01], [1409, 0.16], [1420, 0.16], [1423, 0], [1489, 0], [1492, 0.14], [1501, 0.12], [1504, 0], [1519, 0], [1522, 0.14], [1534, 0.12], [1539, 0], [1605, 0], [1608, 0.12], [1622, 0.1], [1628, 0.12], [1631, 0], [1679, 0], [1683, 0.12], [1687.7, 0.14], [1691, 0], [1742, 0], [1745, 0.16], [1759, 0.14], [1762, 0], [1801, 0], [1803, 0.08], [1806, 0], [1849, 0], [1852, 0.2], [1862, 0.2], [1876, 0.1], [1881, 0.16], [1899, 0.14], [1902, 0], [1994.3, 0], [2078, 0], [2081, 0.14], [2093, 0.16], [2096, 0], [2123, 0], [2126, 0.12], [2134, 0.1], [2138, 0]],
  /** The fires of the burning ground: a low breath, and wood that cracks. */
  fire: [[572, 0], [575, 0.34], [591.6, 0.34], [595.6, 0.06], [603, 0], [708.6, 0], [713.6, 0.36], [721.6, 0.36], [725.1, 0], [1276, 0], [1279, 0.14], [1287, 0.12], [1290, 0], [1659, 0], [1662, 0.34], [1669, 0.32], [1673, 0], [1788, 0], [1790.4, 0.18], [1798, 0.14], [1801, 0], [1849.6, 0], [1852, 0.28], [1860, 0.26], [1862.6, 0], [2083, 0], [2088, 0.28], [2094, 0.26], [2097, 0], [2123.5, 0], [2126, 0.24], [2132, 0.2], [2136, 0]],
  /** The dhak, the big drum of Bengal, with its little gong: in the war with Mahisha, far off in 1803, and on the days of Durga. */
  dhak: [[1149.3, 0], [1233, 0], [1236, 0.3], [1242, 0.34], [1246, 0.1], [1248, 0], [1386, 0], [1389, 0.2], [1395, 0.14], [1401, 0], [1445, 0], [1447, 0.18], [1455, 0.3], [1471, 0.34], [1473, 0.6], [1480.6, 0.66], [1482, 0], [1606, 0], [1609, 0.16], [1615, 0.08], [1618, 0], [1628, 0], [1631, 0.7], [1641, 0.66], [1645, 0.1], [1648, 0], [1660, 0], [1663, 0.14], [1669, 0.12], [1672, 0], [1673.4, 0.4], [1677, 0.3], [1680, 0], [1781, 0], [1783, 0.16], [1786, 0.1], [1788, 0], [2102, 0], [2104, 0.16], [2115, 0.24], [2117.5, 0], [2142, 0], [2145, 0.14], [2159, 0.12], [2162, 0], [2180, 0], [2183, 0.6], [2194, 0.5], [2197, 0.95], [2210, 0.95], [2214, 0.12], [2220, 0.1], [2223.5, 0.6], [2226.5, 0.14], [2230, 0.06], [2232, 0]],
} as const satisfies Record<string, Curve>;

/** What plays the tune: a plucked string, hammered strings, a flute, a bowl that is struck. */
type Tone = 'veena' | 'santoor' | 'flute' | 'bowl';
/** The music of one part of the film, up to second `to`: the notes it may take, in half tones above its own Sa, and about how many seconds lie between them. */
interface Mood { to: number; key: number; tone: Tone; notes: readonly number[]; each: number; loud: number }
const BRIGHT = [0, 2, 4, 7, 9, 12, 14, 16], CALM = [0, 2, 5, 7, 9, 12, 14], DAWN = [0, 1, 4, 7, 8, 12, 13], SAD = [0, 3, 5, 7, 10, 12], EVENING = [0, 2, 4, 6, 7, 11, 12];
/** Each place has its own. `key` moves the whole ground, the tanpura and the deep note with it. Where bells, a flood or a plough are to be heard, the music is silent. */
export const MOODS: readonly Mood[] = [
  { to: 29, key: 0, tone: 'bowl', notes: CALM, each: 3.4, loud: 0.5 }, { to: 52, key: 0, tone: 'flute', notes: EVENING, each: 2.6, loud: 0.4 }, { to: 60, key: 0, tone: 'bowl', notes: CALM, each: 3, loud: 0 },
  { to: 84, key: 2, tone: 'santoor', notes: BRIGHT, each: 0.42, loud: 0.5 }, { to: 102, key: -2, tone: 'bowl', notes: SAD, each: 2.8, loud: 0.5 }, { to: 128.5, key: 2, tone: 'santoor', notes: CALM, each: 0.5, loud: 0.5 },
  { to: 144.5, key: -3, tone: 'flute', notes: CALM, each: 1.9, loud: 0.5 }, { to: 156, key: 2, tone: 'santoor', notes: BRIGHT, each: 0.6, loud: 0.45 }, { to: 169, key: -1, tone: 'veena', notes: CALM, each: 1.1, loud: 0.5 },
  { to: 195.5, key: 0, tone: 'bowl', notes: CALM, each: 3, loud: 0 }, { to: 206, key: 0, tone: 'flute', notes: EVENING, each: 2, loud: 0.42 }, { to: 220, key: -3, tone: 'bowl', notes: CALM, each: 2.4, loud: 0.5 },
  { to: 239, key: 3, tone: 'flute', notes: BRIGHT, each: 1.5, loud: 0.5 }, { to: 267, key: -2, tone: 'veena', notes: SAD, each: 1.3, loud: 0.55 }, { to: 283, key: -2, tone: 'bowl', notes: SAD, each: 2.6, loud: 0.5 },
  { to: 302, key: 0, tone: 'veena', notes: CALM, each: 0.9, loud: 0.5 }, { to: 327, key: 0, tone: 'bowl', notes: SAD, each: 3, loud: 0 }, { to: 343, key: -4, tone: 'flute', notes: SAD, each: 2.2, loud: 0.45 },
  { to: 378, key: 1, tone: 'veena', notes: DAWN, each: 1.2, loud: 0.5 }, { to: 389, key: 3, tone: 'santoor', notes: CALM, each: 0.7, loud: 0.45 }, { to: 409, key: -1, tone: 'santoor', notes: BRIGHT, each: 0.55, loud: 0.5 },
  { to: 428, key: -3, tone: 'veena', notes: EVENING, each: 1.3, loud: 0.5 }, { to: 447.5, key: -3, tone: 'flute', notes: BRIGHT, each: 1.4, loud: 0.5 }, { to: 469, key: 2, tone: 'veena', notes: CALM, each: 0.7, loud: 0.5 },
  { to: 487, key: -2, tone: 'bowl', notes: EVENING, each: 2.2, loud: 0.55 }, { to: 508, key: 0, tone: 'flute', notes: DAWN, each: 1.9, loud: 0.5 }, { to: 531, key: -1, tone: 'santoor', notes: CALM, each: 0.6, loud: 0.5 },
  // The king: his hall, the road, the street, the burning ground, and heaven.
  { to: 547, key: -4, tone: 'veena', notes: CALM, each: 0.8, loud: 0.5 }, { to: 559.5, key: -4, tone: 'flute', notes: EVENING, each: 1.8, loud: 0.5 }, { to: 573.5, key: -4, tone: 'veena', notes: SAD, each: 1.5, loud: 0.5 },
  { to: 593, key: -4, tone: 'bowl', notes: SAD, each: 2.4, loud: 0.5 }, { to: 606, key: 0, tone: 'flute', notes: BRIGHT, each: 1.3, loud: 0.5 },
  // Kabir: the loom goes to and fro, then the dark steps, then his song.
  { to: 619, key: -3, tone: 'santoor', notes: CALM, each: 0.5, loud: 0.42 }, { to: 634.5, key: -3, tone: 'bowl', notes: CALM, each: 3, loud: 0.45 }, { to: 656, key: -3, tone: 'veena', notes: CALM, each: 0.9, loud: 0.5 },
  // The poet: the court, the lane, and his verses.
  { to: 669, key: 2, tone: 'santoor', notes: BRIGHT, each: 0.6, loud: 0.45 }, { to: 681.5, key: 2, tone: 'veena', notes: SAD, each: 1.4, loud: 0.5 }, { to: 708, key: 2, tone: 'flute', notes: EVENING, each: 1.7, loud: 0.5 },
  { to: 725.6, key: -2, tone: 'bowl', notes: SAD, each: 2.6, loud: 0.5 }, { to: 746.4, key: 2, tone: 'santoor', notes: EVENING, each: 0.5, loud: 0.45 },
  // On to Patna. The Buddha: the village, the builders, and the crossing.
  { to: 766.3, key: -1, tone: 'flute', notes: BRIGHT, each: 1.5, loud: 0.5 }, { to: 782.3, key: -3, tone: 'veena', notes: CALM, each: 1.1, loud: 0.5 }, { to: 797.8, key: -3, tone: 'santoor', notes: BRIGHT, each: 0.7, loud: 0.4 },
  { to: 830.3, key: -3, tone: 'flute', notes: CALM, each: 1.9, loud: 0.5 },
  // Ashoka: his remorse, his daughter, the tree, the ship, the sea.
  { to: 845.5, key: -4, tone: 'bowl', notes: SAD, each: 2.6, loud: 0.5 }, { to: 861, key: -4, tone: 'veena', notes: SAD, each: 1.3, loud: 0.5 }, { to: 873, key: -1, tone: 'santoor', notes: CALM, each: 0.6, loud: 0.45 },
  { to: 886.8, key: -1, tone: 'flute', notes: BRIGHT, each: 1.5, loud: 0.5 }, { to: 901.2, key: -4, tone: 'flute', notes: SAD, each: 2.1, loud: 0.5 },
  // The opium: the store, and the boats with their drum.
  { to: 920, key: -5, tone: 'bowl', notes: SAD, each: 2.4, loud: 0.5 }, { to: 940.2, key: -5, tone: 'veena', notes: SAD, each: 1.3, loud: 0.42 },
  // Chhath: the evening, the night, the morning.
  { to: 953, key: 1, tone: 'santoor', notes: EVENING, each: 0.6, loud: 0.45 }, { to: 966, key: 1, tone: 'bowl', notes: EVENING, each: 2.4, loud: 0.45 }, { to: 986, key: 1, tone: 'flute', notes: DAWN, each: 1.7, loud: 0.5 },
  // The rock in the rain, the stone, the walkers, and where she parts.
  { to: 1000, key: -2, tone: 'bowl', notes: CALM, each: 2.2, loud: 0.5 }, { to: 1010, key: -2, tone: 'veena', notes: EVENING, each: 1.4, loud: 0.5 }, { to: 1030, key: 2, tone: 'santoor', notes: BRIGHT, each: 0.5, loud: 0.45 },
  { to: 1043.5, key: -1, tone: 'flute', notes: CALM, each: 1.7, loud: 0.5 },
  // The wrong man: on the way, the turning, the empty ground, and how she comes back.
  { to: 1056, key: -3, tone: 'veena', notes: BRIGHT, each: 0.8, loud: 0.5 }, { to: 1068.5, key: -3, tone: 'santoor', notes: EVENING, each: 0.8, loud: 0.42 }, { to: 1081, key: -3, tone: 'flute', notes: SAD, each: 2, loud: 0.5 },
  { to: 1096, key: -3, tone: 'flute', notes: BRIGHT, each: 1.3, loud: 0.5 },
  // The river's own story, the gates, and the first evening of Bengal.
  { to: 1118, key: -5, tone: 'veena', notes: SAD, each: 1.3, loud: 0.5 }, { to: 1134, key: -1, tone: 'santoor', notes: CALM, each: 0.8, loud: 0.42 }, { to: 1151, key: 2, tone: 'flute', notes: EVENING, each: 1.8, loud: 0.5 },
  // The two waters. Advaita who calls, the night of the eclipse, the boy.
  { to: 1169.6, key: 2, tone: 'santoor', notes: CALM, each: 0.6, loud: 0.45 }, { to: 1188.4, key: -4, tone: 'bowl', notes: SAD, each: 2.3, loud: 0.5 }, { to: 1211, key: -4, tone: 'flute', notes: EVENING, each: 1.9, loud: 0.45 },
  { to: 1233, key: -4, tone: 'santoor', notes: BRIGHT, each: 0.45, loud: 0.45 },
  // The scholar comes with drums, his verses by moonlight, the blow, the steps.
  { to: 1247.4, key: 2, tone: 'veena', notes: BRIGHT, each: 0.7, loud: 0.42 }, { to: 1276.4, key: 2, tone: 'flute', notes: EVENING, each: 1.7, loud: 0.5 }, { to: 1290.4, key: -3, tone: 'bowl', notes: SAD, each: 2.5, loud: 0.5 },
  { to: 1302, key: -3, tone: 'santoor', notes: CALM, each: 0.6, loud: 0.45 },
  // He goes: the night, the barber, the run to the river, his mother.
  { to: 1320.6, key: -4, tone: 'flute', notes: SAD, each: 2, loud: 0.5 }, { to: 1338.6, key: -4, tone: 'veena', notes: SAD, each: 1.4, loud: 0.5 }, { to: 1355, key: -4, tone: 'santoor', notes: DAWN, each: 0.5, loud: 0.45 },
  { to: 1372, key: -4, tone: 'flute', notes: SAD, each: 1.8, loud: 0.5 }, { to: 1386.4, key: 0, tone: 'veena', notes: CALM, each: 1, loud: 0.5 }, { to: 1404, key: 0, tone: 'flute', notes: EVENING, each: 1.5, loud: 0.5 },
  // The nights without a Moon, and how Kali comes: the bath in the hills, the war and the dance in which only drums are heard.
  { to: 1423, key: -3, tone: 'bowl', notes: EVENING, each: 2.3, loud: 0.5 }, { to: 1442.6, key: -2, tone: 'flute', notes: DAWN, each: 1.7, loud: 0.5 }, { to: 1482, key: -2, tone: 'bowl', notes: SAD, each: 3, loud: 0 },
  { to: 1490, key: -2, tone: 'bowl', notes: CALM, each: 2.2, loud: 0.5 },
  // Her first image: the dark room, the wall at dawn, the night of the clay.
  { to: 1503, key: -4, tone: 'veena', notes: SAD, each: 1.5, loud: 0.5 }, { to: 1520.4, key: -4, tone: 'flute', notes: DAWN, each: 1.7, loud: 0.5 }, { to: 1541, key: -4, tone: 'santoor', notes: EVENING, each: 0.9, loud: 0.42 },
  // Today: the pond, the two banks, and his birthday.
  { to: 1559, key: 0, tone: 'bowl', notes: CALM, each: 2.3, loud: 0.5 },
  // Ramprasad: the ledger, the river, the fence, the last night.
  { to: 1574, key: 1, tone: 'santoor', notes: CALM, each: 0.6, loud: 0.45 }, { to: 1590.6, key: 1, tone: 'flute', notes: CALM, each: 1.5, loud: 0.5 }, { to: 1604.6, key: 1, tone: 'veena', notes: BRIGHT, each: 0.9, loud: 0.5 },
  { to: 1629, key: 1, tone: 'flute', notes: SAD, each: 1.9, loud: 0.5 },
  // Today: the drums of Naihati, the old bed, the burning ground, and the new Moon.
  { to: 1644, key: 0, tone: 'bowl', notes: CALM, each: 3, loud: 0 }, { to: 1659.6, key: -5, tone: 'veena', notes: SAD, each: 1.5, loud: 0.5 }, { to: 1672.4, key: -5, tone: 'bowl', notes: SAD, each: 2.5, loud: 0.5 },
  { to: 1689, key: 0, tone: 'flute', notes: EVENING, each: 1.8, loud: 0.5 },
  // Dakshineswar today; the Rani: the chain, the dream, the house.
  { to: 1708.5, key: 2, tone: 'santoor', notes: DAWN, each: 0.6, loud: 0.45 }, { to: 1742, key: -2, tone: 'veena', notes: BRIGHT, each: 0.9, loud: 0.5 }, { to: 1762, key: -2, tone: 'flute', notes: EVENING, each: 1.9, loud: 0.5 }, { to: 1788, key: -2, tone: 'santoor', notes: BRIGHT, each: 0.6, loud: 0.45 },
  // He weeps; in the sea of light only bowls; the rupee; the blow; the fire; the night in the river.
  { to: 1806, key: -4, tone: 'flute', notes: SAD, each: 1.9, loud: 0.5 }, { to: 1824, key: -4, tone: 'bowl', notes: BRIGHT, each: 1.3, loud: 0.5 }, { to: 1838, key: 1, tone: 'santoor', notes: CALM, each: 0.7, loud: 0.45 }, { to: 1850, key: 1, tone: 'veena', notes: SAD, each: 1.1, loud: 0.45 },
  { to: 1862, key: -5, tone: 'veena', notes: CALM, each: 1.5, loud: 0.5 }, { to: 1880, key: -5, tone: 'bowl', notes: SAD, each: 2.1, loud: 0.5 },
  // Sarada and her lantern, the steamer, the doll of salt, what she saw, and the urn.
  { to: 1902, key: 0, tone: 'flute', notes: CALM, each: 1.9, loud: 0.5 }, { to: 1913, key: 3, tone: 'santoor', notes: BRIGHT, each: 0.5, loud: 0.45 }, { to: 1930, key: 3, tone: 'veena', notes: CALM, each: 0.9, loud: 0.45 },
  { to: 1952, key: -3, tone: 'flute', notes: SAD, each: 2, loud: 0.5 }, { to: 1970, key: -3, tone: 'santoor', notes: DAWN, each: 0.7, loud: 0.42 }, { to: 1993, key: 1, tone: 'bowl', notes: EVENING, each: 1.9, loud: 0.5 },
  // Autumn, and the two sisters: the house in the hills, the way to heaven, the snow, the mother's wish, the coming.
  { to: 2012.5, key: 3, tone: 'santoor', notes: BRIGHT, each: 0.55, loud: 0.45 }, { to: 2027.4, key: -1, tone: 'flute', notes: BRIGHT, each: 1.4, loud: 0.5 }, { to: 2039.2, key: -1, tone: 'santoor', notes: CALM, each: 0.5, loud: 0.45 },
  { to: 2052, key: -1, tone: 'bowl', notes: EVENING, each: 2.4, loud: 0.5 }, { to: 2062, key: -1, tone: 'flute', notes: SAD, each: 1.9, loud: 0.5 }, { to: 2074.5, key: -1, tone: 'veena', notes: BRIGHT, each: 0.9, loud: 0.5 },
  // The king and the merchant: the forest, the light, the war in which only drums are heard, the sand-bank.
  { to: 2095.6, key: -4, tone: 'veena', notes: SAD, each: 1.4, loud: 0.5 }, { to: 2103.5, key: -4, tone: 'bowl', notes: EVENING, each: 1.8, loud: 0.5 }, { to: 2116.5, key: -4, tone: 'bowl', notes: SAD, each: 3, loud: 0 },
  { to: 2141, key: -4, tone: 'flute', notes: DAWN, each: 1.8, loud: 0.5 },
  // 1803, the image maker, and the days of Durga. Where the dhak plays, no tune plays over it.
  { to: 2161.5, key: 1, tone: 'flute', notes: EVENING, each: 1.8, loud: 0.42 }, { to: 2180.4, key: 1, tone: 'veena', notes: CALM, each: 1, loud: 0.45 }, { to: 2195.5, key: 1, tone: 'flute', notes: DAWN, each: 1.9, loud: 0.4 },
  { to: 2213.5, key: 1, tone: 'bowl', notes: CALM, each: 3, loud: 0 }, { to: 2223.5, key: 1, tone: 'flute', notes: SAD, each: 1.9, loud: 0.5 }, { to: 2233, key: 1, tone: 'bowl', notes: SAD, each: 2.6, loud: 0.4 },
  { to: Infinity, key: 3, tone: 'flute', notes: BRIGHT, each: 1.9, loud: 0.5 },
];

export interface Voices { set: (s: number, speed: number, when: number) => void; out: GainNode }

/** Builds the voices into any sound context, so that a test can listen to them without a loudspeaker. */
export function voices(ctx: BaseAudioContext, later: (make: () => void) => void = (make) => { make(); }): Voices {
  const out = ctx.createGain();
  const noise = ctx.createBuffer(1, ctx.sampleRate * 5, ctx.sampleRate), data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  // The end flows into the beginning, so that the loop is not heard.
  const join = ctx.sampleRate / 2;
  for (let i = 0; i < join; i++) data[data.length - join + i] = data[data.length - join + i]! * Math.cos((i / join) * 1.5708) + data[i]! * Math.sin((i / join) * 1.5708);
  const filter = (type: BiquadFilterType, frequency: number, q = 0.7) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = frequency; f.Q.value = q; return f; };
  const gain = (value: number) => { const g = ctx.createGain(); g.gain.value = value; return g; };
  const hiss = (rate: number, ...through: AudioNode[]) => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    source.loopStart = 0.5;
    source.playbackRate.value = rate;
    let last: AudioNode = source;
    for (const next of through) { last.connect(next); last = next; }
    source.start(0, Math.random() * 4);
    return last;
  };
  /** Makes a value sway slowly, as wind and water do. */
  const sway = (param: AudioParam, much: number, each: number) => {
    const o = ctx.createOscillator();
    o.frequency.value = 1 / each;
    o.connect(gain(much)).connect(param);
    o.start();
  };

  const level = { note: gain(0), fall: gain(0), wind: gain(0), within: gain(0), roar: gain(0), heart: gain(0), bells: gain(0), conch: gain(0), strings: gain(0), stream: gain(0), laps: gain(0), birds: gain(0), crickets: gain(0), fire: gain(0), dhak: gain(0) };
  const music = gain(1);
  music.connect(out);
  for (const g of Object.values(level)) g.connect(out);

  /** What is tuned to the Sa of the place: each with its value when Sa is A. */
  const ground: [AudioParam, number][] = [];
  let key = 0;
  // A phone cannot sound the lowest of these, so the note has higher ones above it.
  for (const [f, loud, each] of [[55, 0.5, 11], [82.5, 0.3, 7], [110.3, 0.34, 9], [165, 0.2, 6], [220.6, 0.15, 13], [331, 0.05, 5]] as const) {
    const o = ctx.createOscillator(), g = gain(loud * 0.7);
    o.frequency.value = f;
    sway(g.gain, loud * 0.28, each);
    o.connect(g).connect(level.note);
    o.start();
    ground.push([o.frequency, f]);
  }
  const bright = filter('bandpass', 1900, 0.5);
  hiss(1, filter('highpass', 500), bright, gain(0.8)).connect(level.fall);
  const gust = filter('bandpass', 420, 2.4), gusts = gain(1.1);
  sway(gust.frequency, 170, 5.3);
  sway(gusts.gain, 0.5, 3.7);
  hiss(0.9, gust, gusts).connect(level.wind);
  const deep = filter('lowpass', 420, 1.1), wash = gain(1.4);
  sway(deep.frequency, 150, 4.6);
  sway(wash.gain, 0.5, 6.4);
  hiss(0.5, deep, wash).connect(level.within);
  const body = filter('lowpass', 900, 0.4);
  hiss(0.8, body, gain(0.9)).connect(level.roar);
  hiss(0.37, filter('lowpass', 190), gain(2)).connect(level.roar);

  /** A sound that comes again and again, worked out once. Half the usual fineness is enough for these, and takes a phone half the time. */
  const again = (seconds: number, to: AudioNode, sound: (t: number) => number, tuned = false): void => { later(() => {
    const rate = 22050;
    const made = ctx.createBuffer(1, Math.round(rate * seconds), rate), d = made.getChannelData(0);
    // What is still sounding at the end sounds on into the beginning.
    for (let i = 0; i < d.length * 2; i++) d[i % d.length]! += sound(i / rate);
    const source = ctx.createBufferSource();
    source.buffer = made;
    source.loop = true;
    source.start();
    source.connect(to);
    if (tuned) { source.playbackRate.value = 2 ** (key / 12); ground.push([source.playbackRate, 1]); }
  }); };
  /** Running water is many small bubbles, each a short note that climbs. No two seconds are the same. */
  const bubbles = (seconds: number, to: AudioNode, many: number, low: number, high: number, long: number, loud: number): void => { later(() => {
    const rate = 22050, made = ctx.createBuffer(1, Math.round(rate * seconds), rate), d = made.getChannelData(0);
    for (let n = 0; n < many * seconds; n++) {
      const from = Math.floor(Math.random() * d.length), f = low * (high / low) ** Math.random(), lasts = long * (0.4 + Math.random()), a = loud * Math.random() ** 2, size = Math.floor(lasts * rate);
      for (let i = 0; i < size; i++) { const v = i / size; d[(from + i) % d.length]! += a * Math.sin(6.2832 * f * (1 + 0.25 * v) * (i / rate)) * Math.exp(-4 * v) * Math.min(1, v * 12) * (1 - v); }
    }
    const source = ctx.createBufferSource();
    source.buffer = made;
    source.loop = true;
    source.start();
    source.connect(to);
  }); };
  // Two rounds of different length, so that together they do not come back to the same place for minutes.
  bubbles(7.3, level.stream, 110, 420, 2600, 0.05, 0.3);
  bubbles(10.9, level.stream, 50, 260, 900, 0.09, 0.34);
  const over = filter('bandpass', 1300, 0.5), rushes = gain(0.5);
  sway(rushes.gain, 0.12, 4.3);
  hiss(0.9, over, rushes).connect(level.stream);
  bubbles(13.7, level.laps, 5, 190, 620, 0.16, 0.5);
  for (const [f, loud, each, other] of [[380, 0.75, 4.9, 7.7], [620, 0.34, 3.1, 8.3]] as const) {
    const wash = gain(loud * 0.95);
    sway(wash.gain, loud * 0.46, each);
    sway(wash.gain, loud * 0.34, other);
    hiss(0.7, filter('lowpass', f), filter('highpass', 120), wash).connect(level.laps);
  }
  // Wood that burns: dry cracks, never in step, over a low breath.
  bubbles(6.7, level.fire, 16, 900, 4200, 0.011, 0.75);
  bubbles(9.1, level.fire, 3, 300, 900, 0.03, 0.8);
  const breath = gain(0.7);
  sway(breath.gain, 0.24, 2.3);
  hiss(0.6, filter('lowpass', 480), filter('highpass', 90), breath).connect(level.fire);
  // As fast as the picture beats. A phone hears the higher part of it.
  const thump = (t: number, f: number) => (t < 0 ? 0 : (Math.sin(6.2832 * f * t) + 0.5 * Math.sin(6.2832 * f * 2 * t)) * Math.exp(-t * 15) * Math.min(1, t * 200));
  again(6.2832 / 5.4, level.heart, (t) => thump(t, 62) * 0.8 + thump(t - 0.2, 78) * 0.5);
  const bell = (t: number, f: number) => (t < 0 ? 0 : [[1, 0.5, 2], [2.02, 0.3, 3], [2.74, 0.22, 4.5], [5.1, 0.1, 9]].reduce((a, [n, loud, short]) => a + Math.sin(6.2832 * f * n! * t) * loud! * Math.exp(-t * short!), 0) * Math.min(1, t * 400));
  again(3.2, level.bells, (t) => [0, 0.4, 0.8, 1.2, 1.6, 2, 2.4, 2.8].reduce((a, from, i) => a + bell(t - from, i % 2 ? 784 : 587) * 0.16, 0) + bell(t - 0.1, 294) * 0.3);

  // The drummers in the picture rise and fall every 0.58 seconds, and their sticks with them. Two skins: a deep one, and a bright one under two thin canes.
  const beat = Math.PI / 5.4, deepOnes = [0, 2, 3, 4, 6], canes = [0.5, 0.75, 1, 1.5, 1.75, 2.5, 2.75, 3.25, 3.5, 3.75, 4.5, 4.75, 5, 5.5, 5.75, 6.5, 6.75, 7, 7.25, 7.5, 7.75];
  const cane = (t: number) => (t < 0 || t > 0.2 ? 0 : ((Math.random() * 2 - 1) * 0.5 * Math.exp(-t * 90) + Math.sin(6.2832 * 340 * t) * 0.4 * Math.exp(-t * 34)));
  again(beat * 8, level.dhak, (t) => deepOnes.reduce((a, b) => a + thump(t - b * beat, 92) * 0.42, 0) + canes.reduce((a, b) => a + cane(t - b * beat) * 0.34, 0) + [1, 3, 5, 7].reduce((a, b) => a + bell(t - b * beat, 1180) * 0.07, 0));

  const wave = (turns: number) => Math.sin(6.2832 * turns);
  // Blown for four seconds: it swells, climbs a little, and sinks away.
  again(9, level.conch, (t) => { if (t > 4.4) return 0; const swell = Math.min(1, t / 0.9) * Math.min(1, (4.4 - t) / 1.1), x = 294 * t - 9 * Math.exp(-t * 3.5); return swell * (wave(x) * 0.5 + wave(x * 2) * 0.3 + wave(x * 3) * 0.14 + wave(x * 4) * 0.07) * 0.5; });
  // Four strings, one after another: the fifth, the octave twice, and the low one.
  const string = (t: number, f: number) => { if (t < 0 || t > 5) return 0; let a = 0; for (let n = 1; n < 8; n++) a += (wave(f * n * t) / n ** 0.8) * Math.exp(-t * (0.5 + 0.16 * n)) * (n < 3 ? 1 : 0.55 + 0.45 * wave(t * 0.31 * n)); return a * Math.min(1, t * 60) * 0.2; };
  again(5.2, level.strings, (t) => string(t, 164.8) + string(t - 1.2, 220) + string(t - 2.3, 220.4) + string(t - 3.5, 110), true);
  again(1.7, level.crickets, (t) => { const v = (t % 0.85) * 1000, k = v % 42; return t > 1.7 || v > 330 || k > 26 ? 0 : wave(4150 * t) * Math.sin((k / 26) * 3.1416) * 0.16; });

  /** One note of the tune, `f` turns a second, at the moment `when`. */
  const play = (tone: Tone, f: number, when: number, loud: number, to: AudioNode): void => {
    const long = { veena: 2.6, santoor: 1.5, flute: 1.9, bowl: 5 }[tone];
    const parts = { veena: [[1, 0.5], [2, 0.3], [3, 0.16], [4, 0.1], [5, 0.05]], santoor: [[2, 0.4], [4.01, 0.16], [6.03, 0.07]], flute: [[2, 0.5], [4, 0.08], [6, 0.03]], bowl: [[1, 0.4], [2.71, 0.16], [5.1, 0.05]] }[tone];
    for (const [n, part] of parts as [number, number][]) {
      const o = ctx.createOscillator(), g = ctx.createGain(), a = part * loud * 0.42;
      o.frequency.setValueAtTime(f * n * (tone === 'flute' ? 0.97 : 1), when);
      if (tone === 'flute') o.frequency.linearRampToValueAtTime(f * n, when + 0.16);
      g.gain.setValueAtTime(0, when);
      if (tone === 'flute') { g.gain.linearRampToValueAtTime(a, when + 0.28); g.gain.setValueAtTime(a, when + long * 0.45); g.gain.linearRampToValueAtTime(0, when + long); }
      else { g.gain.linearRampToValueAtTime(a, when + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, when + long / (1 + 0.25 * (n - 1))); }
      o.connect(g).connect(to);
      o.start(when);
      o.stop(when + long + 0.05);
    }
  };
  /** A bird: a few quick notes that slide. */
  const chirp = (when: number): void => {
    const f = 2400 + 1700 * Math.random(), by = (Math.random() - 0.4) * 1500, many = 2 + Math.floor(Math.random() * 4), o = ctx.createOscillator(), g = ctx.createGain();
    g.gain.setValueAtTime(0, when);
    for (let k = 0; k < many; k++) {
      const from = when + k * 0.17;
      o.frequency.setValueAtTime(f, from);
      o.frequency.linearRampToValueAtTime(f + by, from + 0.11);
      g.gain.setValueAtTime(0, from);
      g.gain.linearRampToValueAtTime(0.34, from + 0.05);
      g.gain.linearRampToValueAtTime(0, from + 0.11);
    }
    o.connect(g).connect(level.birds);
    o.start(when);
    o.stop(when + many * 0.17);
  };
  let step = 3, note = 0, bird = 0;

  return {
    out,
    set(s, speed, when) {
      const mood = MOODS.find((x) => s < x.to)!;
      if (mood.key !== key) { key = mood.key; for (const [param, a] of ground) param.setTargetAtTime(a * 2 ** (key / 12), when, 0.5); }
      // The tune is made up as it goes, a little ahead of the ear: it walks up and down the notes of the place, rests now and then, and never comes round again.
      for (note = Math.max(note, when); note < when + 0.6; note += mood.each * (Math.random() < 0.2 ? 2.4 : 0.75 + 0.5 * Math.random())) {
        step = Math.max(0, Math.min(mood.notes.length - 1, step + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)]!));
        if (mood.loud) play(mood.tone, 220 * 2 ** ((mood.key + mood.notes[step]!) / 12), note, mood.loud * (0.6 + 0.4 * Math.random()), music);
      }
      for (bird = Math.max(bird, when); bird < when + 0.6; bird += 0.9 + 3 * Math.random()) if (at(VOICES.birds, s) > 0.02) chirp(bird);
      // Faster is brighter and a little louder, in either direction.
      const rush = Math.min(1, Math.max(0, Math.abs(speed) - 1) / 8);
      for (const [name, g] of Object.entries(level) as [keyof typeof VOICES, GainNode][]) g.gain.setTargetAtTime(at(VOICES[name], s) * (1 + 0.35 * rush), when, 0.16);
      bright.frequency.setTargetAtTime(1900 + 1500 * rush + 700 * ease(33.5, 39.5, s), when, 0.2);
      body.frequency.setTargetAtTime(900 + 900 * rush, when, 0.2);
    },
  };
}

/** Every sound is made here, on the phone. Nothing is fetched, and nothing is made before the bell is tapped. The same bell silences it. */
export class Sound {
  on = false;
  private ctx: AudioContext | null = null;
  private all: Voices | null = null;
  private s = 0;
  private told = 0;
  /** The music goes on while the picture rests. */
  private beat = 0;

  constructor(private readonly bell: HTMLButtonElement, private readonly word: HTMLElement) {
    bell.addEventListener('click', () => { this.turn(!this.on); });
  }

  private turn(on: boolean): void {
    this.on = on;
    this.bell.setAttribute('aria-pressed', String(on));
    this.word.textContent = t(on ? 'Sound is on' : 'Sound is off');
    clearInterval(this.beat);
    if (!on) { void this.ctx?.suspend(); return; }
    if (!this.ctx) {
      try { this.ctx = new AudioContext(); } catch { this.turn(false); return; }
      // One after another, so that the picture does not stand still meanwhile.
      let wait = 0;
      this.all = voices(this.ctx, (make) => { setTimeout(make, wait); wait += 90; });
      const soft = this.ctx.createDynamicsCompressor();
      this.all.out.connect(soft);
      soft.connect(this.ctx.destination);
    }
    void this.ctx.resume();
    this.beat = window.setInterval(() => { if (!document.hidden && performance.now() - this.told > 300) this.at(this.s, 0); }, 300);
    this.told = 0;
    this.at(this.s, 0);
  }

  /** The film is at `s` and moves at `speed`. */
  at(s: number, speed: number): void {
    this.s = s;
    const now = performance.now();
    if (!this.on || !this.ctx || !this.all || now - this.told < 80) return;
    this.told = now;
    this.all.set(s, speed, this.ctx.currentTime);
  }

  /** What was touched rings once: a bell of its own height, with a slow end. */
  ring(id: string): void {
    const { ctx, all } = this, low = RINGS[id];
    if (!this.on || !ctx || !all || !low) return;
    for (const [times, loud, long] of [[1, 0.2, 2.6], [2.01, 0.11, 1.8], [2.99, 0.06, 1.1], [5.4, 0.03, 0.5]] as const) {
      const o = ctx.createOscillator(), g = ctx.createGain(), now = ctx.currentTime;
      o.frequency.value = low * times;
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(loud, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + long);
      o.connect(g).connect(all.out);
      o.start(now);
      o.stop(now + long);
    }
  }

  /** Nothing sounds from a tab that is not looked at. */
  hide(hidden: boolean): void {
    if (!this.on) return;
    if (hidden) void this.ctx?.suspend(); else void this.ctx?.resume();
  }
}
