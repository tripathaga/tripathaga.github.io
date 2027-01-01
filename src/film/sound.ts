import { media } from 'virtual:opening';
import { t } from '../text/t.ts';
import { ease } from './brush.ts';

/** How loud each voice is at each moment: `[second of the film, loudness]`, and in between a straight line. */
type Curve = readonly (readonly [number, number])[];
const at = (curve: Curve, s: number): number => {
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
  fort: 196, boats: 247, sound: 294, rama: 330, lakshmana: 262, ashram: 392, below: 440, swans: 880, chariot: 587, harsha: 220, xuanzang: 330, heap: 990, halls: 247, crowd: 495, monkeys: 784, tents: 392, lights: 880, pilgrims: 495, pours: 660, bathers: 440, third: 990 };

/** Her voices, made here from noise and a few low notes. */
const VOICES = {
  /** One deep note in the dark, fullest where the toe touches. */
  note: [[0, 0.1], [4, 0.14], [8.2, 0.34], [10, 0.5], [12, 0.16], [25.5, 0.07], [31.5, 0.03], [39.5, 0.08], [42.5, 0.2], [49.5, 0.16], [55.5, 0.04], [61.5, 0], [86, 0], [89, 0.3], [93, 0.3], [95, 0.14], [100, 0.1], [103, 0.24], [108, 0], [129, 0], [132, 0.16], [141, 0.16], [145, 0], [194.5, 0], [198, 0.14], [206, 0.16], [212, 0.16], [220, 0], [243, 0], [247, 0.2], [254, 0.14], [269, 0.2], [272, 0.42], [276, 0.14], [283, 0], [303, 0], [306, 0.34], [312, 0.1], [316, 0.1], [325, 0.16], [328, 0], [366, 0], [369, 0.16], [373, 0.34], [376, 0.34], [379.6, 0], [432, 0], [436, 0.14], [445, 0.1], [447, 0], [493, 0], [498, 0.28], [507, 0.26]],
  /** Thin water falling a long way off, and the rain of the last night of Hastinapura. */
  fall: [[8.4, 0], [10, 0.2], [13, 0.34], [17, 0.42], [26, 0.4], [29.2, 0.12], [29.5, 0.07], [33.5, 0.05], [39, 0.3], [41, 0.05], [42.5, 0], [314.6, 0], [317, 0.24], [325, 0.24], [328, 0]],
  /** The dry wind where he stands. */
  wind: [[25.5, 0], [31.5, 0.34], [36.5, 0.28], [40, 0.1], [42.5, 0], [108, 0], [112, 0.16], [124, 0.12], [128, 0], [158, 0], [161, 0.07], [169, 0.07], [171.5, 0], [283, 0], [286, 0.16], [292, 0], [314.4, 0], [317, 0.3], [326, 0.28], [328.6, 0.1], [340, 0.1], [343.6, 0], [427, 0], [430, 0.3], [444, 0.26], [448, 0.04], [466, 0.04], [469, 0]],
  /** Water heard from inside. */
  within: [[39.5, 0], [42.5, 0.5], [49.5, 0.5], [52.5, 0.6], [56.5, 0.3], [59.5, 0], [84.6, 0], [86, 0.4], [87.5, 0.1], [92, 0], [94, 0.36], [100, 0.34], [102, 0], [143.5, 0], [145, 0.4], [147, 0]],
  /** The ice opens: a roar. */
  roar: [[51, 0], [54.5, 0.14], [57.5, 0.42], [60.1, 0.5], [62.5, 0.24], [68.5, 0.16], [77.5, 0.08], [81, 0.16], [84.5, 0.38], [87, 0.28], [89, 0.04], [93.5, 0], [101.5, 0], [103.5, 0.34], [108, 0.16], [126, 0.12], [129, 0.02], [143, 0.03], [144.5, 0.3], [147, 0.05], [152, 0], [173, 0], [177, 0.18], [181.4, 0.14], [183.4, 0], [291.5, 0], [293, 0.24], [296, 0], [304, 0], [306.5, 0.28], [311, 0.16], [315, 0.06], [319, 0.3], [324, 0.42], [327, 0.2], [329, 0], [411.5, 0], [415, 0.22], [420, 0.12], [427, 0.05], [429, 0]],
  /** Inside Jahnu: his heart. */
  heart: [[92.5, 0], [94.5, 0.6], [99.5, 0.6], [101.5, 0]],
  /** The bells of the evening. */
  bells: [[181.4, 0], [183.6, 0.8], [194.4, 0.8], [197.6, 0.05], [205, 0.05], [207.5, 0], [470.5, 0], [473, 0.14], [484, 0.14], [488, 0]],
  /** The conch that is blown with them. */
  conch: [[182.6, 0], [184, 0.6], [193, 0.6], [195, 0], [486.5, 0], [489, 0.4], [493, 0.4], [495, 0]],
  /** A tanpura, where two people stand near to each other, or someone speaks to her. */
  strings: [[129, 0], [132, 0.3], [142, 0.3], [144.6, 0], [157.5, 0], [160, 0.32], [168.8, 0.32], [171.6, 0], [194.6, 0], [198, 0.34], [205, 0.3], [210, 0.14], [216, 0.14], [221, 0], [245, 0], [248, 0.3], [253, 0.26], [268, 0.12], [270.6, 0], [291.4, 0], [293.6, 0.3], [296.6, 0.24], [299, 0], [355.6, 0], [358, 0.34], [376, 0.3], [379, 0], [411, 0], [413, 0.2], [427, 0.28], [440, 0.3], [446, 0.2], [448, 0], [458, 0], [461, 0.3], [467, 0.26], [469.5, 0], [492, 0], [496, 0.3], [507, 0.3]],
  /** Birds by day, on her banks. */
  birds: [[109, 0], [112, 0.14], [126, 0.12], [129, 0], [146, 0], [149, 0.2], [160, 0.28], [168.8, 0.28], [171.6, 0.1], [181, 0.1], [183, 0], [220.4, 0], [224, 0.26], [234, 0.22], [238.6, 0], [284, 0], [286.5, 0.14], [302, 0.14], [305.5, 0], [326.4, 0], [328.8, 0.3], [341, 0.26], [355, 0.22], [357.4, 0], [387, 0], [390, 0.24], [405, 0.24], [408, 0.06], [411, 0.12], [417, 0.1], [420, 0], [448, 0], [451, 0.14], [466, 0.14], [469, 0], [487.5, 0], [491, 0.26], [507, 0.26]],
  /** Crickets by night. */
  crickets: [[206, 0], [209, 0.2], [216, 0.2], [219.6, 0], [242.5, 0], [246.5, 0.16], [280, 0.16], [283.6, 0], [298.6, 0], [299.6, 0.14], [300.6, 0], [301.6, 0.14], [302.6, 0], [366.6, 0], [369.4, 0.16], [376, 0.16], [378.6, 0], [418, 0], [422, 0.18], [427, 0.18], [429, 0], [469.5, 0], [473, 0.08], [483, 0.06], [487, 0]],
} as const satisfies Record<string, Curve>;
const RIVER: Curve = [[59, 0], [62.5, 0.5], [71.5, 0.75], [84, 0.8], [86.5, 0], [103, 0], [106, 0.5], [112, 0.75], [128.4, 0.75], [130.8, 0.1], [142, 0.1], [147, 0.6], [155, 0.4], [161, 0.26], [169, 0.26], [172, 0.42], [181, 0.4], [184, 0.18], [195, 0.18], [198, 0.24], [206, 0.24], [212, 0.12], [222, 0.5], [236, 0.45], [246, 0.16], [282, 0.16], [285, 0.3], [288, 0.04], [292, 0.06], [294, 0.6], [303, 0.4], [326, 0.3], [329, 0.05], [342, 0.05], [345, 0.45], [355.5, 0.42], [358, 0.28], [376, 0.28], [380, 0.45], [389, 0.45], [398, 0.55], [405.5, 0.5], [410, 0.06], [414, 0.08], [418, 0.3], [427, 0.22], [430, 0.05], [440, 0.16], [446, 0.1], [450, 0.12], [468, 0.1], [471, 0.08], [485, 0.12], [488, 0.4], [498, 0.5], [507, 0.5]];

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

  const level = { note: gain(0), fall: gain(0), wind: gain(0), within: gain(0), roar: gain(0), heart: gain(0), bells: gain(0), conch: gain(0), strings: gain(0), birds: gain(0), crickets: gain(0) };
  for (const g of Object.values(level)) g.connect(out);

  // A phone cannot sound the lowest of these, so the note has higher ones above it.
  for (const [f, loud, each] of [[55, 0.5, 11], [82.5, 0.3, 7], [110.3, 0.34, 9], [165, 0.2, 6], [220.6, 0.15, 13], [331, 0.05, 5]] as const) {
    const o = ctx.createOscillator(), g = gain(loud * 0.7);
    o.frequency.value = f;
    sway(g.gain, loud * 0.28, each);
    o.connect(g).connect(level.note);
    o.start();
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
  const again = (seconds: number, to: AudioNode, sound: (t: number) => number): void => { later(() => {
    const rate = 22050;
    const made = ctx.createBuffer(1, Math.round(rate * seconds), rate), d = made.getChannelData(0);
    // What is still sounding at the end sounds on into the beginning.
    for (let i = 0; i < d.length * 2; i++) d[i % d.length]! += sound(i / rate);
    const source = ctx.createBufferSource();
    source.buffer = made;
    source.loop = true;
    source.start();
    source.connect(to);
  }); };
  // As fast as the picture beats. A phone hears the higher part of it.
  const thump = (t: number, f: number) => (t < 0 ? 0 : (Math.sin(6.2832 * f * t) + 0.5 * Math.sin(6.2832 * f * 2 * t)) * Math.exp(-t * 15) * Math.min(1, t * 200));
  again(6.2832 / 5.4, level.heart, (t) => thump(t, 62) * 0.8 + thump(t - 0.2, 78) * 0.5);
  const bell = (t: number, f: number) => (t < 0 ? 0 : [[1, 0.5, 2], [2.02, 0.3, 3], [2.74, 0.22, 4.5], [5.1, 0.1, 9]].reduce((a, [n, loud, short]) => a + Math.sin(6.2832 * f * n! * t) * loud! * Math.exp(-t * short!), 0) * Math.min(1, t * 400));
  again(3.2, level.bells, (t) => [0, 0.4, 0.8, 1.2, 1.6, 2, 2.4, 2.8].reduce((a, from, i) => a + bell(t - from, i % 2 ? 784 : 587) * 0.16, 0) + bell(t - 0.1, 294) * 0.3);

  const wave = (turns: number) => Math.sin(6.2832 * turns);
  // Blown for four seconds: it swells, climbs a little, and sinks away.
  again(9, level.conch, (t) => { if (t > 4.4) return 0; const swell = Math.min(1, t / 0.9) * Math.min(1, (4.4 - t) / 1.1), x = 294 * t - 9 * Math.exp(-t * 3.5); return swell * (wave(x) * 0.5 + wave(x * 2) * 0.3 + wave(x * 3) * 0.14 + wave(x * 4) * 0.07) * 0.5; });
  // Four strings, one after another: the fifth, the octave twice, and the low one.
  const string = (t: number, f: number) => { if (t < 0 || t > 5) return 0; let a = 0; for (let n = 1; n < 8; n++) a += (wave(f * n * t) / n ** 0.8) * Math.exp(-t * (0.5 + 0.16 * n)) * (n < 3 ? 1 : 0.55 + 0.45 * wave(t * 0.31 * n)); return a * Math.min(1, t * 60) * 0.2; };
  again(5.2, level.strings, (t) => string(t, 164.8) + string(t - 1.2, 220) + string(t - 2.3, 220.4) + string(t - 3.5, 110));
  // Small calls, each a few quick notes that slide.
  const calls = [[0.3, 2900, 700, 3], [1.9, 3700, -900, 2], [2.7, 2500, 500, 4], [4.6, 3300, 800, 2], [5.4, 2900, 700, 3], [7.6, 4100, -1100, 5], [9.3, 2400, 300, 2]] as const;
  again(11, level.birds, (t) => { for (const [from, f, by, n] of calls) { const u = t - from, k = Math.floor(u / 0.17), v = u - k * 0.17; if (u >= 0 && k < n && v < 0.11) return wave(f * v + (by * v * v) / 0.22) * Math.sin((v / 0.11) * 3.1416) ** 2 * (0.3 + 0.1 * (k % 2)); } return 0; });
  again(1.7, level.crickets, (t) => { const v = (t % 0.85) * 1000, k = v % 42; return t > 1.7 || v > 330 || k > 26 ? 0 : wave(4150 * t) * Math.sin((k / 26) * 3.1416) * 0.16; });

  return {
    out,
    set(s, speed, when) {
      // Faster is brighter and a little louder, in either direction.
      const rush = Math.min(1, Math.max(0, Math.abs(speed) - 1) / 8);
      for (const [name, g] of Object.entries(level) as [keyof typeof VOICES, GainNode][]) g.gain.setTargetAtTime(at(VOICES[name], s) * (1 + 0.35 * rush), when, 0.16);
      bright.frequency.setTargetAtTime(1900 + 1500 * rush + 700 * ease(33.5, 39.5, s), when, 0.2);
      body.frequency.setTargetAtTime(900 + 900 * rush, when, 0.2);
    },
  };
}

