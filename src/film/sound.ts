import { t } from '../text/t.ts';
import type { Voices } from './voices.ts';

/** Nearly every sound is made here, on the phone; a few are recordings from our own site. Nothing is made, and not even the list of her voices is fetched, before the bell is tapped. The same bell silences it. */
export class Sound {
  on = false;
  private ctx: AudioContext | null = null;
  private all: Voices | null = null;
  private made: typeof import('./voices.ts') | null = null;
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
      const ctx = this.ctx, soft = ctx.createDynamicsCompressor();
      // It holds only the loudest in check, so that a night of drums stays louder than a boat.
      [soft.threshold.value, soft.knee.value, soft.ratio.value] = [-12, 10, 10];
      soft.connect(ctx.destination);
      void import('./voices.ts').then((made) => {
        this.made = made;
        // One after another, so that the picture does not stand still meanwhile.
        let wait = 0;
        this.all = made.voices(ctx, (make) => { setTimeout(make, wait); wait += 90; }, async (file) => ctx.decodeAudioData(await (await fetch(made.TAPES[file])).arrayBuffer()));
        this.all.out.connect(soft);
        this.told = 0;
        this.at(this.s, 0);
      }, () => { this.ctx = null; void ctx.close(); this.turn(false); });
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
    const { ctx, all } = this, low = this.made?.RINGS[id];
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
