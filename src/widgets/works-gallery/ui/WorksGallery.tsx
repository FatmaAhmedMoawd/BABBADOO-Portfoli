'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Camera, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { ALL_WORKS, type WorkExample } from '../model/worksData';
import { Reveal } from '@/shared/ui/Reveal';

// Carousels are arrow-only (client request, round 62): set to true to re-enable auto-advance.
const AUTO_ADVANCE_ENABLED: boolean = false;

const PER_PAGE = 4;

/** Fixed-size image area: photos cover their box, no letterboxing. */
const PhotoArea: React.FC<{ work: WorkExample }> = ({ work }) => {
  const [a, b, c] = work.photos;
  const tile = 'relative overflow-hidden bg-[#F6F0E1]';
  const img = (p: { src: string; alt: string }, sizes: string) => (
    <Image src={p.src} alt={p.alt} fill sizes={sizes} className="object-cover" />
  );

  return (
    <div className="aspect-square w-full">
      {work.photos.length === 1 && (
        <div className={`${tile} h-full w-full rounded-[12px]`}>{img(a, '(max-width: 1023px) 46vw, 24vw')}</div>
      )}
      {work.photos.length === 2 && (
        <div className="grid h-full grid-cols-2 gap-1.5 sm:gap-2">
          <div className={`${tile} rounded-[10px]`}>{img(a, '(max-width: 1023px) 23vw, 12vw')}</div>
          <div className={`${tile} rounded-[10px]`}>{img(b, '(max-width: 1023px) 23vw, 12vw')}</div>
        </div>
      )}
      {work.photos.length >= 3 && (
        <div className="grid h-full grid-cols-2 grid-rows-[1.55fr_1fr] gap-1.5 sm:gap-2">
          <div className={`${tile} col-span-2 rounded-[12px]`}>{img(a, '(max-width: 1023px) 46vw, 24vw')}</div>
          <div className={`${tile} rounded-[10px]`}>{img(b, '(max-width: 1023px) 23vw, 12vw')}</div>
          <div className={`${tile} rounded-[10px]`}>{img(c, '(max-width: 1023px) 23vw, 12vw')}</div>
        </div>
      )}
    </div>
  );
};

