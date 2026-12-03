'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from 'motion/react';
import { cn } from '@/shared/lib/cn';
import { DISCOVERY_IMAGES, type DiscoveryImageItem } from '../model/discoveryData';

interface StageGeometry {
  cardWidth: number;
  cardHeight: number;
  stageHeight: number;
  radiusX: number;
  radiusZ: number;
  pxPerCard: number;
}

const STEP_ANGLE_DEG = 40;
const STEP_ANGLE_RAD = (STEP_ANGLE_DEG * Math.PI) / 180;
const AUTOPLAY_INTERVAL_MS = 3000;
const AUTOPLAY_RESUME_DELAY_MS = 2000;

function computeStageGeometry(width: number): StageGeometry {
  const safeWidth = Math.max(300, width);
  const cardWidth = Math.round(Math.min(256, Math.max(198, safeWidth * 0.56)));
  const cardHeight = Math.round(cardWidth * 1.18);
  const stageHeight = cardHeight + 36;
  const radiusX = Math.round(safeWidth * 0.64);
  const radiusZ = Math.round(cardWidth * 2.05);
  const pxPerCard = Math.round(Math.max(140, cardWidth * 0.72));

  return {
    cardWidth,
    cardHeight,
    stageHeight,
    radiusX,
    radiusZ,
    pxPerCard,
  };
}

function wrapDiff(index: number, progress: number, total: number): number {
  const mod = (((index - progress) % total) + total) % total;
  return mod > total / 2 ? mod - total : mod;
}

function wrapIndex(index: number, total: number): number {
  return ((index % total) + total) % total;
}

interface CurvedCarouselCardProps {
  item: DiscoveryImageItem;
  index: number;
  total: number;
  isActive: boolean;
  progress: MotionValue<number>;
  radiusXMV: MotionValue<number>;
  radiusZMV: MotionValue<number>;
  cardWidth: number;
  cardHeight: number;
  prefersReducedMotion: boolean;
  onSelectCard: (index: number, currentDiff: number) => void;
}

