import { scenes } from 'virtual:opening';
import type { Scene } from '../records/types.ts';
import { say, t } from '../text/t.ts';
import { h, kinds, licences, p, privacy, send } from '../ui/about.ts';
import { closeButton, draw, make } from '../ui/make.ts';

const menu = document.querySelector<HTMLDialogElement>('#menu')!;
const STEP = 76;

interface Wishes { pick: (scene: Scene) => void; share?: () => string }

/** The whole way as one line with her moments on it, and below it what a visitor should know. Without WebGL it is the site itself. */
export function wholeWay(wishes: Wishes, top: Node[] = []): void {
  const title = make('h2', {}, t(wishes.share ? 'The whole way so far' : 'Tripathaga'));
  title.id = 'menu-title';
  const x = (i: number) => 50 + 9 * Math.sin(i * 1.05 + 0.4);
  const list = make('ol', { class: 'moments' });
  const all = scenes.length;
  let d = `M50 0`, before: [number, number] = [50, 0];
  for (let i = 0; i < all; i++) {
    const here: [number, number] = [x(i), (i + 0.5) * STEP];
    d += ` C${before[0]} ${before[1] + 30} ${here[0]} ${here[1] - 30} ${here[0]} ${here[1]}`;
    before = here;
  }
  d += ` C${before[0]} ${before[1] + 30} 50 ${all * STEP - 10} 50 ${all * STEP}`;
  const line = draw('svg', { viewBox: `0 0 100 ${all * STEP}`, preserveAspectRatio: 'none', 'aria-hidden': 'true' },
    ...['wash', 'gold', 'water'].map((c) => draw('path', { d, class: c, 'vector-effect': 'non-scaling-stroke' })));
  const place = (i: number, made: HTMLElement, id = '') => {
    const item = make('li', { class: i % 2 ? 'right' : 'left' }, made);
    item.style.setProperty('--x', `${x(i)}%`);
    if (id) item.dataset['id'] = id;
    return item;
  };
  scenes.forEach((s, i) => { list.append(place(i, make('button', { on: () => { if (wishes.share) menu.close(); wishes.pick(s); } }, say(s.name)), s.id)); });

  const share: Node[] = [];
  if (wishes.share) {
    const said = make('p', {});
    said.setAttribute('role', 'status');
    share.push(make('button', { class: 'do', on: () => { void send(wishes.share!(), said); } }, t('Send this moment to someone')), said);
  }
  menu.replaceChildren(make('div', {},
    make('div', { class: 'head' }, title, ...(wishes.share ? [closeButton(() => { menu.close(); })] : [])),
    ...top, make('div', { class: 'line' }, line, list), ...share,
    h('What this is'),
    p('This is how Ganga came down to us and where she goes, drawn as one film. You move it: pull down and she takes you along, touch and she stops, pull up and it goes back. Where one place is shown at several times, choose a time: she takes you there, its story plays, and you come back to today.'),
    p('So far it goes from heaven down the plain, past Prayag, Kashi and Patna, to the villages she eats, the Padma and the hilsa, Chaitanya’s Nabadwip, Behula’s Tribeni, Ramprasad’s Halisahar, Ramakrishna’s Dakshineswar and the Durga Puja of Kolkata. The rest of the way to the sea, with all its people and times, is still being made.'),
    ...kinds(),
    h('What is drawn, and what is told'),
    p('Every picture here is drawn by us, and your phone paints it as you watch. What the texts say, and what is only our picture, stands with each moment: touch the screen, then the name below.'),
    ...privacy(),
    h('Whose work this stands on'),
    p('The verses and the old reports are read from scanned pages in the Internet Archive. Each has a link to its page.'),
    p('We made all the sounds and the music too. Nothing in them is a recording.'),
    licences()));
}

/** Opens it where the visitor is: their own place is lit, says so, and stands in the middle. */
export function openWhole(at: string): void {
  if (menu.open) return;
  let mine: HTMLElement | undefined;
  for (const item of menu.querySelectorAll<HTMLElement>('.moments li')) {
    const me = item.dataset['id'] === at, name = item.querySelector('button')!;
    item.classList.toggle('me', me);
    name.querySelector('small')?.remove();
    if (!me) { name.removeAttribute('aria-current'); continue; }
    name.setAttribute('aria-current', 'true');
    name.append(make('small', {}, t('You are here')));
    mine = item;
  }
  menu.showModal();
  mine?.scrollIntoView({ block: 'center' });
}
