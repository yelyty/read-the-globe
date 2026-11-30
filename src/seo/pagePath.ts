import { localizeUrl, type Locale } from '../paraglide/runtime.js';
import { SITE_URL } from './site';

/**
 * Gets the path of a page in a language, spelled as the app's links spell it: /about, /cs/about, /cs/.
 */
export const localePath = (path: string, locale: Locale) =>
  localizeUrl(new URL(path, SITE_URL), { locale }).pathname;

/** the full URL of a page in a language */
export const pageUrl = (path: string, locale: Locale) =>
  new URL(localePath(path, locale), SITE_URL).href;

/**
 * Gets the file, under the build folder, that serves a path: /about → about.html, /cs/ → cs/index.html.
 * The host serves foo.html at /foo and folder/index.html at /folder/.
 */
export const htmlFile = (path: string) => {
  const inside = path.replace(/^\//, '');

  return inside === '' || inside.endsWith('/')
    ? `${inside}index.html`
    : `${inside}.html`;
};
