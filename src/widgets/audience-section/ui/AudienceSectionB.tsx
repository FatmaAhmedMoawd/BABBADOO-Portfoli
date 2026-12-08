'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/shared/ui/Button';
import Image, { type StaticImageData } from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { homeContentAr } from '@/shared/content/ar/home';
import { Reveal } from '@/shared/ui/Reveal';

// Carousels are arrow-only (client request, round 62): set to true to re-enable auto-advance.
const AUTO_ADVANCE_ENABLED: boolean = false;
import individualsImg from '@/assets/images/promise_find_card_1796133670486.webp';
import businessesImg from '@/assets/images/about_business_owners_1796280251475.webp';
import brandingImg from '@/assets/images/stage_understand_details_1796247600783.webp';
import partnersImg from '@/assets/images/stage_act_connect_1796247600646.webp';

interface Tone {
  band: string;
  accent: string;
  photo: StaticImageData;
  alt: string;
  pos: string;
}

const TONES: readonly Tone[] = [
  { band: '#FBF0D6', accent: '#A9762A', photo: individualsImg, alt: 'شخص بيستخدم موبايله في الشارع', pos: 'object-[50%_30%]' },
  { band: '#F4E6CC', accent: '#9C6B22', photo: businessesImg, alt: 'صاحبة نشاط جوه محلها', pos: 'object-[40%_40%]' },
  { band: '#FAEFC4', accent: '#8F6F1E', photo: brandingImg, alt: 'مساحة عمل لتصميم الهوية', pos: 'object-[50%_55%]' },
  { band: '#E4E8DA', accent: '#6B7458', photo: partnersImg, alt: 'لقاء تعاون بين شخصين', pos: 'object-[50%_35%]' },
];

const ARROW_BTN =
  'inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C99A3F] bg-[#FBF6EA] text-[#8A5A1F] transition-colors hover:bg-[#F6ECD5] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]';

const NOTES = ['دوّر واختار من غير لف', 'خلّي نشاطك يبان صح', 'شكل يشبه نشاطك فعلاً', 'تعالوا نبني حاجة سوا'];

const HandArrow: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 48 22" fill="none" stroke="#A8957A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M45 4C34 2 20 3 8 14" />
    <path d="M7 9.5 8 14.5 13.5 15" />
  </svg>
);

