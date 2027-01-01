import { scenes } from 'virtual:opening';
import type { Scene } from '../records/types.ts';
import { say, t } from '../text/t.ts';
import { kindMark, make, draw } from '../ui/make.ts';
import { Smooth } from '../ui/smooth.ts';
import { ease } from './brush.ts';
import { Hands } from './hands.ts';
import { Painter } from './painter.ts';
import { close, isReading, read, whenClosed } from './read.ts';
import { Reel } from './reel.ts';
import { LENGTH } from './length.ts';
import { NEEDS, shoot } from './shots.ts';
import { Sound } from './sound.ts';
import { drawn, type Place, placeAt, PLACES, timeAt } from './times.ts';
import { things } from './things.ts';
import { Touch } from './touch.ts';
import { openWhole, wholeWay } from './whole.ts';

const find = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const canvas = find<HTMLCanvasElement>('view');
const { body } = document;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
/** Calm stretches with something to touch and to look at. */
const TIPS = [[14, 21], [29.5, 33], [110, 118], [224, 233]] as const;
const sceneAt = (s: number): Scene => scenes.findLast((x) => s >= x.from) ?? scenes[0]!;

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

/** Without the film the list of her moments is the whole site. */
function withoutFilm(): void {
  body.classList.add('no-film');
  body.classList.remove('title');
  wholeWay({ pick: (s) => void read(s.id) }, [make('p', {}, t('This browser cannot draw the film. Here is everything there is to read.'))]);
  find<HTMLDialogElement>('menu').show();
}

