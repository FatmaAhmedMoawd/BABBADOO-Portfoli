'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { homeContentAr } from '@/shared/content/ar/home';
import { Reveal } from '@/shared/ui/Reveal';

const PAPER_TONES = [
  {
    paper: '#FBF4E3',
    edge: '#EADFC2',
    accent: '#A9762A',
    pin: '#C9A227',
    tilt: '-1.6deg',
  },
  {
    paper: '#F4E9D2',
    edge: '#E3D3B4',
    accent: '#9C6B22',
    pin: '#C0805A',
    tilt: '1.4deg',
  },
  {
    paper: '#FAF0CC',
    edge: '#E8DBAE',
    accent: '#8F6F1E',
    pin: '#B57A34',
    tilt: '-1.1deg',
  },
  {
    paper: '#E8EADF',
    edge: '#D5D9C7',
    accent: '#6B7458',
    pin: '#8A9478',
    tilt: '1.8deg',
  },
] as const;

export const AudienceSection: React.FC = () => {
  const { audience } = homeContentAr;
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const syncActive = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const trackBox = track.getBoundingClientRect();
    const center = trackBox.left + trackBox.width / 2;
    let nearest = 0;
    let smallest = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, index) => {
      const box = child.getBoundingClientRect();
      const distance = Math.abs(box.left + box.width / 2 - center);
      if (distance < smallest) {
        smallest = distance;
        nearest = index;
      }
    });
    setActive(nearest);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    syncActive();
    const settle = window.setTimeout(syncActive, 300);
    track.addEventListener('scroll', syncActive, { passive: true });
    window.addEventListener('resize', syncActive);
    return () => {
      window.clearTimeout(settle);
      track.removeEventListener('scroll', syncActive);
      window.removeEventListener('resize', syncActive);
    };
  }, [syncActive]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <section
      id="audience"
      className="relative overflow-x-clip border-t border-zinc-200/80 bg-[#FAF6EE] py-14 text-[#1E1B1A] scroll-mt-24 sm:py-20"
    >
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <Reveal variant="fromBottom" duration={0.4}>
            <h2 className="text-2xl font-bold leading-tight text-balance sm:text-3xl lg:text-[2.35rem]">
              {audience.sectionTitle.text}
            </h2>
          </Reveal>
          <Reveal variant="fromBottom" duration={0.4} delay={0.06}>
            <p className="text-sm leading-relaxed text-zinc-600 text-balance sm:text-base">
              {audience.sectionSubtitle.text}
            </p>
          </Reveal>
        </div>

        <div
          ref={trackRef}
          className="-mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
        >
          {audience.cards.map((card, index) => {
            const tone = PAPER_TONES[index % PAPER_TONES.length];
            return (
              <Reveal
                key={card.id}
                variant="fromBottom"
                duration={0.4}
                delay={index * 0.05}
                className="h-full w-[78vw] max-w-[320px] shrink-0 snap-center sm:w-auto sm:max-w-none sm:shrink"
              >
                <a
                  href={card.href}
                  style={
                    {
                      backgroundColor: tone.paper,
                      borderColor: tone.edge,
                      '--tilt': tone.tilt,
                    } as React.CSSProperties
                  }
                  className="group relative flex h-full flex-col rounded-[20px] border px-5 pb-5 pt-9 text-start shadow-[0_14px_28px_-20px_rgba(90,64,20,0.55)] transition-[transform,box-shadow,border-color] duration-300 ease-out [transform:rotate(var(--tilt))] hover:shadow-[0_20px_34px_-20px_rgba(90,64,20,0.6)] hover:[transform:rotate(0deg)_translateY(-3px)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EE] motion-reduce:transition-none motion-reduce:hover:[transform:rotate(var(--tilt))]"
                >
                  {/* Push pin */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-3 right-6 flex flex-col items-center"
                  >
                    <span
                      className="block h-[15px] w-[15px] rounded-full ring-[2.5px] ring-white/70"
                      style={{
                        backgroundColor: tone.pin,
                        boxShadow:
                          'inset -1px -2px 3px rgba(0,0,0,0.28), inset 1.5px 1.5px 2px rgba(255,255,255,0.5), 0 3px 6px rgba(60,40,10,0.3)',
                      }}
                    />
                    <span
                      className="mt-[-1px] block h-[9px] w-[2px] rounded-full"
                      style={{ backgroundColor: 'rgba(70,50,20,0.45)' }}
                    />
                  </span>

                  <span
                    className="block text-[26px] font-extrabold leading-none tracking-tight"
                    style={{ color: tone.accent }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3 className="mt-2.5 text-base font-bold text-[#1E1B1A] sm:text-[17px]">
                    {card.title.text}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#5A514D] font-medium sm:text-sm">
                    {card.description.text}
                  </p>

                  <span
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[12px] font-bold"
                    style={{ color: tone.accent }}
                  >
                    {card.cta.text}
                    <ArrowLeft
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>

        {/* Mobile pager */}
        <div className="mt-4 flex items-center justify-center gap-2 sm:hidden">
          {audience.cards.map((card, index) => (
            <button
              key={card.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`اذهب إلى ${card.title.text}`}
              aria-current={active === index ? 'true' : undefined}
              className="flex h-6 min-w-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EE]"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  active === index ? 'w-6 bg-[#B57A34]' : 'w-1.5 bg-[#C9B78E]'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
