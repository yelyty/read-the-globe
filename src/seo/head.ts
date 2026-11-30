import { m } from '../paraglide/messages.js';
import { baseLocale, locales, type Locale } from '../paraglide/runtime.js';
import { pageUrl } from './pagePath';
import { SHARE_IMAGE, SITE_NAME, SITE_URL, type PageMeta } from './site';
import { structuredDataTag } from './structuredData';

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
};

/** a text made safe to put in HTML, as content or as an attribute's value */
export const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (char) => ESCAPES[char]);

/**
 * Gets the canonical URL of a page in a language. A page that isn't translated is the same English page in every
 * language, so its canonical is the English one.
 */
export const canonicalUrl = (path: string, locale: Locale, meta: PageMeta) =>
  pageUrl(path, meta.translated ? locale : baseLocale);

/**
 * Gets the hreflang links of a page: one per language and x-default (the English page), or none if it isn't translated.
 */
export const alternateLinks = (path: string, meta: PageMeta) =>
  meta.translated
    ? [
        ...locales.map((locale) => ({
          hreflang: locale,
          href: pageUrl(path, locale),
        })),
        { hreflang: 'x-default', href: pageUrl(path, baseLocale) },
      ]
    : [];

/**
 * Gets the tags for the head of a page in a language: the title, the description, the canonical link,
 * the hreflang links, the Open Graph and Twitter tags with the share picture, and on the home page the structured data.
 */
export const headTags = (path: string, locale: Locale, meta: PageMeta) => {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const canonical = escapeHtml(canonicalUrl(path, locale, meta));

  const image = escapeHtml(new URL(SHARE_IMAGE.path, SITE_URL).href);
  const imageAlt = escapeHtml(m.landing_meta_image_alt({}, { locale }));

  const alternates = alternateLinks(path, meta).map(
    ({ hreflang, href }) =>
      `<link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(href)}" />`
  );

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    ...alternates,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${SHARE_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${SHARE_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${imageAlt}" />`,
    ...(path === '/' ? [structuredDataTag(locale, meta.description)] : []),
  ].join('\n    ');
};
