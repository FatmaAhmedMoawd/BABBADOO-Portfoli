'use client';

import React from 'react';
import { homeContentAr } from '@/shared/content/ar/home';
import { Carousel } from '@/features/carousel';
import { Card } from '@/shared/ui/Card';
import { Heading } from '@/shared/ui/Heading';

export const ValuesSlider: React.FC = () => {
  const { values } = homeContentAr;

  return (
    <section id="values" className="py-14 sm:py-20 border-t border-[#231F20] scroll-mt-24">
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10 text-start">
          <Heading level={2} kicker={values.sectionSubtitle.text}>
            {values.sectionTitle.text}
          </Heading>
        </div>

        <Carousel label="قيم ومبادئ بابادو">
          {values.cards.map((card, idx) => (
            <Card
              key={card.id}
              variant="interactive"
              className="h-full flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-xs font-semibold text-[#E7CD7B] tracking-wider block">
                  مبدأ 0{idx + 1}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#FFFFFF]">
                  {card.title.text}
                </h3>
                <p className="text-sm text-[#E0DDDC] leading-relaxed">
                  {card.description.text}
                </p>
              </div>
            </Card>
          ))}
        </Carousel>
      </div>
    </section>
  );
};
