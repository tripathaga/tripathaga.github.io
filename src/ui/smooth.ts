import { figures, t } from '../text/t.ts';

/** The hidden page `#smooth`: how smooth the journey is on this phone, shown here and sent nowhere. */
export class Smooth {
  private readonly place = document.createElement('p');
  private readonly times: number[] = [];
  private told = 0;

  constructor() {
    this.place.id = 'smooth';
    this.place.textContent = t('Move down the river');
    document.body.append(this.place);
  }

  add(ms: number, now: number, about: { triangles: number; ratio: number }): void {
    this.times.push(ms);
    if (this.times.length > 900) this.times.shift();
    if (now - this.told < 500 || this.times.length < 30) return;
    this.told = now;
    const sorted = [...this.times].sort((a, b) => a - b);
    const good = sorted.filter((x) => x <= 34).length / sorted.length;
    this.place.textContent = [
      `${t(good >= 0.9 ? 'Smooth' : 'Not smooth')}: ${figures(good * 100)}%`,
      `${t('Pictures a second')}: ${figures(1000 / (sorted.reduce((a, b) => a + b, 0) / sorted.length))}`,
      `${t('Slowest of ten')}: ${figures(sorted[Math.floor(sorted.length * 0.9)]!)} ms`,
      `${t('Triangles')}: ${figures(about.triangles)}`,
      `${t('Sharpness')}: ${figures(about.ratio, 2)}`,
    ].join('\n');
  }
}
