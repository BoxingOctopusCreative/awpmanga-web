'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { BRAND_LOGO_ALT, BRAND_LOGO_SRC } from '@/lib/brand';
import type { HomePageCarouselSlide } from '@/lib/home-page-carousel-query';
import { urlForImage } from '@/lib/sanity.image';

const ROTATE_MS = 6000;
const SLIDE_TRANSITION_MS = 400;

type Props = {
  slides: HomePageCarouselSlide[];
};

export function HomePageCarousel({ slides }: Props) {
  const slideCount = slides.length;
  const loopSlides =
    slideCount > 1 ? [...slides, { ...slides[0], _id: `${slides[0]._id}-clone` }] : slides;
  const trackLength = loopSlides.length;

  const [trackIndex, setTrackIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (slideCount < 2) {
      return;
    }
    const timer = window.setInterval(() => {
      setTrackIndex((current) => current + 1);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [slideCount]);

  useEffect(() => {
    if (slideCount < 2 || trackIndex !== slideCount) {
      return;
    }

    const track = trackRef.current;
    if (!track) {
      return;
    }

    let snapped = false;
    const snapToStart = () => {
      if (snapped) {
        return;
      }
      snapped = true;
      setTransitionEnabled(false);
      setTrackIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
        });
      });
    };

    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.target !== track || event.propertyName !== 'transform') {
        return;
      }
      snapToStart();
    };

    track.addEventListener('transitionend', onTransitionEnd);
    const fallbackTimer = window.setTimeout(snapToStart, SLIDE_TRANSITION_MS + 50);

    return () => {
      track.removeEventListener('transitionend', onTransitionEnd);
      window.clearTimeout(fallbackTimer);
    };
  }, [trackIndex, slideCount]);

  return (
    <section className="awp-carousel" aria-label="Featured images">
      <div
        ref={trackRef}
        className={`awp-carousel-track${transitionEnabled ? '' : ' awp-carousel-track--instant'}`}
        style={
          trackLength > 0
            ? { transform: `translateX(calc(-${trackIndex} * 100cqi))` }
            : undefined
        }
      >
        {loopSlides.map((slide, index) => {
          const slideAlt = slide.image.alt?.trim() ?? '';
          return (
            <div
              key={slide._id}
              className="awp-carousel-slide"
              aria-hidden={index !== trackIndex}
            >
              <Image
                src={urlForImage(slide.image.asset).width(1600).height(900).auto('format').url()}
                alt={slideAlt}
                aria-hidden={slideAlt ? undefined : true}
                fill
                sizes="100vw"
                className="awp-carousel-image"
                priority={index === 0}
              />
            </div>
          );
        })}
      </div>
      <div className="awp-carousel-logo">
        <Image
          src={BRAND_LOGO_SRC}
          alt={BRAND_LOGO_ALT}
          width={800}
          height={800}
          className="awp-carousel-logo-img"
          priority
        />
      </div>
    </section>
  );
}
