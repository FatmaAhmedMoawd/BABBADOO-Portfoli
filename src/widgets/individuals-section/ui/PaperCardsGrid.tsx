'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Clock,
  CheckCircle2,
  PhoneCall,
  MapPin,
  SlidersHorizontal,
  Store,
  Navigation,
  type LucideIcon,
} from 'lucide-react';
import { Reveal } from '@/shared/ui/Reveal';
import { INDIVIDUAL_ORBIT_CARDS } from '../model/cardsData';
import type { IndividualOrbitIconId } from '../model/cardsData';

const CARD_ICONS: Record<IndividualOrbitIconId, LucideIcon> = {
  compass: Compass,
  clock: Clock,
  'check-circle': CheckCircle2,
  'phone-call': PhoneCall,
  'map-pin': MapPin,
  sliders: SlidersHorizontal,
  store: Store,
  navigation: Navigation,
};

/** Her palette, one accent per card: gold, amber, terracotta, olive, sage, dusty rose, mustard, warm brown. No blue. */
const ACCENTS = [
  '#C9973F', // gold
  '#C77E1F', // amber
  '#C46A41', // terracotta
  '#7E7E42', // olive
  '#8A9A5B', // sage
  '#B76E79', // dusty rose
  '#CE9B2D', // mustard
  '#8D6748', // warm brown
];

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

interface OptionCardProps {
  index: number;
  tag: string;
  title: string;
  description: string;
  iconId: IndividualOrbitIconId;
}

/** White card, solid accent backing offset behind it, icon on top, filled number circle at the bottom. */
// Carousels are arrow-only (client request, round 62): set to true to re-enable auto-advance.
const AUTO_ADVANCE_ENABLED: boolean = false;

