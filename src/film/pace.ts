/** How sharp and how rich the film is drawn. If the phone cannot keep up, it draws a little less rather than less smoothly, and when it has kept up for a while it tries again, one step at a time. */
export class Pace {
  /** Pixels for each point of the screen, and how much of the hair, the stars and the stream is drawn. */
  ratio = 0;
  rich = 1;
  private slow = 0;
  /** For how long, in milliseconds, it has run smoothly, and for how long it must before the next try. */
  private smooth = 0;
  private wait = FIRST;
  /** How long ago it was made sharper. */
  private tried = Infinity;

  constructor(public most = 1) { this.ratio = most; }

  /** The screen has changed, and what it can show at most. */
  fit(most: number): void { this.ratio = Math.min(this.ratio === this.most ? most : this.ratio, most); this.most = most; }

  /** One picture took so long. Says whether the size of the picture has to change. */
  took(ms: number): boolean {
    this.tried += ms;
    this.slow = Math.min(40, Math.max(0, this.slow + (ms > 34 ? 1 : -0.5)));
    this.smooth = ms < 25 ? this.smooth + ms : Math.max(0, this.smooth - ms * 12);
    if (this.slow >= 20) {
      [this.slow, this.smooth] = [0, 0];
      // It was too much after all: wait twice as long before the next try, so that the sharpness does not go up and down.
      if (this.tried < 9000) this.wait = Math.min(240_000, this.wait * 2);
      this.tried = Infinity;
      if (this.rich > 0.5) { this.rich -= 0.25; return false; }
      if (this.ratio <= Math.min(0.8, this.most)) return false;
      this.ratio = Math.max(Math.min(0.75, this.most), this.ratio * 0.85);
      return true;
    }
    if (this.smooth < this.wait || (this.ratio >= this.most && this.rich >= 1)) return false;
    [this.smooth, this.tried] = [0, 0];
    if (this.ratio < this.most) { this.ratio = Math.min(this.most, this.ratio / 0.85); return true; }
    this.rich = Math.min(1, this.rich + 0.25);
    return false;
  }
}
const FIRST = 6000;
