'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { motion, useInView } from 'motion/react';
import { cn } from '@/shared/lib/cn';
import { AboutBottomCard, AboutBottomCardData } from './AboutBottomCard';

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

interface StageGeometry {
  cardWidth: number;
  cardHeight: number;
  sideOffsetX: number;
  sideRotateDeg: number;
  sideScale: number;
  backScale: number;
  perspective: number;
  stageHeight: number;
  isCompact: boolean;
}

function computeStageGeometry(width: number): StageGeometry {
  const safeWidth = Math.max(300, width);
  const isCompact = safeWidth < 480;

  if (isCompact) {
    const cardWidth = Math.min(266, Math.round(safeWidth * 0.74));
    const cardHeight = 386;
    const sideOffsetX = Math.max(82, Math.round((safeWidth - cardWidth * 0.62) * 0.42));
    return {
      cardWidth,
      cardHeight,
      sideOffsetX,
      sideRotateDeg: 24,
      sideScale: 0.78,
      backScale: 0.64,
      perspective: 960,
      stageHeight: cardHeight + 36,
      isCompact: true,
    };
  }

  if (safeWidth < 640) {
    const cardWidth = Math.min(304, Math.round(safeWidth * 0.58));
    const cardHeight = 428;
    const sideOffsetX = Math.max(124, Math.round((safeWidth - cardWidth * 0.74) * 0.46));
    return {
      cardWidth,
      cardHeight,
      sideOffsetX,
      sideRotateDeg: 28,
      sideScale: 0.8,
      backScale: 0.65,
      perspective: 1120,
      stageHeight: cardHeight + 44,
      isCompact: false,
    };
  }

  const cardWidth = Math.min(340, Math.round(safeWidth * 0.48));
  const cardHeight = 442;
  const sideOffsetX = Math.min(218, Math.max(150, Math.round((safeWidth - cardWidth * 0.76) * 0.45)));

  return {
    cardWidth,
    cardHeight,
    sideOffsetX,
    sideRotateDeg: 30,
    sideScale: 0.81,
    backScale: 0.65,
    perspective: 1250,
    stageHeight: cardHeight + 48,
    isCompact: false,
  };
}

interface CardSlotPose {
  x: number;
  y: number;
  z: number;
  rotateY: number;
  scale: number;
  opacity: number;
  zIndex: number;
  scrimOpacity: number;
  isCenter: boolean;
  isClickableSide: boolean;
}

function getCardSlotPose(
  cardIndex: number,
  activeIndex: number,
  total: number,
  geo: StageGeometry
): CardSlotPose {
  const rel = ((cardIndex - activeIndex) % total + total) % total;

  // Front Hero Card (Center)
  if (rel === 0) {
    return {
      x: 0,
      y: 0,
      z: 105,
      rotateY: 0,
      scale: 1,
      opacity: 1,
      zIndex: 40,
      scrimOpacity: 0,
      isCenter: true,
      isClickableSide: false,
    };
  }

  // Next Card (Positioned on the Left in RTL so movement flows smoothly right -> left)
  if (rel === 1) {
    return {
      x: -geo.sideOffsetX,
      y: 8,
      z: -75,
      rotateY: geo.sideRotateDeg,
      scale: geo.sideScale,
      opacity: 0.88,
      zIndex: 25,
      scrimOpacity: 0.16,
      isCenter: false,
      isClickableSide: true,
    };
  }

  // Previous Card (Positioned on the Right in RTL)
  if (rel === total - 1) {
    return {
      x: geo.sideOffsetX,
      y: 8,
      z: -75,
      rotateY: -geo.sideRotateDeg,
      scale: geo.sideScale,
      opacity: 0.88,
      zIndex: 25,
      scrimOpacity: 0.16,
      isCenter: false,
      isClickableSide: true,
    };
  }

  // Recessed Back Card (Depth Layer behind Center Card)
  return {
    x: 0,
    y: -18,
    z: -210,
    rotateY: 0,
    scale: geo.backScale,
    opacity: 0.42,
    zIndex: 10,
    scrimOpacity: 0.42,
    isCenter: false,
    isClickableSide: false,
  };
}

interface AboutCards3DCarouselProps {
  cards: readonly AboutBottomCardData[];
}

const AUTOPLAY_INTERVAL_MS = 1250;

