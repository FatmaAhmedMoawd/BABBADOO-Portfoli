import React from 'react';
import { homeContentAr } from '@/shared/content/ar/home';
import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';

export const AboutSnapshot: React.FC = () => {
  const { aboutSnapshot } = homeContentAr;

  return (
    <section className="py-12 sm:py-16 border-t border-[#231F20]">
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-[var(--radius-l)] bg-[#231F20] border border-[#E7CD7B]/25 relative overflow-hidden">
          {/* Subtle gold line ornament */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#E7CD7B]/40 to-transparent" />

          <div className="max-w-3xl space-y-5 text-start">
            <span className="text-xs font-semibold text-[#E7CD7B] tracking-wide">
              {aboutSnapshot.title.text}
            </span>
            <p className="font-fluid-h2 text-[#FFFFFF] leading-snug">
              {aboutSnapshot.description.text}
            </p>
            <div className="pt-2">
              <Button href="#about" variant="outline" size="md">
                <span>{aboutSnapshot.cta.text}</span>
                <Icon name="arrow-left" size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
