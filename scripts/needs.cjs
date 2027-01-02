// node scripts/needs.cjs: writes src/film/needs.ts, which says when each drawing is seen. Run it after a scene was changed, with probe.html in the root of the repo and vite on 5199.
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const length = Number(/LENGTH = (\d+)/.exec(fs.readFileSync('src/film/length.ts', 'utf8'))[1]);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const seen = {}, parts = 8, pieces = Array.from({ length: parts }, (_, i) => [(i * length) / parts, ((i + 1) * length) / parts]);
  const work = [[90, 200], [420, 200]].flatMap((v) => pieces.map((x) => [v, x]));
  await Promise.all([0, 1, 2, 3].map(async () => {
    while (work.length) {
      const [[width, height], [from, to]] = work.shift(), p = await b.newPage({ viewport: { width, height } });
      p.on('pageerror', (e) => console.log(e.message));
      await p.goto('http://localhost:5199/probe.html');
      await p.waitForFunction('window.ok');
      const found = await p.evaluate(([from, to]) => {
        const o = {}, plate = painter.plate;
        let s = 0;
        painter.plate = function (name, at, how) { if ((how?.alpha ?? 1) > 0.003) { const l = (o[name] ??= []); if (l.at(-1) !== s) l.push(s); } return plate.call(this, name, at, how); };
        for (s = Math.floor(from); s <= to; s += 0.5) show(s);
        return o;
      }, [from, to]);
      for (const [n, l] of Object.entries(found)) (seen[n] ??= new Set()), l.forEach((x) => seen[n].add(x));
      await p.close();
    }
  }));
  await b.close();
  const rows = Object.entries(seen).map(([n, set]) => {
    const l = [...set].sort((a, c) => a - c), runs = [];
    for (const s of l) { const r = runs.at(-1); if (r && s - r[1] < 20) r[1] = s; else runs.push([s, s]); }
    return [n, runs.map(([a, c]) => [Math.floor(a), Math.ceil(c)])];
  }).sort((a, c) => a[1][0][0] - c[1][0][0]);
  fs.writeFileSync('src/film/needs.ts', `import type { PlateName } from './plates.ts';

/** When each drawing is seen, in seconds of the film: from, to, and again from, to. Made by scripts/needs.cjs, not by hand. */
const SEEN = '${rows.map(([n, r]) => `${n} ${r.flat().join(' ')}`).join(',')}';
const all = SEEN.split(',').map((x) => { const [name, ...at] = x.split(' '); return [name as PlateName, at.map(Number)] as const; });
/** The drawings that are seen between two seconds, and the nearest to \`s\` first. */
export function near(s: number, back: number, on: number): PlateName[] {
  const o: [number, PlateName][] = [];
  for (const [name, at] of all) {
    let far = Infinity;
    for (let i = 0; i < at.length; i += 2) { const [a, b] = [at[i]!, at[i + 1]!]; if (b >= s - back && a <= s + on) far = Math.min(far, a > s ? a - s : b < s ? (s - b) * 2 : 0); }
    if (far < Infinity) o.push([far, name]);
  }
  return o.sort((a, b) => a[0] - b[0]).map((x) => x[1]);
}
`);
  console.log(rows.length, 'drawings');
})();