export const AudienceSectionB: React.FC = () => {
  const { audience } = homeContentAr;
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const pauseUntilRef = useRef(0);
  const autoIndexRef = useRef(0);

  const syncActive = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const tb = track.getBoundingClientRect();
    const center = tb.left + tb.width / 2;
    let nearest = 0;
    let smallest = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, index) => {
      const b = child.getBoundingClientRect();
      const d = Math.abs(b.left + b.width / 2 - center);
      if (d < smallest) {
        smallest = d;
        nearest = index;
      }
    });
    setActive(nearest);
    // while she is swiping, keep the auto-advance in step with where she left it
    if (Date.now() < pauseUntilRef.current) autoIndexRef.current = nearest;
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

  /** scrolls the row sideways only, so the page never jumps under her */
  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    const r = card.getBoundingClientRect();
    const c = track.getBoundingClientRect();
    track.scrollBy({ left: r.left + r.width / 2 - (c.left + c.width / 2), behavior: 'smooth' });
  }, []);

  // the boxes advance on their own, and stop advancing for a moment whenever she takes over
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const track = trackRef.current;
    if (!track) return;
    const total = track.children.length;
    let onScreen = true;
    const io = new IntersectionObserver((entries) => {
      onScreen = entries.some((e) => e.isIntersecting);
    }, { threshold: 0.35 });
    io.observe(track);
    const id = AUTO_ADVANCE_ENABLED
      ? window.setInterval(() => {
          if (!onScreen) return;
          if (!window.matchMedia('(max-width: 767px)').matches) return;
          if (Date.now() < pauseUntilRef.current) return;
          autoIndexRef.current = (autoIndexRef.current + 1) % total;
          setActive(autoIndexRef.current);
          goTo(autoIndexRef.current);
        }, 1250)
      : undefined;
    const pause = () => {
      pauseUntilRef.current = Date.now() + 6000;
    };
    track.addEventListener('pointerdown', pause, { passive: true });
    track.addEventListener('touchstart', pause, { passive: true });
    track.addEventListener('wheel', pause, { passive: true });
    return () => {
      window.clearInterval(id);
      io.disconnect();
      track.removeEventListener('pointerdown', pause);
      track.removeEventListener('touchstart', pause);
      track.removeEventListener('wheel', pause);
    };
  }, [goTo]);

  return (
    <section id="audience" className="scroll-mt-24 relative overflow-x-clip border-t border-zinc-200/80 bg-[#FAF6EE] py-14 text-[#1E1B1A] sm:py-20">
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <h2 className="text-2xl font-bold leading-tight text-balance sm:text-3xl lg:text-[2.35rem]">{audience.sectionTitle.text}</h2>
          <p className="text-sm leading-relaxed text-zinc-600 text-balance sm:text-base">{audience.sectionSubtitle.text}</p>
        </div>

        <div ref={trackRef} onScroll={syncActive} className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-auto md:mt-16 md:grid md:max-w-[860px] md:grid-cols-2 md:gap-x-10 md:gap-y-14 md:auto-rows-fr md:overflow-visible md:px-0 md:pb-0">
          {audience.cards.map((card, i) => {
            const t = TONES[i];
            return (
              <Reveal key={card.id} variant="fromBottom" duration={0.4} delay={i * 0.05} className="relative h-full w-[84vw] max-w-[340px] shrink-0 snap-center md:flex md:w-auto md:max-w-none md:shrink">
                <a
                  href={card.href}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[20px] border border-[#E3D3AC] bg-white p-3 text-start shadow-[0_14px_30px_-22px_rgba(90,64,20,0.5)] transition-[translate,box-shadow] duration-300 hover:[translate:0_-3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EE] motion-reduce:transition-none"
                >
                  <span className="px-1 pb-2 text-[11px] font-semibold text-[#9A8B72]">{String(i + 1).padStart(2, '0')}</span>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[14px] md:aspect-[16/10] bg-[#F1E7D2]">
                    <Image src={t.photo} alt={t.alt} fill sizes="(max-width: 767px) 84vw, 440px" className={`object-cover ${t.pos}`} />
                  </div>
                  <div
                    className="relative -mt-10 flex w-full flex-1 flex-col"
                    style={{ filter: `drop-shadow(1px 0 0 ${t.accent}30) drop-shadow(-1px 0 0 ${t.accent}30) drop-shadow(0 1px 0 ${t.accent}30) drop-shadow(0 -1px 0 ${t.accent}30)` }}
                  >
                  <div className="flex flex-1 flex-col rounded-bl-[14px] rounded-br-[14px] rounded-tr-[14px] px-4 pb-4 pt-3 [clip-path:polygon(100%_0,28%_0,22%_38px,0_38px,0_100%,100%_100%)]" style={{ backgroundColor: t.band }}>
                    <h3 className="text-base font-bold sm:text-[17px]" style={{ color: t.accent }}>{card.title.text}</h3>
                    <div className="mb-2 mt-3 h-px w-full bg-black/10" />
                    <p className="line-clamp-3 min-h-[4.4rem] text-[13px] leading-relaxed text-[#5A514D] font-medium sm:text-sm">{card.description.text}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[12px] font-bold" style={{ color: t.accent }}>
                      {card.cta.text}
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                  </div>
                </a>

                {/* hand-drawn note outside the card, desktop only */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 hidden w-44 -translate-y-1/2 items-center gap-2 lg:flex ${
                    i % 2 === 0 ? 'left-full ms-3' : 'right-full me-3 flex-row-reverse'
                  }`}
                >
                  <span className={`block text-[14px] italic leading-snug text-[#8F7D5E] font-medium ${i % 2 === 0 ? '-rotate-2 text-end' : 'rotate-2 text-start'}`}>{NOTES[i]}</span>
                  <HandArrow className={`h-5 w-10 shrink-0 ${i % 2 === 0 ? '' : '-scale-x-100'}`} />
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-center gap-4 md:hidden" dir="rtl">
          <button
            type="button"
            onClick={() => {
              pauseUntilRef.current = Date.now() + 6000;
              autoIndexRef.current = Math.max(0, active - 1);
              goTo(active - 1);
            }}
            disabled={active === 0}
            aria-label="السابق"
            data-hc-arrow=""
            className={ARROW_BTN}
          >
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              pauseUntilRef.current = Date.now() + 6000;
              autoIndexRef.current = Math.min(audience.cards.length - 1, active + 1);
              goTo(active + 1);
            }}
            disabled={active === audience.cards.length - 1}
            aria-label="التالي"
            data-hc-arrow=""
            className={ARROW_BTN}
          >
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center">
          <div data-hc-follow="fill" className="flex">
            <Button href="/about" variant="primary" surface="light" size="md" className="w-full md:min-h-[50px] md:min-w-[164px] md:px-8 md:py-3.5 md:text-[15px] md:gap-2.5">
              <span>اعرف بابادو</span>
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Button>
          </div>
          <div data-hc-follow="outline" className="flex">
            <Button href="/#contact" variant="secondary" surface="light" size="md" className="w-full md:min-h-[50px] md:min-w-[164px] md:px-8 md:py-3.5 md:text-[15px]">
              <span>تواصل معنا</span>
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
};
