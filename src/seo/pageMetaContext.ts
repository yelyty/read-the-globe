import { createContext } from 'react';

import type { PageMeta } from './site';

/**
 * When the pages are rendered at build time, takes what the page says about itself, for the head of its HTML file.
 * In the browser there is none.
 */
export const PageMetaContext = createContext<((meta: PageMeta) => void) | null>(
  null
);
