import Navbar from '@/widgets/Header/Navbar/Navbar';
import MobileNav from '@/widgets/Mobile/MobileNav/MobileNav';
import { Outlet, createRootRoute } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

export const Route = createRootRoute({
  component: () => (
    <div className="flex h-screen flex-col">
      <Navbar />
      <MobileNav />
      <Outlet />
      <TanStackRouterDevtools position="bottom-right" />
    </div>
  ),

  errorComponent: () => (
    // this is a sample fallback error component
    <div>
      <h1>Error</h1>
    </div>
  ),
});
