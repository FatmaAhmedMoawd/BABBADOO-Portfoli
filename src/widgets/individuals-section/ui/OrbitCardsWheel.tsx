'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useInView, useReducedMotion } from 'motion/react';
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
import {
  INDIVIDUAL_ORBIT_CARDS,
  type IndividualOrbitCard,
  type IndividualOrbitIconId,
} from '../model/cardsData';

const ICON_MAP: Record<IndividualOrbitIconId, React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
  compass: Compass,
  clock: Clock,
  'check-circle': CheckCircle2,
  'phone-call': PhoneCall,
  'map-pin': MapPin,
  sliders: SlidersHorizontal,
  store: Store,
  navigation: Navigation,
};

const TOTAL_CARDS = INDIVIDUAL_ORBIT_CARDS.length;
const ANGLE_STEP = (Math.PI * 2) / TOTAL_CARDS; // Exact 45deg (360 / 8)
const INITIAL_ANGLE = -Math.PI / 2;
const BASE_ANGULAR_SPEED = 0.115; // radians per second (~54.6s per full 360° orbit)

const GEAR_TICKS = Array.from({ length: 24 }, (_, idx) => idx * 15);

interface OrbitCardFaceProps {
  card: IndividualOrbitCard;
}

const OrbitCardFace: React.FC<OrbitCardFaceProps> = ({ card }) => {
  const IconComponent = ICON_MAP[card.icon];

  return (
    <div
      style={{
        backgroundColor: card.bgColor,
        borderColor: card.borderColor,
        boxShadow: `0 18px 40px -16px ${card.shadowColor}, 0 4px 12px -6px rgba(30, 27, 26, 0.06)`,
      }}
      className={cn(
        'group relative w-full h-full border p-2 md:p-2.5 lg:p-3.5 xl:p-4 flex flex-col justify-between gap-1 md:gap-1.5 lg:gap-2.5 text-start overflow-hidden transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.05] motion-reduce:transition-none motion-reduce:hover:scale-100',
        card.radiusClass
      )}
    >
      {/* Subtle Top Hairline Accent */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: card.accentLineColor }}
        className="block w-6 md:w-7 lg:w-9 h-[2px] rounded-full shrink-0"
      />

      {/* Icon + Title */}
      <div className="space-y-1 md:space-y-1.5 lg:space-y-2">
        <div
          style={{
            backgroundColor: card.iconBgColor,
            color: card.iconColor,
          }}
          className="w-5 h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 xl:w-9 xl:h-9 rounded-md md:rounded-lg lg:rounded-xl flex items-center justify-center shrink-0"
        >
          <IconComponent
            className="w-3 h-3 md:w-3.5 md:h-3.5 lg:w-[17px] lg:h-[17px]"
            aria-hidden={true}
          />
        </div>

        <h3
          style={{ color: card.titleColor }}
          className="text-[10.5px] md:text-[12px] lg:text-[13.5px] xl:text-[14.5px] font-bold leading-[1.3] lg:leading-snug"
        >
          {card.title}
        </h3>
      </div>

      {/* Clear Concise Description */}
      <p
        style={{ color: card.descColor }}
        className="text-[10.5px] md:text-[11.5px] lg:text-[12.5px] xl:text-[13px] font-semibold leading-[1.35] md:leading-[1.4] lg:leading-relaxed"
      >
        {card.description}
      </p>
    </div>
  );
};

