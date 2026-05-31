import { groq } from 'next-sanity';
import { buildBrandfetchLogoUrl } from '@/lib/brandfetch';
import { sanityClient, isSanityConfigured } from '@/lib/sanity.client';

export type SocialLinkDocument = {
  _id: string;
  label: string;
  url: string;
  brandfetchDomain: string;
  iconTheme?: 'light' | 'dark' | null;
};

export type NavSocialLink = SocialLinkDocument & {
  iconUrl: string | null;
};

const socialLinksQuery = groq`*[_type == "socialLink"] | order(displayOrder asc, _createdAt asc) {
  _id,
  label,
  url,
  brandfetchDomain,
  iconTheme
}`;

export async function getSocialLinksForNav(): Promise<NavSocialLink[]> {
  if (!isSanityConfigured()) {
    return [];
  }

  const rows = await sanityClient.fetch<SocialLinkDocument[]>(
    socialLinksQuery,
    {},
    { next: { revalidate: 60 } }
  );

  return rows.map((row) => ({
    ...row,
    iconUrl: buildBrandfetchLogoUrl(row.brandfetchDomain, {
      theme: row.iconTheme === 'light' ? 'light' : 'dark',
    }),
  }));
}
