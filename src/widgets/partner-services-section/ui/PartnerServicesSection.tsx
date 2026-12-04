'use client';

import { Reveal } from '@/shared/ui/Reveal';
import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Handshake } from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/Button';
import {
  PARTNER_SERVICES,
  type PartnerServiceItem,
} from '../model/partnerServicesData';

interface PartnerMarqueeCardProps {
  service: PartnerServiceItem;
  trackIndex: number;
  isDuplicate?: boolean;
}

const PartnerMarqueeCard: React.FC<PartnerMarqueeCardProps> = ({
  service,
  trackIndex,
  isDuplicate = false,
}) => {
  const [imageError, setImageError] = useState(false);
  // Strict alternation across the entire marquee track:
  // 0: DOWN, 1: UP, 2: DOWN, 3: UP, 4: DOWN, 5: UP, ...
  const isDownPosition = trackIndex % 2 === 0;

  return (
    <div
      dir="rtl"
      className={cn(
        'w-[228px] sm:w-[252px] lg:w-[272px] shrink-0 flex',
        isDownPosition
          ? 'pt-8 sm:pt-12 pb-1'
          : 'pt-1 pb-8 sm:pb-12'
      )}
    >
      <a
        href="#contact"
        tabIndex={isDuplicate ? -1 : 0}
        className="group flex flex-col w-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CD7B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#292A2D]"
      >
        <article className="flex-1 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
          {/* Compact Photographic Frame with Architectural Offset Backing Layer */}
          <div className="relative pt-2 pe-2 shrink-0">
            {/* Layered Offset Shadow / Backing Plate */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 end-0 bottom-2 start-2 rounded-lg bg-[#1D1E21] border border-white/10 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />

            {/* Main Foreground Image */}
            <div className="relative z-10 aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#202124] border border-white/12 shadow-[0_16px_32px_-14px_rgba(0,0,0,0.65)]">
              {!imageError ? (
                <Image
                  src={service.imageSrc}
                  alt={isDuplicate ? '' : service.imageAlt}
                  width={service.width}
                  height={service.height}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 639px) 228px, (max-width: 1023px) 252px, 272px"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-3 text-center bg-[#202124]">
                  <Handshake className="w-5 h-5 text-[#E7CD7B]/80" aria-hidden="true" />
                  <span className="text-xs font-semibold text-white">
                    {service.title}
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-45"
              />
            </div>
          </div>

          {/* Editorial Studio Typography Directly Below Image */}
          <div className="flex-1 flex flex-col justify-between mt-3.5 text-start pe-2">
            <div>
              {/* Number & Subtle Partner Network Indicator */}
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] font-semibold text-[#E7CD7B] tabular-nums tracking-wider shrink-0">
                  {service.number}/
                </span>
                <span className="text-[11.5px] font-medium text-[#E0DDDC]/85 truncate">
                  {service.partnerLabel}
                </span>
              </div>

              {/* Partner Title */}
              <h3 className="text-[15px] sm:text-base font-bold text-white leading-snug transition-colors duration-200 group-hover:text-[#E7CD7B]">
                {service.title}
              </h3>

              {/* Optional Separate Name Attribution (not merged into store name) */}
              {service.secondaryName && (
                <p className="mt-1 text-xs font-medium text-[#E7CD7B]/85 leading-snug">
                  {service.secondaryName}
                </p>
              )}

              {/* Concise Honest Description */}
              <p className="mt-1.5 text-[12.5px] text-[#E0DDDC]/85 leading-relaxed">
                {service.summary}
              </p>
            </div>

            {/* Diagonal Arrow (↗) at Bottom-Left Corner of Card */}
            <div className="mt-3 flex items-end justify-end">
              <ArrowUpRight
                className="w-4 h-4 shrink-0 text-[#E7CD7B]/85 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E07A22] motion-reduce:transition-none"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>
          </div>
        </article>
      </a>
    </div>
  );
};

export interface PartnerServicesSectionProps {
  services?: readonly PartnerServiceItem[];
}

export const PartnerServicesSection: React.FC<PartnerServicesSectionProps> = ({
  services = PARTNER_SERVICES,
}) => {
  // For an odd number of services (5), repeating twice per half-track (10 items)
  // guarantees strict DOWN -> UP -> DOWN -> UP -> DOWN -> UP... alternation across the loop seam.
  const halfTrackItems = useMemo(() => {
    if (services.length % 2 === 1) {
      return [...services, ...services];
    }
    return [...services];
  }, [services]);

  return (
    <section
      id="partner-services"
      className="relative bg-[#292A2D] text-white py-14 sm:py-20 border-t border-white/10 overflow-x-clip scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="section-fade-from-cream pointer-events-none absolute inset-x-0 top-0 z-0 h-20 sm:h-28"
      />
      {/* Subtle Charcoal Film Grain Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.065] mix-blend-overlay charcoal-grain-overlay"
      />

      <div className="relative z-10 space-y-9 sm:space-y-11">
        {/* Clean Header: Title & Short Intro Description Only */}
        <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
          <Reveal variant="fromBottom" distance={14} duration={0.45} className="max-w-2xl mx-auto text-center space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.45rem] font-bold text-white leading-[1.24] tracking-tight text-balance">
              شركاء بابادو
            </h2>

            <p className="text-sm sm:text-base text-[#E0DDDC]/80 leading-relaxed text-balance">
              أنشطة وخدمات محلية مميزة ضمن عائلة بابادو.
            </p>
          </Reveal>
        </div>

        {/* Continuous Infinite Horizontal Marquee with Strict Zigzag Vertical Rhythm */}
        <div
          dir="ltr"
          className="partner-marquee-viewport marquee-edge-fade relative w-full overflow-hidden py-1"
          role="region"
          aria-label="شركاء بابادو"
        >
          <div className="flex w-max animate-partner-marquee motion-reduce:w-full motion-reduce:animate-none">
            {[0, 1].map((dupIndex) => {
              const isSecondHalf = dupIndex === 1;
              return (
                <div
                  key={dupIndex}
                  aria-hidden={isSecondHalf}
                  className={
                    isSecondHalf
                      ? 'flex shrink-0 items-stretch gap-5 sm:gap-7 pr-5 sm:pr-7 motion-reduce:hidden'
                      : 'flex shrink-0 items-stretch gap-5 sm:gap-7 pr-5 sm:pr-7 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0 motion-reduce:px-4'
                  }
                >
                  {halfTrackItems.map((service, idx) => {
                    const isExtraInOddCycle = idx >= services.length;
                    const isDuplicate = isSecondHalf || isExtraInOddCycle;
                    return (
                      <div
                        key={`${dupIndex}-${idx}-${service.id}`}
                        aria-hidden={isExtraInOddCycle && !isSecondHalf ? true : undefined}
                        className={
                          isExtraInOddCycle && !isSecondHalf
                            ? 'flex motion-reduce:hidden'
                            : 'flex'
                        }
                      >
                        <PartnerMarqueeCard
                          service={service}
                          trackIndex={idx}
                          isDuplicate={isDuplicate}
                        />
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimal B2B CTA */}
        <div className="babbadoo-container px-4 sm:px-6 lg:px-8 flex justify-center pt-1">
          <Button
            href="#contact"
            variant="glow"
            surface="dark"
            size="lg"
            className="group/cta focus-visible:ring-offset-[#292A2D]"
            coreClassName="px-7 py-3 min-h-[46px] text-sm font-bold gap-3"
          >
            <span>خدمات الشركاء</span>
            <ArrowLeft
              className="w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:-translate-x-1.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </section>
  );
};
