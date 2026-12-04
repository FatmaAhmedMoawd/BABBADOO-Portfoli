'use client';

import React from 'react';
import { Reveal } from '@/shared/ui/Reveal';
import { DesktopOrbitGallery } from './DesktopOrbitGallery';
import { MobileCurvedCarousel } from './MobileCurvedCarousel';

export const BrandPromiseSlider: React.FC = () => {
  return (
    <section
      aria-label="اكتشاف بابادو"
      className="relative bg-[#FCFBF9] text-[#1E1B1A] mt-28 sm:mt-32 md:mt-0 pt-16 pb-12 sm:pt-20 sm:pb-12 md:py-10 lg:py-12 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="section-fade-from-dark pointer-events-none absolute inset-x-0 top-0 z-0 h-40 sm:h-56 md:h-60"
      />
      {/* Tablet, Laptop & Desktop (md+): Infinite Elliptical Orbit Gallery */}
      <Reveal variant="fade" duration={0.6} className="babbadoo-container hidden md:block">
        <DesktopOrbitGallery />
      </Reveal>

      {/* Mobile (< md): 3D Curved Card Carousel */}
      <Reveal variant="fade" duration={0.6} className="block md:hidden">
        <MobileCurvedCarousel />
      </Reveal>
    </section>
  );
};
