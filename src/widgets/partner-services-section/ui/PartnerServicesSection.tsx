import React from 'react';
import Image from 'next/image';
import { ALL_WORKS } from '@/widgets/works-gallery/model/worksData';
import { TypewriterText } from './TypewriterText';

/** شركاء بابادو: every client from أعمال سابقة, as a circular badge plus its name. */
export const PartnerServicesSection: React.FC = () => (
  <section
    id="partner-services"
    className="relative overflow-x-clip border-t border-zinc-200/80 bg-[#FBF6EA] py-14 text-[#1E1B1A] scroll-mt-24 sm:py-20"
  >
    <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl space-y-3 text-center">
        <h2 className="text-2xl font-bold leading-[1.24] tracking-tight text-balance sm:text-3xl lg:text-[2.45rem]">
          شركاء بابادو
        </h2>

      </div>

      <div className="mt-8 space-y-5 overflow-hidden" dir="ltr">
        {[0, 1].map((row) => (
          <React.Fragment key={row}>
            {row === 1 && (
              <p className="mx-auto max-w-xl px-5 py-3 text-center text-[17px] leading-relaxed text-[#030404] font-semibold sm:text-[19px]" dir="rtl">
                <TypewriterText text="علامات وثقت في بابادو وبنينا معاها حضورها على الإنترنت." />
              </p>
            )}
            <div className="overflow-hidden py-3">
              <div className={`partner-track flex w-max items-center gap-5 sm:gap-7 ${row === 0 ? 'partner-track-right' : 'partner-track-left'}`}>
                {[0, 1].map((copy) => (
                  <ul key={copy} className="flex shrink-0 items-center gap-5 sm:gap-7" aria-hidden={copy === 1} dir="rtl">
                    {(row === 0 ? ALL_WORKS : [...ALL_WORKS.slice(8), ...ALL_WORKS.slice(0,8)].reverse()).map((brand) => (
                      <li key={brand.id} className="shrink-0">
                        <a
                          href="#works"
                          tabIndex={copy === 1 ? -1 : 0}
                          className="flex items-center gap-2.5 rounded-full py-1 pe-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
                        >
                          <span className="relative block h-9 w-9 shrink-0 overflow-hidden rounded-full sm:h-11 sm:w-11">
                            <Image
                              loading="eager"
                              src={brand.logo.src}
                              alt={copy === 1 ? '' : brand.logo.alt}
                              fill
                              sizes="44px"
                              className="h-full w-full rounded-full object-cover"
                            />
                          </span>
                          <span className="whitespace-nowrap text-[13px] font-bold text-[#2A2421] sm:text-[15px]">{brand.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  </section>
);
