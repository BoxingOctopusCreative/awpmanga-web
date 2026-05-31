import { PortableText } from '@portabletext/react';
import Image from 'next/image';
import type { SanityBook } from '@/lib/books-query';
import { urlForImage } from '@/lib/sanity.image';
import { isSanityConfigured } from '@/lib/sanity.client';

type Props = {
  title: string;
  books: SanityBook[];
  emptyShelfMessage: string;
  showTitle?: boolean;
};

export function BooksListing({ title, books, emptyShelfMessage, showTitle = true }: Props) {
  return (
    <div className="awp-container">
      {showTitle ? <div className="awp-page-title">{title}</div> : null}
      {!isSanityConfigured() ? (
        <p className="awp-page-content awp-mb-6">
          Add `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` to start loading books from
          Sanity.
        </p>
      ) : null}
      <div className="awp-space-y-8 awp-mb-6">
        {isSanityConfigured() && books.length === 0 ? (
          <p className="awp-page-content">{emptyShelfMessage}</p>
        ) : null}
        {books.map((book) => (
          <div key={book._id} className="awp-grid-2 awp-grid-2--book awp-grid-2--center">
            <a href={book.bookImage.url} target="_blank" rel="noreferrer" className="awp-link-plain">
              <Image
                src={urlForImage(book.bookImage.asset).width(400).auto('format').url()}
                alt={book.bookImage.alt}
                width={400}
                height={400}
                className="awp-img-contained"
              />
            </a>
            <div>
              <h3 className="awp-book-heading awp-book-heading--hide-portrait">
                <a href={book.bookTitle.url} target="_blank" rel="noreferrer" className="awp-link-plain">
                  {book.bookTitle.text}
                </a>
              </h3>
              <div className="awp-page-content awp-book-desc">
                <PortableText value={book.bookDescription} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
