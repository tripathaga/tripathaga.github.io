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
const RINGS: Readonly<Record<string, number>> = { thread: 440, foot: 220, dhruva: 660, rishis: 880, vimanas: 550, moon: 330, bhagiratha: 275, caught: 440, crescent: 990, ice: 1320, horses: 247, people: 495 };

/** Her voices, made here from noise and a few low notes. */
const VOICES = {
  /** One deep note in the dark, fullest where the toe touches. */
  note: [[0, 0.1], [4, 0.14], [8.2, 0.34], [10, 0.5], [12, 0.16], [25.5, 0.07], [31.5, 0.03], [39.5, 0.08], [42.5, 0.2], [49.5, 0.16], [55.5, 0.04], [61.5, 0]],
  /** Thin water falling a long way off. */
  fall: [[8.4, 0], [10, 0.2], [13, 0.34], [17, 0.42], [26, 0.4], [29.2, 0.12], [29.5, 0.07], [33.5, 0.05], [39, 0.3], [41, 0.05], [42.5, 0]],
  /** The dry wind where he stands. */
  wind: [[25.5, 0], [31.5, 0.34], [36.5, 0.28], [40, 0.1], [42.5, 0]],
  /** Water heard from inside. */
  within: [[39.5, 0], [42.5, 0.5], [49.5, 0.5], [52.5, 0.6], [56.5, 0.3], [59.5, 0]],
  /** The ice opens: a roar. */
  roar: [[51, 0], [54.5, 0.14], [57.5, 0.42], [60.1, 0.5], [62.5, 0.24], [68.5, 0.16], [77.5, 0.08]],
} as const satisfies Record<string, Curve>;
const RIVER: Curve = [[59, 0], [62.5, 0.5], [71.5, 0.75], [77.5, 0.8]];

export interface Voices { set: (s: number, speed: number, when: number) => void; out: GainNode }

/** Builds the voices into any sound context, so that a test can listen to them without a loudspeaker. */
export function voices(ctx: BaseAudioContext): Voices {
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

  const level = { note: gain(0), fall: gain(0), wind: gain(0), within: gain(0), roar: gain(0) };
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
      this.all = voices(this.ctx);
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
