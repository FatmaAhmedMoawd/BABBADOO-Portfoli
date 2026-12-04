'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import Image, { type StaticImageData } from 'next/image';
import { motion, useInView } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Navigation,
  PhoneCall,
  SlidersHorizontal,
  Store,
} from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import { Reveal } from '@/shared/ui/Reveal';
import stageFindImg from '@/assets/images/stage_find_local_1796247600559.webp';
import stageUnderstandImg from '@/assets/images/stage_understand_details_1796247600783.webp';
import stageChooseImg from '@/assets/images/stage_choose_best_1796247601779.webp';
import stageActImg from '@/assets/images/stage_act_connect_1796247600646.webp';
import aboutDiscoverImg from '@/assets/images/about_discover_local_1796280250486.webp';
import aboutManageImg from '@/assets/images/about_manage_business_1796280250665.webp';
import aboutUsersImg from '@/assets/images/about_users_experience_1796280252719.webp';
import aboutBusinessesImg from '@/assets/images/about_business_owners_1796280251475.webp';
import {
  INDIVIDUAL_ORBIT_CARDS,
  type IndividualOrbitCard,
  type IndividualOrbitIconId,
} from '../model/cardsData';

const ICON_MAP: Record<
  IndividualOrbitIconId,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  compass: Compass,
  clock: Clock,
  'check-circle': CheckCircle2,
  'phone-call': PhoneCall,
  'map-pin': MapPin,
  sliders: SlidersHorizontal,
  store: Store,
  navigation: Navigation,
};

const CARD_IMAGES: Record<string, { src: StaticImageData; alt: string }> = {
  'discover-nearby': {
    src: stageFindImg,
    alt: 'اكتشاف الأنشطة القريبة عبر الهاتف بسهولة',
  },
  'working-hours': {
    src: aboutManageImg,
    alt: 'مواعيد العمل الفعلية والمنظمة لكل نشاط محلي',
  },
  'available-services': {
    src: stageUnderstandImg,
    alt: 'الاطلاع على الخدمات المتاحة فعليًا قبل التحرك',
  },
  'direct-contact': {
    src: stageActImg,
    alt: 'تواصل مباشر وسريع مع أصحاب الأنشطة',
  },
  'clear-route': {
    src: aboutUsersImg,
    alt: 'تحديد موقع النشاط ومسار الوصول بوضوح',
  },
  'organized-choice': {
    src: stageChooseImg,
    alt: 'مقارنة منظمة للخيارات القريبة لاختيار الأنسب',
  },
  'local-directory': {
    src: aboutDiscoverImg,
    alt: 'دليل الزقازيق المحلي للأنشطة والخدمات اليومية',
  },
  'next-step': {
    src: aboutBusinessesImg,
    alt: 'خطوة تالية مباشرة نحو الخدمة أو الزيارة',
  },
};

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

interface FanGeometry {
  cardWidth: number;
  cardHeight: number;
  side1X: number;
  side2X: number;
  stageHeight: number;
  perspective: number;
}

function computeFanGeometry(width: number): FanGeometry {
  const safeWidth = Math.max(300, width);
  const cardWidth = Math.round(Math.min(228, Math.max(182, safeWidth * 0.56)));
  const cardHeight = Math.round(cardWidth * 1.32);
  const side1X = Math.round(Math.min(112, Math.max(76, safeWidth * 0.245)));
  const side2X = Math.round(Math.min(194, Math.max(134, safeWidth * 0.43)));
  const stageHeight = cardHeight + 96;

  return {
    cardWidth,
    cardHeight,
    side1X,
    side2X,
    stageHeight,
    perspective: 1050,
  };
}

interface FanPose {
  x: number;
  y: number;
  z: number;
  rotateZ: number;
  rotateY: number;
  scale: number;
  opacity: number;
  zIndex: number;
  scrimOpacity: number;
  isCenter: boolean;
  isVisible: boolean;
}

