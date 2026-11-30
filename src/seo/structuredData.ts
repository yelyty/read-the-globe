import { baseLocale, locales, type Locale } from '../paraglide/runtime.js';
import { pageUrl } from './pagePath';
import { LOGO_PATH, SITE_NAME, SITE_URL } from './site';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Gets the schema.org description of the site for the home page in a language: the site, who makes it,
 * and the app itself, free to use in a browser.
 */
export const structuredData = (locale: Locale, description: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      // one maker, whichever language the page is in
      url: pageUrl('/', baseLocale),
      logo: new URL(LOGO_PATH, SITE_URL).href,
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: SITE_NAME,
      // one site, in every language
      url: pageUrl('/', baseLocale),
      inLanguage: [...locales],
      publisher: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'WebApplication',
      name: SITE_NAME,
      url: pageUrl('/', locale),
      description,
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      inLanguage: [...locales],
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': ORGANIZATION_ID },
    },
  ],
});

/**
 * Gets the structured data as a script tag for the head. A "<" in it is escaped, so no text in it can close the tag.
 */
export const structuredDataTag = (locale: Locale, description: string) =>
  `<script type="application/ld+json">${JSON.stringify(
    structuredData(locale, description)
  ).replace(/</g, '\\u003c')}</script>`;
