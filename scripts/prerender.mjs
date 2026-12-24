// Gera o HTML estático de cada página e o sitemap, a partir do build do Vite.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { home, notFound, projectPages, SITE_URL } from '../dist-ssr/entry-server.js';

const dist = resolve(import.meta.dirname, '../dist');
const template = await readFile(resolve(dist, 'index.html'), 'utf8');

const escape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** Substitui um trecho obrigatório: falha o build se o index.html mudar de formato. */
function replace(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Trecho não encontrado no index.html: ${pattern}`);
  return html.replace(pattern, () => value);
}

const withContent = (html, page) =>
  replace(html, /<div id="root"><\/div>/, `<div id="root" data-route="${page.key}">${page.html}</div>`);

const JSON_LD = /<script type="application\/ld\+json">[\s\S]*?<\/script>/;

function projectHtml(page) {
  const url = SITE_URL + page.path;
  const title = escape(page.title);
  const description = escape(page.description);
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: page.name,
    description: page.description,
    url,
    inLanguage: 'pt-BR',
    contributor: { '@type': 'Person', name: 'Filipe Klinger', url: `${SITE_URL}/` },
  }).replaceAll('<', '\\u003c');

  let html = template;
  html = replace(html, /<title>.*?<\/title>/, `<title>${title}</title>`);
  html = replace(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`);
  html = replace(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  html = replace(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = replace(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`);
  html = replace(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`);
  html = replace(html, JSON_LD, `<script type="application/ld+json">${jsonLd}</script>`);
  return withContent(html, page);
}

function notFoundHtml(page) {
  let html = replace(template, /<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`);
  html = replace(html, /<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />');
  html = replace(html, JSON_LD, '');
  return withContent(html, page);
}

async function write(file, content) {
  const target = resolve(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
  console.log(`dist/${file}`);
}

await write(home.file, withContent(template, home));
await write(notFound.file, notFoundHtml(notFound));
for (const page of projectPages) await write(page.file, projectHtml(page));

const urls = [`${SITE_URL}/`, ...projectPages.map((page) => SITE_URL + page.path)];
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`).join('\n')}
</urlset>
`,
);
