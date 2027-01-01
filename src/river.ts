import { cards } from 'virtual:records';
import { Eye, type Look } from './journey/eye.ts';
import { lightAt } from './journey/light.ts';
import { Travel } from './journey/travel.ts';
import { HOURS } from './journey/way.ts';
import { Land } from './land/heights.ts';
import { clamp, read as readRow } from './land/numbers.ts';
import { Painter } from './land/painter.ts';
import { Line, type RiverFile } from './land/river.ts';
import type { Card } from './records/types.ts';
import { leadAt, Stage, storyAt } from './scene/stage.ts';
import { figures, say, t } from './text/t.ts';
import { close, isOpen, read } from './ui/card.ts';
import { Hands } from './ui/hands.ts';
import { make } from './ui/make.ts';
import { menuPage, openMenu } from './ui/menu.ts';
import { Smooth } from './ui/smooth.ts';
import { sound } from './ui/sound.ts';
import { Strip } from './ui/strip.ts';

const find = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const canvas = find<HTMLCanvasElement>('view');
const opening = find('opening');
const { body } = document;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

const get = async (file: string): Promise<Response> => {
  const answer = await fetch(file);
  if (!answer.ok) throw new Error(`${file}: ${answer.status}`);
  return answer;
};

function leaveOpening(): void {
  body.classList.remove('opening');
  opening.classList.add('leaving');
  setTimeout(() => { opening.remove(); }, calm.matches ? 0 : 1200);
}

/** Without the land the plain list is the whole site. */
function withoutLand(why: string, again: boolean): void {
  body.classList.add('no-land');
  const retry = make('button', { class: 'do', on: () => { location.reload(); } }, t('Try again'));
  menuPage({ pick: (c) => void read(c.id) }, [make('p', {}, t(why)), ...(again ? [retry] : [])]);
  find<HTMLDialogElement>('menu').show();
  leaveOpening();
}

async function begin(): Promise<void> {
  let files: [ArrayBuffer, RiverFile];
  try {
    files = await Promise.all([get('/land/heights.bin').then((r) => r.arrayBuffer()), get('/land/river/river.json').then((r) => r.json() as Promise<RiverFile>)]);
  } catch {
    withoutLand('The land could not be fetched. Here is everything there is to read.', true);
    return;
  }
  // Let the first screen be seen before the work begins.
  await new Promise((done) => setTimeout(done, 0));
  try {
    journey(...files);
  } catch (e) {
    console.warn(e);
    withoutLand('This browser cannot draw the land. Here is everything there is to read.', false);
  }
}

