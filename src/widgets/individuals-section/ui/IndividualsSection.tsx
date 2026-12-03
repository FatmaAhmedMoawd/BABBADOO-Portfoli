import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { individualsContentAr } from '@/shared/content/ar/individuals';
import { Button } from '@/shared/ui/Button';
import { Reveal } from '@/shared/ui/Reveal';
import { OrbitCardsWheel } from './OrbitCardsWheel';
import { MobileIndividualsSlider } from './MobileIndividualsSlider';

export const IndividualsSection: React.FC = () => {
  const { hero } = individualsContentAr;

  return (
    <section
      id="individuals"
      className="relative bg-[#FAF6EE] text-[#1E1B1A] py-14 sm:py-20 border-t border-zinc-200/80 overflow-x-clip scroll-mt-24"
    >
      <div className="space-y-6 sm:space-y-8">
        {/* Concise Editorial Header */}
        <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <Reveal variant="fromBottom" duration={0.4}>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.45rem] font-bold text-[#1E1B1A] leading-tight text-balance">
                {hero.headline.text}
              </h2>
            </Reveal>

            <Reveal variant="fromBottom" duration={0.4} delay={0.06}>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed text-balance">
                معلومات حقيقية عن الأنشطة والخدمات حولك لتختار وتتحرك بثقة.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Mobile (< 640px): Responsive Horizontal Auto-Slider */}
        <div className="sm:hidden">
          <MobileIndividualsSlider />
        </div>

        {/* Tablet & Desktop (640px+): 8-Card Rotating Circular Orbit Wheel */}
        <div className="hidden sm:block w-full max-w-[1240px] mx-auto px-2 sm:px-3 lg:px-6">
          <OrbitCardsWheel />
        </div>

        {/* Single Clean Action CTA */}
        <div className="babbadoo-container px-4 sm:px-6 lg:px-8 pt-1 flex justify-center">
          <Button
            href="/individuals"
            variant="glow"
            surface="light"
            glowTone="gold"
            size="md"
            className="group/cta"
            coreClassName="px-7 py-2.5 min-h-[44px] text-sm font-bold gap-2.5"
          >
            <span>اكتشف المزيد</span>
            <ArrowLeft
              className="w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:-translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </section>
  );
};
