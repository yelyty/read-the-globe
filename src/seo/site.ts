/** where the site is served; canonical links, hreflang and the sitemap need full URLs */
export const SITE_URL = 'https://readtheglobe.app';

export const SITE_NAME = 'Read The Globe';

/** the picture a link to the site shows when it's shared: the promo of the app with the example atlas (public/og-image.jpg) */
export const SHARE_IMAGE = {
  path: '/og-image.jpg',
  width: 1200,
  height: 630,
};

/** the app's icon, the logo search engines show for the site */
export const LOGO_PATH = '/icon-512.png';

/** the pages anyone can open: rendered to HTML at build time and listed in the sitemap */
export const PUBLIC_PATHS = [
  '/',
  '/about',
  '/journal',
  '/contact',
  '/privacy',
  '/terms',
] as const;

export type PublicPath = (typeof PUBLIC_PATHS)[number];

/** what a page says about itself in the document's head */
export type PageMeta = {
  /** the whole title, brand included */
  title: string;
  description: string;
  /** the body is in the reader's language; if not, every language shows the English page */
  translated: boolean;
};
