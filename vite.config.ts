import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import type { SceneRecord, TheRecord } from './src/records/types.ts';
import { bengaliPage } from './src/text/page.ts';

const read = <T extends { id: string }>(folder: string) => readdirSync(folder).filter((f) => f.endsWith('.json') && f !== 'media.json').map((f) => ({ f: `/${folder}/${f}`, r: JSON.parse(readFileSync(`${folder}/${f}`, 'utf8')) as T }));
const parts = (all: { f: string; r: { id: string } }[]) => `export const open = { ${all.map(({ f, r }) => `${JSON.stringify(r.id)}: () => import('${f}')`).join(', ')} };
export { default as media } from '/records/media.json';`;

/** The records, in the order of the river or of the film. A page starts with their names and lines; the rest comes when opened. */
function records(): Plugin {
  return {
    name: 'records',
    resolveId: (asked) => (asked === 'virtual:records' || asked === 'virtual:opening' ? `\0${asked}` : undefined),
    load(asked) {
      if (asked === '\0virtual:opening') {
        const all = read<SceneRecord>('records/opening').sort((a, b) => a.r.at - b.r.at);
        const scenes = all.map(({ r: { id, kind, at, from, said, things, name, line } }) => ({ id, kind, at, from, ...(said ? { said } : {}), ...(things ? { things } : {}), name, line }));
        return `export const scenes = ${JSON.stringify(scenes)};\n${parts(all)}`;
      }
      if (asked !== '\0virtual:records') return undefined;
      const all = read<TheRecord>('records').sort((a, b) => a.r.km - b.r.km);
      const cards = all.map(({ r: { id: name, kind, km, name: title, line, scene } }) => ({ id: name, kind, km, name: title, line, ...(scene ? { scene } : {}) }));
      return `export const cards = ${JSON.stringify(cards)};\n${parts(all)}`;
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
    rolldownOptions: { input: { index: 'index.html', river: 'river/index.html', bn: 'src/text/bn.ts' } },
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
        for (const name of ['index.html', 'river/index.html']) {
          const page = bundle[name];
          if (page?.type !== 'asset' || !words || !font) throw new Error('Nothing to make the Bengali page from.');
          this.emitFile({ type: 'asset', fileName: `bn/${name}`, source: bengaliPage(String(page.source), `/${words.fileName}`, `/${font}`) });
        }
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
