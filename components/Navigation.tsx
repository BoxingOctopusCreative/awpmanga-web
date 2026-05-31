'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ActionButton, Item, Menu } from '@adobe/react-spectrum';
import { NavHoverMenuTrigger } from '@/components/NavHoverMenuTrigger';
import { BRAND_LOGO_ALT, BRAND_LOGO_SRC } from '@/lib/brand';
import { BOOK_SHELF_NAV, isBooksSection } from '@/lib/nav-config';
import type { NavSocialLink } from '@/lib/social-links-query';

function NavSocialLinks({
  links,
  className,
}: {
  links: NavSocialLink[];
  className?: string;
}) {
  if (links.length === 0) {
    return null;
  }

  return (
    <ul className={className} aria-label="Social links">
      {links.map((link) => (
        <li key={link._id} className="awp-nav-social-item">
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer"
            aria-label={link.label}
            className="awp-nav-social-link"
          >
            {link.iconUrl ? (
              <Image
                src={link.iconUrl}
                alt=""
                width={24}
                height={24}
                unoptimized
                className="awp-nav-social-icon"
              />
            ) : (
              <span className="awp-nav-social-fallback" aria-hidden>
                {link.label.trim().charAt(0) || '?'}
              </span>
            )}
          </a>
          <span className="awp-nav-social-tooltip" role="tooltip">
            {link.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

const navSubmenuProps = {
  UNSAFE_className: 'awp-nav-submenu',
} as const;

export function Navigation({ socialLinks = [] }: { socialLinks?: NavSocialLink[] }) {
  const pathname = usePathname() ?? '';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileBooksOpen, setMobileBooksOpen] = useState(false);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false);
    setMobileBooksOpen(false);
  }

  const linkClass = (href: string, options?: { prefix?: boolean }) =>
    [
      'awp-nav-link',
      (options?.prefix ? pathname.startsWith(href) : pathname === href)
        ? 'awp-nav-link--active'
        : '',
    ]
      .filter(Boolean)
      .join(' ');

  const booksSubmenus = (
    <Menu selectionMode="none" aria-label="Books categories" {...navSubmenuProps}>
      <>
        {BOOK_SHELF_NAV.map((shelf) => (
          <Item key={shelf.key} href={`/books/${shelf.slug}`}>
            {shelf.label}
          </Item>
        ))}
      </>
    </Menu>
  );

  return (
    <nav className="awp-nav">
      <div className="awp-nav-inner">
        <Link href="/" className="awp-nav-brand" aria-label={`${BRAND_LOGO_ALT} home`}>
          <Image
            src={BRAND_LOGO_SRC}
            alt={BRAND_LOGO_ALT}
            className="awp-nav-logo"
            width={64}
            height={64}
          />
        </Link>
        <div className="awp-nav-desktop">
          <Link href="/about" className={linkClass('/about')}>
            About
          </Link>

          <NavHoverMenuTrigger>
            <ActionButton
              UNSAFE_className={[
                'awp-nav-link',
                'awp-nav-menu-trigger',
                isBooksSection(pathname) ? 'awp-nav-link--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              isQuiet
              aria-label="Books menu"
            >
              Books
            </ActionButton>
            {booksSubmenus}
          </NavHoverMenuTrigger>

          <Link href="/shop" className={linkClass('/shop')}>
            Shop
          </Link>
        </div>

        <NavSocialLinks links={socialLinks} className="awp-nav-social" />

        <div className="awp-nav-end">
          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            className="awp-nav-hamburger"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            <span
              className={[
                'awp-nav-hamburger-bar',
                isMobileMenuOpen ? 'awp-nav-hamburger-bar--open' : '',
              ].join(' ')}
            />
            <span
              className={[
                'awp-nav-hamburger-bar',
                isMobileMenuOpen ? 'awp-nav-hamburger-bar--open' : '',
              ].join(' ')}
            />
            <span
              className={[
                'awp-nav-hamburger-bar',
                isMobileMenuOpen ? 'awp-nav-hamburger-bar--open' : '',
              ].join(' ')}
            />
          </button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <div className="awp-nav-mobile-panel">
          <div className="awp-nav-mobile-stack">
            <NavSocialLinks links={socialLinks} className="awp-nav-mobile-social" />
            <Link
              href="/about"
              className={linkClass('/about')}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>

            <div className="awp-stack-tight">
              <button
                type="button"
                className={[
                  'awp-nav-link',
                  'awp-nav-mobile-disclosure',
                  isBooksSection(pathname) ? 'awp-nav-link--active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-expanded={mobileBooksOpen}
                onClick={() => setMobileBooksOpen((o) => !o)}
              >
                Books
              </button>
              {mobileBooksOpen ? (
                <ul className="awp-nav-mobile-submenu">
                  {BOOK_SHELF_NAV.map((shelf) => (
                    <li key={shelf.key}>
                      <Link
                        href={`/books/${shelf.slug}`}
                        className="awp-nav-link awp-nav-mobile-submenu-link"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {shelf.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <Link
              href="/shop"
              className={linkClass('/shop')}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Shop
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
