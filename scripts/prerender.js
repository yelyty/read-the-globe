// Renders each public page, in each language, to its own HTML file in dist/, with its own title, description,
// canonical and hreflang links, and writes the sitemap. Runs after `vite build` and the server build of
// src/entry-server.ts (see the build script in package.json).
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const {
  prerenderPage,
  headTags,
  htmlFile,
  localePath,
  sitemapXml,
  PUBLIC_PATHS,
  baseLocale,
  locales,
} = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href);

const template = await readFile(join(dist, 'index.html'), 'utf8');
const SEO_BLOCK = /<!-- seo:[^]*?<!-- \/seo -->/;
const STATIC_PAGE = /<!-- static-page:[^]*?-->/;

if (!SEO_BLOCK.test(template) || !STATIC_PAGE.test(template))
  throw new Error(
    'dist/index.html has no seo or static-page marker: run vite build first'
  );

const sitemap = [];

for (const path of PUBLIC_PATHS) {
  for (const locale of locales) {
    const { html, meta } = await prerenderPage(path, locale);
    const served = localePath(path, locale);

    const page = template
      .replace(/<html lang="[^"]*"/, `<html lang="${locale}"`)
      .replace(SEO_BLOCK, () => headTags(path, locale, meta))
      .replace(
        STATIC_PAGE,
        () =>
          `<div id="static-page" data-path="${served}">${html}</div>\n    <script src="/static-page.js"></script>`
      );

    const file = join(dist, htmlFile(served));

    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, page);

    if (locale === baseLocale) sitemap.push({ path, meta });

    console.log(`prerendered ${served} → ${htmlFile(served)}`);
  }
}

await writeFile(join(dist, 'sitemap.xml'), sitemapXml(sitemap));
console.log('wrote sitemap.xml');

// the server build leaves Supabase and the router holding the process open
process.exit(0);
