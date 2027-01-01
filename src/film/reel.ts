import { clamp } from '../land/numbers.ts';
import { lost } from './shots.ts';

/** How fast the film goes when nobody touches it: one second of film each second. */
const CARRY = 1;
/** A hard flick may hurry the film, but not past a whole scene. */
const FASTEST = 6;

/** Where the film is, and what moves it. Knows nothing of the screen, so it can be tested alone. */
export class Reel {
  speed = 0;
  /** She is carrying the visitor by herself. */
  carried = false;
  held = false;
  /** A finger or a key is turning the eye aside. */
  looking = false;
  /** How far the finger has turned her round in the hair. */
  spin = 0;
  /** What the wheel has asked for and the film has not yet gone. */
  private owed = 0;

    /** From -1 to 1: how far the visitor looks aside. */
  look = 0;

  constructor(public s: number, readonly length: number, public still = false) {}

  get moving(): boolean { return this.held || this.looking || this.look !== 0 || this.carried || this.speed !== 0 || this.owed !== 0; }

  /** In the hair a pull turns her round and hardly brings her on. */
  private go(by: number): void {
    const l = lost(this.s);
    this.spin += by * l;
    this.s = clamp(this.s + by * (1 - 0.6 * l), 0, this.length);
  }

  /** The finger has drawn her by this many seconds of film. */
  push(by: number): void { this.rest(); this.go(by); }

  /** The wheel jumps, so the film glides after it. Forward she carries on afterwards, back she waits. */
  glide(by: number): void {
    if (this.still) return;
    if (by * this.owed < 0) this.owed = 0;
    this.owed = clamp(this.owed + by, -12, 12);
    this.carried = by > 0;
    this.speed = 0;
  }

  /** Looking aside. Let go, the eye comes back to the middle by itself. */
  turn(by: number): void { this.look = clamp(this.look + by, -1, 1); }

  hold(): void { this.held = true; this.rest(); }

  /** Letting go. After a pull forward she carries the visitor on. After a pull back she waits with them. */
  release(speed: number, forward: boolean): void {
    this.held = false;
    if (this.still) return;
    this.speed = clamp(speed, -FASTEST, FASTEST);
    this.carried = forward;
  }

  rest(): void { this.speed = 0; this.carried = false; this.owed = 0; }
  carry(): void { if (!this.still && this.s < this.length) this.carried = true; }
  jump(s: number): void { this.rest(); this.s = clamp(s, 0, this.length); }

  /** Moves on by some seconds. Says whether anything moved. */
  tick(seconds: number): boolean {
    if (!this.held && !this.looking && this.look !== 0) this.look = Math.abs(this.look) < 0.004 ? 0 : this.look * Math.exp(-seconds / 1.1);
    if (this.held || !(this.carried || this.speed !== 0 || this.owed !== 0)) return this.look !== 0;
    const aim = this.carried ? CARRY : 0;
    this.speed += (aim - this.speed) * (1 - Math.exp(-seconds / 0.55));
    if (!this.carried && Math.abs(this.speed) < 0.02) this.speed = 0;
    const own = clamp(this.speed, -CARRY, CARRY);
    this.s += own * seconds;
    const glide = Math.abs(this.owed) < 0.02 ? this.owed : this.owed * (1 - Math.exp(-seconds / 0.13));
    this.owed -= glide;
    this.go((this.speed - own) * seconds + glide);
    if ((this.s >= this.length && this.speed >= 0) || (this.s <= 0 && this.speed <= 0 && !this.carried)) this.rest();
    return true;
  }
}
