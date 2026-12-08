'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ALL_WORKS } from '@/widgets/works-gallery/model/worksData';
import { WorkModal } from './WorkModal';

/** The three strings above the arc, kept in one place so they are easy to swap. */
export const APPROACH_COPY = {
  eyebrow: 'منصة أنشطة محلية',
  headline: 'آلاف الأنشطة حواليك، وقليل منها بس اللي بيفضل في دماغك.',
  description: 'بابادو بتجمع الأنشطة القريبة منك في مكان واحد، بمعلومات حقيقية تساعدك تختار.',
};


const SLOTS = ALL_WORKS.length; // one real client image per slot
const SLOT_SECONDS = 3.4; // one card per ~3.4s
const SPACING_RATIO = 0.82; // arc spacing as a share of the card width
const SCALE_DROP = 0.3; // the centre card is the largest
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export const ApproachSection: React.FC = () => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const phase = useRef(0);
  const raf = useRef<number | null>(null);
  const dragging = useRef(false);
  const dragX = useRef(0);
  const dragPhase = useRef(0);
  const pauseUntil = useRef(0);
  const movedRef = useRef(false);
  const [active, setActive] = useState<number | null>(null);

  const closeModal = useCallback(() => {
    const index = active;
    setActive(null);
    if (index === null) return;
    requestAnimationFrame(() => {
      cardRefs.current[index]?.querySelector<HTMLElement>('[role="button"]')?.focus();
    });
  }, [active]);

  const layout = useCallback(() => {
    const viewport = viewportRef.current;
    const first = cardRefs.current[0];
    if (!viewport || !first) return;
    const W = viewport.clientWidth;
    const H = viewport.clientHeight;
    const cardW = first.offsetWidth || 152;
    const cardH = first.offsetHeight || 190;
    const radius = clamp(W * 1.1, 480, 1700);
    const spacing = cardW * SPACING_RATIO;
    const step = spacing / radius;
    const baseY = H * 0.48;
    const half = SLOTS / 2;

    for (let i = 0; i < SLOTS; i += 1) {
      const el = cardRefs.current[i];
      if (!el) continue;
      let u = (i - phase.current) % SLOTS;
      if (u > half) u -= SLOTS;
      if (u < -half) u += SLOTS;
      const theta = u * step;
      const x = W / 2 + radius * Math.sin(theta);
      const y = baseY + radius * (1 - Math.cos(theta));
      const scale = 1 - SCALE_DROP * Math.min(1, Math.abs(u) / half);
      el.style.transform = `translate3d(${x - cardW / 2}px, ${y - cardH / 2}px, 0) rotate(${theta}rad) scale(${scale})`;
      el.style.zIndex = String(200 - Math.round(Math.abs(u) * 10));
    }
  }, []);

  useIsoLayoutEffect(() => {
    layout();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const idle = !dragging.current && now > pauseUntil.current && !reduced.matches;
      if (idle) phase.current += dt / SLOT_SECONDS;
      layout();
      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    window.addEventListener('resize', layout);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      window.removeEventListener('resize', layout);
    };
  }, [layout]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    movedRef.current = false;
    dragX.current = event.clientX;
    dragPhase.current = phase.current;
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const cardW = cardRefs.current[0]?.offsetWidth || 152;
    const dx = event.clientX - dragX.current;
    if (Math.abs(dx) > 6) {
      movedRef.current = true;
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }
    phase.current = dragPhase.current - dx / (cardW * SPACING_RATIO);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    pauseUntil.current = performance.now() + 3200;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section
      id="approach"
      aria-label="منصة أنشطة محلية"
      className="relative overflow-hidden border-t border-[#E9DCC2] bg-[#F7F1E3] pt-16 pb-0 text-[#2B2118] sm:pt-20 lg:pt-24"
    >
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#E3D3AC] bg-[#FFFBF2] px-3 py-1 text-[11px] font-semibold text-[#8A5A1F]">
            {APPROACH_COPY.eyebrow}
          </span>
          <h2 className="mt-4 text-[1.55rem] font-extrabold leading-[1.32] tracking-tight text-balance sm:text-[2.05rem] lg:text-[2.55rem]">
            {APPROACH_COPY.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-[1.8] text-[#5A514D] font-medium text-balance sm:text-base">
            {APPROACH_COPY.description}
          </p>
        </div>
      </div>

      <div
        ref={viewportRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative mt-3 h-[190px] touch-pan-y select-none overflow-hidden sm:mt-4 sm:h-[225px] lg:mt-4 lg:h-[260px]"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 7%, black 93%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 7%, black 93%, transparent)',
        }}
      >
        {ALL_WORKS.map((work, index) => (
          <div
            key={work.id}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="absolute left-0 top-0 h-[136px] w-[108px] will-change-transform sm:h-[162px] sm:w-[128px] lg:h-[190px] lg:w-[152px]"
          >
            <div
              role="button"
              tabIndex={0}
              aria-label={`فتح تفاصيل ${work.name}`}
              onClick={() => {
                if (movedRef.current) return;
                setActive(index);
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setActive(index);
                }
              }}
              className="relative h-full w-full cursor-pointer overflow-hidden rounded-[12px] bg-[#EFE6D2] shadow-[0_16px_34px_-20px_rgba(120,90,30,0.55)] ring-1 ring-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
            >
              <Image
                src={work.photos[0].src}
                alt={work.photos[0].alt}
                fill
                sizes="(max-width: 640px) 110px, (max-width: 1024px) 130px, 160px"
                className="object-cover"
                draggable={false}
              />
            </div>
          </div>
        ))}
      </div>

      {active !== null && <WorkModal work={ALL_WORKS[active]} onClose={closeModal} />}
    </section>
  );
};
