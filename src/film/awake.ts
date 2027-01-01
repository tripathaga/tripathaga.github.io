/** So long after the last touch or movement the screen may go dark again, or a forgotten phone would empty itself. */
const WHILE = 10 * 60_000;

/** Keeps the phone's screen from going dark while the film is looked at. Where a browser cannot, or the phone refuses to save its battery, nothing else changes. */
export class Awake {
  private lock: WakeLockSentinel | null = null;
  private asking = false;
  private refused = 0;
  private timer = 0;

  /** Somebody is here. */
  here(): void {
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => { void this.lock?.release(); }, WHILE);
    if (!this.lock) void this.ask();
  }

  private async ask(): Promise<void> {
    // The browser lets go by itself when the page is hidden, and the next movement asks again.
    if (this.asking || document.hidden || !('wakeLock' in navigator) || performance.now() < this.refused) return;
    this.asking = true;
    try {
      const lock = await navigator.wakeLock.request('screen');
      this.lock = lock;
      lock.addEventListener('release', () => { if (this.lock === lock) this.lock = null; });
    } catch { this.refused = performance.now() + 20_000; }
    this.asking = false;
  }
}
