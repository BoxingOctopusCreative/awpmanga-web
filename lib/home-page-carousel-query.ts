import { groq } from 'next-sanity';
import { sanityClient, isSanityConfigured } from '@/lib/sanity.client';

export type HomePageCarouselSlide = {
  _id: string;
  image: {
    asset: unknown;
    alt?: string;
  };
};

const carouselImagesQuery = groq`*[_type == "homePageCarouselImage"] | order(displayOrder asc, _createdAt asc) {
  _id,
  image {
    asset,
    alt
  }
}`;

export async function getHomePageCarouselImages(): Promise<HomePageCarouselSlide[]> {
  if (!isSanityConfigured()) {
    return [];
  }
  return sanityClient.fetch<HomePageCarouselSlide[]>(
    carouselImagesQuery,
    {},
    { next: { revalidate: 60 } }
  );
}
