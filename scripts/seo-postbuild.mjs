// Runs after `vite build` (see package.json "build" script).
// A React single-page app serves the same index.html for every URL, so crawlers that do not run
// JavaScript (WhatsApp / Facebook / LinkedIn link previews, some search bots) would see the same
// title for every page. This script writes a copy of index.html for each route with that page's
// own title, description, keywords, canonical, Open Graph tags and JSON-LD, and also creates
// sitemap.xml and robots.txt. The browser still runs the normal React app on top of it.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, ROUTES, NOT_FOUND } from '../src/data/seo.js';
import { buildHead, headToHtml } from '../src/utils/seoTags.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

// site URL: SITE_URL env var > VITE_SITE_URL in .env.production / .env > the default in seo.js
async function readEnvFile(name) {
  const file = path.join(root, name);
  if (!existsSync(file)) return {};
  const out = {};
  (await readFile(file, 'utf8')).split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
    if (m) out[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  });
  return out;
}
const fileEnv = { ...(await readEnvFile('.env')), ...(await readEnvFile('.env.production')) };
const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || fileEnv.VITE_SITE_URL || SITE.url).replace(/\/$/, '');
const site = { ...SITE, url: siteUrl };

if (!existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/index.html not found. Run `vite build` first.');
  process.exit(1);
}
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

function render(entry, extraHead = '') {
  const head = buildHead(entry, site);
  let html = template;
  // language
  html = /<html[^>]*\slang=/.test(html)
    ? html.replace(/(<html[^>]*\s)lang="[^"]*"/, `$1lang="${site.lang}"`)
    : html.replace('<html', `<html lang="${site.lang}"`);
  // title
  const title = `<title>${head.title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</title>`;
  html = /<title>[\s\S]*?<\/title>/.test(html) ? html.replace(/<title>[\s\S]*?<\/title>/, title) : html.replace('</head>', `    ${title}\n  </head>`);
  // drop static tags that we replace
  html = html
    .replace(/\s*<meta\s+name="(description|keywords|robots)"[^>]*>/gi, '')
    .replace(/\s*<link\s+rel="canonical"[^>]*>/gi, '');
  return html.replace('</head>', `${headToHtml(head)}${extraHead}\n  </head>`);
}

const paths = [];
for (const [route, data] of Object.entries(ROUTES)) {
  const entry = { path: route, ...data };
  // speed up the first paint on pages that open with a video: start loading the poster image early
  const POSTERS = { '/': '/videos/hero-poster.jpg', '/solar-projects': '/videos/solar-projects-poster.jpg' };
  const extra = POSTERS[route]
    ? `\n    <link rel="preload" as="image" href="${POSTERS[route]}" fetchpriority="high" data-seo="1" />`
    : '';
  const html = render(entry, extra);
  const outDir = route === '/' ? dist : path.join(dist, route);
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, 'index.html'), html);
  if (!entry.noindex) paths.push(route);
}

// 404 page for hosts that use it (Netlify, GitHub Pages, ...): noindex
await writeFile(path.join(dist, '404.html'), render({ path: '/404', ...NOT_FOUND }));

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urls = paths
  .map((p) => `  <url>\n    <loc>${siteUrl}${p === '/' ? '/' : p}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n');
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

// robots.txt
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

console.log(`SEO: wrote ${paths.length} pages + 404.html, sitemap.xml and robots.txt for ${siteUrl}`);
if (siteUrl.includes('example.com')) {
  console.warn('SEO: the site URL is still the placeholder. Set VITE_SITE_URL in .env.production before deploying.');
}
