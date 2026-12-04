import React from 'react';
import Image from 'next/image';
import { homeContentAr } from '@/shared/content/ar/home';
import { Button } from '@/shared/ui/Button';
import { Reveal } from '@/shared/ui/Reveal';

const HERO_WATERMARK_URL = '/brand/babbadoo-logo.webp';

export const Hero: React.FC = () => {
  const { hero } = homeContentAr;

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-64px)] md:min-h-[calc(100svh-84px)] flex items-center justify-center pt-10 pb-24 sm:pt-12 sm:pb-28 md:py-12 overflow-hidden scroll-mt-24 text-center"
    >
      {/* Decorative Background Logo Layer (strictly confined to Hero Section) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Soft gold halo behind the headline so the hero does not read as empty */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[820px] max-w-[130vw] max-h-[130vw] rounded-full bg-[radial-gradient(circle,rgba(231,205,123,0.10)_0%,rgba(231,205,123,0.04)_38%,rgba(3,4,4,0)_70%)]" />

        {/* Bottom-end (bottom-left in RTL) decorative logo */}
        <div className="absolute bottom-5 sm:bottom-8 lg:bottom-10 end-4 sm:end-10 lg:end-16 w-32 sm:w-40 md:w-48 lg:w-56 aspect-square opacity-[0.10] animate-hero-logo-2">
          <Image
            src={HERO_WATERMARK_URL}
            alt=""
            fill
            sizes="(max-width: 768px) 160px, 224px"
            className="object-contain"
          />
        </div>
      </div>

      <Reveal
        variant="fade"
        trigger="mount"
        duration={0.45}
        className="babbadoo-container relative z-10 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto flex flex-col items-center justify-center">
          {/* Eyebrow Badge */}
          <div className="mb-5 sm:mb-6 animate-float">
            <p className="relative inline-flex items-center justify-center overflow-hidden bg-amber-500/10 border border-amber-400/25 rounded-full px-5 py-1.5 text-xs sm:text-[13px] font-medium text-[#E7CD7B] shadow-[0_0_20px_rgba(231,205,123,0.08)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#F6E29B]/25 to-transparent animate-badge-shimmer"
              />
              <span className="relative z-10">{hero.eyebrow.text}</span>
            </p>
          </div>

          {/* Main Headline (H1): Strictly 2 lines on laptop separated by <br /> */}
          <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] xl:text-[3rem] 2xl:text-[3.25rem] font-bold text-[#FFFFFF] leading-[1.48] tracking-tight">
            <span className="lg:whitespace-nowrap">{hero.headlineLine1.text}</span>
            <br />
            <span className="lg:whitespace-nowrap">{hero.headlineLine2.text}</span>
          </h1>

          {/* Single descriptive line matching Line 1 width on desktop */}
          <p className="mt-5 sm:mt-6 text-base lg:text-[15.5px] xl:text-lg text-[#E0DDDC] max-w-5xl mx-auto leading-relaxed lg:whitespace-nowrap">
            {hero.description.text}
          </p>

          {/* Two wide centered action buttons */}
          <div className="mt-8 sm:mt-10 w-full md:w-auto flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center justify-center gap-4 md:gap-5">
            <Button
              href="#about"
              variant="glow"
              surface="dark"
              size="lg"
              className="w-full md:w-auto md:min-w-[230px]"
              coreClassName="px-6 md:px-12 py-3.5 text-lg font-bold"
            >
              {hero.primaryCta.text}
            </Button>
            <Button
              href="#businesses"
              variant="secondary"
              size="lg"
              className="w-full md:w-auto md:min-w-[230px] px-6 md:px-12 py-4 text-lg font-bold rounded-full transition-all duration-300"
            >
              {hero.secondaryCta.text}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
