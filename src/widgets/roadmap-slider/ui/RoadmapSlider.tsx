'use client';

import React from 'react';
import { homeContentAr } from '@/shared/content/ar/home';
import { Carousel } from '@/features/carousel';
import { Card } from '@/shared/ui/Card';
import { Heading } from '@/shared/ui/Heading';
import { Chip } from '@/shared/ui/Chip';

export const RoadmapSlider: React.FC = () => {
  const { roadmap } = homeContentAr;

  return (
    <section className="py-14 sm:py-20 border-t border-[#231F20]">
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10 text-start">
          <Heading level={2} kicker={roadmap.sectionSubtitle.text}>
            {roadmap.sectionTitle.text}
          </Heading>
        </div>

        <Carousel label="خارطة ما نبنيه في بابادو">
          {roadmap.cards.map((card) => (
            <Card
              key={card.id}
              variant="interactive"
              className="h-full flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div>
                  <Chip variant="gold">
                    {roadmap.statusChip.text}
                  </Chip>
                </div>
                <h3 className="text-xl font-bold text-[#FFFFFF]">
                  {card.title.text}
                </h3>
                <p className="text-sm text-[#E0DDDC] font-medium leading-relaxed">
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
