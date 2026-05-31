import { HomePageCarousel } from '@/components/HomePageCarousel';
import { getHomePageCarouselImages } from '@/lib/home-page-carousel-query';

export default async function Home() {
  const carouselSlides = await getHomePageCarouselImages();

  return (
    <>
      <HomePageCarousel slides={carouselSlides} />
    </>
  );
}
