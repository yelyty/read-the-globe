import { IconContext } from '@phosphor-icons/react';
import { QueryClientProvider, type QueryClient } from '@tanstack/react-query';
import { RouterProvider } from '@tanstack/react-router';

import { AuthContext, type AuthContextValue } from './auth/auth-context';
import { PageMetaContext } from './seo/pageMetaContext';
import type { PageMeta } from './seo/site';
import type { createAppRouter } from './router';
import { ICON_DEFAULTS } from './styles/icons';

type StaticAppProps = {
  router: ReturnType<typeof createAppRouter>;
  queryClient: QueryClient;
  auth: AuthContextValue;
  /** takes the page's title and description, for the head of its HTML file */
  onMeta: (meta: PageMeta) => void;
};

/**
 * Shows the app as the build renders it to HTML: one page, with a fixed auth state, and no reader's browser around it.
 */
const StaticApp = ({ router, queryClient, auth, onMeta }: StaticAppProps) => (
  <IconContext.Provider value={ICON_DEFAULTS}>
    <QueryClientProvider client={queryClient}>
      <AuthContext.Provider value={auth}>
        <PageMetaContext.Provider value={onMeta}>
          <RouterProvider router={router} />
        </PageMetaContext.Provider>
      </AuthContext.Provider>
    </QueryClientProvider>
  </IconContext.Provider>
);

export default StaticApp;
