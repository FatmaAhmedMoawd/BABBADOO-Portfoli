'use client';

import React from 'react';
import Link from 'next/link';
import { homeContentAr } from '@/shared/content/ar/home';
import { Carousel } from '@/features/carousel';
import { Card } from '@/shared/ui/Card';
import { Heading } from '@/shared/ui/Heading';
import { Icon } from '@/shared/ui/Icon';

export const AudienceSlider: React.FC = () => {
  const { audience } = homeContentAr;

  return (
    <section className="py-14 sm:py-20 border-t border-[#231F20]">
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10 text-start">
          <Heading level={2} kicker={audience.sectionSubtitle.text}>
            {audience.sectionTitle.text}
          </Heading>
        </div>

        <Carousel label="المسارات والشرائح">
          {audience.cards.map((card) => (
            <Card
              key={card.id}
              variant="interactive"
              className="h-full flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-xs font-semibold text-[#E7CD7B] tracking-wider block">
                  مسار مخصص
                </span>
                <h3 className="text-xl font-bold text-[#FFFFFF]">
                  {card.title.text}
                </h3>
                <p className="text-sm text-[#E0DDDC] font-medium leading-relaxed">
                  {card.description.text}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-[#E7CD7B]/15">
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#E7CD7B] hover:text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E7CD7B] rounded"
                >
                  <span>{card.cta.text}</span>
                  <Icon name="arrow-left" size={16} />
                </Link>
              </div>
            </Card>
          ))}
        </Carousel>
      </div>
    </section>
  );
};
