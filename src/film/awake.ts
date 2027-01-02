/** So long after the last touch or movement the screen may go dark again, or a forgotten phone would empty itself. */
const WHILE = 10 * 60_000;
/** A phone's own screen goes dark after 15 seconds at the earliest, so whoever is refused asks again well before that. */
const AGAIN = 3_000;

/** Keeps the phone's screen from going dark while the film is looked at. `refused` is called once, when the browser cannot do it or the phone goes on refusing, as some do to save their battery. */
export class Awake {
  private lock: WakeLockSentinel | null = null;
  private asking = false;
  private until = 0;
  private times = 0;
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor(private readonly refused: () => void = () => undefined) {}

  /** Somebody is here. */
  here(): void {
    this.until = Date.now() + WHILE;
    this.keep();
  }

  /** Holds the screen, or lets it go when nobody has been here for long. It looks again by itself, and does not wait for a touch. */
  private keep(): void {
    clearTimeout(this.timer);
    const left = this.until - Date.now(), held = this.lock !== null && !this.lock.released;
    if (left <= 0) { const { lock } = this; this.lock = null; void lock?.release(); return; }
    // The browser lets go by itself when the page is hidden. Whoever comes back is here again.
    if (document.hidden) return;
    if (!held) void this.ask();
    this.timer = setTimeout(() => { this.keep(); }, held ? left : AGAIN);
  }

  private async ask(): Promise<void> {
    if (this.asking) return;
    this.asking = true;
    try {
      const lock = await navigator.wakeLock.request('screen');
      this.lock = lock;
      this.times = 0;
      lock.addEventListener('release', () => { if (this.lock === lock) { this.lock = null; this.keep(); } });
      this.asking = false;
      this.keep();
    } catch {
      this.asking = false;
      if (++this.times === 3) this.refused();
    }
  }
}
