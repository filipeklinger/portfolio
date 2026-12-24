// Gera o HTML estático de cada página e o sitemap, a partir do build do Vite.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { notFound, pages } from '../dist-ssr/entry-server.js';

const dist = resolve(import.meta.dirname, '../dist');
const template = await readFile(resolve(dist, 'index.html'), 'utf8');

const escape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** Substitui um trecho obrigatório: falha o build se o index.html mudar de formato. */
function replace(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Trecho não encontrado no index.html: ${pattern}`);
  return html.replace(pattern, () => value);
}

const CANONICAL = /<link rel="canonical"[^>]*>/;
const JSON_LD = /<script type="application\/ld\+json">[\s\S]*?<\/script>/;

function setMeta(html, attribute, name, content) {
  return replace(
    html,
    new RegExp(`<meta ${attribute}="${name}"[^>]*>`),
    `<meta ${attribute}="${name}" content="${escape(content)}" />`,
  );
}

/** Partes comuns a todas as páginas: idioma, título e conteúdo. */
function baseHtml(page) {
  let html = replace(template, /<html lang="[^"]*">/, `<html lang="${page.lang}">`);
  html = replace(html, /<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`);
  return replace(html, /<div id="root"><\/div>/, `<div id="root" data-route="${page.key}">${page.html}</div>`);
}

function pageHtml(page) {
  const alternates = page.alternates.map(({ lang, url }) => `<link rel="alternate" hreflang="${lang}" href="${url}" />`);
  const jsonLd = JSON.stringify(page.structuredData).replaceAll('<', '\\u003c');

  let html = baseHtml(page);
  html = replace(html, CANONICAL, [`<link rel="canonical" href="${page.url}" />`, ...alternates].join('\n    '));
  html = replace(html, JSON_LD, `<script type="application/ld+json">${jsonLd}</script>`);
  html = setMeta(html, 'name', 'description', page.description);
  html = setMeta(html, 'property', 'og:url', page.url);
  html = setMeta(html, 'property', 'og:locale', page.ogLocale);
  html = setMeta(html, 'property', 'og:title', page.title);
  html = setMeta(html, 'property', 'og:description', page.socialDescription);
  html = setMeta(html, 'property', 'og:image', page.image);
  return setMeta(html, 'property', 'og:image:alt', page.imageAlt);
}

function notFoundHtml(page) {
  const html = replace(baseHtml(page), CANONICAL, '<meta name="robots" content="noindex" />');
  return replace(html, JSON_LD, '');
}

async function write(file, content) {
  const target = resolve(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
  console.log(`dist/${file}`);
}

for (const page of pages) await write(page.file, pageHtml(page));
await write(notFound.file, notFoundHtml(notFound));
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ url }) => `  <url>\n    <loc>${url}</loc>\n  </url>`).join('\n')}
</urlset>
`,
);
