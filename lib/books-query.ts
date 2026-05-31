import { groq } from 'next-sanity';
import { sanityClient, isSanityConfigured } from '@/lib/sanity.client';

export type PortableTextBlock = {
  _key: string;
  _type: 'block';
  children?: Array<{
    _key: string;
    _type: string;
    text?: string;
  }>;
};

export type SanityBook = {
  _id: string;
  bookTitle: { text: string; url: string };
  bookDescription: PortableTextBlock[];
  bookImage: {
    asset: unknown;
    alt: string;
    url: string;
  };
  shelf?: string;
};

const allBooksQuery = groq`*[_type == "book"] | order(displayOrder asc, _createdAt asc) {
  _id,
  bookTitle,
  bookDescription,
  bookImage,
  shelf
}`;

const booksByShelfQuery = groq`*[_type == "book" && shelf == $shelf] | order(displayOrder asc, _createdAt asc) {
  _id,
  bookTitle,
  bookDescription,
  bookImage,
  shelf
}`;

export async function getAllBooks(): Promise<SanityBook[]> {
  if (!isSanityConfigured()) {
    return [];
  }
  return sanityClient.fetch<SanityBook[]>(allBooksQuery, {}, { next: { revalidate: 60 } });
}

export async function getBooksByShelf(shelf: string): Promise<SanityBook[]> {
  if (!isSanityConfigured()) {
    return [];
  }
  return sanityClient.fetch<SanityBook[]>(
    booksByShelfQuery,
    { shelf },
    { next: { revalidate: 60 } }
  );
}