const OptionCard: React.FC<OptionCardProps> = ({ index, tag, title, description, iconId }) => {
  const accent = ACCENTS[index % ACCENTS.length];
  const Icon = CARD_ICONS[iconId];

  return (
    <article className="relative h-full w-full">
      {/* Solid offset backing card in the accent */}
      <div
        aria-hidden="true"
        className="opt-backing absolute inset-0 rounded-[20px]"
        style={{ backgroundColor: accent }}
      />

      {/* White face card */}
      <div className="relative z-[2] flex h-full flex-col items-center rounded-[20px] border border-[#EFE3C8] bg-white px-5 pb-6 pt-7 text-center shadow-[0_10px_22px_rgba(100,70,25,0.14)]">
        <span className="mb-4 inline-flex" style={{ color: accent }}>
          <Icon className="h-8 w-8" strokeWidth={1.6} aria-hidden="true" />
        </span>

        <span
          className="mb-2 inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-semibold"
          style={{ backgroundColor: hexToRgba(accent, 0.12), color: accent }}
        >
          {tag}
        </span>

        <h3 className="text-[18px] font-bold leading-[1.45] text-[#2A2421]">{title}</h3>
        <p className="mt-2 text-[13px] leading-[1.75] text-[#5A4E3C]">{description}</p>

        <span
          aria-hidden="true"
          className="mt-5 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full text-[18px] font-extrabold text-white shadow-[0_5px_10px_rgba(100,70,25,0.25)]"
          style={{ backgroundColor: accent }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </article>
  );
};

const DesktopGrid: React.FC = () => {
  return (
    <div className="mx-auto hidden max-w-[1180px] grid-cols-2 items-stretch gap-x-8 gap-y-14 px-10 pt-16 sm:grid lg:grid-cols-4 lg:gap-x-7 lg:px-8">
      {INDIVIDUAL_ORBIT_CARDS.map((card, index) => (
        <Reveal key={card.id} variant="fromBottom" duration={0.45} delay={index * 0.04}>
          <OptionCard
            index={index}
            tag={card.tag}
            title={card.title}
            description={card.description}
            iconId={card.icon}
          />
        </Reveal>
      ))}
    </div>
  );
};

const MobileSlider: React.FC = () => {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const total = INDIVIDUAL_ORBIT_CARDS.length;
  const pauseUntilRef = useRef(0);
  const autoIndexRef = useRef(0);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll('li'));
    const center = el.getBoundingClientRect().left + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    items.forEach((li, i) => {
      const r = li.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    const max = el.scrollWidth - el.clientWidth;
    if (Math.abs(el.scrollLeft) >= max - 4) best = total - 1;
    if (Math.abs(el.scrollLeft) < 4) best = 0;
    setActive(best);
    if (Date.now() < pauseUntilRef.current) autoIndexRef.current = best;
  }, [total]);

  useEffect(() => {
    sync();
  }, [sync]);

  const goTo = useCallback((i: number) => {
    const el = trackRef.current;
    const li = el?.querySelectorAll('li')[i];
    if (!el || !li) return;
    const target = li as HTMLElement;
    const r = target.getBoundingClientRect();
    const c = el.getBoundingClientRect();
    // center the card in the track, so its side margins stay equal in both directions
    const delta = r.left + r.width / 2 - (c.left + c.width / 2);
    el.scrollBy({ left: delta, behavior: 'smooth' });
  }, []);

  // one card at a time, on its own, until she swipes or taps
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = trackRef.current;
    if (!el) return;
    let onScreen = true;
    const io = new IntersectionObserver((entries) => {
      onScreen = entries.some((e) => e.isIntersecting);
    }, { threshold: 0.35 });
    io.observe(el);
    const id = AUTO_ADVANCE_ENABLED
      ? window.setInterval(() => {
          if (!onScreen) return;
          if (!window.matchMedia('(max-width: 639px)').matches) return;
          if (Date.now() < pauseUntilRef.current) return;
          autoIndexRef.current = (autoIndexRef.current + 1) % total;
          setActive(autoIndexRef.current);
          goTo(autoIndexRef.current);
        }, 4000)
      : undefined;
    const pause = () => {
      pauseUntilRef.current = Date.now() + 6000;
    };
    el.addEventListener('pointerdown', pause, { passive: true });
    el.addEventListener('touchstart', pause, { passive: true });
    el.addEventListener('wheel', pause, { passive: true });
    return () => {
      window.clearInterval(id);
      io.disconnect();
      el.removeEventListener('pointerdown', pause);
      el.removeEventListener('touchstart', pause);
      el.removeEventListener('wheel', pause);
    };
  }, [goTo, total]);

  const atStart = active === 0;
  const atEnd = active === total - 1;
  const btn =
    'inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#E3D3AC] bg-white text-[#8A5A1F] shadow-[0_3px_8px_rgba(100,70,25,0.18)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]';

  return (
    <div className="sm:hidden">
      <ul
        ref={trackRef}
        onScroll={sync}
        aria-label="الاختيارات القريبة"
        className="flex items-stretch gap-x-[15%] overflow-x-auto scroll-smooth px-[8%] scroll-px-[8%] pb-8 pt-7 [scrollbar-width:none] snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
      >
        {INDIVIDUAL_ORBIT_CARDS.map((card, index) => (
          <li key={card.id} className="flex min-w-0 basis-full shrink-0 snap-start list-none pt-3 pb-1">
            <OptionCard
              index={index}
              tag={card.tag}
              title={card.title}
              description={card.description}
              iconId={card.icon}
            />
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-center gap-5" dir="rtl">
        <button type="button" onClick={() => { pauseUntilRef.current = Date.now() + 6000; autoIndexRef.current = Math.max(0, active - 1); goTo(active - 1); }} disabled={atStart} aria-label="السابق" className={btn}>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-2" role="tablist" aria-label="اختر البطاقة">
          {INDIVIDUAL_ORBIT_CARDS.map((card, i) => (
            <button
              key={card.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`البطاقة ${i + 1}`}
              onClick={() => { pauseUntilRef.current = Date.now() + 6000; autoIndexRef.current = i; goTo(i); }}
              className="flex h-6 min-w-6 items-center justify-center rounded-full"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${i === active ? 'w-9 bg-[#A2703A]' : 'w-2.5 border border-[#D3C3A4] bg-transparent'}`}
              />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => { pauseUntilRef.current = Date.now() + 6000; autoIndexRef.current = Math.min(total - 1, active + 1); goTo(active + 1); }} disabled={atEnd} aria-label="التالي" className={btn}>
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export const PaperCardsGrid: React.FC = () => (
  <>
    <MobileSlider />
    <DesktopGrid />
  </>
);
