/**
 * Registers the service worker (public/sw.js), which makes the app installable and lets it open offline.
 * Only a built app registers it: in development it would keep serving stale modules.
 * A browser without service workers, or one that refuses this one, still runs the app as a plain website.
 */
export const registerServiceWorker = () => {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

  // after the page has loaded, so fetching the worker doesn't slow the first view
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => undefined);
  });
};