export const OrbitCardsWheel: React.FC = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const hasEnteredView = useInView(stageRef, {
    once: true,
    amount: 'some',
    margin: '0px 0px -10% 0px',
  });
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const isPausedRef = useRef(false);
  const isInViewRef = useRef(true);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isInViewRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(stageEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const desktopQuery = window.matchMedia('(min-width: 640px)');
    let isDesktopOrTablet = desktopQuery.matches;

    const handleMediaChange = (e: MediaQueryListEvent) => {
      isDesktopOrTablet = e.matches;
    };
    desktopQuery.addEventListener('change', handleMediaChange);

    let rafId = 0;
    let lastTime = performance.now();
    let baseAngle = INITIAL_ANGLE;
    let speedFactor = 1;

    const applyFrame = (angle: number) => {
      if (ringRef.current) {
        const deg = ((angle - INITIAL_ANGLE) * 180) / Math.PI;
        ringRef.current.style.transform = `translate3d(-50%, -50%, 0) rotate(${deg.toFixed(3)}deg)`;
      }

      for (let i = 0; i < TOTAL_CARDS; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const theta = angle + i * ANGLE_STEP;
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);

        el.style.setProperty('--cos', cos.toFixed(6));
        el.style.setProperty('--sin', sin.toFixed(6));
      }
    };

    applyFrame(baseAngle);

    const tick = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(rawDt, 0.05);

      const isVisible =
        typeof document === 'undefined' || document.visibilityState === 'visible';

      if (isDesktopOrTablet && isVisible && isInViewRef.current) {
        const targetFactor = isPausedRef.current ? 0 : 1;
        speedFactor += (targetFactor - speedFactor) * Math.min(1, dt * 6);

        if (speedFactor > 0.001) {
          baseAngle += BASE_ANGULAR_SPEED * speedFactor * dt;
          applyFrame(baseAngle);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      desktopQuery.removeEventListener('change', handleMediaChange);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={stageRef}
      className="babado-orbit-stage hidden sm:block relative w-full mx-auto select-none"
      role="region"
      aria-label="خدمات بابادو للأفراد في مسار دائري متواصل"
    >
      {/* Static Outer Circular Orbital Path Track */}
      <div
        aria-hidden="true"
        style={{ transform: 'translate3d(-50%, -50%, 0)' }}
        className="babado-orbit-ring-track pointer-events-none absolute left-1/2 top-1/2"
      >
        <svg
          viewBox="0 0 400 400"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
        >
          <circle
            cx="200"
            cy="200"
            r="198"
            stroke="rgba(181, 122, 52, 0.22)"
            strokeWidth="1.2"
            strokeDasharray="5 7"
          />
        </svg>
      </div>

      {/* Rotating Circular Gear Ring (Spins in Lockstep with the 8 Orbiting Cards) */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ transform: 'translate3d(-50%, -50%, 0)' }}
        className="pointer-events-none absolute left-1/2 top-1/2 w-[228px] h-[228px] md:w-[276px] md:h-[276px] lg:w-[330px] lg:h-[330px] xl:w-[370px] xl:h-[370px] will-change-transform"
      >
        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="w-full h-full overflow-visible"
        >
          <circle
            cx="200"
            cy="200"
            r="176"
            stroke="rgba(181, 122, 52, 0.16)"
            strokeWidth="1"
          />

          {GEAR_TICKS.map((deg) => (
            <line
              key={deg}
              x1="200"
              y1="14"
              x2="200"
              y2="28"
              stroke="rgba(181, 122, 52, 0.28)"
              strokeWidth="1.4"
              strokeLinecap="round"
              transform={`rotate(${deg} 200 200)`}
            />
          ))}
        </svg>
      </div>

      {/* Static Center Hub with Official Navbar Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center text-center"
      >
        <div className="w-[136px] h-[136px] md:w-[164px] md:h-[164px] lg:w-[186px] lg:h-[186px] rounded-full bg-[#FAF6EE]/92 backdrop-blur-xs border border-[#B57A34]/20 shadow-[0_14px_34px_-14px_rgba(30,27,26,0.14)] flex items-center justify-center p-4">
          <Image
            src="/brand/babbadoo-logo.png"
            alt="شعار بابادو BABBADOO"
            width={514}
            height={800}
            className="h-14 md:h-16 lg:h-[76px] w-auto object-contain shrink-0"
          />
        </div>
      </div>

      {/* 8 Orbiting Cards (Exact 45° spacing on fixed circular radius) */}
      {INDIVIDUAL_ORBIT_CARDS.map((card, index) => {
        const theta = INITIAL_ANGLE + index * ANGLE_STEP;
        const initCos = Math.cos(theta);
        const initSin = Math.sin(theta);

        return (
          <article
            key={card.id}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            tabIndex={0}
            aria-label={`${card.title}: ${card.description}`}
            onMouseEnter={() => {
              isPausedRef.current = true;
            }}
            onMouseLeave={() => {
              isPausedRef.current = false;
            }}
            onFocus={() => {
              isPausedRef.current = true;
            }}
            onBlur={() => {
              isPausedRef.current = false;
            }}
            style={
              {
                '--cos': initCos.toFixed(6),
                '--sin': initSin.toFixed(6),
                zIndex: 16,
              } as React.CSSProperties
            }
            className="babado-orbit-card-slot focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] rounded-[24px]"
          >
            <Reveal
              variant="fromBottom"
              duration={0.4}
              delay={index * 0.055}
              when={hasEnteredView}
              className="w-full h-full"
            >
              <OrbitCardFace card={card} />
            </Reveal>
          </article>
        );
      })}
    </div>
  );
};
