'use client';

import { usePathname } from 'next/navigation';
import { PropsWithChildren, memo } from 'react';

import { withSuspense } from '@/components/withSuspense';
import { useShowMobileWorkspace } from '@/hooks/useShowMobileWorkspace';

import NavBar from './NavBar';

// Simplified Qosta navigation routes
const QOSTA_NAV_ROUTES = new Set([
  '/chat',
  '/discover',
  '/me',
]);

const Layout = memo(({ children }: PropsWithChildren) => {
  const showMobileWorkspace = useShowMobileWorkspace();
  const pathname = usePathname();
  
  // Show nav bar on main Qosta routes, but not in workspace mode
  const showNav = !showMobileWorkspace && QOSTA_NAV_ROUTES.has(pathname);

  return (
    <>
      {children}
      {showNav && <NavBar />}
    </>
  );
});

Layout.displayName = 'QostaMobileLayout';

export default withSuspense(Layout);
