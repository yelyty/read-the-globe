import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { IconContext } from '@phosphor-icons/react';
import { QueryClientProvider } from '@tanstack/react-query';

import { AuthProvider } from './auth/auth.tsx';
import { queryClient } from './api/queryClient';
import { App } from './App.tsx';
import { ICON_DEFAULTS } from './styles/icons';
import { registerServiceWorker } from './utils/serviceWorker';
import { swapStaticPageOnMount } from './utils/staticPage';
import './styles/global.css.ts';
import './styles/theme.css.ts';

const root = document.getElementById('root')!;

// the HTML rendered at build time stays on screen until the app draws the same page
swapStaticPageOnMount(root);

createRoot(root).render(
  <StrictMode>
    <IconContext.Provider value={ICON_DEFAULTS}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </QueryClientProvider>
    </IconContext.Provider>
  </StrictMode>
);

registerServiceWorker();
