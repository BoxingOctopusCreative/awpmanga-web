import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AgeGate } from '@/components/AgeGate';
import { BooksListing } from '@/components/BooksListing';
import { isAgeGatedBookShelf, isAgeVerified } from '@/lib/age-verification';
import { BOOK_SHELF_NAV, BOOK_SHELF_SLUGS, type BookShelfSlug, isBookShelfSlug } from '@/lib/nav-config';
import { getBooksByShelf } from '@/lib/books-query';

const PAGE_TITLE: Record<BookShelfSlug, string> = {
  adult: 'Adult',
  'all-ages': 'All Ages',
  'ben-dunn-classics': 'Ben Dunn Classics',
};

export function generateStaticParams() {
  return Object.keys(BOOK_SHELF_SLUGS).map((shelf) => ({ shelf }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ shelf: string }>;
}): Promise<Metadata> {
  const { shelf } = await params;
  if (!isBookShelfSlug(shelf)) {
    return { title: 'Books' };
  }
  return { title: `${PAGE_TITLE[shelf]} — Books` };
}

export default async function BooksShelfPage({
  params,
}: {
  params: Promise<{ shelf: string }>;
}) {
  const { shelf: shelfSlug } = await params;
  if (!isBookShelfSlug(shelfSlug)) {
    notFound();
  }

  if (isAgeGatedBookShelf(shelfSlug) && !(await isAgeVerified())) {
    return <AgeGate />;
  }

  const sanityShelf = BOOK_SHELF_SLUGS[shelfSlug];
  const books = await getBooksByShelf(sanityShelf);
  const navMeta = BOOK_SHELF_NAV.find((s) => s.slug === shelfSlug);

  return (
    <BooksListing
      title={PAGE_TITLE[shelfSlug]}
      showTitle={false}
      books={books}
      emptyShelfMessage={
        navMeta
          ? `No books tagged for this shelf in Studio yet. Set the Shelf field on book documents to « ${navMeta.label} » to list them here.`
          : 'No books in this category yet.'
      }
    />
  );
}