function getRainbowFanPose(
  cardIndex: number,
  activeIndex: number,
  total: number,
  geo: FanGeometry
): FanPose {
  let diff = ((cardIndex - activeIndex) % total + total) % total;
  if (diff > total / 2) diff -= total;

  // Front Center Card (Apex of Rainbow Fan)
  if (diff === 0) {
    return {
      x: 0,
      y: 0,
      z: 90,
      rotateZ: 0,
      rotateY: 0,
      scale: 1,
      opacity: 1,
      zIndex: 50,
      scrimOpacity: 0,
      isCenter: true,
      isVisible: true,
    };
  }

  // Immediate Side Cards (Tier 1 of Rainbow Arc: RTL flows right -> left)
  if (diff === 1 || diff === -1) {
    const dir = -diff; // +1 (next) sits on left (-x), -1 (prev) sits on right (+x)
    return {
      x: dir * geo.side1X,
      y: 22,
      z: -30,
      rotateZ: dir * 10,
      rotateY: -dir * 12,
      scale: 0.86,
      opacity: 0.94,
      zIndex: 36,
      scrimOpacity: 0.14,
      isCenter: false,
      isVisible: true,
    };
  }

  // Outer Side Cards (Tier 2 of Rainbow Arc)
  if (diff === 2 || diff === -2) {
    const dir = diff > 0 ? -1 : 1;
    return {
      x: dir * geo.side2X,
      y: 54,
      z: -105,
      rotateZ: dir * 19,
      rotateY: -dir * 20,
      scale: 0.72,
      opacity: 0.76,
      zIndex: 22,
      scrimOpacity: 0.28,
      isCenter: false,
      isVisible: true,
    };
  }

  // Recessed / Hidden Back Cards
  const dir = diff > 0 ? -1 : 1;
  return {
    x: diff === 4 ? 0 : dir * geo.side2X * 0.9,
    y: 78,
    z: -190,
    rotateZ: diff === 4 ? 0 : dir * 24,
    rotateY: diff === 4 ? 0 : -dir * 24,
    scale: 0.56,
    opacity: 0,
    zIndex: 8,
    scrimOpacity: 0.4,
    isCenter: false,
    isVisible: false,
  };
}

interface FanCardProps {
  card: IndividualOrbitCard;
  isCenter: boolean;
}

