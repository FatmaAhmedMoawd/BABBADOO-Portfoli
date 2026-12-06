'use client';

import React from 'react';
import { Reveal } from '@/shared/ui/Reveal';
import { ArcFanGallery } from './ArcFanGallery';
import { MobileCurvedCarousel } from './MobileCurvedCarousel';

export const BrandPromiseSlider: React.FC = () => {
  return (
    <section
      aria-label="اكتشاف بابادو"
      className="relative bg-[#FCFBF9] text-[#1E1B1A] mt-0 pt-16 pb-14 sm:mt-0 sm:pt-20 sm:pb-14 md:pt-24 md:pb-24 lg:pt-28 lg:pb-24 overflow-hidden"
    >
      {/* decorative gold circles, palette only */}
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-5 right-[8%] z-0 h-10 w-10 rounded-full bg-[radial-gradient(circle_at_35%_30%,#FBF3D6_0%,#EBD596_100%)] opacity-95 md:-bottom-8 md:right-[12%] md:h-16 md:w-16" />
      {/* Tablet, Laptop & Desktop (md+): Arc fan slider */}
      <Reveal variant="fade" duration={0.6} className="babbadoo-container hidden md:block">
        <ArcFanGallery />
      </Reveal>

      {/* Mobile (< md): 3D Curved Card Carousel */}
      <Reveal variant="fade" duration={0.6} className="block md:hidden">
        <MobileCurvedCarousel />
      </Reveal>
    </section>
  );
};
