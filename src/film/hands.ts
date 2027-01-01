import type { Reel } from './reel.ts';

/** Seconds of film for one pull over the whole height of the screen. */
const SCREEN = 8;
/** The finger must move this far before it is more than a tap. */
const TAP = 8;

interface Wishes {
  wake: () => void;
  tap: () => void;
  read: () => void;
  /** To the next moment or the one before, for visitors who asked for less movement. */
  step: (way: 1 | -1) => void;
  /** A mouse moves over the picture, or a finger has let it go. */
  stir: () => void;
}

/** Turns a finger, a mouse, a wheel and keys into the movement of the film. */
export class Hands {
  /** The keys that are down: 1 forward, -1 back. */
  key = 0;
  /** Was the film moving when the finger came down? */
  moved = false;
  /** How long one picture takes now, in thousandths of a second. */
  frame = 16;
  private finger = -1;
  private from = 0;
  private y = 0;
  private pulled = false;
  private trail: { at: number; y: number }[] = [];
  /** Forward is a pull downward, as she falls. A visitor who begins with a push upward keeps that way for the visit. */
  private sign = 0;

  constructor(private readonly view: HTMLElement, private readonly reel: Reel, private readonly wishes: Wishes) {
    view.addEventListener('pointerdown', (e) => { this.down(e); });
    view.addEventListener('pointermove', (e) => { this.move(e); });
    for (const end of ['pointerup', 'pointercancel'] as const) view.addEventListener(end, (e) => { this.up(e); });
    view.addEventListener('wheel', (e) => { this.wheel(e); }, { passive: false });
    view.addEventListener('keydown', (e) => { this.press(e); });
    view.addEventListener('keyup', (e) => { if (e.key.startsWith('Arrow')) this.letGo(); });
    view.addEventListener('blur', () => { this.key = 0; });
    view.addEventListener('contextmenu', (e) => { e.preventDefault(); });
  }

  private down(e: PointerEvent): void {
    if (this.finger >= 0 || (e.pointerType === 'mouse' && e.button !== 0)) return;
    this.view.setPointerCapture(e.pointerId);
    this.finger = e.pointerId;
    this.from = this.y = e.clientY;
    this.pulled = false;
    this.trail = [{ at: e.timeStamp, y: e.clientY }];
    this.moved = this.reel.moving;
    this.reel.hold();
    this.wishes.wake();
  }

  private move(e: PointerEvent): void {
    if (e.pointerId !== this.finger) { if (e.pointerType === 'mouse') this.wishes.stir(); return; }
    if (!this.pulled) {
      if (Math.abs(e.clientY - this.from) < TAP) return;
      this.pulled = true;
      if (this.sign === 0) this.sign = this.reel.s < 0.3 && e.clientY < this.from ? -1 : 1;
    }
    const dy = e.clientY - this.y;
    this.y = e.clientY;
    this.trail.push({ at: e.timeStamp, y: e.clientY });
    if (!this.reel.still) this.reel.push(this.film(dy));
    this.wishes.wake();
  }

  private film(pixels: number): number { return (pixels / this.view.clientHeight) * SCREEN * this.sign; }

  private up(e: PointerEvent): void {
    if (e.pointerId !== this.finger) return;
    this.finger = -1;
    if (!this.pulled) {
      this.reel.release(0, false);
      if (e.type === 'pointerup') this.wishes.tap();
      this.wishes.wake();
      return;
    }
    // The speed of the last sixth of a second, unless the finger rested before it was lifted.
    const last = this.trail.at(-1)!;
    while (this.trail.length > 2 && last.at - this.trail[1]!.at > 160) this.trail.shift();
    const first = this.trail[0]!, way = this.film(last.y - first.y);
    const rested = e.timeStamp - last.at > Math.max(160, this.frame * 2.5);
    const whole = this.film(last.y - this.from);
    if (this.reel.still) { this.reel.release(0, false); if (Math.abs(last.y - this.from) > 40) this.wishes.step(whole > 0 ? 1 : -1); }
    else this.reel.release(rested || e.type !== 'pointerup' ? 0 : way / Math.max(0.016, (last.at - first.at) / 1000), (rested ? whole : way) > 0);
    this.wishes.stir();
    this.wishes.wake();
  }

  private turned = 0;
  private wheel(e: WheelEvent): void {
    e.preventDefault();
    if (e.ctrlKey) return;
    const by = Math.max(-160, Math.min(160, e.deltaY * (e.deltaMode === 1 ? 24 : 1)));
    if (this.reel.still) {
      if (e.timeStamp - this.turned > 500 && by !== 0) { this.turned = e.timeStamp; this.wishes.step(by > 0 ? 1 : -1); }
    } else this.reel.glide(by * 0.009);
    this.wishes.wake();
  }

  private letGo(): void {
    if (this.key === 0) return;
    this.reel.release(this.key * 2, this.key > 0);
    this.key = 0;
    this.wishes.wake();
  }

  private press(e: KeyboardEvent): void {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const way = e.key === 'ArrowDown' ? 1 : -1;
      if (this.reel.still) { if (!e.repeat) this.wishes.step(way); } else this.key = way;
    } else if (e.key === 'PageDown' || e.key === 'ArrowRight') this.wishes.step(1);
    else if (e.key === 'PageUp' || e.key === 'ArrowLeft') this.wishes.step(-1);
    else if (e.key === ' ') { this.moved = this.reel.moving; this.reel.rest(); this.wishes.tap(); }
    else if (e.key === 'Enter') this.wishes.read();
    else return;
    e.preventDefault();
    this.wishes.wake();
  }
}
