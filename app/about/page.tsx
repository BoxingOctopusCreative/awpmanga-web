import { PortableText } from '@portabletext/react';
import { groq } from 'next-sanity';
import Image from 'next/image';
import { BRAND_LOGO_ALT, BRAND_LOGO_SRC } from '@/lib/brand';
import { sanityClient, isSanityConfigured } from '@/lib/sanity.client';

type PortableTextBlock = {
  _key: string;
  _type: 'block';
  children?: Array<{
    _key: string;
    _type: string;
    text?: string;
  }>;
};

type SanityProfile = {
  _id: string;
  profileTitle?: string;
  profileText?: PortableTextBlock[];
};

const profileQuery = groq`
  *[_type == "profile"] | order(_updatedAt desc)[0] {
    _id,
    profileTitle,
    profileText,
  }
`;

async function getProfile(): Promise<SanityProfile | null> {
  if (!isSanityConfigured()) {
    return null;
  }

  return sanityClient.fetch<SanityProfile | null>(profileQuery, {}, { next: { revalidate: 60 } });
}

export default async function About() {
  const profile = await getProfile();

  return (
    <div className="awp-container">
      {!isSanityConfigured() ? (
        <p className="awp-page-content awp-mb-6">
          Add `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` to start loading profile
          content from Sanity.
        </p>
      ) : null}

      <div className="awp-grid-2 awp-grid-2--center">
        <div className="awp-stack">
          <Image
            src={BRAND_LOGO_SRC}
            alt={BRAND_LOGO_ALT}
            width={400}
            height={400}
            className="awp-about-logo"
          />
        </div>
        <div className="awp-page-content awp-page-content--large">
          {isSanityConfigured() && profile === null ? (
            <p className="awp-page-content awp-page-content--center-md awp-mb-6">
              No profile yet. Add a `profile` document in `/studio` to populate this page.
            </p>
          ) : null}
          {isSanityConfigured() && profile !== null && profile.profileTitle ? (
            <div className="awp-mb-6">
              <h1 className="awp-page-title">{profile.profileTitle}</h1>
            </div>
          ) : null}
          {isSanityConfigured() && profile !== null && profile.profileText && profile.profileText.length > 0 ? (
            <div className="awp-mb-6">
              <PortableText value={profile.profileText} />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
