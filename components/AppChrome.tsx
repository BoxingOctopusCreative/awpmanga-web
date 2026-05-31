'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { PageSubnav } from '@/components/PageSubnav';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import type { NavSocialLink } from '@/lib/social-links-query';

export function AppChrome({
  children,
  socialLinks = [],
}: {
  children: ReactNode;
  socialLinks?: NavSocialLink[];
}) {
  const pathname = usePathname();
  const isStudioRoute = pathname.startsWith('/studio');
  const isHome = pathname === '/';
  const isAbout = pathname === '/about';

  if (isStudioRoute) {
    return children;
  }

  return (
    <>
      <header className="awp-site-header">
        <Navigation socialLinks={socialLinks} />
        <PageSubnav />
      </header>
      <main
        className={[
          'awp-main',
          isHome ? 'awp-main--home' : 'awp-main--inner',
          isAbout ? 'awp-main--centered' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {isHome ? children : <div className="awp-container">{children}</div>}
      </main>
      <Footer />
    </>
  );
}
