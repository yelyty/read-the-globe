// A public page's HTML is rendered at build time (scripts/prerender.js) so search engines can read it; the app
// replaces it once it starts. Before the first paint, this drops it where the app would only show something else:
// - the host serves the English home page for any path it has no file for (/app/shelf, a mistyped link), so there the
//   page isn't this one: it goes, and a search engine is told not to index the address;
// - a signed-in reader is sent on to the app;
// - on an address with no /cs or /uk, a reader who wants Czech or Ukrainian is sent to it (src/routes/__root.tsx).
(() => {
  const page = document.getElementById('static-page');

  if (!page) return;

  const LOCALES = ['en', 'cs', 'uk'];
  const trimmed = (path) => path.replace(/\/+$/, '') || '/';

  const stored = (test) => {
    try {
      return Object.keys(localStorage).find(test);
    } catch {
      return undefined;
    }
  };

  const savedLang = () => {
    try {
      return localStorage.getItem('rtg-lang');
    } catch {
      return null;
    }
  };

  // as paraglide picks it: the saved choice, else the first of the browser's languages the app has
  const wanted = () => {
    const saved = savedLang();

    if (LOCALES.includes(saved)) return saved;

    for (const tag of navigator.languages ?? []) {
      const lang = tag.split('-')[0];

      if (LOCALES.includes(lang)) return lang;
    }

    return 'en';
  };

  const here = trimmed(location.pathname);

  if (here !== trimmed(page.dataset.path)) {
    page.remove();

    document
      .querySelectorAll(
        'link[rel="canonical"], link[rel="alternate"][hreflang]'
      )
      .forEach((link) => link.remove());

    const robots = document.createElement('meta');

    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.append(robots);

    return;
  }

  const signedIn = stored((key) => /^sb-.+-auth-token$/.test(key));
  const unprefixed = !LOCALES.includes(here.split('/')[1]);

  if (signedIn || (unprefixed && wanted() !== 'en')) page.remove();
})();
