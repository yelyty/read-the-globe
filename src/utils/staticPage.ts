/** the element that holds a page's HTML rendered at build time (public/static-page.js knows it by this id too) */
export const STATIC_PAGE_ID = 'static-page';

/**
 * Removes the page's HTML rendered at build time once the app has drawn into the root. The observer runs before the
 * browser paints, so the reader never sees both pages, or neither.
 */
export const swapStaticPageOnMount = (root: HTMLElement) => {
  const page = document.getElementById(STATIC_PAGE_ID);

  if (!page) return;

  const observer = new MutationObserver(() => {
    if (!root.firstElementChild) return;

    // one-time entrances already played on the static page (afterStaticPage in global.css.ts)
    document.documentElement.dataset.prerendered = '';
    page.remove();
    observer.disconnect();
  });

  observer.observe(root, { childList: true });
};
