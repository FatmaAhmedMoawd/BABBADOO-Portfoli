'use client';

import React from 'react';
import Image from 'next/image';
import { DISCOVERY_IMAGES } from '../model/discoveryData';

export const MobileAutoSlider: React.FC = () => {
  return (
    <div
      dir="ltr"
      role="region"
      aria-roledescription="carousel"
      aria-label="معرض اكتشاف بابادو"
      className="w-full overflow-hidden select-none"
    >
      {/* Two identical duplicated sets: -50% translates exactly 1 full set with zero jump or gap */}
      <div className="flex w-max items-center animate-babado-mobile-track">
        {[0, 1].map((dupIndex) => {
          const isDuplicate = dupIndex === 1;
          return (
            <div
              key={dupIndex}
              aria-hidden={isDuplicate || undefined}
              className="flex shrink-0 items-center gap-3.5 pr-3.5"
            >
              {DISCOVERY_IMAGES.map((item, idx) => (
                <div
                  key={`${dupIndex}-${item.id}`}
                  className="shrink-0 w-[224px] h-[224px] sm:w-[244px] sm:h-[244px] rounded-[22px] overflow-hidden bg-[#EFECE6] border border-black/[0.06] shadow-[0_14px_30px_-10px_rgba(30,27,26,0.18),0_4px_12px_rgba(30,27,26,0.06)] relative"
                >
                  <Image
                    src={item.src}
                    alt={isDuplicate ? '' : item.alt}
                    fill
                    sizes="(max-width: 640px) 224px, 244px"
                    priority={!isDuplicate && idx < 4}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />

                  {/* Measured Bottom Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                  />

                  {/* Short Phrase Inside Image */}
                  <span
                    dir="rtl"
                    className="pointer-events-none absolute bottom-3.5 inset-x-3.5 text-start text-sm sm:text-[15px] font-bold text-white leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};
