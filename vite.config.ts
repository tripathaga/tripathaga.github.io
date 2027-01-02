import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import type { Both, SceneRecord } from './src/records/types.ts';
import { bengaliPage } from './src/text/page.ts';

const read = <T extends { id: string }>(folder: string) => readdirSync(folder).filter((f) => f.endsWith('.json') && f !== 'media.json').map((f) => ({ f: `/${folder}/${f}`, r: JSON.parse(readFileSync(`${folder}/${f}`, 'utf8')) as T }));
const parts = (all: { f: string; r: { id: string } }[]) => `export const open = { ${all.map(({ f, r }) => `${JSON.stringify(r.id)}: () => import('${f}')`).join(', ')} };
export { default as media } from '/records/media.json';`;

/** From here on the film comes as a file of its own (`EDGE` in src/film/shots.ts), and its further words with it. */
const LATER = 239;
/** The further words of those stretches come in parts, each when the visitor is near it, and only in their own language. So many moments make one part. */
const PART = 12;
/** The records, in the order of the film. A page starts with their names and lines; the rest comes when opened. */
function records(): Plugin {
  return {
    name: 'records',
    resolveId: (asked) => (asked === 'virtual:opening' ? `\0${asked}` : /^\/words-(en|bn)-\d+\.js$/.test(asked) ? asked : undefined),
    load(asked) {
      const [, language, which] = /^\/words-(en|bn)-(\d+)\.js$/.exec(asked) ?? [];
      if (asked !== '\0virtual:opening' && !language) return undefined;
      const all = read<SceneRecord>('records/opening').sort((a, b) => a.r.at - b.r.at), later = all.filter(({ r }) => r.from >= LATER).map(({ r }) => r);
      const part = (n: number) => later.slice(n * PART, (n + 1) * PART);
      if (language) {
        const one = (both: Both) => ({ [language]: both[language as keyof Both] });
        return `export const words = ${JSON.stringify(Object.fromEntries(part(Number(which)).map(({ id, lines, things }) => [id, { lines: lines?.map((x) => ({ ...x, line: one(x.line) })), things: things?.map((x) => ({ ...x, name: one(x.name), says: one(x.says) })) }])))};`;
      }
      const words = Array.from({ length: Math.ceil(later.length / PART) }, (_, n) => `{ from: ${part(n)[0]!.from}, to: ${part(n + 1)[0]?.from ?? 1e9}, en: () => import('/words-en-${n}.js'), bn: () => import('/words-bn-${n}.js') }`);
      const scenes = all.map(({ r: { id, kind, at, from, said, lines, things, age, name, line } }) => ({ id, kind, at, from, ...(said ? { said } : {}), ...(lines && from < LATER ? { lines } : {}), ...(things && from < LATER ? { things } : {}), ...(age ? { age } : {}), name, line }));
      return `export const scenes = ${JSON.stringify(scenes)};\nexport const words = [${words.join(', ')}];\n${parts(all)}`;
    },
  };
}

export default defineConfig({
  base: '/',
  build: {
    target: ['chrome87', 'safari14', 'ios14', 'firefox91', 'edge88'],
    modulePreload: false,
    // The Content-Security-Policy allows only files from this site, not data: addresses.
    assetsInlineLimit: 0,
    // The Bengali words are a file of their own, for the Bengali page only.
    rolldownOptions: { input: { index: 'index.html', bn: 'src/text/bn.ts' } },
  },
  plugins: [
    records(),
    {
      name: 'fetch-fonts-early',
      transformIndexHtml: {
        order: 'post',
        handler: (_, { bundle }) =>
          Object.keys(bundle ?? {})
            .filter((file) => /(wordmark-deva|anek-latin-latin-400-normal|tiro-devanagari-sanskrit-latin-400-normal)-.*\.woff2$/.test(file))
            .map((file) => ({ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: true, href: `/${file}` }, injectTo: 'head' as const })),
      },
    },
    {
      name: 'bengali-page',
      enforce: 'post',
      // The first screen stands in the page itself, so each language has a page of its own.
      generateBundle(_, bundle) {
        const words = Object.values(bundle).find((file) => file.type === 'chunk' && file.isEntry && file.name === 'bn');
        const font = Object.keys(bundle).find((file) => /wordmark-beng-/.test(file));
        const page = bundle['index.html'];
        if (page?.type !== 'asset' || !words || !font) throw new Error('Nothing to make the Bengali page from.');
        this.emitFile({ type: 'asset', fileName: 'bn/index.html', source: bengaliPage(String(page.source), `/${words.fileName}`, `/${font}`) });
      },
    },
    {
      name: 'no-csp-in-dev',
      apply: 'serve',
      // The dev server needs inline styles and a socket. `vite preview` serves the real build.
      transformIndexHtml: (html) => html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, ''),
    },
  ],
});
