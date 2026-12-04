'use client';

import React, { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import {
  ArrowLeft,
  Briefcase,
  Check,
  Compass,
  Layers,
  Users,
} from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import { Reveal } from '@/shared/ui/Reveal';

export type AboutCardIconName = 'compass' | 'layers' | 'users' | 'briefcase';

export interface AboutBottomCardData {
  readonly id: string;
  readonly icon: AboutCardIconName;
  readonly title: string;
  readonly points: readonly string[];
  readonly linkLabel: string;
  readonly href: string;
  readonly image: StaticImageData;
  readonly imageAlt: string;
}

const CARD_ICONS: Record<
  AboutCardIconName,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  compass: Compass,
  layers: Layers,
  users: Users,
  briefcase: Briefcase,
};

interface AboutBottomCardProps {
  card: AboutBottomCardData;
  isActive: boolean;
  isCompact?: boolean;
  indexNumber: string;
  imageRevealDelay?: number;
  isImagesRevealed?: boolean;
}

export const AboutBottomCard: React.FC<AboutBottomCardProps> = ({
  card,
  isActive,
  isCompact = false,
  indexNumber,
  imageRevealDelay = 0,
  isImagesRevealed = true,
}) => {
  const CardIcon = CARD_ICONS[card.icon];
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={cn(
        'group relative flex flex-col justify-between w-full h-full overflow-hidden rounded-[24px] bg-white text-right font-[family-name:var(--font-cairo)] transition-[border-color,box-shadow] duration-500',
        isActive
          ? 'border border-[#C8A44B]/80 shadow-[0_28px_60px_-16px_rgba(3,4,4,0.22),0_12px_28px_-10px_rgba(181,122,52,0.22)]'
          : 'border border-zinc-200/90 shadow-[0_14px_34px_-12px_rgba(3,4,4,0.12)]'
      )}
    >
      {/* Top Visual Media Frame */}
      <div
        className={cn(
          'relative w-full shrink-0 overflow-hidden bg-gradient-to-br from-[#231F20] via-[#171414] to-[#030404]',
          isCompact ? 'h-[154px]' : 'h-[188px]'
        )}
      >
        <Reveal
          variant="scaleUp"
          fromScale={0.9}
          duration={0.4}
          delay={imageRevealDelay}
          when={isImagesRevealed}
          className="relative w-full h-full"
        >
          {/* Zero-Broken-Image Styled Fallback */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#231F20] via-[#1A1617] to-[#0B0A0A] text-[#E7CD7B]"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#E7CD7B]/10 border border-[#E7CD7B]/30 flex items-center justify-center">
              <CardIcon className="w-5 h-5" aria-hidden={true} />
            </div>
            <span className="text-xs font-semibold text-[#E0DDDC]/80">
              {card.title}
            </span>
          </div>

          {!imgError && (
            <Image
              src={card.image}
              alt={card.imageAlt}
              fill
              sizes="(max-width: 640px) 270px, 340px"
              priority={indexNumber === '01'}
              referrerPolicy="no-referrer"
              draggable={false}
              onError={() => setImgError(true)}
              className={cn(
                'object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] select-none',
                isActive ? 'scale-100 group-hover:scale-[1.03]' : 'scale-100'
              )}
            />
          )}
        </Reveal>

        {/* Subtle Bottom Edge Depth Gradient for Crisp Separation */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/35 via-black/10 to-transparent"
        />

        {/* Editorial Index Mark on Image Corner */}
        <div className="pointer-events-none absolute top-3 start-3 flex items-center gap-1.5 rounded-lg bg-[#030404]/75 backdrop-blur-xs border border-[#E7CD7B]/35 px-2.5 py-1 text-[11px] font-bold text-[#E7CD7B] tabular-nums">
          <span>{indexNumber}</span>
        </div>
      </div>

      {/* Golden Hairline Divider */}
      <div
        aria-hidden="true"
        className={cn(
          'h-[2px] w-full shrink-0 transition-opacity duration-500',
          isActive
            ? 'bg-gradient-to-l from-[#E7CD7B] via-[#B57A34] to-[#E7CD7B] opacity-90'
            : 'bg-zinc-200 opacity-70'
        )}
      />

      {/* Card Body Content */}
      <div
        className={cn(
          'flex-1 flex flex-col justify-between min-h-0 bg-white',
          isCompact ? 'p-4' : 'p-5 sm:p-6'
        )}
      >
        <div className="space-y-3 min-h-0">
          {/* Card Title & Refined Icon */}
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300',
                isActive
                  ? 'bg-[#FAF6EE] border border-[#C8A44B]/45 text-[#B57A34]'
                  : 'bg-zinc-100 border border-zinc-200 text-zinc-600'
              )}
            >
              <CardIcon className="w-[18px] h-[18px]" aria-hidden={true} />
            </div>
            <h4
              className={cn(
                'font-bold text-zinc-900 leading-snug',
                isCompact ? 'text-base' : 'text-lg sm:text-[1.18rem]'
              )}
            >
              {card.title}
            </h4>
          </div>

          {/* Concise Points */}
          <ul className={cn('space-y-2', isCompact ? 'pt-0.5' : 'pt-1')}>
            {card.points.map((point, pointIdx) => (
              <li
                key={pointIdx}
                className={cn(
                  'flex items-start gap-2 leading-relaxed text-zinc-700',
                  isCompact ? 'text-[12.5px]' : 'text-[13.5px] sm:text-sm'
                )}
              >
                <Check
                  className="w-4 h-4 shrink-0 mt-0.5 text-[#B57A34]"
                  aria-hidden={true}
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Action Button */}
        <div
          className={cn(
            'pt-3 border-t border-zinc-100 flex items-center justify-between gap-3',
            isCompact ? 'mt-3' : 'mt-4'
          )}
        >
          <a
            href={card.href}
            tabIndex={isActive ? 0 : -1}
            aria-disabled={!isActive}
            onClick={(e) => {
              if (!isActive) e.preventDefault();
            }}
            className={cn(
              'babado-btn-filled babado-btn-surface-light group/cta inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]',
              isCompact ? 'px-4 py-2 text-xs' : 'px-5 py-2.5 text-xs sm:text-[13px]',
              isActive
                ? 'bg-[#030404] text-white hover:bg-[#231F20] border border-[#C8A44B]/45 shadow-[0_6px_16px_-6px_rgba(3,4,4,0.35)]'
                : 'bg-zinc-100 text-zinc-500 border border-zinc-200 pointer-events-none'
            )}
          >
            <span>{card.linkLabel}</span>
            <ArrowLeft
              className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/cta:-translate-x-1"
              aria-hidden={true}
            />
          </a>

          <span
            aria-hidden="true"
            className={cn(
              'text-[11px] font-semibold tracking-wide transition-colors duration-300',
              isActive ? 'text-[#8A5A16]' : 'text-zinc-500'
            )}
          >
            بابادو
          </span>
        </div>
      </div>
    </article>
  );
};
