import { t } from '../text/t.ts';
import { kindMark, make, outside } from './make.ts';

/** What both the film and the measured river tell about the site. */
export const p = (text: string) => make('p', {}, t(text));
export const h = (text: string) => make('h3', {}, t(text));

export const kinds = (): Node[] => [
  h('How to tell what supports a thing'),
  make('ul', { class: 'kinds' }, ...(['shastra', 'tradition', 'history', 'computed'] as const).map((k) => make('li', {}, kindMark(k)))),
];

export const privacy = (): Node[] => [
  h('Your privacy'),
  p('Nothing you do here is stored or sent. There are no cookies, no counters and no requests to other sites. A link to a source opens only when you tap it. GitHub, which hosts the site, can see the internet address of every visitor.'),
];

export function licences(): HTMLElement {
  const link = make('a', {}, t('The licences in full'));
  link.href = '/licences.txt';
  return make('p', {}, link, ' · ', outside('How this site is made', 'https://github.com/tripathaga/tripathaga.github.io'));
}

/** The place goes into the address only when the visitor asks for it. */
export async function send(address: string, said: HTMLElement): Promise<void> {
  try {
    if ('share' in navigator) { await navigator.share({ title: t('Tripathaga: a journey down Ganga'), url: address }); return; }
    await (navigator as Navigator).clipboard.writeText(address);
    said.textContent = t('The address is copied. It opens at this place.');
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') return;
    said.textContent = `${t('This is the address of this place:')} ${address}`;
  }
}