const FanCard: React.FC<FanCardProps> = ({ card, isCenter }) => {
  const IconComponent = ICON_MAP[card.icon];
  const media = CARD_IMAGES[card.id] ?? CARD_IMAGES['discover-nearby'];
  const [imgError, setImgError] = useState(false);

  return (
    <article
      style={{
        backgroundColor: card.bgColor,
        borderColor: isCenter ? 'rgba(181, 122, 52, 0.42)' : card.borderColor,
        boxShadow: isCenter
          ? `0 24px 46px -14px rgba(30, 27, 26, 0.24), 0 10px 24px -10px ${card.shadowColor}`
          : `0 14px 28px -14px ${card.shadowColor}, 0 4px 10px -6px rgba(30, 27, 26, 0.08)`,
      }}
      className="w-full h-full rounded-[24px] border overflow-hidden flex flex-col text-start select-none transition-[border-color,box-shadow] duration-500"
    >
      {/* Top Photographic Frame */}
      <div className="relative h-[52%] w-full shrink-0 overflow-hidden bg-[#EAE3D5]">
        {/* Fallback Styled Layer */}
        <div
          aria-hidden="true"
          style={{ backgroundColor: card.iconBgColor, color: card.iconColor }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-1.5"
        >
          <IconComponent className="w-7 h-7" aria-hidden={true} />
        </div>

        {!imgError && (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes="240px"
            priority={isCenter}
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="object-cover object-center"
          />
        )}

        {/* Measured Bottom Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 via-black/15 to-transparent"
        />

        {/* Crisp Corner Icon Badge */}
        <div
          style={{
            backgroundColor: card.iconBgColor,
            color: card.iconColor,
          }}
          className="absolute bottom-2.5 start-3 w-8 h-8 rounded-xl flex items-center justify-center shadow-xs border border-white/60"
        >
          <IconComponent className="w-4 h-4" aria-hidden={true} />
        </div>
      </div>

      {/* Bottom Content Panel */}
      <div className="flex-1 flex flex-col justify-between p-3.5 sm:p-4 min-h-0">
        <div className="space-y-1.5">
          <span
            aria-hidden="true"
            style={{ backgroundColor: card.accentLineColor }}
            className="block w-8 h-[2.5px] rounded-full shrink-0"
          />
          <h3
            style={{ color: card.titleColor }}
            className="text-[14.5px] font-bold leading-snug"
          >
            {card.title}
          </h3>
        </div>

        <p
          style={{ color: card.descColor }}
          className="text-[12px] font-semibold leading-[1.55] line-clamp-3"
        >
          {card.description}
        </p>
      </div>
    </article>
  );
};

const AUTOPLAY_INTERVAL_MS = 1300;

export const MobileIndividualsSlider: React.FC = () => {
  const total = INDIVIDUAL_ORBIT_CARDS.length;
  const containerRef = useRef<HTMLDivElement>(null);
  const hasEnteredView = useInView(containerRef, {
    once: true,
    amount: 'some',
    margin: '0px 0px -10% 0px',
  });
  const pointerStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [geometry, setGeometry] = useState<FanGeometry>(() =>
    computeFanGeometry(375)
  );

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const next = computeFanGeometry(el.clientWidth);
      setGeometry((prev) =>
        prev.cardWidth === next.cardWidth &&
        prev.side1X === next.side1X &&
        prev.side2X === next.side2X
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

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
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

      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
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

  const fanPoses = useMemo(
    () =>
      INDIVIDUAL_ORBIT_CARDS.map((_, idx) =>
        getRainbowFanPose(idx, activeIndex, total, geometry)
      ),
    [activeIndex, total, geometry]
  );

  const activeCard = INDIVIDUAL_ORBIT_CARDS[activeIndex];

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden select-none pt-2 pb-4"
      role="region"
      aria-roledescription="carousel"
      aria-label="خدمات بابادو للأفراد"
    >
      {/* Subtle Rainbow Arc Glow Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[72%] rounded-full blur-2xl opacity-70"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(231, 205, 123, 0.25) 0%, rgba(181, 122, 52, 0.08) 54%, transparent 78%)',
        }}
      />

      {/* 3D Curved Fan Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full touch-pan-y"
        style={{
          height: `${geometry.stageHeight}px`,
          perspective: `${geometry.perspective}px`,
          perspectiveOrigin: '50% 42%',
        }}
      >
        <div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {INDIVIDUAL_ORBIT_CARDS.map((card, idx) => {
            const pose = fanPoses[idx];

            return (
              <motion.div
                key={card.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} من ${total}: ${card.title}`}
                aria-hidden={!pose.isVisible}
                initial={false}
                animate={{
                  x: pose.x,
                  y: pose.y,
                  z: pose.z,
                  rotateZ: pose.rotateZ,
                  rotateY: pose.rotateY,
                  scale: pose.scale,
                  opacity: pose.opacity,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.15 }
                    : {
                        duration: 0.62,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                style={{
                  width: `${geometry.cardWidth}px`,
                  height: `${geometry.cardHeight}px`,
                  left: '50%',
                  top: '18px',
                  marginLeft: `${-geometry.cardWidth / 2}px`,
                  zIndex: pose.zIndex,
                  transformStyle: 'preserve-3d',
                  transformOrigin: '50% 85%',
                  willChange: 'transform, opacity',
                }}
                className="absolute pointer-events-none"
              >
                <div className="relative w-full h-full">
                  <Reveal
                    variant="fromBottom"
                    duration={0.4}
                    delay={idx * 0.055}
                    when={hasEnteredView}
                    className="w-full h-full"
                  >
                    <FanCard card={card} isCenter={pose.isCenter} />
                  </Reveal>

                  {/* Atmospheric Depth Veil on Side Fan Cards */}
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

      {/* Screen Reader Status */}
      <div className="sr-only" aria-live="off" aria-atomic="true">
        {`${activeCard?.title ?? ''} (${activeIndex + 1} من ${total})`}
      </div>
    </div>
  );
};
