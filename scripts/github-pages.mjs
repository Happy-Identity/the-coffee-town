// GitHub Pages only: the site lives at https://<user>.github.io/<repo>/ instead of the root of a domain.
// This adds that base path to every root link (pages, images, videos, scripts) in the SOURCE files
// right before `next build`. It runs on GitHub's build server only (see .github/workflows/pages.yml),
// so the code in the repository itself is never changed.
import fs from 'fs';
import path from 'path';

const base = process.env.PAGES_BASE_PATH || '';
if (!base || process.env.GITHUB_ACTIONS !== 'true' && !process.env.ALLOW_PAGES_REWRITE) {
  console.log('Skipping GitHub Pages link rewrite (only runs on GitHub).');
  process.exit(0);
}
const roots = ['images', 'assets', 'pages', 'policies'];
const rx = new RegExp(`(["'\`(]\\s*)/(${roots.join('|')})/`, 'g');
const dirs = ['app', 'components', 'lib', 'public/assets'];
let changed = 0;
const walk = (dir) => {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) { walk(p); continue; }
    if (!/\.(jsx?|mjs|css)$/.test(f)) continue;
    let s = fs.readFileSync(p, 'utf8');
    const before = s;
    s = s.replace(rx, (m, pre, root) => `${pre}${base}/${root}/`)
         .replace(/href="\/"/g, `href="${base}/"`)
         .replace(/href=\{"\/"\}/g, `href="${base}/"`);
    if (s !== before) { fs.writeFileSync(p, s); changed++; }
  }
};
dirs.forEach(walk);
console.log(`GitHub Pages: added ${base} to links in ${changed} source files`);
