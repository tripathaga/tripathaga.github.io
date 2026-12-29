import { clamp, mix, smooth, type Vec } from '../land/numbers.ts';
import type { Land } from '../land/heights.ts';
import { onScreen, type View } from '../land/painter.ts';
import type { Line } from '../land/river.ts';
import type { Card } from '../records/types.ts';

type Scene = NonNullable<Card['scene']>;

/** The drawings, each fetched only when the visitor comes near its stretch. */
const DRAWINGS: Readonly<Record<string, () => Promise<{ default: string }>>> = {
  chariot: () => import('./chariot.svg?raw'),
};

/** Of the 480 pixels of the drawing, those ahead of the water. */
const AHEAD = 405;
/** The painted border, and a little air. */
const EDGE = 26;

/** How much of the painted world there is at a place on the river: 0 on the land as measured, 1 inside a story. */
export const storyAt = (km: number, scene: Scene): number => smooth(scene.from, scene.from + 0.7, km) * (1 - smooth(scene.to - 0.7, scene.to, km));

/** How far ahead of the visitor the chariot is, in km: far, then near, then away. */
export const leadAt = (km: number, scene: Scene): number => {
  const t = clamp((km - scene.from) / (scene.to - scene.from));
  return t < 0.4 ? mix(2.6, 0.55, smooth(0, 0.4, t)) : mix(0.55, 4, smooth(0.62, 1, t));
};

/** Bhagiratha's chariot, laid over the river where the water has not yet come. */
export class Stage {
  private readonly place = document.querySelector<HTMLElement>('#scene')!;
  private asked = false;
  private ready = false;
  private side = 1;
  private moved = -9;
  private last = 0;
  private box = { x: 0, y: 0, r: 0 };

  constructor(readonly card: Card & { scene: Scene }, private readonly land: Land, private readonly river: Line, private readonly onReady: () => void) {}

  /** Puts the drawing in its place for this picture. */
  show(km: number, story: number, view: View, wide: number, high: number, seconds: number, still: boolean): void {
    const { scene } = this.card;
    if (!this.asked && km > scene.from - 12 && km < scene.to + 6) void this.fetch();
    if (Math.abs(km - this.last) > 0.0005) this.moved = seconds;
    this.last = km;
    if (!this.ready || story <= 0) { this.place.hidden = true; return; }

    const on = km + leadAt(km, scene);
    const [here, next] = [this.spot(on), this.spot(on + 0.25)];
    const at = onScreen(view, wide / high, here);
    if (!at) { this.place.hidden = true; return; }
    const then = onScreen(view, wide / high, next);
    // He faces the way the bed goes. Only a clear turn makes him face about.
    if (then && Math.abs(then.x - at.x) * wide > 14) this.side = Math.sign(then.x - at.x);
    let width = clamp(at.each * high * 0.75, 46, Math.min(wide * 0.66, high * 0.62));
    let x = at.x * wide;
    const y = at.y * high;
    // Near the edge of the screen he is drawn a little smaller and set a little back, so that the horses stay in sight.
    const room = (this.side > 0 ? wide - x : x) - EDGE;
    const long = AHEAD / 480;
    if (width * long > room) {
      width = clamp(room / long, width * 0.62, width);
      x -= this.side * clamp(width * long - room, 0, width * 0.3);
    }
    const scale = width / 480;
    // The waves at the back of the drawing stand where the water ends.
    this.box = { x: x + width * 0.34 * this.side, y: y - width * 0.3, r: width * 0.45 };
    this.place.hidden = false;
    this.place.style.opacity = String(story * this.seen(view, here));
    this.place.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(scale * this.side).toFixed(4)}, ${scale.toFixed(4)}) translate(${AHEAD - 480}px, -272px)`;
    const t = (km - scene.from) / (scene.to - scene.from);
    this.place.classList.toggle('looking', t > 0.4 && t < 0.64);
    this.place.classList.toggle('rolling', !still && seconds - this.moved < 0.5);
  }

  /** Whether a tap at this point of the screen falls on the drawing. */
  hit(x: number, y: number): boolean { return !this.place.hidden && Math.hypot(x - this.box.x, y - this.box.y) < Math.max(26, this.box.r); }

  private spot(km: number): Vec {
    const p = this.river.at(km);
    return [p.x, p.h / 1000 + 0.01, p.z];
  }

  /** Land between him and the eye hides him. */
  private seen(view: View, [x, y, z]: Vec): number {
    let clear = 1;
    for (let k = 3; k < 15; k++) {
      const t = k / 16;
      const over = mix(view.eye[1], y + 0.12, t) - this.land.at(mix(view.eye[0], x, t), mix(view.eye[2], z, t)) / 1000;
      clear = Math.min(clear, clamp(1 + over / 0.05));
    }
    return clear;
  }

  private async fetch(): Promise<void> {
    this.asked = true;
    try {
      const drawing = await DRAWINGS[this.card.scene.drawing]!();
      const svg = new DOMParser().parseFromString(drawing.default, 'image/svg+xml').documentElement;
      this.place.replaceChildren(document.importNode(svg, true));
      this.ready = true;
      this.onReady();
    } catch {
      // Without the connection the painted river is still there. Try again the next time he is near.
      setTimeout(() => { this.asked = false; }, 5000);
    }
  }
}
