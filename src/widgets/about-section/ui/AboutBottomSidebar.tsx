'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/shared/ui/Button';
import { RevealGroup, RevealItem } from '@/shared/ui/Reveal';

interface AboutBottomSidebarProps {
  badgeText: string;
  headlineText: string;
  subtitleText: string;
  primaryCtaText: string;
  secondaryCtaText: string;
}

export const AboutBottomSidebar: React.FC<AboutBottomSidebarProps> = ({
  badgeText,
  headlineText,
  subtitleText,
  primaryCtaText,
  secondaryCtaText,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <RevealGroup
      stagger={0.06}
      className="lg:col-span-5 lg:self-center lg:my-auto space-y-6 text-center md:text-start"
    >
      <div className="space-y-3.5 sm:space-y-4">
        <RevealItem
          variant="fromRight"
          duration={0.4}
          className="flex justify-center md:justify-start"
        >
          <span className="relative overflow-hidden inline-flex items-center px-3 py-1 md:px-3.5 md:py-1.5 rounded-md bg-amber-50 border border-amber-300/80 text-xs font-semibold text-amber-800 md:shadow-[0_0_18px_rgba(181,122,52,0.10)]">
            <span
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/40 to-transparent animate-badge-shimmer"
            />
            <span className="relative z-10">{badgeText}</span>
          </span>
        </RevealItem>

        <RevealItem variant="fromRight" duration={0.42} className="space-y-3">
          <h3 className="text-[1.45rem] sm:text-3xl lg:text-[2rem] font-bold text-zinc-900 leading-[1.42] sm:leading-snug text-balance max-w-[22ch] md:max-w-none mx-auto md:mx-0 break-words">
            {headlineText}
          </h3>
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
            whileInView={prefersReducedMotion ? undefined : { scaleX: 1, opacity: 1 }}
            animate={prefersReducedMotion ? { scaleX: 1, opacity: 1 } : undefined}
            viewport={{ once: true, amount: 'some', margin: '0px 0px -10% 0px' }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
            }
            className="hidden md:block h-[2px] w-16 origin-right rounded-full bg-gradient-to-l from-amber-600 via-amber-500/65 to-transparent"
          />
        </RevealItem>

        <RevealItem variant="fromRight" duration={0.42}>
          <p className="text-[14.5px] sm:text-base text-zinc-700 leading-[1.75] sm:leading-relaxed max-w-[36ch] sm:max-w-xl mx-auto md:mx-0 text-balance break-words">
            {subtitleText}
          </p>
        </RevealItem>
      </div>

      <RevealItem
        variant="fromRight"
        duration={0.42}
        className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5"
      >
        <Button
          href="/about"
          variant="primary"
          surface="light"
          size="md"
          className="md:px-8 md:py-3.5 md:min-h-[50px] md:min-w-[164px] md:text-[15px] md:gap-2.5"
        >
          <span>{primaryCtaText}</span>
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Button>

        <Button
          href="#businesses"
          variant="secondary"
          surface="light"
          size="md"
          className="md:px-8 md:py-3.5 md:min-h-[50px] md:min-w-[156px] md:text-[15px]"
        >
          <span>{secondaryCtaText}</span>
        </Button>
      </RevealItem>
    </RevealGroup>
  );
};
