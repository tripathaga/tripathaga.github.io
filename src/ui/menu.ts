import { cards, media } from 'virtual:records';
import type { Card } from '../records/types.ts';
import { say, t } from '../text/t.ts';
import { closeButton, kindMark, make, outside } from './make.ts';

const menu = document.querySelector<HTMLDialogElement>('#menu')!;
const button = document.querySelector<HTMLButtonElement>('#menu-button')!;

interface Wishes { pick: (card: Card) => void; share?: () => string }

const p = (text: string) => make('p', {}, t(text));
const h = (text: string) => make('h3', {}, t(text));

/** The plain list of everything, and what the visitor should know about the site. With no land it is the page itself. */
export function menuPage(wishes: Wishes, top: Node[] = []): void {
  const title = make('h2', {}, t(wishes.share ? 'Along the river' : 'Tripathaga'));
  title.id = 'menu-title';
  const list = make('ul', { class: 'list' }, ...cards.map((c) =>
    make('li', {}, make('button', { on: () => { if (wishes.share) menu.close(); wishes.pick(c); } }, make('b', {}, say(c.name)), make('span', {}, say(c.line))))));
  const share: Node[] = [];
  if (wishes.share) {
    const said = make('p', {});
    said.setAttribute('role', 'status');
    share.push(make('button', { class: 'do', on: () => { void send(wishes.share!(), said); } }, t('Share this place on the river')), said);
  }
  const credits = h('Whose work this stands on');
  credits.id = 'credits';
  credits.tabIndex = -1;
  const licences = make('a', {}, t('The licences in full'));
  licences.href = '/licences.txt';
  menu.replaceChildren(make('div', {},
    make('div', { class: 'head' }, title, ...(wishes.share ? [closeButton(() => { menu.close(); })] : [])),
    ...top, list, ...share,
    h('What this is'),
    p('Tripathaga is Ganga’s own name, “she who goes by three paths”: above, on earth and below. This is the first stretch of a journey down her, from the ice at Gomukh to the plain at Haridwar.'),
    h('How to tell what supports a thing'),
    make('ul', { class: 'kinds' }, ...(['shastra', 'tradition', 'history', 'computed'] as const).map((k) => make('li', {}, kindMark(k)))),
    p('A painted border means the world of the texts. Without it you see the land as it was measured.'),
    h('What is true to measure, and what is not'),
    p('The mountains stand at their real height and shape, measured from space between 2010 and 2015. Where the lake of Tehri lies, it is drawn full. The river is drawn wider than she is, or you could not see her from here. The colours, the light and the hour of each stretch are ours.'),
    h('Your privacy'),
    p('Nothing you do here is stored or sent. There are no cookies, no counters and no requests to other sites. A link to a source opens only when you tap it. GitHub, which hosts the site, can see the internet address of every visitor.'),
    credits,
    make('p', {}, t('The shape of the land: Copernicus DEM GLO-30, produced using Copernicus WorldDEM-30 © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA; all rights reserved.'), ' ', outside('About this data', 'https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM')),
    make('p', {}, t('The line of the river, the canals and the ice: © OpenStreetMap contributors, under the Open Database License.'), ' ', outside('About this data', 'https://www.openstreetmap.org/copyright')),
    ...Object.values(media).map((m) => make('p', {}, `${say(m.label)}. `, outside(m.credit, m.url))),
    p('The drawings are ours.'),
    make('p', {}, licences, ' · ', outside('How this site is made', 'https://github.com/tripathaga/tripathaga.github.io'))));
}

/** The place goes into the address only here, when the visitor asks for it. */
async function send(address: string, said: HTMLElement): Promise<void> {
  try {
    if ('share' in navigator) { await navigator.share({ title: t('Tripathaga: a journey down Ganga'), url: address }); return; }
    await (navigator as Navigator).clipboard.writeText(address);
    said.textContent = t('The address is copied. It opens at this place.');
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') return;
    said.textContent = `${t('This is the address of this place:')} ${address}`;
  }
}

export function openMenu(at?: string): void {
  if (menu.open) return;
  menu.showModal();
  menu.scrollTop = 0;
  if (at) document.getElementById(at)?.focus();
}
button.addEventListener('click', () => { openMenu(); });