export const AboutCards3DCarousel: React.FC<AboutCards3DCarouselProps> = ({
  cards,
}) => {
  const total = cards.length;
  const containerRef = useRef<HTMLDivElement>(null);
  const hasRevealedImages = useInView(containerRef, {
    once: true,
    amount: 'some',
    margin: '0px 0px -10% 0px',
  });
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const didSwipeRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [geometry, setGeometry] = useState<StageGeometry>(() =>
    computeStageGeometry(680)
  );

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );

  // Measure available container width accurately across desktop, tablet, and mobile
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const next = computeStageGeometry(el.clientWidth);
      setGeometry((prev) =>
        prev.cardWidth === next.cardWidth &&
        prev.cardHeight === next.cardHeight &&
        prev.sideOffsetX === next.sideOffsetX &&
        prev.isCompact === next.isCompact
          ? prev
          : next
      );
    };

    update();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Track viewport visibility so auto-rotation runs when section is in view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting && entry.intersectionRatio >= 0.15);
      },
      { threshold: [0.15] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToIndex = useCallback(
    (index: number) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  // Continuous Infinite Auto-Play reusing the exact same goNext transition
  const shouldAutoPlay = !prefersReducedMotion && isInView && total > 1;

  useEffect(() => {
    if (!shouldAutoPlay) return;

    let timer: number | undefined;

    const schedule = () => {
      if (document.visibilityState !== 'visible') return;
      timer = window.setTimeout(() => {
        goNext();
      }, AUTOPLAY_INTERVAL_MS);
    };

    schedule();

    const handleVisibility = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      if (document.visibilityState === 'visible') {
        schedule();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [shouldAutoPlay, activeIndex, goNext]);

  // Pointer / Touch Swipe Support (RTL-natural: swipe left = next, swipe right = prev)
  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    didSwipeRef.current = false;
    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      pointerId: e.pointerId,
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const start = pointerStartRef.current;
      if (!start || start.pointerId !== e.pointerId) return;

      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;

      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        didSwipeRef.current = true;
        pointerStartRef.current = null;
        if (dx < 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    },
    [goNext, goPrev]
  );

  const handlePointerUp = useCallback(() => {
    pointerStartRef.current = null;
  }, []);

  // Keyboard Arrow Navigation (RTL: ArrowLeft -> Next, ArrowRight -> Prev)
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goPrev();
      }
    },
    [goNext, goPrev]
  );

  const cardPoses = useMemo(
    () =>
      cards.map((_, idx) =>
        getCardSlotPose(idx, activeIndex, total, geometry)
      ),
    [cards, activeIndex, total, geometry]
  );

  const activeCard = cards[activeIndex];

  return (
    <div
      ref={containerRef}
      className="relative w-full select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="كيف نجمع الطرفين؟"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Warm Gold & Neutral Atmospheric Backdrop Behind 3D Stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-6 bottom-4 rounded-[36px] bg-gradient-to-b from-[#FAF6EE]/95 via-[#F6EFE0]/85 to-transparent border border-[#E7CD7B]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[82%] h-[68%] rounded-full blur-2xl opacity-75"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(231, 205, 123, 0.28) 0%, rgba(181, 122, 52, 0.08) 52%, transparent 78%)',
        }}
      />

      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
        style={{
          height: `${geometry.stageHeight}px`,
          perspective: `${geometry.perspective}px`,
          perspectiveOrigin: '50% 48%',
        }}
      >
        {/* Soft Floor Shadow Anchoring the Center Foreground Card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-3 -translate-x-1/2 h-5 rounded-full blur-md opacity-25 bg-[#030404]"
          style={{ width: `${Math.round(geometry.cardWidth * 0.78)}px` }}
        />

        {/* Preserve-3D Ring Container */}
        <div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {cards.map((card, idx) => {
            const pose = cardPoses[idx];
            const indexNumber = `0${idx + 1}`;

            return (
              <motion.div
                key={card.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} من ${total}: ${card.title}`}
                aria-hidden={!pose.isCenter && !pose.isClickableSide}
                initial={false}
                animate={{
                  x: pose.x,
                  y: pose.y,
                  z: pose.z,
                  rotateY: pose.rotateY,
                  scale: pose.scale,
                  opacity: pose.opacity,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.15 }
                    : {
                        duration: 0.56,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                onClick={() => {
                  if (didSwipeRef.current) return;
                  if (!pose.isCenter) {
                    goToIndex(idx);
                  }
                }}
                style={{
                  width: `${geometry.cardWidth}px`,
                  height: `${geometry.cardHeight}px`,
                  left: '50%',
                  top: '50%',
                  marginLeft: `${-geometry.cardWidth / 2}px`,
                  marginTop: `${-geometry.cardHeight / 2}px`,
                  zIndex: pose.zIndex,
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
                className={cn(
                  'absolute origin-center',
                  pose.isClickableSide && 'cursor-pointer'
                )}
              >
                <div className="relative w-full h-full">
                  <AboutBottomCard
                    card={card}
                    isActive={pose.isCenter}
                    isCompact={geometry.isCompact}
                    indexNumber={indexNumber}
                    imageRevealDelay={idx * 0.07}
                    isImagesRevealed={hasRevealedImages}
                  />

                  {/* Subtle Atmospheric Depth Overlay on Background Cards */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[24px] bg-[#FAF6EE] transition-opacity duration-500"
                    style={{ opacity: pose.scrimOpacity }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Screen Reader Announcement (silent during continuous auto-play) */}
      <div className="sr-only" aria-live="off" aria-atomic="true">
        {`الكارت الحالي: ${activeCard?.title ?? ''} (${activeIndex + 1} من ${total})`}
      </div>
    </div>
  );
};
