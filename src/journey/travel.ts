import { clamp, mix, smooth } from '../land/numbers.ts';

export interface Slow { from: number; to: number }

/** Where the visitor is on the river, and what moves them. Knows nothing of the screen, so it can be tested alone. */
export class Travel {
  /** km a second, down the river when above 0. */
  speed = 0;
  /** She is carrying the visitor by herself. */
  carried = false;
  held = false;

  /** `stops` are places where she sets the visitor down. `slows` are stretches with a story. */
  constructor(public km: number, readonly length: number, private readonly stops: readonly number[], private readonly slows: readonly Slow[], public still = false) {}

  /** How much of the river goes by for the same push: less near a place, more on a long quiet stretch. */
  pace(km = this.km): number {
    const place = Math.min(...this.stops.map((s) => Math.abs(s - km)));
    const story = Math.min(...this.slows.map((s) => Math.max(s.from - km, km - s.to, 0)));
    return Math.min(mix(1, 2.8, smooth(2, 9, place)), mix(1.25, 2.8, smooth(0.5, 7, story)));
  }

  /** The finger has moved her by this many km at the plainest pace. */
  push(by: number): void {
    this.carried = false;
    this.speed = 0;
    this.km = clamp(this.km + by * this.pace(), 0, this.length);
  }

  hold(): void { this.held = true; this.carried = false; this.speed = 0; }

  /** Letting go. A push down the river lets her carry the visitor on. */
  release(speed: number): void {
    this.held = false;
    this.speed = this.still ? 0 : clamp(speed, -2.4, 2.4) * this.pace();
    this.carried = !this.still && speed > 0.05;
  }

  stop(): void { this.speed = 0; this.carried = false; }

  jump(km: number): void { this.stop(); this.km = clamp(km, 0, this.length); }

  /** Moves on by some seconds. Says whether anything moved. */
  tick(seconds: number): boolean {
    if (this.held || (this.speed === 0 && !this.carried)) return false;
    const aim = this.carried ? 0.3 * this.pace() : 0;
    this.speed += (aim - this.speed) * (1 - Math.exp(-seconds / 0.7));
    if (!this.carried && Math.abs(this.speed) < 0.01) this.speed = 0;
    // She never goes past a place by herself, in either direction.
    const next = this.speed >= 0 ? this.stops.find((s) => s > this.km + 0.001) ?? this.length : this.stops.findLast((s) => s < this.km - 0.001) ?? 0;
    const left = Math.abs(next - this.km);
    const limit = left / 0.9 + 0.02;
    this.speed = clamp(this.speed, -limit, limit);
    const step = this.speed * seconds;
    if (Math.abs(step) >= left || left < 0.012) { this.km = next; this.stop(); } else this.km += step;
    return true;
  }
}
