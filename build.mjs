// Збірка статичного сайту: npm run build
//  • src/pages/*.mjs  → public/*.html
//  • src/styles/main.css, src/scripts/main.js → public/assets (мініфікація esbuild, якщо встановлено)
//  • sitemap.xml, robots.txt
import { writeFileSync, readdirSync, readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { SITE } from './src/data.mjs';

const OUT = 'public';
mkdirSync(join(OUT, 'assets/css'), { recursive: true });
mkdirSync(join(OUT, 'assets/js'), { recursive: true });

// --- CSS / JS ---
let esbuild = null;
try { esbuild = await import('esbuild'); } catch { console.warn('! esbuild не встановлено — копіюю без мініфікації (npm i)'); }
const assets = [
  ['src/styles/main.css', 'assets/css/main.css', 'css'],
  ['src/scripts/main.js', 'assets/js/main.js', 'js'],
];
for (const [src, dest, loader] of assets) {
  const code = readFileSync(src, 'utf8');
  const out = esbuild ? (await esbuild.transform(code, { loader, minify: true, target: ['es2019', 'safari13'], legalComments: 'none' })).code : code;
  writeFileSync(join(OUT, dest), out);
  console.log('✓', dest, `${(code.length / 1024).toFixed(1)} → ${(out.length / 1024).toFixed(1)} KB`);
}

// --- HTML ---
const pages = readdirSync('src/pages').filter((f) => f.endsWith('.mjs'));
const today = new Date().toISOString().slice(0, 10);
const urls = [];
for (const f of pages) {
  const mod = await import(`./src/pages/${f}`);
  const name = f.replace('.mjs', '.html');
  writeFileSync(join(OUT, name), mod.default());
  if (name !== '404.html') urls.push(name === 'index.html' ? '' : name);
  console.log('✓', name);
}

// --- SEO ---
const prio = (u) => (u === '' ? '1.0' : u === 'polityka.html' ? '0.2' : '0.8');
writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .sort()
    .map((u) => `  <url><loc>${SITE.url}/${u}</loc><lastmod>${today}</lastmod><priority>${prio(u)}</priority></url>`)
    .join('\n')}\n</urlset>\n`
);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log('✓ sitemap.xml, robots.txt');
