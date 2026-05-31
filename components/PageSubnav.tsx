'use client';

import { usePathname } from 'next/navigation';
import { BOOK_SHELF_NAV } from '@/lib/nav-config';

type PageSubnavEntry = {
  title: string;
  ariaLabel: string;
};

function getPageSubnav(pathname: string): PageSubnavEntry | null {
  if (pathname === '/about') {
    return { title: 'About', ariaLabel: 'Page section' };
  }

  if (pathname === '/shop') {
    return { title: 'Shop', ariaLabel: 'Page section' };
  }

  const shelf = BOOK_SHELF_NAV.find((entry) => pathname === `/books/${entry.slug}`);
  if (shelf) {
    return { title: shelf.label, ariaLabel: 'Book category' };
  }

  return null;
}

export function PageSubnav() {
  const entry = getPageSubnav(usePathname() ?? '');

  if (!entry) {
    return null;
  }

  return (
    <div className="awp-page-subnav" role="region" aria-label={entry.ariaLabel}>
      <p className="awp-page-subnav-title">{entry.title}</p>
    </div>
  );
}
