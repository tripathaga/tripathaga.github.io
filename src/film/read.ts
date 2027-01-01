import { open } from 'virtual:opening';
import type { Kind, SceneRecord } from '../records/types.ts';
import { language, say, t } from '../text/t.ts';
import { kindMark, make, outside } from '../ui/make.ts';

const paper = document.querySelector<HTMLElement>('#paper')!;
let back: HTMLElement | null = null;
let asked = '';
let closed = (): void => undefined;

export const isReading = () => !paper.hidden;
export const whenClosed = (then: () => void) => { closed = then; };

export function close(): void {
  asked = '';
  if (paper.hidden) return;
  paper.hidden = true;
  paper.replaceChildren();
  document.body.classList.remove('reading');
  // The film has not moved, and the keyboard goes back to where it was.
  (back?.isConnected ? back : document.querySelector<HTMLElement>('#view'))?.focus({ preventScroll: true });
  closed();
}

/** The second depth: a slip of paper with a few lines, as told to a friend. */
export async function read(id: string): Promise<void> {
  const load = open[id];
  if (!load) return;
  asked = id;
  if (paper.hidden) back = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  try {
    const { default: record } = await load();
    if (asked === id) story(record);
  } catch {
    if (asked === id) show('slip', [heading(t('This could not be fetched')), make('p', {}, t('Check the connection, close this and tap again.')), make('p', { class: 'ways' }, backToHer())]);
  }
}

const backToHer = () => make('button', { class: 'back', on: close }, t('Back to her'));
function heading(text: string): HTMLElement {
  const made = make('h2', {}, text);
  made.id = 'paper-title';
  made.tabIndex = -1;
  return made;
}

function show(look: 'slip' | 'verse', body: Node[]): void {
  paper.className = look;
  paper.replaceChildren(make('div', {}, ...body));
  paper.hidden = false;
  paper.scrollTop = 0;
  document.body.classList.add('reading');
  document.querySelector<HTMLElement>('#paper-title')?.focus({ preventScroll: true });
}

const kinds = (record: SceneRecord): Kind[] => [...new Set(record.claims.map((c) => c.kind))];

function story(record: SceneRecord): void {
  const verse = record.claims.some((c) => c.verse);
  show('slip', [
    make('ul', { class: 'kinds' }, ...kinds(record).map((k) => make('li', {}, kindMark(k)))),
    heading(say(record.name)),
    ...record.story[language].map((p) => make('p', {}, p)),
    make('p', { class: 'ways' }, make('button', { class: 'do', on: () => { sources(record); } }, t(verse ? 'Read the verse' : 'Where this is told')), backToHer()),
  ]);
}

/** The third depth: the verse, its exact place, and plainly what is not known and what is ours. */
function sources(record: SceneRecord): void {
  show('verse', [
    heading(say(record.name)),
    ...record.claims.map((c) => make('section', {},
      kindMark(c.kind),
      ...(c.verse ? [make('p', { class: 'sanskrit', lang: 'sa' }, c.verse.replace(/॥ (\S+) ॥/g, '॥\u00a0$1\u00a0॥'))] : []),
      make('p', {}, say(c.says)),
      make('p', { class: 'from' }, outside(c.source.ref, c.source.url)))),
    make('h3', {}, t('What is not known')), make('p', {}, say(record.unknown)),
    make('h3', {}, t('What is ours')), make('p', {}, say(record.ours)),
    make('p', { class: 'ways' }, backToHer()),
  ]);
}
