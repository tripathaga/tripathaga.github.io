import { scenes } from 'virtual:opening';
import type { Scene } from '../records/types.ts';
import { say, t } from '../text/t.ts';
import { kindMark, make, draw } from '../ui/make.ts';
import { Smooth } from '../ui/smooth.ts';
import { Awake } from './awake.ts';
import { keep, kept } from './bookmark.ts';
import { ease } from './brush.ts';
import { Hands } from './hands.ts';
import { Pace } from './pace.ts';
import { Painter } from './painter.ts';
import { close, isReading, read, whenClosed } from './read.ts';
import { Reel } from './reel.ts';
import { LENGTH } from './length.ts';
import { EDGE, fetchLater, shoot } from './shots.ts';
import { near } from './needs.ts';
import { Sound } from './sound.ts';
import { hear, spoken } from './spoken.ts';
import { backAt, type Place, placeAt, PLACES, timeAt } from './times.ts';
import { things } from './things.ts';
import { Touch } from './touch.ts';
import { openWhole, wholeWay } from './whole.ts';

const find = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const canvas = find<HTMLCanvasElement>('view');
const { body } = document;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
/** Calm stretches with something to touch and to look at. */
const TIPS = [[14, 21], [29.5, 33], [110, 118], [224, 233]] as const;
const ageOf = (id: string) => scenes.find((x) => x.id === id)!.age!;
const sceneAt = (s: number): Scene => scenes.findLast((x) => s >= x.from) ?? scenes[0]!;

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

/** Without the film the list of her moments is the whole site. */
function withoutFilm(): void {
  body.classList.add('no-film');
  body.classList.remove('title');
  wholeWay({ pick: (s) => void read(s.id) }, [make('p', {}, t('This browser cannot draw the film. Here is everything there is to read.'))]);
  find<HTMLDialogElement>('menu').show();
}

