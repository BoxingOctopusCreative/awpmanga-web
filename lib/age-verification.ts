import { cookies } from 'next/headers';
import type { BookShelfSlug } from '@/lib/nav-config';

/** Cookie set after the visitor confirms they are 18+. */
export const AGE_VERIFICATION_COOKIE = 'awp-age-verified';

/** 30 days — typical age-gate persistence. */
export const AGE_VERIFICATION_MAX_AGE_SEC = 60 * 60 * 24 * 30;

export const AGE_GATED_BOOK_SHELVES: readonly BookShelfSlug[] = ['adult'];

export function isAgeGatedBookShelf(slug: BookShelfSlug): boolean {
  return AGE_GATED_BOOK_SHELVES.includes(slug);
}

export async function isAgeVerified(): Promise<boolean> {
  const store = await cookies();
  return store.get(AGE_VERIFICATION_COOKIE)?.value === '1';
}
