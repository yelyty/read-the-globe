import { useContext, useEffect } from 'react';

import { PageMetaContext } from '../seo/pageMetaContext';
import type { PageMeta } from '../seo/site';

/**
 * Sets the title and the description of the page. At build time it hands them on, for the head of the page's HTML file.
 */
export const usePageMeta = (meta: PageMeta) => {
  const collect = useContext(PageMetaContext);

  collect?.(meta);

  const { title, description } = meta;

  useEffect(() => {
    document.title = title;

    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description);
  }, [title, description]);
};
