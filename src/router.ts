import { createRouter, type RouterHistory } from '@tanstack/react-router';

import { routeTree } from './routeTree.gen';
import { queryClient } from './api/queryClient';
import { deLocalizeUrl, localizeUrl } from './paraglide/runtime.js';
import type { RouterContext } from './routes/__root';

/**
 * Makes the app's router. The browser's router reads the address bar; the build passes its own history and context
 * to render the public pages to HTML.
 */
export const createAppRouter = (
  history?: RouterHistory,
  context: RouterContext = { auth: undefined!, queryClient }
) =>
  createRouter({
    routeTree,
    history,
    context,
    // TanStack Query decides what is fresh; the router always runs its loaders, which read the cache
    defaultPreloadStaleTime: 0,
    // routes and links stay unprefixed; the router adds and strips /cs or /uk
    rewrite: {
      input: ({ url }) => deLocalizeUrl(url),
      output: ({ url }) => localizeUrl(url),
    },
  });

export const router = createAppRouter();

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
