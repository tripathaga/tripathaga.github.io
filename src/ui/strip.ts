import { clamp } from '../land/numbers.ts';
import type { Line } from '../land/river.ts';
import type { Card } from '../records/types.ts';
import { figures, say, t } from '../text/t.ts';
import { draw } from './make.ts';

/** The whole river so far, small at the edge of the screen. A touch on it goes there. */
export class Strip {
  private readonly place = document.querySelector<HTMLElement>('#way')!;
  private readonly me = draw('circle', { class: 'me', r: 7 });
  private readonly name = draw('text', { class: 'name', x: -4 });
  private high = 1;
  private km = 0;
  private asked: number | null = null;
  private bends: number[] = [];

  constructor(river: Line, private readonly end: number, private readonly cards: readonly Card[], private readonly go: (km: number) => void) {
    // Her own bends: how far she is east or west of the straight way, made small.
    const path = river.eased(3, 5);
    const [a, b] = [path.at(0), path.at(path.length)];
    const off = Array.from({ length: 81 }, (_, i) => {
      const p = path.at((i / 80) * path.length);
      return p.x - (a.x + ((b.x - a.x) * i) / 80);
    });
    const most = Math.max(...off.map(Math.abs));
    this.bends = off.map((x) => 24 + (x / most) * 11);

    this.place.setAttribute('aria-valuemin', '0');
    this.place.setAttribute('aria-valuemax', String(Math.round(end)));
    this.place.addEventListener('pointerdown', (e) => { this.place.setPointerCapture(e.pointerId); this.ask(e); });
    this.place.addEventListener('pointermove', (e) => { if (this.asked !== null) this.ask(e); });
    this.place.addEventListener('pointerup', () => { const km = this.asked; this.asked = null; if (km !== null) go(km); this.mark(); });
    this.place.addEventListener('pointercancel', () => { this.asked = null; this.mark(); });
    this.place.addEventListener('keydown', (e) => { this.press(e); });
  }

  resize(): void {
    const high = this.place.clientHeight;
    if (!high) return;
    this.high = high;
    const line = `M${Array.from({ length: 81 }, (_, i) => `${this.bends[i]!.toFixed(1)} ${this.y((i / 80) * this.end).toFixed(1)}`).join('L')}`;
    const marks = this.cards.map((c) => {
      const [x, y] = [this.x(c.km), this.y(c.km)];
      return c.kind === 'place' ? draw('circle', { class: 'stop', cx: x, cy: y, r: 5 }) : draw('path', { class: 'story', d: `M${x} ${y - 6}l6 6-6 6-6-6z` });
    });
    this.place.replaceChildren(draw('svg', { 'aria-hidden': 'true' }, draw('path', { class: 'bed', d: line }), draw('path', { class: 'water', d: line }), ...marks, this.me, this.name));
    this.mark();
  }

  at(km: number): void {
    if (Math.abs(km - this.km) < 0.05 && this.km > 0) return;
    this.km = km;
    if (this.asked === null) this.mark();
  }

  private y(km: number): number { return 10 + (km / this.end) * (this.high - 20); }
  private x(km: number): number {
    const i = clamp(km / this.end) * 80;
    const [a, b] = [this.bends[Math.floor(i)]!, this.bends[Math.ceil(i)]!];
    return a + (b - a) * (i % 1);
  }

  private ask(e: PointerEvent): void {
    const y = e.clientY - this.place.getBoundingClientRect().top;
    const km = clamp((y - 10) / (this.high - 20)) * this.end;
    // Near a mark, take the mark.
    const near = this.cards.reduce((a, b) => (Math.abs(b.km - km) < Math.abs(a.km - km) ? b : a));
    this.asked = Math.abs(this.y(near.km) - y) < 13 ? near.km : km;
    this.mark();
  }

  private mark(): void {
    const km = this.asked ?? this.km;
    this.me.setAttribute('cx', String(this.x(km)));
    this.me.setAttribute('cy', String(this.y(km)));
    const text = whereOf(km, this.cards);
    this.name.textContent = this.asked === null ? '' : text;
    this.name.setAttribute('y', String(this.y(km) + 5));
    this.place.setAttribute('aria-valuenow', String(Math.round(km)));
    this.place.setAttribute('aria-valuetext', text);
  }

  private press(e: KeyboardEvent): void {
    const stops = this.cards.map((c) => c.km);
    const to = {
      ArrowDown: this.km + 5, ArrowRight: this.km + 5, ArrowUp: this.km - 5, ArrowLeft: this.km - 5, Home: 0, End: this.end,
      PageDown: stops.find((s) => s > this.km + 0.05), PageUp: stops.findLast((s) => s < this.km - 0.05),
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    this.go(clamp(to, 0, this.end));
  }
}

/** Where a point of the river is, in words. */
export function whereOf(km: number, cards: readonly Card[]): string {
  const here = cards.find((c) => Math.abs(c.km - km) < 1);
  return here ? say(here.name) : t('{km} km from Gomukh').replace('{km}', figures(km));
}
