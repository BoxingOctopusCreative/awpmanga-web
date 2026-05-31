/** Top-level nav order and shelf routing for Books submenus. */

/** URL segment → Sanity `shelf` value on book documents */
export const BOOK_SHELF_SLUGS = {
  adult: 'adult',
  'all-ages': 'allAges',
  'ben-dunn-classics': 'benDunnClassics',
} as const;

export type BookShelfSlug = keyof typeof BOOK_SHELF_SLUGS;

export function isBookShelfSlug(value: string): value is BookShelfSlug {
  return value in BOOK_SHELF_SLUGS;
}

export function isBooksSection(path: string) {
  return path === '/books' || path.startsWith('/books/');
}

export const BOOK_SHELF_NAV = [
  {
    key: 'adult',
    label: 'Adult',
    slug: 'adult' as const,
  },
  {
    key: 'all-ages',
    label: 'All Ages',
    slug: 'all-ages' as const,
  },
  {
    key: 'ben-dunn',
    label: 'Ben Dunn Classics',
    slug: 'ben-dunn-classics' as const,
  },
] as const;
