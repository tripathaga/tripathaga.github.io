import { media, open } from 'virtual:records';
import type { Kind, TheRecord } from '../records/types.ts';
import { figures, say, t } from '../text/t.ts';
import { closeButton, kindMark, make, outside } from './make.ts';

const card = document.querySelector<HTMLElement>('#card')!;
let back: HTMLElement | null = null;
let asked = '';

export const isOpen = () => !card.hidden;

export function close(): void {
  asked = '';
  if (card.hidden) return;
  card.hidden = true;
  card.replaceChildren();
  document.body.classList.remove('reading');
  // The visitor is where they were: the river has not moved, and the keyboard goes back to where it was.
  back?.focus({ preventScroll: true });
}

/** The second depth: the story, as told to a friend. */
export async function read(id: string): Promise<void> {
  const load = open[id];
  if (!load) return;
  asked = id;
  if (card.hidden) back = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  let record: TheRecord;
  try {
    record = (await load()).default;
  } catch {
    if (asked === id) show(t('This could not be fetched'), [make('p', {}, t('Check the connection, close this and tap again.'))]);
    return;
  }
  if (asked === id) story(record);
}

function show(title: string, body: Node[]): void {
  const heading = make('h2', {}, title);
  heading.id = 'card-title';
  heading.tabIndex = -1;
  card.replaceChildren(make('div', { class: 'head' }, heading, closeButton(close)), ...body);
  card.hidden = false;
  card.scrollTop = 0;
  document.body.classList.add('reading');
  heading.focus({ preventScroll: true });
}

const kinds = (record: TheRecord): Kind[] => [...new Set(record.claims.map((c) => c.kind))];

function story(record: TheRecord): void {
  const marks = make('ul', { class: 'kinds' }, ...kinds(record).map((k) => make('li', {}, kindMark(k))));
  const photos = record.media.filter((m) => media[m]?.type === 'photo').map((m) => photo(m));
  show(say(record.name), [
    marks,
    ...paragraphs(record.story).map((p) => make('p', {}, p)),
    ...photos,
    make('button', { class: 'do', on: () => { sources(record); } }, t('Where this is told')),
  ]);
}

const paragraphs = (story: TheRecord['story']) => (document.documentElement.lang === 'bn' ? story.bn : story.en);

/** The third depth: the verse or the document, and what is not known. */
function sources(record: TheRecord): void {
  show(say(record.name), [
    ...record.claims.map((c) => make('section', { class: 'claim' },
      kindMark(c.kind),
      ...(c.verse ? [make('p', { class: 'verse', lang: 'sa' }, c.verse.replace(/॥ (\S+) ॥/g, '॥\u00a0$1\u00a0॥'))] : []),
      make('p', {}, say(c.says)),
      make('p', { class: 'from' }, outside(c.source.ref, c.source.url)))),
    make('h3', {}, t('What is not known')), make('p', {}, say(record.unknown)),
    make('h3', {}, t('What is ours')), make('p', {}, say(record.ours)),
    make('button', { class: 'do plain', on: () => { story(record); } }, t('Back to the story')),
  ]);
}

/** A photo comes only when asked for, always with its place, date and maker. */
function photo(id: string): HTMLElement {
  const m = media[id]!;
  const place = make('div');
  place.append(make('button', { class: 'do plain', on: () => {
    const image = make('img');
    image.width = m.width ?? 0;
    image.height = m.height ?? 0;
    image.alt = m.alt ? say(m.alt) : '';
    image.src = m.file;
    image.addEventListener('error', () => { place.replaceChildren(make('p', {}, t('This could not be fetched'))); });
    place.replaceChildren(make('figure', {}, image, make('figcaption', {}, say(m.label), make('small', {}, say(m.note), ' ', outside(m.credit, m.url)))));
    place.scrollIntoView({ block: 'nearest' });
  } }, `${t('See the photograph')} (${figures(177)} KB)`));
  return place;
}
