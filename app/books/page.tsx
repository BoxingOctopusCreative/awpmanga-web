import { BooksListing } from '@/components/BooksListing';
import { getAllBooks } from '@/lib/books-query';

export default async function BooksPage() {
  const books = await getAllBooks();

  return (
    <BooksListing
      title="Books"
      books={books}
      emptyShelfMessage="No books yet. Add `book` documents in `/studio` to populate this page."
    />
  );
}
