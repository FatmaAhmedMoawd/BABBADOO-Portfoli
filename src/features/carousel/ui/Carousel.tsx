'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { CAROUSEL_CONFIG } from '../model/config';
import { Icon } from '@/shared/ui/Icon';
import { cn } from '@/shared/lib/cn';

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

export interface CarouselProps {
  label: string;
  children: React.ReactNode[];
  autoplay?: boolean;
  className?: string;
  slideClassName?: string;
}

export const Carousel: React.FC<CarouselProps> = ({
  label,
  children,
  autoplay = true,
  className,
  slideClassName,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );

  const plugins = useMemo(() => {
    if (!autoplay) return [];
    return [
      Autoplay({
        delay: CAROUSEL_CONFIG.AUTOPLAY_MS,
        stopOnInteraction: true,
        stopOnMouseEnter: true,
        playOnInit: false,
      }),
    ];
  }, [autoplay]);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      direction: 'rtl',
      align: 'start',
      containScroll: 'trimSnaps',
      dragFree: false,
      loop: false,
    },
    plugins
  );

  // Sync scroll positions and selection state asynchronously to avoid render waterfalls
  useEffect(() => {
    if (!emblaApi) return;

    const onUpdate = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
      setScrollSnaps(emblaApi.scrollSnapList());
    };

    emblaApi.on('select', onUpdate);
    emblaApi.on('reInit', onUpdate);

    // Initial update via microtask
    queueMicrotask(onUpdate);

    return () => {
      emblaApi.off('select', onUpdate);
      emblaApi.off('reInit', onUpdate);
    };
  }, [emblaApi]);

  // Observer for ≥ 60% visibility
  useEffect(() => {
    if (!autoplay || prefersReducedMotion || !containerRef.current || !emblaApi) return;

    const autoplayPlugin = emblaApi.plugins().autoplay;
    if (!autoplayPlugin) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= CAROUSEL_CONFIG.MIN_VIEWPORT_VISIBILITY) {
            if (document.visibilityState === 'visible' && !prefersReducedMotion) {
              autoplayPlugin.play();
              setIsPlaying(true);
            }
          } else {
            autoplayPlugin.stop();
            setIsPlaying(false);
          }
        });
      },
      { threshold: [CAROUSEL_CONFIG.MIN_VIEWPORT_VISIBILITY] }
    );

    observer.observe(containerRef.current);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        autoplayPlugin.stop();
        setIsPlaying(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [autoplay, prefersReducedMotion, emblaApi]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const togglePlayPause = useCallback(() => {
    if (!emblaApi || prefersReducedMotion) return;
    const autoplayPlugin = emblaApi.plugins().autoplay;
    if (!autoplayPlugin) return;

    if (isPlaying) {
      autoplayPlugin.stop();
      setIsPlaying(false);
    } else {
      autoplayPlugin.play();
      setIsPlaying(true);
    }
  }, [emblaApi, isPlaying, prefersReducedMotion]);

  // Keyboard navigation: ArrowLeft = next (in RTL), ArrowRight = prev, Home = first, End = last
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollNext();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollTo(children.length - 1);
      }
    },
    [scrollNext, scrollPrev, scrollTo, children.length]
  );

  const totalSlides = React.Children.count(children);

  return (
    <div
      ref={containerRef}
      className={cn('relative w-full select-none group', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Viewport & Track */}
      <div
        ref={emblaRef}
        className="overflow-hidden focus-visible:outline-none"
      >
        <div className="flex touch-pan-y -ms-3 sm:-ms-4 md:-ms-5 pb-3">
          {React.Children.map(children, (child, idx) => (
            <div
              key={idx}
              className={cn(
                'min-w-0 shrink-0 ps-3 sm:ps-4 md:ps-5 flex flex-col',
                CAROUSEL_CONFIG.VIEWPORT_PEEK.mobile,
                CAROUSEL_CONFIG.VIEWPORT_PEEK.tablet,
                CAROUSEL_CONFIG.VIEWPORT_PEEK.laptop,
                CAROUSEL_CONFIG.VIEWPORT_PEEK.desktop,
                slideClassName
              )}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} من ${totalSlides}`}
            >
              <div className="h-full flex flex-col">{child}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Live Region */}
      <div
        className="sr-only"
        aria-live={isPlaying ? 'off' : 'polite'}
        aria-atomic="true"
      >
        الشريحة {selectedIndex + 1} من {totalSlides}
      </div>

      {/* Controls Bar: Prev/Next, Dots, and Pause/Play */}
      <div className="flex items-center justify-between mt-6 pt-2 border-t border-[#E7CD7B]/15">
        {/* Navigation Arrows */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label="السابق"
            className="babado-btn-outlined babado-btn-surface-dark w-11 h-11 rounded-full border border-[#E7CD7B]/30 bg-[#231F20] text-[#FFFFFF] hover:text-[#E7CD7B] hover:border-[#E7CD7B] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CD7B]"
          >
            <Icon name="arrow-right" size={18} />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label="التالي"
            className="babado-btn-outlined babado-btn-surface-dark w-11 h-11 rounded-full border border-[#E7CD7B]/30 bg-[#231F20] text-[#FFFFFF] hover:text-[#E7CD7B] hover:border-[#E7CD7B] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CD7B]"
          >
            <Icon name="arrow-left" size={18} />
          </button>
        </div>

        {/* Progress indicator dots */}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="شرائح المعرض">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={index === selectedIndex}
              aria-label={`الانتقال إلى الشريحة ${index + 1}`}
              data-active={index === selectedIndex ? 'true' : 'false'}
              onClick={() => scrollTo(index)}
              className={cn(
                'babado-btn-dot babado-btn-dot-wrap h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E7CD7B]',
                index === selectedIndex
                  ? 'w-6 bg-[#E7CD7B]'
                  : 'w-2 bg-[#E0DDDC]/30 hover:bg-[#E0DDDC]/60'
              )}
            />
          ))}
        </div>

        {/* Mandatory Pause / Play Button */}
        {autoplay && !prefersReducedMotion && (
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'إيقاف مؤقت للتمرير التلقائي' : 'تشغيل التمرير التلقائي'}
            className="babado-btn-outlined babado-btn-surface-dark inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#E7CD7B]/25 bg-[#231F20] text-xs font-medium text-[#E0DDDC] hover:text-[#E7CD7B] hover:border-[#E7CD7B]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CD7B]"
          >
            <Icon name={isPlaying ? 'pause' : 'play'} size={14} />
            <span>{isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
