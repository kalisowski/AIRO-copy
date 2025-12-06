import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { routeTree } from './routeTree.gen';

import { DialogProvider } from '@/components/greetingDialog/context/greetingDialogProvider.tsx';
import { MapProvider } from './app/providers/map/mapProvider';
import { SidePanelProvider } from './app/providers/sidePanel/sidePanelProvider';
import { AuthProvider } from './features/authentication/context/authProvider';

const router = createRouter({
  routeTree,
  scrollRestoration: true,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const queryClient = new QueryClient();

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <MapProvider>
            <DialogProvider>
              <SidePanelProvider>
                <RouterProvider router={router} />
              </SidePanelProvider>
            </DialogProvider>
          </MapProvider>
        </AuthProvider>
      </QueryClientProvider>
    </StrictMode>,
  );
} else {
  console.error('Root element not found');
}
