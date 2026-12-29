import { clamp } from '../land/numbers.ts';
import type { Look } from '../journey/eye.ts';
import type { Travel } from '../journey/travel.ts';

/** km for each pixel the finger moves, at the plainest pace. */
const EACH = 0.006;
/** The finger must move this far before it is more than a tap. */
const TAP = 8;

interface Finger { x: number; y: number }
interface Wishes { wake: () => void; tap: (x: number, y: number) => void; read: () => void }

/** Turns fingers, mouse and keys into travel and a look around. */
export class Hands {
  /** The keys that are down: 1 down the river, -1 back. */
  key = 0;
  /** How long one picture takes now, in thousandths of a second. The fingers are told of no oftener than that. */
  frame = 16;
  private readonly fingers = new Map<number, Finger>();
  private from: Finger = { x: 0, y: 0 };
  private way: 'none' | 'river' | 'look' | 'two' = 'none';
  private trail: { at: number; y: number }[] = [];
  private pinch = { gap: 1, y: 0 };
  /** Down the river is a pull downward, as if drawing her nearer. A visitor who begins with a push upward keeps that way for the visit. */
  private sign = 0;

  constructor(private readonly view: HTMLElement, private readonly travel: Travel, private readonly look: Look, private readonly wishes: Wishes) {
    view.addEventListener('pointerdown', (e) => { this.down(e); });
    view.addEventListener('pointermove', (e) => { this.move(e); });
    for (const end of ['pointerup', 'pointercancel'] as const) view.addEventListener(end, (e) => { this.up(e); });
    view.addEventListener('wheel', (e) => { this.wheel(e); }, { passive: false });
    view.addEventListener('keydown', (e) => { this.press(e); });
    view.addEventListener('keyup', (e) => { if (e.key.startsWith('Arrow')) this.key = 0; });
    view.addEventListener('blur', () => { this.key = 0; });
    view.addEventListener('contextmenu', (e) => { e.preventDefault(); });
  }

  private down(e: PointerEvent): void {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    this.view.setPointerCapture(e.pointerId);
    this.fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.travel.hold();
    if (this.fingers.size === 1) {
      this.from = { x: e.clientX, y: e.clientY };
      this.way = 'none';
      this.trail = [{ at: e.timeStamp, y: e.clientY }];
    } else {
      this.way = 'two';
      this.pinch = this.two();
    }
    this.wishes.wake();
  }

  private move(e: PointerEvent): void {
    const last = this.fingers.get(e.pointerId);
    if (!last) return;
    const [dx, dy] = [e.clientX - last.x, e.clientY - last.y];
    if (this.way === 'none') {
      const [x, y] = [Math.abs(e.clientX - this.from.x), Math.abs(e.clientY - this.from.y)];
      if (Math.max(x, y) < TAP) return;
      this.way = y >= x ? 'river' : 'look';
    }
    this.fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.way === 'river') {
      if (this.sign === 0) this.sign = this.travel.km < 0.3 && dy < 0 ? -1 : 1;
      this.travel.push(dy * EACH * this.sign);
      this.trail.push({ at: e.timeStamp, y: e.clientY });
    } else if (this.way === 'look') {
      this.look.turn = clamp(this.look.turn + dx * 0.005, -3.1, 3.1);
    } else if (this.fingers.size >= 2) {
      const now = this.two();
      this.look.zoom = clamp((this.look.zoom * this.pinch.gap) / now.gap, 0.6, 1.9);
      this.look.lift = clamp(this.look.lift + (now.y - this.pinch.y) * 0.004, 0, 0.8);
      this.pinch = now;
    }
    this.wishes.wake();
  }

  private up(e: PointerEvent): void {
    if (!this.fingers.delete(e.pointerId) || this.fingers.size > 0) return;
    let speed = 0;
    // The speed of the last sixth of a second before the finger's last movement, unless it rested before it was lifted.
    const last = this.trail.at(-1)!;
    while (this.trail.length > 2 && last.at - this.trail[1]!.at > 160) this.trail.shift();
    const first = this.trail[0]!;
    const rested = e.timeStamp - last.at > Math.max(160, this.frame * 2.5);
    if (this.way === 'river' && !rested && e.type === 'pointerup') {
      speed = (((last.y - first.y) * EACH) / Math.max(0.016, (last.at - first.at) / 1000)) * this.sign;
    }
    this.travel.release(speed);
    if (this.way === 'none' && e.type === 'pointerup') this.wishes.tap(e.clientX, e.clientY);
    this.wishes.wake();
  }

  private two(): { gap: number; y: number } {
    const [a, b] = [...this.fingers.values()] as [Finger, Finger];
    return { gap: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), y: (a.y + b.y) / 2 };
  }

  private wheel(e: WheelEvent): void {
    e.preventDefault();
    const lines = e.deltaMode === 1 ? 24 : 1;
    if (e.ctrlKey) this.look.zoom = clamp(this.look.zoom * Math.exp(e.deltaY * 0.01), 0.6, 1.9);
    else {
      this.travel.push(clamp(e.deltaY * lines, -160, 160) * 0.004);
      this.look.turn = clamp(this.look.turn - e.deltaX * lines * 0.002, -3.1, 3.1);
    }
    this.wishes.wake();
  }

  private press(e: KeyboardEvent): void {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const way = e.key === 'ArrowDown' ? 1 : -1;
      if (this.key !== way) this.travel.push(way * 0.12);
      this.key = way;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      this.look.turn = clamp(this.look.turn + (e.key === 'ArrowLeft' ? 0.12 : -0.12), -3.1, 3.1);
    } else if (e.key === '+' || e.key === '=') this.look.zoom = clamp(this.look.zoom * 0.9, 0.6, 1.9);
    else if (e.key === '-') this.look.zoom = clamp(this.look.zoom / 0.9, 0.6, 1.9);
    else if (e.key === 'Enter') this.wishes.read();
    else return;
    e.preventDefault();
    this.wishes.wake();
  }
}
