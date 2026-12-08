'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { labelIcon } from '../model/labelIcons';
import { DISCOVERY_IMAGES, DISCOVERY_TAGLINE } from '../model/discoveryData';

const N = DISCOVERY_IMAGES.length;
const CARD_W = 250;

export const ArcFanGallery: React.FC = () => {
  const reduce = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(4);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [width, setWidth] = useState(1100);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    if (dragging) return;
    const id = window.setInterval(() => setCur((c) => c + 1), 1150);
    return () => window.clearInterval(id);
  }, [dragging]);

  const step = Math.min(268, width / 5.2);

  const onDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (startX.current == null) return;
    setDrag((e.clientX - startX.current) / 268);
  };
  const onUp = () => {
    if (startX.current == null) return;
    setCur((c) => c + Math.round(drag));
    setDrag(0);
    startX.current = null;
    setDragging(false);
  };
    const activeIdx = (((Math.round(cur) % N) + N) % N);
  const goToIndex = (idx: number) => {
    const diff = ((((idx - activeIdx + N / 2) % N) + N) % N) - N / 2;
    setCur((c) => Math.round(c) + Math.round(diff));
  };

  return (
    <div
      className="relative"    >
      <h2 className="text-center text-2xl font-bold text-[#1E1B1A] md:text-3xl lg:text-[34px]">{DISCOVERY_TAGLINE}</h2>
      <div
        ref={stageRef}
        dir="ltr"
        role="group"
        aria-roledescription="carousel"
        aria-label={DISCOVERY_TAGLINE}
        className="relative mt-5 h-[400px] cursor-grab select-none touch-pan-y active:cursor-grabbing"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {DISCOVERY_IMAGES.map((item, i) => {
          let o = i - cur - drag;
          o = ((((o + N / 2) % N) + N) % N) - N / 2;
          const a = Math.abs(o);
          const [label, ...rest] = item.alt.split(' — ');
          return (
            <div
              key={item.id}
              dir="rtl"
              aria-hidden={a > 0.6 ? 'true' : undefined}
              className="absolute left-1/2 top-0 rounded-[20px] border border-[#EDE2C9] bg-white p-2.5 text-right shadow-[0_18px_34px_-22px_rgba(90,64,20,0.55)]"
              style={{
                width: CARD_W,
                marginLeft: -CARD_W / 2,
                transform: `translateX(${-o * step}px) translateY(${o * o * 11}px) rotate(${-o * 4}deg)`,
                opacity: a > 3.4 ? 0 : 1,
                zIndex: 100 - Math.round(a * 10),
                transition: dragging || reduce ? 'none' : 'transform .8s cubic-bezier(.3,.6,.2,1), opacity .8s',
                pointerEvents: 'none',
              }}
            >
              <div className="relative h-[200px] w-full overflow-hidden rounded-[14px] bg-[#F1E7D2]">
                <Image src={item.src} alt="" fill sizes="250px" className="object-cover" draggable={false} />
              </div>
              {(() => {
                const WordIcon = labelIcon(item.id);
                const centred = a < 0.5;
                return (
                  <>
                    <div className="mx-1.5 mt-3 flex items-center justify-center gap-2">
                      <motion.span
                        key={centred ? `on-${item.id}` : `off-${item.id}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.38, ease: 'easeOut' }}
                        className="flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        <WordIcon className="h-[19px] w-[19px] shrink-0" strokeWidth={1.9} style={{ color: '#A9762A' }} aria-hidden="true" />
                        <span className="text-[19px] font-extrabold leading-none text-[#141110]">{item.label}</span>
                      </motion.span>
                    </div>
                    <p className="mx-1.5 mb-2.5 mt-1.5 text-center text-[13.5px] leading-[1.7] text-[#5A514D] font-medium">{rest.join(' — ') || label}</p>
                  </>
                );
              })()}
            </div>
          );
        })}
      </div>
      <div role="tablist" aria-label="اختيار الشريحة" dir="rtl" className="mx-auto mt-3 flex h-[58px] max-w-full items-center justify-center gap-2 px-2">
        {DISCOVERY_IMAGES.map((d, i) => {
          const active = i === activeIdx;
          const up = i % 2 === 0;
          const tilt = up ? -2 : 2;
          return (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => goToIndex(i)}
              className={`relative shrink-0 whitespace-nowrap rounded-[12px] border px-3 py-1.5 text-[13px] font-bold transition-all duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] ${
                active
                  ? 'border-[#B57A34]/60 bg-gradient-to-b from-[#F3DE95] to-[#E0BB63] text-[#1E1B1A] shadow-[0_12px_20px_-8px_rgba(150,112,44,0.55)]'
                  : 'border-black/[0.06] bg-white text-[#6A5A3E] font-medium shadow-[0_8px_14px_-10px_rgba(90,64,20,0.5)] hover:border-[#B57A34]/50'
              }`}
              style={{ transform: `translateY(${(up ? -8 : 8) + (active ? -5 : 0)}px) rotate(${active ? 0 : tilt}deg)` }}
            >
              <span aria-hidden="true" className={`absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full ${active ? 'bg-[#8A5A1F]' : 'bg-[#C99A3F]'}`} />
              {d.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