const CurvedCarouselCard: React.FC<CurvedCarouselCardProps> = ({
  item,
  index,
  total,
  isActive,
  progress,
  radiusXMV,
  radiusZMV,
  cardWidth,
  cardHeight,
  prefersReducedMotion,
  onSelectCard,
}) => {
  const x = useTransform([progress, radiusXMV], ([p, rx]) => {
    const diff = wrapDiff(index, p as number, total);
    const angle = diff * STEP_ANGLE_RAD;
    // RTL cylinder arc: +diff (next) curves to the left (-x), -diff (prev) curves to the right (+x)
    return -(rx as number) * Math.sin(angle);
  });

  const z = useTransform([progress, radiusZMV], ([p, rz]) => {
    const diff = wrapDiff(index, p as number, total);
    const angle = diff * STEP_ANGLE_RAD;
    return -(rz as number) * (1 - Math.cos(angle));
  });

  const rotateY = useTransform(progress, (p) => {
    const diff = wrapDiff(index, p, total);
    // ~40deg per step, curving like the inside of a cylinder into depth
    return Math.max(-72, Math.min(72, diff * STEP_ANGLE_DEG));
  });

  const scale = useTransform(progress, (p) => {
    const absD = Math.abs(wrapDiff(index, p, total));
    return Math.max(0.56, 1 - absD * 0.165);
  });

  const opacity = useTransform(progress, (p) => {
    const absD = Math.abs(wrapDiff(index, p, total));
    return Math.max(0, 1 - Math.pow(absD / 2.55, 1.45));
  });

  const filter = useTransform(progress, (p) => {
    const absD = Math.abs(wrapDiff(index, p, total));
    if (absD < 0.08) return 'blur(0px)';
    const blurPx = Math.min(4, absD * 1.45);
    return `blur(${blurPx.toFixed(2)}px)`;
  });

  const zIndex = useTransform(progress, (p) => {
    const absD = Math.abs(wrapDiff(index, p, total));
    return Math.round(50 - absD * 10);
  });

  const pointerEvents = useTransform(progress, (p) => {
    const absD = Math.abs(wrapDiff(index, p, total));
    return absD <= 1.6 ? 'auto' : 'none';
  });

  return (
    <motion.div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} من ${total}: ${item.label}`}
      aria-hidden={!isActive}
      onClick={() => {
        const diff = wrapDiff(index, progress.get(), total);
        onSelectCard(index, diff);
      }}
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        left: '50%',
        top: '50%',
        marginLeft: `${-cardWidth / 2}px`,
        marginTop: `${-cardHeight / 2}px`,
        x,
        z,
        rotateY,
        scale,
        opacity,
        filter,
        zIndex,
        pointerEvents,
        transformStyle: 'preserve-3d',
        willChange: 'transform, opacity, filter',
      }}
      className={cn(
        'absolute origin-center',
        !isActive && 'cursor-pointer'
      )}
    >
      {/* Subtle idle floating motion */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [-3, 3, -3] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 4.2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: (index % 5) * 0.35,
              }
        }
        className="w-full h-full"
      >
        <article
          className={cn(
            'relative w-full h-full rounded-3xl overflow-hidden flex flex-col select-none',
            'bg-gradient-to-b from-white via-[#FCFBF9] to-[#F5F0E6]',
            'border border-white/95 ring-1 transition-shadow duration-300',
            isActive
              ? 'ring-[#B57A34]/25 shadow-[0_24px_48px_-14px_rgba(30,27,26,0.24),0_10px_22px_-8px_rgba(181,122,52,0.16)]'
              : 'ring-black/[0.06] shadow-[0_14px_28px_-12px_rgba(30,27,26,0.16),0_4px_10px_-4px_rgba(30,27,26,0.06)]'
          )}
        >
          {/* Glossy Top Specular Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1/2 bg-gradient-to-b from-white/30 via-white/[0.06] to-transparent"
          />

          {/* Card Image */}
          <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#EFECE6]">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 220px, 256px"
              priority={index < 3}
              draggable={false}
              referrerPolicy="no-referrer"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/10 to-transparent"
            />
          </div>

          {/* Card Text Below Image */}
          <div
            dir="rtl"
            className="relative z-10 shrink-0 px-4 py-3 flex items-center justify-between gap-2 bg-white/90 backdrop-blur-md border-t border-black/[0.04]"
          >
            <span className="text-[15px] font-bold text-[#1E1B1A] leading-tight truncate">
              {item.label}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'w-2 h-2 rounded-full shrink-0 transition-transform duration-300',
                isActive
                  ? 'bg-gradient-to-br from-[#E7CD7B] to-[#B57A34] scale-110'
                  : 'bg-[#1E1B1A]/15 scale-90'
              )}
            />
          </div>
        </article>
      </motion.div>
    </motion.div>
  );
};

export const MobileCurvedCarousel: React.FC = () => {
  const total = DISCOVERY_IMAGES.length;
  const prefersReducedMotion = useReducedMotion() ?? false;

  const stageRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationPlaybackControls | null>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startProgress: number;
    lastX: number;
    lastTime: number;
    velocityCardsPerSec: number;
    lockedAxis: 'none' | 'horizontal' | 'vertical';
  } | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [geometry, setGeometry] = useState<StageGeometry>(() =>
    computeStageGeometry(375)
  );

  const progress = useMotionValue(0);
  const radiusXMV = useMotionValue(geometry.radiusX);
  const radiusZMV = useMotionValue(geometry.radiusZ);

  useEffect(() => {
    radiusXMV.set(geometry.radiusX);
    radiusZMV.set(geometry.radiusZ);
  }, [geometry.radiusX, geometry.radiusZ, radiusXMV, radiusZMV]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const next = computeStageGeometry(el.clientWidth);
      setGeometry((prev) =>
        prev.cardWidth === next.cardWidth &&
        prev.radiusX === next.radiusX &&
        prev.radiusZ === next.radiusZ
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

  useEffect(() => {
    return () => {
      animRef.current?.stop();
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const pauseAutoplay = useCallback(() => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    setIsAutoplayPaused(true);
  }, []);

  const scheduleAutoplayResume = useCallback(() => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      resumeTimerRef.current = null;
      setIsAutoplayPaused(false);
    }, AUTOPLAY_RESUME_DELAY_MS);
  }, []);

  const springToTarget = useCallback(
    (targetProgress: number) => {
      animRef.current?.stop();
      setActiveIndex(wrapIndex(targetProgress, total));

      if (prefersReducedMotion) {
        progress.set(targetProgress);
        return;
      }

      animRef.current = animate(progress, targetProgress, {
        type: 'spring',
        stiffness: 260,
        damping: 28,
        mass: 0.9,
      });
    },
    [prefersReducedMotion, progress, total]
  );

  // Autoplay every 3 seconds in a continuous loop when not reduced motion or paused
  useEffect(() => {
    if (prefersReducedMotion || isAutoplayPaused || total <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      springToTarget(Math.round(progress.get()) + 1);
    }, AUTOPLAY_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [prefersReducedMotion, isAutoplayPaused, total, progress, springToTarget]);

  const handleSelectCard = useCallback(
    (_index: number, currentDiff: number) => {
      if (didDragRef.current) return;
      if (Math.abs(currentDiff) < 0.25) return;
      pauseAutoplay();
      const base = progress.get();
      springToTarget(Math.round(base + currentDiff));
      scheduleAutoplayResume();
    },
    [pauseAutoplay, progress, scheduleAutoplayResume, springToTarget]
  );

  const handleDotClick = useCallback(
    (dotIndex: number) => {
      pauseAutoplay();
      const current = progress.get();
      const diff = wrapDiff(dotIndex, current, total);
      springToTarget(Math.round(current + diff));
      scheduleAutoplayResume();
    },
    [pauseAutoplay, progress, scheduleAutoplayResume, springToTarget, total]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pauseAutoplay();
      animRef.current?.stop();
      didDragRef.current = false;

      dragStateRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startProgress: progress.get(),
        lastX: e.clientX,
        lastTime: performance.now(),
        velocityCardsPerSec: 0,
        lockedAxis: 'none',
      };
    },
    [pauseAutoplay, progress]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const state = dragStateRef.current;
      if (!state || state.pointerId !== e.pointerId) return;

      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;

      if (state.lockedAxis === 'none') {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.1) {
          state.lockedAxis = 'vertical';
          dragStateRef.current = null;
          scheduleAutoplayResume();
          return;
        }
        state.lockedAxis = 'horizontal';
        didDragRef.current = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if capture is unsupported
        }
      }

      if (state.lockedAxis !== 'horizontal') return;

      const now = performance.now();
      const dt = Math.max(8, now - state.lastTime) / 1000;
      const stepDx = e.clientX - state.lastX;
      const instantVelocity = stepDx / geometry.pxPerCard / dt;
      state.velocityCardsPerSec =
        state.velocityCardsPerSec * 0.55 + instantVelocity * 0.45;
      state.lastX = e.clientX;
      state.lastTime = now;

      const nextProgress = state.startProgress + dx / geometry.pxPerCard;
      progress.set(nextProgress);
      setActiveIndex(wrapIndex(Math.round(nextProgress), total));
    },
    [geometry.pxPerCard, progress, scheduleAutoplayResume, total]
  );

  const finishDrag = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const state = dragStateRef.current;
      if (!state || state.pointerId !== e.pointerId) return;
      dragStateRef.current = null;

      scheduleAutoplayResume();

      if (state.lockedAxis !== 'horizontal') return;

      const current = progress.get();
      const inertia = Math.max(-1.4, Math.min(1.4, state.velocityCardsPerSec * 0.16));
      const nearest = Math.round(current + inertia);
      springToTarget(nearest);

      window.setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    },
    [progress, scheduleAutoplayResume, springToTarget]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        pauseAutoplay();
        springToTarget(Math.round(progress.get()) + 1);
        scheduleAutoplayResume();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        pauseAutoplay();
        springToTarget(Math.round(progress.get()) - 1);
        scheduleAutoplayResume();
      }
    },
    [pauseAutoplay, progress, scheduleAutoplayResume, springToTarget]
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="معرض اكتشاف بابادو"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative w-full select-none focus:outline-none"
    >
      {/* 3D Cylinder Perspective Container */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className="relative w-full overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
        style={{
          height: `${geometry.stageHeight}px`,
          perspective: '1200px',
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {DISCOVERY_IMAGES.map((item, idx) => (
            <CurvedCarouselCard
              key={item.id}
              item={item}
              index={idx}
              total={total}
              isActive={activeIndex === idx}
              progress={progress}
              radiusXMV={radiusXMV}
              radiusZMV={radiusZMV}
              cardWidth={geometry.cardWidth}
              cardHeight={geometry.cardHeight}
              prefersReducedMotion={prefersReducedMotion}
              onSelectCard={handleSelectCard}
            />
          ))}
        </div>
      </div>

      {/* Dot Indicators */}
      <div
        dir="rtl"
        role="tablist"
        aria-label="اختيار الشريحة"
        className="mt-2 flex items-center justify-center gap-1"
      >
        {DISCOVERY_IMAGES.map((item, idx) => {
          const isCurrent = activeIndex === idx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`عرض ${item.label}`}
              onClick={() => handleDotClick(idx)}
              className="babado-btn-dot-wrap p-1.5 rounded-full focus-visible:outline-2 focus-visible:outline-[#B57A34] focus-visible:outline-offset-2"
            >
              <span
                data-active={isCurrent ? 'true' : 'false'}
                className={cn(
                  'babado-btn-dot block h-1.5 rounded-full transition-all duration-300',
                  isCurrent
                    ? 'w-5 bg-[#B57A34]'
                    : 'w-1.5 bg-[#1E1B1A]/20 hover:bg-[#1E1B1A]/40'
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Screen Reader Announcement */}
      <div
        className="sr-only"
        aria-live={isAutoplayPaused ? 'polite' : 'off'}
        aria-atomic="true"
      >
        {`${DISCOVERY_IMAGES[activeIndex]?.label ?? ''} (${activeIndex + 1} من ${total})`}
      </div>
    </div>
  );
};