function film(first: Painter): void {
  let painter = first;
  const shared = scenes.find((x) => `#${x.id}` === location.hash);
  const reel = new Reel(shared?.at ?? 0, LENGTH);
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
    grasp: (y) => { if (!placeAt(reel.s) || isReading() || y > canvas.clientHeight * 0.5) return false; slide = null; held = reel.s; return true; },
    draw: (by) => {
      // Two thirds of the screen draw the sky all the way.
      const d = drawn(held, by * 1.5);
      reel.s = d ? d.s : held;
      pulled = d;
      wake();
    },
    drop: () => {
      if (!pulled) { reel.jump(held); return; }
      const { much, from, lands, time } = pulled, to = held;
      if (much > 0.25) { swiped = true; glideTo(lands, () => { if (time > timeAt(to)) reel.carry(); else reel.jump(placeAt(to)!.rests[time]!); }); }
      // Not far enough: it falls back, and the film is where it was.
      else glideTo(from, () => { reel.jump(to); });
      pulled = null;
    },
    step: (way) => {
      const next = way > 0 ? points.find((x) => x > reel.s + 0.5) : points.findLast((x) => x < reel.s - 0.5);
      if (next !== undefined) go(next);
    },
  });

  /** The sky of a place with several times, held by a finger: where the film stood before, and how far it is drawn. */
  let [held, pulled, slide, swiped]: [number, ReturnType<typeof drawn>, { from: number; to: number; t: number; then: () => void } | null, boolean] = [0, null, null, false];
  /** Runs the film quickly to a second close by, as the sky does when it is let go. */
  function glideTo(to: number, then: () => void): void {
    clearTimeout(after);
    reel.rest();
    if (reel.still) { reel.s = to; then(); } else slide = { from: reel.s, to, t: 0, then };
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

  // Sharpness and richness: if the phone cannot keep up, draw a little less rather than less smoothly.
  let [wide, high, most, ratio, rich, slow] = [1, 1, 1, 0, 1, 0];
  // What comes later is painted while the visitor looks at the first light, one piece at a time.
  let preparing = 0;
  const prepare = () => {
    clearTimeout(preparing);
    preparing = window.setTimeout(() => { if (asked === -1 || painter.ready(NEEDS)) prepare(); else body.dataset['ready'] = ''; }, 24);
  };
  const size = () => { painter.resize(wide * ratio, high * ratio, high * most); };
  const resize = () => {
    [wide, high] = [canvas.clientWidth, canvas.clientHeight];
    if (!wide || !high) return;
    most = Math.min(2, devicePixelRatio || 1);
    ratio = Math.min(ratio || most, most);
    size();
    prepare();
    wake();
  };
  const measure = (ms: number) => {
    slow = Math.min(40, Math.max(0, slow + (ms > 34 ? 1 : -0.5)));
    if (slow < 20) return;
    slow = 0;
    if (rich > 0.5) { rich -= 0.25; return; }
    if (ratio <= 0.8) return;
    ratio = Math.max(0.75, ratio * 0.85);
    size();
  };

  let [asked, last, touched, clock, dirty, movedBefore] = [0, 0, performance.now(), 0, true, false];
  function wake(): void {
    touched = performance.now();
    dirty = true;
    if (!asked && !document.hidden) { last = 0; asked = requestAnimationFrame(frame); }
  }

  function frame(now: number): void {
    asked = 0;
    if (document.hidden) return;
    const moving = reel.moving || hands.key !== 0 || touch.alive || answers.size > 0 || slide !== null;
    // At rest only water, stars and dust move, and half as many pictures do for it. After a while they rest too.
    if (!moving && !dirty && last && now - last < 31) { asked = requestAnimationFrame(frame); return; }
    const ms = last ? now - last : 16, seconds = Math.min(0.1, ms / 1000);
    hands.frame = ms;
    // When the film comes to rest, the quiet things are there.
    if (movedBefore && !moving) stir();
    if (moving && movedBefore && last) { measure(ms); smooth?.add(ms, now, { triangles: painter.triangles, ratio }); }
    movedBefore = moving;
    last = now;
    dirty = false;
    if (!reel.still) clock += seconds;
    for (const [id, much] of answers) { const left = much - seconds / 2.4; if (left > 0) answers.set(id, left); else answers.delete(id); }
    if (hands.key) reel.push(hands.key * 4.5 * seconds);
    if (slide) {
      if (reel.moving) slide = null;
      else {
        slide.t = Math.min(1, slide.t + seconds / 0.7);
        reel.s = slide.from + (slide.to - slide.from) * ease(0, 1, slide.t);
        touched = now;
        if (slide.t === 1) { const { then } = slide; slide = null; then(); }
      }
    }
    if (reel.tick(seconds) || hands.key) touched = now;
    shoot(painter, { s: reel.s, time: clock, spin: reel.spin, rich, look: reel.look, answer: (id) => answers.get(id) ?? 0 });
    touch.draw(painter, seconds);
    sound.at(reel.s, reel.speed);
    tell();
    if (reel.moving || answers.size > 0 || touch.alive || slide || now - touched < (reel.still ? 300 : 90_000)) asked = requestAnimationFrame(frame);
  }

  // The words over the picture, and the place on her line.
  const [title, said, told, hint, here, end] = ['title', 'said', 'told', 'hint', 'here', 'end'].map((id) => find(id)) as [HTMLElement, HTMLElement, HTMLElement, HTMLElement, HTMLElement, HTMLElement];
  const light = draw('g', { class: 'me' }, draw('circle', { r: 13, class: 'halo' }), draw('circle', { r: 5 }));
  const wave = (n: number, h: number) => `M10 0 ${Array.from({ length: n }, (_, i) => `Q${i % 2 ? 15 : 5} ${(h * (i + 0.5)) / n} 10 ${(h * (i + 1)) / n}`).join(' ')}`;
  find('whole').append(draw('svg', { viewBox: '0 0 20 400', 'aria-hidden': 'true' }, draw('path', { d: wave(7, 400), class: 'bed' }), draw('path', { d: wave(7, 400) }), light));
  let now: Scene | null = null;
  const note = find('calm'), spoken = scenes.flatMap((x) => [...(x.said ? [{ said: x.said, line: x.line, more: false }] : []), ...(x.lines ?? []).map((y) => ({ ...y, more: true }))]);
  let [spoke, rested]: [typeof spoken[number] | undefined, number] = [undefined, performance.now()];
  const start = reel.s, tip = find('tip');
  let [looked, moon] = [false, -1];
  // A place with several times has a small moon for each, over the picture.
  const times = find('times'), moonName = make('span', {});
  moonName.setAttribute('aria-hidden', 'true');
  const moonsOf = (place: Place) => {
    const timed = scenes.filter((x) => x.moon && x.at >= place.from && x.at <= place.to), last = timed.length - 1;
    const row = timed.map((x, i) => {
      // From a thin crescent to the full Moon.
      const w = 6.5 - (16.5 * i) / last, b = make('button', { on: () => {
        const way = i - timeAt(reel.s), d = drawn(reel.s, way);
        if (way === 0) return;
        swiped = true;
        if (!d || Math.abs(way) > 1) { go(x.at); return; }
        reel.jump(d.from);
        glideTo(d.lands, () => { if (way > 0) reel.carry(); else reel.jump(place.rests[i]!); });
      } }, draw('svg', { viewBox: '-14 -14 28 28', 'aria-hidden': 'true' }, draw('circle', { r: 10 }), draw('path', { d: `M0 -10A10 10 0 0 1 0 10A${Math.abs(w) || 0.01} 10 0 0 ${w > 0 ? 0 : 1} 0 -10Z`, class: 'lit' })));
      b.setAttribute('aria-label', say(x.moon!));
      return b;
    });
    const box = make('div', {}, ...row);
    times.append(box);
    return { place, timed, row, box };
  };
  const moons = PLACES.map(moonsOf);
  times.append(moonName);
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
    const line = spoken.find((x) => s > x.said[0] && s < x.said[1]);
    said.hidden = !line;
    if (line) {
      const [a, b] = line.said;
      if (line !== spoke) { said.textContent = say(line.line); if (line.more) told.textContent = say(line.line); }
      said.style.opacity = String(ease(a, a + 0.9, s) * (1 - ease(b - 0.9, b, s)));
    }
    spoke = line;
    light.setAttribute('transform', `translate(10 ${((s / LENGTH) * 400).toFixed(1)})`);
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
    const early = !reel.still && !(looked && touchedOne) && TIPS.some(([a, b]) => s > a && s < b), there = place !== undefined && s > place.from + 2 && s < place.from + 10 && !swiped;
    if (reel.moving || answers.size > 0 || slide || isReading()) rested = performance.now();
    const waits = !reel.still && s > 2 && s < LENGTH - 1 && performance.now() - rested > 5000;
    tip.hidden = !hint.hidden || !(early || there || waits);
    if (!tip.hidden) tip.textContent = waits ? t('Pull down, and she carries you on') : there ? t('Draw the sky aside, and the time changes') : looked ? t('Touch what shines') : t('Drag sideways to look around. Touch what shines.');
    const which = place ? PLACES.indexOf(place) * 10 + timeAt(s) : -1;
    if (which !== moon) {
      moon = which;
      times.hidden = !place;
      for (const x of moons) {
        x.box.hidden = x.place !== place;
        if (x.box.hidden) continue;
        x.row.forEach((b, i) => { if (i === timeAt(s)) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
        moonName.textContent = say(x.timed[timeAt(s)]!.moon!);
      }
    }
    const over = s > LENGTH - 0.1;
    if (over === end.hidden) { end.hidden = !over; body.classList.toggle('ended', over); stir(); }
  }

  /** Goes to another moment at once, through a short dark. */
  let going = 0;
  function go(s: number): void {
    close();
    clearTimeout(after);
    word.hidden = true;
    slide = null;
    reel.rest();
    clearTimeout(going);
    canvas.classList.add('gone');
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
  // Her line: a tap opens the whole way, a finger along it moves the film.
  const whole = find('whole');
  let along = false;
  whole.addEventListener('pointerdown', () => { along = false; reel.rest(); stir(); });
  whole.addEventListener('pointermove', (e) => {
    if (!e.buttons) return;
    const box = whole.getBoundingClientRect(), s = ((e.clientY - box.top - 16) / (box.height - 32)) * LENGTH;
    if (!along && Math.abs(s - reel.s) < 2.5) return;
    if (!along) whole.setPointerCapture(e.pointerId);
    along = true;
    reel.jump(s);
    stir();
    wake();
  });
  whole.addEventListener('click', () => { if (!along) openWhole(sceneAt(reel.s).id); along = false; });
  body.addEventListener('focusin', () => { stir(); });
  whenClosed(() => { stir(); wake(); });

  // The film moves only as the visitor moves it. Whoever has asked their device for less movement is also offered its moments as still pictures.
  const steps = find<HTMLButtonElement>('steps');
  const offer = () => { steps.hidden = !calm.matches && !reel.still; find('calm').hidden = !calm.matches || reel.still; steps.textContent = reel.still ? t('Let the pictures move') : t('Show still pictures instead'); };
  steps.addEventListener('click', () => { reel.still = !reel.still; reel.rest(); offer(); stir(); wake(); });
  calm.addEventListener('change', offer);
  offer();
  document.addEventListener('visibilitychange', () => { reel.rest(); clearTimeout(after); sound.hide(document.hidden); wake(); });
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
if (painter) film(painter); else withoutFilm();
