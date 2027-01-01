import type { Reel } from './reel.ts';

/** Seconds of film for one pull over the whole height of the screen. */
const SCREEN = 8;
/** The finger must move this far before it is more than a tap. */
const TAP = 8;

interface Wishes {
  wake: () => void;
  /** A touch on that place of the screen, or from the keyboard, without a place. */
  tap: (at?: { x: number; y: number }) => void;
  /** The finger is there now. */
  trace: (x: number, y: number, first: boolean) => void;
  /** The keyboard touches the next thing in the picture. */
  next: () => void;
  read: () => void;
  /** To the next moment or the one before, for visitors who asked for less movement. */
  step: (way: 1 | -1) => void;
  /** A finger goes sideways from there. Says whether it has hold of the sky, which then goes with it. */
  grasp: (y: number) => boolean;
  /** The sky is drawn by that much of the screen's width, to the left when positive. */
  draw: (by: number) => void;
  drop: () => void;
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
  private x = 0;
  private fromX = 0;
  /** The finger goes sideways: it turns the eye, and the film goes on as it did. */
  private aside = false;
  /** It has hold of the sky of a place that has several times. */
  private sky = false;
  private before = { speed: 0, carried: false };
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
    view.addEventListener('keyup', (e) => { this.reel.looking = false; if (e.key.startsWith('Arrow')) this.letGo(); this.wishes.wake(); });
    view.addEventListener('blur', () => { this.key = 0; });
    view.addEventListener('contextmenu', (e) => { e.preventDefault(); });
  }

  private down(e: PointerEvent): void {
    if (this.finger >= 0 || (e.pointerType === 'mouse' && e.button !== 0)) return;
    this.view.setPointerCapture(e.pointerId);
    this.finger = e.pointerId;
    this.from = this.y = e.clientY;
    this.fromX = this.x = e.clientX;
    this.pulled = this.aside = this.sky = false;
    this.before = { speed: this.reel.speed, carried: this.reel.carried };
    this.trail = [{ at: e.timeStamp, y: e.clientY }];
    this.moved = this.reel.moving;
    this.reel.hold();
    this.wishes.trace(e.clientX, e.clientY, true);
    this.wishes.wake();
  }

  private move(e: PointerEvent): void {
    if (e.pointerId !== this.finger) { if (e.pointerType === 'mouse') this.wishes.stir(); return; }
    const [across, down] = [Math.abs(e.clientX - this.fromX), Math.abs(e.clientY - this.from)];
    if (!this.pulled) {
      if (Math.max(across, down) < TAP) return;
      this.pulled = true;
      if (across > down * 1.3 && this.wishes.grasp(this.from)) this.sky = true;
      else if (across > down * 1.3) {
        this.aside = this.reel.looking = true;
        this.reel.release(this.before.speed, this.before.carried);
      } else if (this.sign === 0) this.sign = this.reel.s < 0.3 && e.clientY < this.from ? -1 : 1;
    }
    if (this.sky) { this.wishes.draw((this.fromX - e.clientX) / this.view.clientWidth); this.wishes.trace(e.clientX, e.clientY, false); this.wishes.wake(); return; }
    const dy = e.clientY - this.y;
    // What the finger holds goes with it.
    this.reel.turn(((this.x - e.clientX) / this.view.clientWidth) * 2);
    this.y = e.clientY;
    this.x = e.clientX;
    this.wishes.trace(e.clientX, e.clientY, false);
    this.trail.push({ at: e.timeStamp, y: e.clientY });
    if (!this.reel.still && !this.aside) this.reel.push(this.film(dy));
    this.wishes.wake();
  }

  private film(pixels: number): number { return (pixels / this.view.clientHeight) * SCREEN * this.sign; }

  private up(e: PointerEvent): void {
    if (e.pointerId !== this.finger) return;
    this.finger = -1;
    this.reel.looking = false;
    if (this.sky) { this.reel.release(0, false); this.wishes.drop(); this.wishes.stir(); this.wishes.wake(); return; }
    if (this.aside) { this.wishes.stir(); this.wishes.wake(); return; }
    if (!this.pulled) {
      this.reel.release(0, false);
      if (e.type === 'pointerup') this.wishes.tap({ x: e.clientX, y: e.clientY });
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
    else if (/^[ad]$/i.test(e.key)) { this.reel.looking = true; this.reel.turn(e.key.toLowerCase() === 'a' ? -0.12 : 0.12); }
    else if (/^t$/i.test(e.key)) this.wishes.next();
    else return;
    e.preventDefault();
    this.wishes.wake();
  }
}
