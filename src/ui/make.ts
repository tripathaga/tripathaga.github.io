import { say, t } from '../text/t.ts';
import type { Both, Kind } from '../records/types.ts';

type Child = Node | string;

/** Makes one piece of the page. Text goes in as text, never as markup. */
export function make<K extends keyof HTMLElementTagNameMap>(tag: K, options: { class?: string; on?: () => void; lang?: string } = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const made = document.createElement(tag);
  if (options.class) made.className = options.class;
  if (options.lang) made.lang = options.lang;
  if (options.on) made.addEventListener('click', options.on);
  if (made instanceof HTMLButtonElement) made.type = 'button';
  made.append(...children);
  return made;
}

const SVG = 'http://www.w3.org/2000/svg';
export function draw(tag: string, attributes: Readonly<Record<string, string | number>>, ...children: Node[]): SVGElement {
  const made = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attributes)) made.setAttribute(name, String(value));
  made.append(...children);
  return made;
}

/** The four kinds: each has a word and a shape, never only a colour. */
const SHAPES: Readonly<Record<Kind, { word: string; path: string }>> = {
  // An open book.
  shastra: { word: 'The text says', path: 'M12 6.500C9.500 4.800 6 4.600 3 5.400v13c3-.8 6.500-.6 9 1.100 2.500-1.700 6-1.900 9-1.100v-13c-3-.8-6.500-.6-9 1.100zM12 6.500v13' },
  // A lamp.
  tradition: { word: 'Handed down', path: 'M3 13h18c-.6 4-4 6.500-9 6.500S3.600 17 3 13zM12 13c-2.600-2-2.600-4.500 0-8.500 2.600 4 2.600 6.500 0 8.500z' },
  // A seal with its ribbon.
  history: { word: 'By documents', path: 'M12 3.500a5.800 5.800 0 1 0 0 11.600 5.800 5.800 0 0 0 0-11.600zM8.500 14l-1.800 7 5.300-2.600 5.300 2.600-1.800-7M10 9.300l1.500 1.500 2.700-3' },
  // A circle with a mark on its rim.
  computed: { word: 'Worked out by us', path: 'M12 5a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15zM12 2.500v5M12 12.500l4-3' },
};

export function kindMark(kind: Kind): HTMLElement {
  const { word, path } = SHAPES[kind];
  return make('span', { class: 'kind' }, draw('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, draw('path', { d: path })), t(word));
}

export const closeButton = (on: () => void): HTMLButtonElement => {
  const button = make('button', { class: 'round', on }, draw('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, draw('path', { d: 'M6 6l12 12M18 6L6 18' })));
  button.setAttribute('aria-label', t('Close'));
  return button;
};

/** A link to another site. It opens only on a tap, in a tab of its own, and does not say where the visitor came from. */
export function outside(text: string | Both, url: string): HTMLAnchorElement {
  const link = make('a', {}, typeof text === 'string' ? t(text) : say(text));
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}
