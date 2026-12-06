'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/shared/lib/cn';

interface WorksSliderProps {
  children: React.ReactNode[];
}

/**
 * Mobile-only horizontal slider (hidden from sm up): native touch swipe on mobile, mouse drag on desktop,
 * two arrow buttons, and the neighbouring cards peek in at the edge.
 */
export const WorksSlider: React.FC<WorksSliderProps> = ({ children }) => {
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const pos = Math.abs(el.scrollLeft);
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(pos < 4);
    setAtEnd(pos >= max - 4);
  }, []);

  useEffect(() => {
    sync();
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sync]);

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.querySelector('li');
    const w = first ? first.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    const rtl = getComputedStyle(el).direction === 'rtl';
    // dir 1 = next card (towards the end of the track)
    el.scrollBy({ left: dir * w * (rtl ? -1 : 1), behavior: 'smooth' });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = { x: e.clientX, left: el.scrollLeft };
    setDragging(true);
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const el = trackRef.current;
    if (!drag.current || !el) return;
    el.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const endDrag = (e: React.PointerEvent<HTMLUListElement>) => {
    if (!drag.current) return;
    drag.current = null;
    setDragging(false);
    trackRef.current?.releasePointerCapture(e.pointerId);
  };

  return (
    <div className="sm:hidden">
      <ul
        ref={trackRef}
        onScroll={sync}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={cn(
          '-mx-4 flex gap-4 overflow-x-auto px-4 pb-6 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&_img]:pointer-events-none [&_img]:select-none',
          dragging ? 'cursor-grabbing select-none' : 'cursor-grab snap-x snap-mandatory scroll-smooth'
        )}
        role="region"
        aria-roledescription="carousel"
        aria-label="سابقة أعمال"
      >
        {React.Children.map(children, (child, i) => (
          <li
            key={i}
            className="flex shrink-0 basis-[82%] snap-start self-start list-none "
          >
            {child}
          </li>
        ))}
      </ul>

      <div className="mt-1 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={atStart}
          aria-label="السابق"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E3D3AC] bg-white text-[#8A5A1F] shadow-xs transition-colors hover:border-[#B57A34] hover:bg-[#FAF1E6] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
        >
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={atEnd}
          aria-label="التالي"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E3D3AC] bg-white text-[#8A5A1F] shadow-xs transition-colors hover:border-[#B57A34] hover:bg-[#FAF1E6] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
