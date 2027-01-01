import { media, scenes } from 'virtual:opening';
import type { Scene } from '../records/types.ts';
import { language, say, t } from '../text/t.ts';
import { h, kinds, licences, p, privacy, send } from '../ui/about.ts';
import { closeButton, draw, make, outside } from '../ui/make.ts';

const menu = document.querySelector<HTMLDialogElement>('#menu')!;
/** Where the measured land begins. */
export const RIVER = language === 'bn' ? '/bn/river/' : '/river/';
const STEP = 76;

interface Wishes { pick: (scene: Scene) => void; share?: () => string }

/** The whole way as one line with her moments on it, and below it what a visitor should know. Without WebGL it is the site itself. */
export function wholeWay(wishes: Wishes, top: Node[] = []): void {
  const title = make('h2', {}, t(wishes.share ? 'The whole way so far' : 'Tripathaga'));
  title.id = 'menu-title';
  const x = (i: number) => 50 + 9 * Math.sin(i * 1.05 + 0.4);
  const list = make('ol', { class: 'moments' });
  const all = scenes.length + 1;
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
  const on = make('a', {}, t('On over the real land'));
  on.href = RIVER;
  list.append(place(all - 1, on));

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
    p('This is how Ganga came down to us, as the Bhagavatam and the Ramayana tell it, drawn as one film. You move it: pull down and she takes you along, touch and she stops, pull up and it goes back.'),
    p('It is the opening. From Gomukh to Haridwar you can already go on with her over the real land. The rest of the way, with all its people and times, is still being made.'),
    ...kinds(),
    h('What is drawn, and what is told'),
    p('Every picture here is drawn by us, and your phone paints it as you watch. What the texts say, and what is only our picture, stands with each moment: touch the screen, then the name below.'),
    ...privacy(),
    h('Whose work this stands on'),
    p('The verses are read from old printed pages in the Internet Archive. Each has a link to its page.'),
    p('We made the sounds, except one: the river you hear in the valley is real.'),
    make('p', {}, `${say(media['rishikesh-bank']!.label)}. `, outside(media['rishikesh-bank']!.credit, media['rishikesh-bank']!.url)),
    licences()));
}

/** Opens it, with the visitor's own place lit. */
export function openWhole(at: string): void {
  if (menu.open) return;
  for (const item of menu.querySelectorAll<HTMLElement>('.moments li')) item.classList.toggle('me', item.dataset['id'] === at);
  menu.showModal();
  menu.scrollTop = 0;
}
