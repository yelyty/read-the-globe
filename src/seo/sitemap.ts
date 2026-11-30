import { baseLocale, locales, type Locale } from '../paraglide/runtime.js';
import { alternateLinks, escapeHtml } from './head';
import { pageUrl } from './pagePath';
import type { PageMeta } from './site';

export type SitemapPage = { path: string; meta: PageMeta };

/**
 * Gets the sitemap of the public pages. A translated page is listed once per language, each entry with the hreflang
 * links of all of them. A page that isn't translated is listed once, in English.
 */
export const sitemapXml = (pages: SitemapPage[]) => {
  const entries = pages.flatMap(({ path, meta }) => {
    const alternates = alternateLinks(path, meta).map(
      ({ hreflang, href }) =>
        `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(href)}" />`
    );

    const shownIn: readonly Locale[] = meta.translated ? locales : [baseLocale];

    return shownIn.map((locale) =>
      [
        '  <url>',
        `    <loc>${escapeHtml(pageUrl(path, locale))}</loc>`,
        ...alternates,
        '  </url>',
      ].join('\n')
    );
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
};
