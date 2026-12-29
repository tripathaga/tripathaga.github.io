import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import type { TheRecord } from './src/records/types.ts';
import { bengaliPage } from './src/text/page.ts';

/** The records, in the order of the river. The journey starts with their names and lines; the rest comes when opened. */
function records(): Plugin {
  const id = 'virtual:records';
  return {
    name: 'records',
    resolveId: (asked) => (asked === id ? `\0${id}` : undefined),
    load(asked) {
      if (asked !== `\0${id}`) return undefined;
      const all = readdirSync('records').filter((f) => f !== 'media.json').map((f) => ({ f, r: JSON.parse(readFileSync(`records/${f}`, 'utf8')) as TheRecord }));
      all.sort((a, b) => a.r.km - b.r.km);
      const cards = all.map(({ r: { id: name, kind, km, name: title, line, scene } }) => ({ id: name, kind, km, name: title, line, ...(scene ? { scene } : {}) }));
      return `export const cards = ${JSON.stringify(cards)};
export const open = { ${all.map(({ f, r }) => `${JSON.stringify(r.id)}: () => import('/records/${f}')`).join(', ')} };
export { default as media } from '/records/media.json';`;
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
        const page = bundle['index.html'];
        const words = Object.values(bundle).find((file) => file.type === 'chunk' && file.isEntry && file.name === 'bn');
        const font = Object.keys(bundle).find((file) => /wordmark-beng-/.test(file));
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
