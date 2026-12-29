import type { Land } from '../land/heights.ts';
import { clamp, mix, read, turnBetween, type Vec } from '../land/numbers.ts';
import type { View } from '../land/painter.ts';
import type { Line } from '../land/river.ts';
import { ANGLES, DISTANCES, TURNS } from './way.ts';

const RAD = Math.PI / 180;

/** What the visitor's fingers have added to the view. */
export interface Look {
  /** Turned to the side, in radians. */
  turn: number;
  /** Nearer or further: 1 is as the journey sets it. */
  zoom: number;
  /** Higher, in radians. */
  lift: number;
}

/** Keeps the eye above the land and in sight of the water, and moves it without a jerk. */
export class Eye {
  private heading = 0;
  private pitch = 0;
  private fresh = true;
  private readonly path: Line;
  /** How far the eye moves aside at each half km, in degrees. */
  private readonly aside: (readonly [number, number])[];

  constructor(private readonly land: Land, river: Line) {
    this.path = river.eased(0.25, 1.1);
    this.aside = this.plan(river);
  }

  /**
   * In a gorge a spur of land often stands between the eye and the water. So the whole way is looked over once,
   * and at each step the eye is moved to the side from which least is hidden, without turning fast.
   */
  private plan(river: Line): (readonly [number, number])[] {
    const step = 0.5;
    const sides = Array.from({ length: 15 }, (_, i) => (i - 7) * 11);
    const count = Math.ceil(river.length / step) + 1;
    let costs = sides.map(() => 0);
    const from: number[][] = [];
    for (let i = 0; i < count; i++) {
      const km = i * step;
      const focus = this.focus(km, river);
      const turned = Math.abs(read(TURNS, km)) > 1;
      const here = sides.map((side) => {
        const angle = this.clear(focus, this.ahead(km) + (read(TURNS, km) + side) * RAD, read(DISTANCES, km), 0) / RAD;
        return (Math.max(0, angle - 16) / 10) ** 2 + (side / (turned ? 25 : 60)) ** 2;
      });
      const best = sides.map((_, a) => {
        let [k, low] = [a, Infinity];
        for (let b = Math.max(0, a - 2); b <= Math.min(sides.length - 1, a + 2); b++) {
          const cost = costs[b]! + (a - b) ** 2 * 0.5;
          if (cost < low) [k, low] = [b, cost];
        }
        return [k, low] as const;
      });
      costs = here.map((cost, a) => cost + best[a]![1]);
      from.push(best.map(([k]) => k));
    }
    let k = costs.indexOf(Math.min(...costs));
    const picked: number[] = [];
    for (let i = count - 1; i >= 0; i--) { picked[i] = sides[k]!; k = from[i]![k]!; }
    return picked.map((_, i) => {
      const around = picked.slice(Math.max(0, i - 3), i + 4);
      return [i * step, around.reduce((a, b) => a + b, 0) / around.length] as const;
    });
  }

  private focus(km: number, river: Line): Vec {
    const [middle, own] = [this.path.at(km), river.at(km)];
    return [mix(own.x, middle.x, 0.2), own.h / 1000, mix(own.z, middle.z, 0.2)];
  }

  /** The way she flows here, seen from high up, in radians from south. */
  private ahead(km: number): number {
    const [a, b] = [this.path.at(km - 0.7), this.path.at(km + 1.6)];
    return Math.atan2(b.x - a.x, b.z - a.z);
  }
  /** Forget the last place, as after a jump. */
  jump(): void { this.fresh = true; }

  see(km: number, river: Line, look: Look, shape: number, seconds: number): View {
    const focus = this.focus(km, river);
    const far = read(DISTANCES, km) * look.zoom * (shape < 1 ? 1 : 0.92);

    const heading = this.ahead(km) + (read(TURNS, km) + read(this.aside, km)) * RAD + look.turn;
    const ease = this.fresh ? 1 : 1 - Math.exp(-seconds / 0.45);
    this.heading += turnBetween(this.heading, heading) * ease;

    const least = read(ANGLES, km) * RAD + look.lift;
    // Look a little way on as well, so that the eye is already high when a wall comes near.
    const wanted = Math.max(least, this.clear(focus, this.heading, far, least));
    this.pitch += (wanted - this.pitch) * (this.fresh ? 1 : 1 - Math.exp(-seconds / (wanted > this.pitch ? 0.35 : 1.1)));
    this.fresh = false;

    const eye = this.stand(focus, this.heading, far, this.pitch);
    const floor = this.land.at(eye[0], eye[2]) / 1000 + 0.12;
    if (eye[1] < floor) eye[1] = floor;
    // She lies in the lower part of the picture, with the land ahead above her.
    const raise = far * (shape < 1 ? 0.13 : 0.10);
    const fov = shape < 1 ? 56 * RAD : 44 * RAD;
    return { eye, at: [focus[0], focus[1] + raise, focus[2]], fov };
  }

  private stand(focus: Vec, heading: number, far: number, pitch: number): Vec {
    const flat = far * Math.cos(pitch);
    return [focus[0] - Math.sin(heading) * flat, focus[1] + far * Math.sin(pitch), focus[2] - Math.cos(heading) * flat];
  }

  /** The angle from which nothing stands between the eye and the water. */
  private clear(focus: Vec, heading: number, far: number, least: number): number {
    let angle = least;
    for (let k = 2; k <= 13; k++) {
      const flat = (far * k) / 12;
      const h = this.land.at(focus[0] - Math.sin(heading) * flat, focus[2] - Math.cos(heading) * flat) / 1000 + 0.07;
      angle = Math.max(angle, Math.atan2(h - focus[1], flat));
    }
    return clamp(angle, 0, 62 * RAD);
  }
}