const WorkCard: React.FC<{ work: WorkExample; anchorId?: string }> = ({ work, anchorId }) => (
  <article id={anchorId} className="flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[var(--radius-l)] border border-[#EDE2C9] bg-white shadow-[0_12px_34px_-20px_rgba(120,90,30,0.55)]">
    <div className="p-2 sm:p-3">
      <PhotoArea work={work} />
    </div>
    <div className="flex flex-1 flex-col gap-1.5 p-3 pt-1 sm:p-5 sm:pt-2">
      <div className="flex items-center gap-2 sm:gap-2.5">
        <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-[#EDE2C9] bg-white sm:h-10 sm:w-10 sm:rounded-xl">
          <Image src={work.logo.src} alt={work.logo.alt} fill sizes="40px" className="object-contain p-0.5" />
        </span>
        <h3 className="text-[13px] font-bold leading-snug text-[#1E1B1A] sm:text-[17px]">{work.name}</h3>
      </div>
      <p className="text-[11.5px] leading-relaxed text-[#5A514D] font-medium text-right sm:text-sm">{work.summary}</p>
      {/* The client's own place line, under the description. mt-auto keeps it
          on the same baseline across a row of cards with different text lengths. */}
      {work.place && (
        <p className="flex items-start gap-1 pt-1.5 text-[11px] leading-[1.65] text-[#8A7A6A] sm:mt-auto sm:text-[11.5px]">
          <MapPin className="mt-[2px] h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{work.place}</span>
        </p>
      )}
    </div>
  </article>
);

const btn =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C99A3F] bg-[#FBF6EA] text-[#8A5A1F] shadow-xs transition-colors hover:border-[#B57A34] hover:bg-[#F6ECD5] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]';

/** Mobile: one work at a time, auto-advancing, with arrows and a hand swipe. */
const MobileWorksSlider: React.FC = () => {
  const trackRef = useRef<HTMLUListElement>(null);
  const pauseUntilRef = useRef(0);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  const total = ALL_WORKS.length;

  const goTo = useCallback(
    (next: number) => {
      const el = trackRef.current;
      if (!el) return;
      const target = Math.max(0, Math.min(total - 1, next));
      const card = el.children[target] as HTMLElement | undefined;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const c = el.getBoundingClientRect();
      el.scrollBy({ left: r.left + r.width / 2 - (c.left + c.width / 2), behavior: 'smooth' });
      indexRef.current = target;
      setIndex(target);
    },
    [total],
  );

  const hold = useCallback(() => {
    pauseUntilRef.current = Date.now() + 6000;
  }, []);

  const step = useCallback(
    (dir: number) => {
      hold();
      goTo(indexRef.current + dir);
    },
    [goTo, hold],
  );

  useEffect(() => {
    const onGoto = (event: Event) => {
      if (window.matchMedia('(min-width: 640px)').matches) return;
      const id = (event as CustomEvent<string>).detail;
      const target = ALL_WORKS.findIndex((work) => work.id === id);
      if (target < 0) return;
      goTo(target);
      window.setTimeout(() => {
        const card = document.getElementById(`work-${id}`);
        (card ?? document.getElementById('works'))?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 260);
    };
    window.addEventListener('babbadoo:goto-work', onGoto);
    return () => window.removeEventListener('babbadoo:goto-work', onGoto);
  }, [goTo]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let onScreen = false;
    const io = new IntersectionObserver(
      (entries) => {
        onScreen = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.3 },
    );
    io.observe(el);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = reduced || !AUTO_ADVANCE_ENABLED
      ? undefined
      : window.setInterval(() => {
          if (!onScreen) return;
          if (Date.now() < pauseUntilRef.current) return;
          goTo((indexRef.current + 1) % total);
        }, 1250);

    const onScroll = () => {
      const cards = Array.from(el.children) as HTMLElement[];
      const centre = el.getBoundingClientRect().left + el.clientWidth / 2;
      let best = 0;
      let bestGap = Infinity;
      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const gap = Math.abs(r.left + r.width / 2 - centre);
        if (gap < bestGap) {
          bestGap = gap;
          best = i;
        }
      });
      indexRef.current = best;
      setIndex(best);
    };

    el.addEventListener('pointerdown', hold, { passive: true });
    el.addEventListener('touchstart', hold, { passive: true });
    el.addEventListener('wheel', hold, { passive: true });
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (id) window.clearInterval(id);
      io.disconnect();
      el.removeEventListener('pointerdown', hold);
      el.removeEventListener('touchstart', hold);
      el.removeEventListener('wheel', hold);
      el.removeEventListener('scroll', onScroll);
    };
  }, [goTo, hold, total]);

  return (
    <div className="sm:hidden">
      <ul
        ref={trackRef}
        className="mt-8 flex items-stretch gap-x-[12%] overflow-x-auto scroll-smooth px-[6%] scroll-px-[6%] pb-2 pt-1 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="أعمال سابقة"
        role="list"
      >
        {ALL_WORKS.map((work) => (
          <li key={work.id} className="flex min-w-0 basis-full shrink-0 snap-start list-none">
            <WorkCard work={work} />
          </li>
        ))}
      </ul>

      <div className="mt-10 flex items-center justify-center gap-3" dir="rtl">
        <button type="button" data-hc-arrow="" className={btn} onClick={() => step(-1)} disabled={index === 0} aria-label="العمل السابق">
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          data-hc-arrow=""
          className={btn}
          onClick={() => step(1)}
          disabled={index === total - 1}
          aria-label="العمل التالي"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

/** Desktop: four works per screen, with arrows and dots under the grid. */
const DesktopWorksPager: React.FC = () => {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(ALL_WORKS.length / PER_PAGE);
  const start = page * PER_PAGE;
  const visible = ALL_WORKS.slice(start, start + PER_PAGE);

  useEffect(() => {
    const onGoto = (event: Event) => {
      if (!window.matchMedia('(min-width: 640px)').matches) return;
      const id = (event as CustomEvent<string>).detail;
      const target = ALL_WORKS.findIndex((work) => work.id === id);
      if (target < 0) return;
      setPage(Math.floor(target / PER_PAGE));
      window.setTimeout(() => {
        const card = document.getElementById(`work-${id}`);
        (card ?? document.getElementById('works'))?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 260);
    };
    window.addEventListener('babbadoo:goto-work', onGoto);
    return () => window.removeEventListener('babbadoo:goto-work', onGoto);
  }, []);

  return (
    <>
      <div className="mt-9 hidden grid-cols-2 items-stretch gap-6 sm:mt-11 sm:grid lg:grid-cols-4">
        {visible.map((work, idx) => (
          <Reveal key={`${page}-${work.id}`} variant="fromBottom" duration={0.45} delay={idx * 0.05} className="h-full">
            <WorkCard work={work} anchorId={`work-${work.id}`} />
          </Reveal>
        ))}
      </div>

      <div className="mt-8 hidden items-center justify-center gap-3 sm:flex" dir="rtl">
        <button type="button" data-hc-arrow="" className={btn} onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0} aria-label="الصفحة السابقة">
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          data-hc-arrow=""
          className={btn}
          onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
          disabled={page === pageCount - 1}
          aria-label="الصفحة التالية"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

      </div>
    </>
  );
};

export const WorksGallery: React.FC = () => {
  return (
    <section
      id="works"
      className="relative overflow-x-clip border-t border-zinc-200/80 bg-white py-14 text-[#1E1B1A] scroll-mt-24 sm:py-20"
    >
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6ECD2] px-3 py-1 text-[11px] font-semibold text-[#8A5A1F]">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            سابقة أعمال
          </span>
          <h2 className="text-2xl font-bold leading-tight text-[#1E1B1A] text-balance sm:text-3xl lg:text-[2.35rem]">
            شغل بيتشاف قبل ما يتوصف
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 text-balance sm:text-base">
            نماذج من شغلنا مع عملاء بابادو: هوية وتصاميم ومحتوى منشور على فيسبوك.
          </p>
        </div>

        <MobileWorksSlider />
        <DesktopWorksPager />
      </div>
    </section>
  );
};
