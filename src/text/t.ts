import type { Both } from '../records/types.ts';

declare global { interface Window { tripathagaWords?: Readonly<Record<string, string>> } }

export const language: keyof Both = typeof document !== 'undefined' && document.documentElement.lang === 'bn' ? 'bn' : 'en';

/** Every text the visitor sees goes through here. The English is the key. A test fails if its Bengali is missing. */
export function t(text: string): string {
  return (language === 'bn' && window.tripathagaWords?.[text]) || text;
}

/** The text of a record in the visitor's language. */
export const say = (both: Both): string => both[language];

/** A number as it is written in the visitor's language. */
export const figures = (value: number, digits = 0): string =>
  new Intl.NumberFormat(language === 'bn' ? 'bn-IN' : 'en-IN', { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value);
