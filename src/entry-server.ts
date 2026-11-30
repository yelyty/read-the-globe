/// <reference types="node" />

import { Writable } from 'node:stream';
import { createElement } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { QueryClient } from '@tanstack/react-query';
import { createMemoryHistory } from '@tanstack/react-router';

import type { AuthContextValue } from './auth/auth-context';
import { overwriteGetLocale, type Locale } from './paraglide/runtime.js';
import { localePath } from './seo/pagePath';
import type { PageMeta } from './seo/site';
import { createAppRouter } from './router';
import StaticApp from './StaticApp';

// the build's own entry: `pnpm build` renders each public page with it (scripts/prerender.js)
export { headTags } from './seo/head';
export { htmlFile, localePath } from './seo/pagePath';
export { sitemapXml } from './seo/sitemap';
export { PUBLIC_PATHS } from './seo/site';
export { baseLocale, locales } from './paraglide/runtime.js';

// public pages are rendered as a visitor who isn't signed in sees them
const SIGNED_OUT: AuthContextValue = {
  isAuthenticated: false,
  user: null,
  loading: false,
};

const readAll = (stream: NodeJS.ReadableStream) =>
  new Promise<string>((resolve, reject) => {
    let html = '';

    stream
      .pipe(
        new Writable({
          write(chunk: Buffer, _encoding, done) {
            html += chunk.toString();
            done();
          },
        })
      )
      .on('finish', () => resolve(html))
      .on('error', reject);
  });

/**
 * Renders a public page in a language to HTML, as a visitor who isn't signed in sees it.
 * @returns The page's HTML, and what the page says about itself for the head.
 * The function throws an error if the page doesn't set its title and description.
 */
export const prerenderPage = async (path: string, locale: Locale) => {
  overwriteGetLocale(() => locale);

  const queryClient = new QueryClient();

  const router = createAppRouter(
    createMemoryHistory({ initialEntries: [localePath(path, locale)] }),
    { auth: SIGNED_OUT, queryClient }
  );

  let meta: PageMeta | null = null;

  const collect = (next: PageMeta) => {
    meta = next;
  };

  // an error React only logs would leave part of the page out of its HTML: the build stops instead
  const errors: unknown[] = [];

  const handleError = (error: unknown) => {
    errors.push(error);
  };

  await router.load();

  const { prelude } = await prerenderToNodeStream(
    createElement(StaticApp, {
      router,
      queryClient,
      auth: SIGNED_OUT,
      onMeta: collect,
    }),
    { onError: handleError }
  );

  const html = await readAll(prelude);

  if (errors.length)
    throw new Error(`${path} (${locale}) failed to render`, { cause: errors });

  if (!meta) throw new Error(`${path} (${locale}) set no title`);

  return { html, meta: meta as PageMeta };
};