/** Nothing is made or fetched before the bell is tapped. The same bell silences it. */
export class Sound {
  on = false;
  private ctx: AudioContext | null = null;
  private all: Voices | null = null;
  private river: HTMLAudioElement | null = null;
  private stream: GainNode | null = null;
  private s = 0;
  private told = 0;

  constructor(private readonly bell: HTMLButtonElement, private readonly word: HTMLElement) {
    bell.addEventListener('click', () => { this.turn(!this.on); });
  }

  private turn(on: boolean): void {
    this.on = on;
    this.bell.setAttribute('aria-pressed', String(on));
    this.word.textContent = t(on ? 'Sound is on' : 'Sound is off');
    if (!on) { this.river?.pause(); void this.ctx?.suspend(); return; }
    if (!this.ctx) {
      try { this.ctx = new AudioContext(); } catch { this.turn(false); return; }
      // One after another, so that the picture does not stand still meanwhile.
      let wait = 0;
      this.all = voices(this.ctx, (make) => { setTimeout(make, wait); wait += 90; });
      this.stream = this.ctx.createGain();
      this.stream.gain.value = 0;
      const soft = this.ctx.createDynamicsCompressor();
      this.all.out.connect(soft);
      this.stream.connect(soft);
      soft.connect(this.ctx.destination);
    }
    void this.ctx.resume();
    this.told = 0;
    this.at(this.s, 0);
  }

  /** The film is at `s` and moves at `speed`. */
  at(s: number, speed: number): void {
    this.s = s;
    const now = performance.now();
    if (!this.on || !this.ctx || !this.all || !this.stream || now - this.told < 80) return;
    this.told = now;
    this.all.set(s, speed, this.ctx.currentTime);
    this.stream.gain.setTargetAtTime(at(RIVER, s), this.ctx.currentTime, 0.3);
    // The real river is fetched only when it is nearly there.
    if (s > 53.5 && !this.river) {
      this.river = new Audio(media['rishikesh-bank']!.file);
      this.river.loop = true;
      this.ctx.createMediaElementSource(this.river).connect(this.stream);
    }
    if (this.river) {
      if (s > 53.5 && this.river.paused) this.river.play().catch(() => undefined);
      if (s < 52.5 && !this.river.paused) this.river.pause();
    }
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
    if (hidden) { this.river?.pause(); void this.ctx?.suspend(); } else void this.ctx?.resume();
  }
}