function film(first: Painter, at: number, complete: boolean): void {
  let painter = first, [all, wanted] = [complete, !complete && at > EDGE ? at : 0];
  const reel = new Reel(Math.min(at, all ? LENGTH : EDGE), all ? LENGTH : EDGE);
  const smooth = location.hash === '#smooth' ? new Smooth() : null;
  const sound = new Sound(find<HTMLButtonElement>('bell'), find('bell-word'));
  const points = [...scenes.map((x) => x.at), LENGTH];
  const hands = new Hands(canvas, reel, {
    wake: () => { wake(); },
    stir: () => { stir(); },
    trace: (x, y, first) => { touch.trace(...inPicture(x, y), first); },
    next: () => {
      const seen = [...new Set(things.filter((x) => Math.abs(x.x - 195) < painter.wide && x.y > 0 && x.y < 844).map((x) => x.id))];
      const id = seen[(seen.indexOf(answered) + 1) % seen.length];
      if (id) answer(id);
    },
    tap: (at) => {
      if (isReading()) { close(); return; }
      if (trip) return;
      if (at) {
        const [x, y] = inPicture(at.x, at.y), apart = (q: typeof things[number]) => Math.hypot(q.x - x, q.y - y) / Math.max(34, q.r);
        const found = [...things].sort((a, b) => apart(a) - apart(b))[0];
        if (found && apart(found) < 1.1) { answer(found.id, hands.moved); return; }
      }
      clearTimeout(after);
      if (!hands.moved) reel.carry();
      stir();
    },
    read: () => { void read(sceneAt(reel.s).id); reel.rest(); },
    step: (way) => {
      const next = way > 0 ? points.find((x) => x > reel.s + 0.5) : points.findLast((x) => x < reel.s - 0.5);
      if (next !== undefined) go(next);
    },
  });

  /** On the way to another time, with what is said meanwhile. And the time that somebody has chosen, until its story is over. */
  let trip: { from: number; to: number; t: number; back: boolean; line: string } | null = null, chosen: { place: Place; age: number } | null = null;
  /** Time runs, and the film stands at the beginning of that time. From there it goes on by itself. */
  function travel(place: Place, age: number): void {
    const { id, start } = place.ages[age]!, from = reel.s;
    close();
    clearTimeout(after);
    word.hidden = true;
    chosen = { place, age };
    if (reel.still) { go(start); return; }
    const line = say(ageOf(id).go);
    trip = { from, to: start, t: 0, back: age < place.ages.length - 1 && age <= timeAt(from), line };
    told.textContent = line;
    reel.jump(start);
    wake();
  }
  const touch = new Touch();
  /** From the glass of the screen into the picture. */
  const inPicture = (x: number, y: number): [number, number] => {
    const box = canvas.getBoundingClientRect(), unit = (painter.wide * 2) / box.width;
    return [195 - painter.wide + (x - box.left) * unit, (y - box.top) * unit];
  };
  /** What was touched answers: it stirs, it sounds, and it says who it is. Then the film goes on, if it was going. */
  const answers = new Map<string, number>(), word = find<HTMLButtonElement>('answer');
  let [answered, after, gone] = ['', 0, 0];
  function answer(id: string, goOn = false): void {
    // One and the same may stand in several moments: the present one speaks.
    const scene = [sceneAt(reel.s), ...scenes].find((x) => x.things?.some((y) => y.id === id)), thing = scene?.things?.find((y) => y.id === id);
    if (!scene || !thing) return;
    answered = id;
    answers.set(id, 1);
    touchedOne = true;
    reel.rest();
    sound.ring(id);
    word.replaceChildren(make('strong', {}, say(thing.name)), make('span', {}, say(thing.says)), ...(thing.kind ? [kindMark(thing.kind)] : []));
    word.onclick = () => { clearTimeout(after); void read(scene.id); };
    word.hidden = false;
    told.textContent = `${say(thing.name)}. ${say(thing.says)}`;
    clearTimeout(after);
    clearTimeout(gone);
    if (goOn) after = window.setTimeout(() => { if (!isReading() && !reel.moving) { reel.carry(); wake(); } }, 3800);
    gone = window.setTimeout(() => { word.hidden = true; }, 6500);
    wake();
  }
  let touchedOne = false;

  // The few quiet things that a touch brings. They go by themselves while the film moves, and stay while it rests.
  let quiet = 0;
  function stir(): void {
    body.classList.add('awake');
    clearTimeout(quiet);
    quiet = window.setTimeout(() => { if (reel.moving && !isReading()) body.classList.remove('awake'); else if (!reel.still) stir(); }, 3000);
  }

  let [wide, high] = [1, 1];
  const pace = new Pace(Math.min(2, devicePixelRatio || 1));
  // The drawings that are near are painted before they are seen, one at a time, and those far behind or ahead are let go: a phone has little room.
  let [preparing, prepared] = [0, 0];
  const around = (back: number, on: number) => {
    const l = near(reel.s, back, on);
    // Where the visitor can choose a time, the beginning of each is at hand. On the way there, so is the place they come from.
    for (const age of placeAt(reel.s)?.ages ?? []) l.push(...near(age.start, 3, 5));
    if (trip) l.push(...near(trip.from, 2, 4));
    return l;
  };
  /** The words that come over the pictures near here, and near the times that can be chosen. */
  const hearNear = () => { for (const s of [reel.s, wanted || reel.s, ...(placeAt(reel.s)?.ages ?? []).map((x) => x.start)]) hear(s, hearNear); };
  const prepare = () => {
    clearTimeout(preparing);
    hearNear();
    preparing = window.setTimeout(() => {
      if (asked === -1 || painter.ready(around(24, 46))) { prepare(); return; }
      painter.letGo(around(50, 90));
      prepared = reel.s;
      if (smooth) Object.assign(body.dataset, { room: painter.room.toFixed(0), late: String(painter.late) });
      if (all) body.dataset['ready'] = ''; else void more();
    }, 24);
  };
  /** The rest of the way comes when the beginning is painted. Whoever is already waiting for it goes on. */
  async function more(): Promise<void> {
    try { await fetchLater(); } catch { preparing = window.setTimeout(() => void more(), 4000); return; }
    if (all) return;
    const waiting = reel.s >= EDGE;
    [all, reel.length] = [true, LENGTH];
    prepare();
    if (wanted) { go(wanted); wanted = 0; } else if (waiting) { reel.carry(); wake(); }
  }
  const size = () => { painter.resize(wide * pace.ratio, high * pace.ratio, high * pace.most); };
  const resize = () => {
    [wide, high] = [canvas.clientWidth, canvas.clientHeight];
    if (!wide || !high) return;
    pace.fit(Math.min(2, devicePixelRatio || 1));
    size();
    prepare();
    wake();
  };
  let [asked, last, touched, clock, dirty, movedBefore] = [0, 0, performance.now(), 0, true, false];
  // A phone that will not keep its screen on says so once, so that nobody has to guess.
  let dims = 0;
  const awake = new Awake(() => { dims = -1; wake(); });
  let held = 0, noted = 0;
  /** While the film moves, every few seconds are enough. */
  const seenMoving = (now: number) => { if (now - held > 5000) { held = now; awake.here(); } };
  function wake(): void {
    awake.here();
    touched = performance.now();
    dirty = true;
    if (!asked && !document.hidden) { last = 0; asked = requestAnimationFrame(frame); }
  }

  function frame(now: number): void {
    asked = 0;
    if (document.hidden) return;
    const moving = reel.moving || hands.key !== 0 || touch.alive || answers.size > 0 || trip !== null;
    // At rest only water, stars and dust move, and half as many pictures do for it. After a while they rest too.
    if (!moving && !dirty && last && now - last < 31) { asked = requestAnimationFrame(frame); return; }
    const ms = last ? now - last : 16, seconds = Math.min(0.1, ms / 1000);
    hands.frame = ms;
    // When the film comes to rest, the quiet things are there.
    if (movedBefore && !moving) stir();
    if (moving && movedBefore && last) { if (pace.took(ms)) size(); smooth?.add(ms, now, { triangles: painter.triangles, ratio: pace.ratio }); }
    movedBefore = moving;
    if (moving) seenMoving(now);
    if (reel.moving && !trip && now - noted > 2000) { noted = now; keep(reel.s); }
    last = now;
    dirty = false;
    if (!reel.still) clock += seconds;
    for (const [id, much] of answers) { const left = much - seconds / 2.4; if (left > 0) answers.set(id, left); else answers.delete(id); }
    if (hands.key) reel.push(hands.key * 4.5 * seconds);
    if (trip) {
      trip.t += seconds / 3;
      touched = now;
      if (trip.t >= 1) { trip = null; if (!hands.key && !reel.held) reel.carry(); }
    }
    if (reel.tick(seconds) || hands.key) touched = now;
    if (chosen && !trip && reel.carried) {
      const then = backAt(reel.s, chosen.place, chosen.age);
      if (then === 'back') travel(chosen.place, chosen.place.ages.length - 1); else if (then === 'over') chosen = null;
    }
    shoot(painter, { s: reel.s, time: clock, spin: reel.spin, rich: pace.rich, look: reel.look, answer: (id) => answers.get(id) ?? 0 }, trip);
    touch.draw(painter, seconds);
    if (Math.abs(reel.s - prepared) > 5) { prepared = reel.s; prepare(); }
    sound.at(trip && trip.t < 0.5 ? trip.from : reel.s, reel.speed);
    tell();
    if (reel.moving || answers.size > 0 || touch.alive || trip || now - touched < (reel.still ? 300 : 90_000)) asked = requestAnimationFrame(frame);
  }

  // The words over the picture, and the place on her line.
  const [title, said, told, hint, here, end] = ['title', 'said', 'told', 'hint', 'here', 'end'].map((id) => find(id)) as [HTMLElement, HTMLElement, HTMLElement, HTMLElement, HTMLElement, HTMLElement];
  const light = draw('g', { class: 'me' }, draw('circle', { r: 13, class: 'halo' }), draw('circle', { r: 5 }));
  const wave = (n: number, h: number) => `M10 0 ${Array.from({ length: n }, (_, i) => `Q${i % 2 ? 15 : 5} ${(h * (i + 0.5)) / n} 10 ${(h * (i + 1)) / n}`).join(' ')}`;
  find('whole').append(draw('svg', { viewBox: '0 0 20 400', 'aria-hidden': 'true' }, draw('path', { d: wave(7, 400), class: 'bed' }), draw('path', { d: wave(7, 400) }), light));
  let now: Scene | null = null;
  const note = find('calm');
  let [spoke, rested]: [typeof spoken[number] | undefined, number] = [undefined, performance.now()];
  const start = reel.s, tip = find('tip');
  let [looked, shown, chose] = [false, -1, false];
  // A place with several times has a small moon for each, over the picture, with its name.
  const times = find('times');
  const moons = PLACES.map((place) => {
    const row = place.ages.map(({ id }, i) => {
      // From a thin crescent to the full Moon.
      const w = 6.5 - (16.5 * i) / (place.ages.length - 1);
      return make('button', { on: () => { if (!trip) { chose = true; travel(place, i); } } },
        draw('svg', { viewBox: '-14 -14 28 28', 'aria-hidden': 'true' }, draw('circle', { r: 10 }), draw('path', { d: `M0 -10A10 10 0 0 1 0 10A${Math.abs(w) || 0.01} 10 0 0 ${w > 0 ? 0 : 1} 0 -10Z`, class: 'lit' })),
        make('span', {}, say(ageOf(id).name), make('small', {}, say(ageOf(id).when))));
    });
    const box = make('div', {}, ...row);
    times.append(box);
    return { place, row, box };
  });
  function tell(): void {
    const { s } = reel;
    // Her name stands at the beginning, and comes again when Sita has called her by it.
    const name = Math.max(1 - ease(1.2, 3.4, s), ease(369.4, 371.4, s) * (1 - ease(374.2, 375.6, s)));
    title.style.opacity = String(name);
    title.hidden = name === 0;
    title.classList.toggle('again', s > 10);
    body.classList.toggle('title', s < 1.5);
    note.style.opacity = String(s < 10 ? name : 0);
    // While her name stands at the end, nothing else is written there.
    body.classList.toggle('called', s > 10 && name > 0);
    const line = trip ? undefined : spoken.find((x) => s > x.said[0] && s < x.said[1]);
    said.hidden = !line && !trip;
    if (trip) {
      said.textContent = trip.line;
      said.style.opacity = String(ease(0, 0.16, trip.t) * (1 - ease(0.84, 1, trip.t)));
    } else if (line) {
      const [a, b] = line.said;
      if (line !== spoke) { said.textContent = say(line.line); if (line.more) told.textContent = say(line.line); }
      said.style.opacity = String(ease(a, a + 0.9, s) * (1 - ease(b - 0.9, b, s)));
    }
    spoke = line;
    light.setAttribute('transform', `translate(10 ${((s / LENGTH) * 400).toFixed(2)})`);
    const scene = sceneAt(s);
    if (scene !== now) {
      here.textContent = say(scene.name);
      // A screen reader hears where she has come, but not the first time: the title says it.
      if (now) told.textContent = `${say(scene.name)}. ${say(scene.line)}`;
      now = scene;
    }
    // Every new moment says its name by itself, for a while.
    body.classList.toggle('named', scene.from > 0 && s > scene.from + 0.2 && s < scene.from + 6);
    if (Math.abs(s - start) > 0.3 || reel.held) hint.hidden = true;
    if (reel.look !== 0) looked = true;
    const place = placeAt(s);
    // What a finger can do is said where it can be done, until it has been done. Who stops for a while hears how to go on.
    const early = !reel.still && !(looked && touchedOne) && TIPS.some(([a, b]) => s > a && s < b), there = place !== undefined && !reel.still && s > place.opens + 0.6 && s < place.opens + 7 && !chose;
    if (reel.moving || answers.size > 0 || trip || isReading()) rested = performance.now();
    const waits = !reel.still && s > 2 && s < LENGTH - 1 && performance.now() - rested > 5000;
    if (dims === -1 && hint.hidden && s > 2) dims = performance.now() + 9000;
    const dark = dims > performance.now();
    tip.hidden = !hint.hidden || !(early || there || waits || dark);
    if (!tip.hidden) tip.textContent = dark ? t('Your phone may let the screen go dark. Switch off battery saver, or open this in Chrome.') : waits ? t('Pull down, and she carries you on') : there ? t('Choose a time, and she takes you there') : looked ? t('Touch what shines') : t('Drag sideways to look around. Touch what shines.');
    const which = place ? PLACES.indexOf(place) * 10 + timeAt(s) : -1;
    if (which !== shown) {
      shown = which;
      times.hidden = !place;
      for (const x of moons) {
        x.box.hidden = x.place !== place;
        x.row.forEach((b, i) => { if (x.place === place && i === timeAt(s)) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      }
    }
    // They are in view where a place begins and where its time changes. In between they leave the picture alone, until it is touched.
    body.classList.toggle('choose', place !== undefined && (trip !== null || s < place.opens + 9 || place.ages.some((x) => s > x.from - 1 && s < x.from + 6)));
    // Before the last words come, the moons of this place go away.
    body.classList.toggle('closing', s > LENGTH - 2.5);
    const over = s > LENGTH - 0.1;
    if (over === end.hidden) { end.hidden = !over; body.classList.toggle('ended', over); stir(); }
  }

  // Whoever comes back is offered the place where they stopped. Nothing goes there by itself, and an address that names a moment comes first.
  const on = find<HTMLButtonElement>('go-on'), mine = at === 0 && !wanted ? kept() : null;
  if (mine) {
    on.textContent = t('Go on from “{place}”').replace('{place}', say(mine.scene.name));
    on.hidden = false;
    on.addEventListener('click', () => { canvas.focus(); go(mine.s); });
  }

  /** Goes to another moment at once, through a short dark. */
  let going = 0;
  function go(s: number): void {
    close();
    clearTimeout(after);
    word.hidden = true;
    trip = null;
    reel.rest();
    clearTimeout(going);
    canvas.classList.add('gone');
    wanted = !all && s > EDGE ? s : 0;
    going = window.setTimeout(() => {
      reel.jump(s);
      reel.spin = 0;
      canvas.classList.remove('gone');
      stir();
      wake();
    }, 300);
  }

  wholeWay({
    pick: (x) => { go(x.at); canvas.focus(); },
    share: () => {
      history.replaceState(null, '', `#${sceneAt(reel.s).id}`);
      return location.href;
    },
  });
  here.addEventListener('click', () => { reel.rest(); void read(sceneAt(reel.s).id); });
  find('again').addEventListener('click', () => { go(0); canvas.focus(); });
  find('pick').addEventListener('click', () => { openWhole(sceneAt(reel.s).id); });
  // Her line: a tap opens the whole way, a finger along it moves the film.
  const whole = find('whole');
  let [along, began] = [false, 0];
  whole.addEventListener('pointerdown', (e) => { along = false; began = e.clientY; reel.rest(); stir(); });
  whole.addEventListener('pointermove', (e) => {
    if (!e.buttons) return;
    const box = whole.getBoundingClientRect(), s = ((e.clientY - box.top - 16) / (box.height - 32)) * LENGTH;
    // A finger that only taps trembles a little: the film must not jump for that.
    if (!along && Math.abs(e.clientY - began) < 8) return;
    if (!along) whole.setPointerCapture(e.pointerId);
    along = true;
    reel.jump(s);
    stir();
    wake();
  });
  whole.addEventListener('click', () => { if (!along) openWhole(sceneAt(reel.s).id); along = false; });
  body.addEventListener('focusin', () => { stir(); });
  whenClosed(() => { stir(); wake(); });
  // Whoever reads is here too.
  for (const sign of ['pointerdown', 'keydown', 'scroll']) document.addEventListener(sign, () => { awake.here(); }, { capture: true, passive: true });

  // The film moves only as the visitor moves it. Whoever has asked their device for less movement is also offered its moments as still pictures.
  const steps = find<HTMLButtonElement>('steps');
  const offer = () => { steps.hidden = !calm.matches && !reel.still; find('calm').hidden = !calm.matches || reel.still; steps.textContent = reel.still ? t('Let the pictures move') : t('Show still pictures instead'); };
  steps.addEventListener('click', () => { reel.still = !reel.still; reel.rest(); offer(); stir(); wake(); });
  calm.addEventListener('change', offer);
  offer();
  document.addEventListener('visibilitychange', () => { if (document.hidden && Math.abs(reel.s - start) > 1) keep(reel.s); reel.rest(); clearTimeout(after); sound.hide(document.hidden); wake(); });
  window.addEventListener('hashchange', () => { const x = scenes.find((y) => `#${y.id}` === location.hash); if (x) go(x.at); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); cancelAnimationFrame(asked); asked = -1; });
  canvas.addEventListener('webglcontextrestored', () => { painter = new Painter(canvas); asked = 0; size(); prepare(); wake(); });
  new ResizeObserver(resize).observe(canvas);
  resize();
  for (const id of ['bell', 'here', 'whole']) find(id).hidden = false;
  if (start > 0) stir();

  setTimeout(() => { if (reel.s === start) { hint.hidden = false; wake(); } }, 1800);
}

let painter: Painter | null = null;
try { painter = new Painter(canvas); } catch (e) { console.warn(e); }
const asked = scenes.find((x) => `#${x.id}` === location.hash)?.at ?? 0;
if (!painter) withoutFilm();
else if (asked <= EDGE) film(painter, asked, false);
else {
  // Whoever is sent straight to a later place waits for it at the first light.
  const first = painter;
  fetchLater().then(() => { film(first, asked, true); }, () => { film(first, asked, false); });
}
