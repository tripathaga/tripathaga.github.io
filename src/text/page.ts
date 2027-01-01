import { WORDS } from './words-bn.ts';

const word = (text: string): string | undefined => WORDS[text];

/** Every piece of text in the page that a reader or a screen reader meets, as keys of the word list. */
export function textsOf(html: string): string[] {
  const found: string[] = [];
  replaceTexts(html, (text) => { found.push(text); return text; });
  return found;
}

function replaceTexts(html: string, change: (text: string) => string): string {
  return html
    // Text between tags, but not inside scripts, comments or a piece already marked with its own language.
    .replace(/(<script[\s\S]*?<\/script>|<!--[\s\S]*?-->|<[a-z]+[^>]* lang="(?:sa|bn)"[^>]*>[^<]*)|>([^<]+)(?=<)/g, (all, skip: string | undefined, text: string | undefined) => {
      const inner = text?.trim() ?? '';
      if (skip || !/[A-Za-z]/.test(inner)) return all;
      return `>${(text ?? '').replace(inner, () => change(inner))}`;
    })
    .replace(/( aria-label| name="description" content| property="og:(?:title|description|site_name)" content)="([^"]+)"/g, (_, name: string, text: string) => `${name}="${change(text)}"`);
}

/** The Bengali page: the English one with its words changed, and the word list loaded before the code. */
export function bengaliPage(html: string, wordsUrl: string, fontUrl: string): string {
  const missing = textsOf(html).filter((text) => word(text) === undefined);
  if (missing.length > 0) throw new Error(`No Bengali for: ${missing.join(' | ')}`);
  return replaceTexts(html, (text) => word(text) ?? text)
    .replace('<html lang="en">', '<html lang="bn">')
    .replace(/((?:property="og:url" content|rel="canonical" href)="https:\/\/[^/"]+\/)/g, '$1bn/')
    .replace(/<a id="language"([^>]*) href="\/bn([^"]*)"[^>]*>[^<]*<\/a>/, '<a id="language"$1 href="$2" lang="en" hreflang="en">English</a>')
    .replace('<a id="onward" href="/', '<a id="onward" href="/bn/')
    .replace(/<([a-z]+)([^>]*) lang="sa"([^>]*)>त्रिपथगा</g, '<$1$2$3>ত্রিপথগা<')
    .replace(/<link rel="preload"[^>]*(?:wordmark-deva|sanskrit-latin|anek-latin)[^>]*>\s*/g, '')
    .replace('<link rel="stylesheet"', `<link rel="preload" as="font" type="font/woff2" crossorigin href="${fontUrl}">\n    <link rel="stylesheet"`)
    .replace(/(<script type="module")/, `<script type="module" crossorigin src="${wordsUrl}"></script>\n    $1`);
}