function journey(heights: ArrayBuffer, file: RiverFile): void {
  const land = new Land(new Uint8Array(heights));
  const river = Line.from(file.main);
  const alakananda = Line.from(file.alakananda);
  const canals = file.canals.map((c) => Line.from(c));
  land.settle(
    [{ line: river, deep: 10 }, { line: alakananda, deep: 10, wide: 0.14 }, ...canals.map((line) => ({ line, deep: 3, wide: 0.05 }))],
    file.ice.map((i) => Line.from(i)),
    { line: river, from: 128, to: 170 },
  );
  let dirty = true;
  const painter = new Painter(canvas, land, { main: river, alakananda, canals, meets: file.km['devprayag']! }, () => { wake(); });
  const eye = new Eye(land, river);

  // The journey of this milestone ends at Haridwar, and the river is seen to go on.
  const end = cards.at(-1)!.km;
  const scenes = cards.filter((c): c is Card & { scene: NonNullable<Card['scene']> } => c.scene !== undefined);
  const stages = scenes.map((c) => new Stage(c, land, river, () => { wake(); }));
  const travel = new Travel(startAt(end), end, cards.filter((c) => c.kind === 'place').map((c) => c.km), cards.filter((c) => c.kind === 'event').map((c) => ({ from: c.scene?.from ?? c.km - 3, to: c.scene?.to ?? c.km + 3 })), calm.matches);
  const look: Look = { turn: 0, zoom: 1, lift: 0 };
  const here = new Here();
  const strip = new Strip(river, end, cards, (km) => { go(km); });
  const hands = new Hands(canvas, travel, look, {
    wake: () => { wake(); },
    tap: (x, y) => {
      if (isOpen()) { close(); return; }
      const drawn = stages.find((s) => s.hit(x, y));
      if (drawn) void read(drawn.card.id);
    },
    read: () => { if (here.card) void read(here.card.id); },
  });
  const smooth = location.hash === '#smooth' ? new Smooth() : null;
  const start = travel.km;

  let [wide, high, most, ratio] = [1, 1, 1, 1];
  const resize = () => {
    [wide, high] = [canvas.clientWidth, canvas.clientHeight];
    most = Math.min(2, devicePixelRatio || 1);
    ratio = Math.min(ratio || most, most);
    painter.resize(wide * ratio, high * ratio);
    strip.resize();
    wake();
  };
  /** If the phone cannot keep up, draw a little less sharp rather than less smooth. */
  let slow = 0;
  const measure = (ms: number) => {
    slow = clamp(slow + (ms > 34 ? 1 : -0.5), 0, 40);
    if (slow < 24 || ratio <= 0.8) return;
    slow = 0;
    ratio = Math.max(0.75, ratio * 0.85);
    painter.resize(wide * ratio, high * ratio);
  };

  let [asked, last, touched, clock, movedBefore] = [0, 0, performance.now(), 0, false];
  function wake(): void {
    touched = performance.now();
    dirty = true;
    if (!asked && !document.hidden) { last = 0; asked = requestAnimationFrame(frame); }
  }

  function frame(now: number): void {
    asked = 0;
    if (document.hidden) return;
    const idle = now - touched;
    if (hands.key) travel.push(hands.key * 0.9 * Math.min(0.05, last ? (now - last) / 1000 : 0.016));
    const moving = travel.held || hands.key !== 0 || travel.speed !== 0 || travel.carried;
    // At rest only the water moves, and half as many pictures do for it. After a while it rests too.
    if (!moving && !dirty && last && now - last < 31) { asked = requestAnimationFrame(frame); return; }
    const ms = last ? now - last : 16;
    hands.frame = ms;
    const seconds = Math.min(0.1, ms / 1000);
    if (moving && movedBefore && last) { measure(ms); smooth?.add(ms, now, { triangles: painter.triangles, ratio }); }
    movedBefore = moving;
    last = now;
    dirty = false;
    if (!calm.matches) clock += seconds;
    if (travel.tick(seconds)) touched = now;
    if (travel.speed !== 0) look.turn *= Math.exp(-seconds / 1.6);

    const { km } = travel;
    const stage = stages.find((s) => km > s.card.scene.from - 12 && km < s.card.scene.to + 6);
    const story = stage ? storyAt(km, stage.card.scene) : 0;
    const seen = eye.see(km, river, look, wide / high, calm.matches ? 9 : seconds);
    const waiting = Math.abs(km - start) < 0.25;
    painter.paint(seen, {
      light: lightAt(readRow(HOURS, km)), seconds: clock, story,
      front: stage ? km + leadAt(km, stage.card.scene) : 0,
      stroke: waiting && !calm.matches ? km - 0.1 + (clock % 3.2) * 0.55 : -99,
    });
    for (const s of stages) s.show(km, storyAt(km, s.card.scene), seen, wide, high, now / 1000, calm.matches);
    here.at(km, story > 0.5);
    strip.at(km);
    if (!waiting) find('hint').hidden = true;
    if (moving || idle < (calm.matches ? 300 : 45_000)) asked = requestAnimationFrame(frame);
  }

  /** Goes somewhere at once, through a short dark. */
  let going = 0;
  function go(km: number): void {
    close();
    travel.stop();
    clearTimeout(going);
    canvas.classList.add('gone');
    going = window.setTimeout(() => {
      travel.jump(km);
      Object.assign(look, { turn: 0, zoom: 1, lift: 0 });
      eye.jump();
      canvas.classList.remove('gone');
      wake();
    }, 350);
  }

  menuPage({
    pick: (c) => { go(c.km); canvas.focus(); },
    share: () => {
      history.replaceState(null, '', `#at=${travel.km.toFixed(1)}`);
      return location.href;
    },
  });
  find('here-name').addEventListener('click', () => { if (here.card) void read(here.card.id); });
  find('credit-button').addEventListener('click', () => { openMenu('credits'); });
  calm.addEventListener('change', () => { travel.still = calm.matches; travel.stop(); wake(); });
  document.addEventListener('visibilitychange', () => { travel.stop(); wake(); });
  window.addEventListener('hashchange', () => { if (/^#at=/.test(location.hash)) go(startAt(end)); });
  for (const id of ['way', 'sound', 'credit']) find(id).hidden = false;
  sound('rishikesh-bank');
  new ResizeObserver(resize).observe(canvas);
  ratio = 0;
  resize();
  leaveOpening();
  setTimeout(() => { if (Math.abs(travel.km - start) < 0.25 && start < end) find('hint').hidden = false; wake(); }, 2200);
}

/** A shared address opens at its place. */
function startAt(end: number): number {
  const km = Number(/^#at=([\d.]+)$/.exec(location.hash)?.[1] ?? 0);
  return Number.isFinite(km) ? clamp(km, 0, end) : 0;
}

/** The name and one line of where the visitor is. */
class Here {
  card: Card | null = null;
  private readonly place = find('here');
  private readonly next = find('next');
  private told = '';
  private timer = 0;

  at(km: number, story: boolean): void {
    const card = cards.find((c) => (c.scene ? km >= c.scene.from && km <= c.scene.to : Math.abs(km - c.km) < (c.kind === 'place' ? 2.2 : 5))) ?? null;
    if (card !== this.card || this.told === '') this.arrive(card);
    const ahead = card ? undefined : cards.find((c) => c.km > km);
    const told = ahead ? t('{place}, {km} km ahead').replace('{place}', say(ahead.name)).replace('{km}', figures(ahead.km - km)) : ' ';
    if (told !== this.told) {
      this.next.textContent = told;
      this.next.hidden = !ahead;
      this.told = told;
    }
    if (story !== body.classList.contains('story')) {
      body.classList.toggle('story', story);
      find('world-name').textContent = t(story ? 'From the texts' : 'The land as measured');
    }
  }

  private arrive(card: Card | null): void {
    this.card = card;
    clearTimeout(this.timer);
    this.place.hidden = !card;
    if (!card) return;
    find('here-title').textContent = say(card.name);
    find('here-line').textContent = say(card.line);
    find('here-more').textContent = t(card === cards.at(-1) ? 'This journey stops here for now. She flows on.' : 'Tap the name to read more');
    this.place.classList.remove('coming');
    void this.place.offsetWidth;
    this.place.classList.add('coming', 'fresh');
    this.timer = window.setTimeout(() => { this.place.classList.remove('fresh'); }, 5000);
  }
}

void begin();
