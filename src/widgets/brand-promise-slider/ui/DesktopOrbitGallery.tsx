'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'motion/react';
import { DISCOVERY_IMAGES, DISCOVERY_TAGLINE } from '../model/discoveryData';

interface OrbitGeometry {
  rx: number;
  ry: number;
  cardSize: number;
  stageHeight: number;
}

interface ArcTable {
  cumLen: Float64Array;
  totalLen: number;
  samples: number;
}

const FULL_ORBIT_MS = 96_000; // Calm, slow 96s full orbit revolution
const TWO_PI = Math.PI * 2;
const ARC_SAMPLES = 720;

function computeGeometry(width: number): OrbitGeometry {
  const safeWidth = Math.max(660, width);
  const scale = Math.min(1, Math.max(0.62, safeWidth / 1180));
  const cardSize = Math.round(160 * scale);
  const maxCardExtent = cardSize * 0.58; // Accounts for gentle tilt corner radius
  const rx = Math.round(Math.min(520, Math.max(260, safeWidth / 2 - maxCardExtent - 16)));
  const ry = Math.round(Math.min(288, Math.max(216, rx * 0.55)));
  const stageHeight = Math.round(ry * 2 + cardSize * 1.16 + 56);
  return { rx, ry, cardSize, stageHeight };
}

function buildArcTable(rx: number, ry: number): ArcTable {
  const cumLen = new Float64Array(ARC_SAMPLES + 1);
  let prevX = rx * Math.cos(-Math.PI / 2);
  let prevY = ry * Math.sin(-Math.PI / 2);

  for (let k = 1; k <= ARC_SAMPLES; k++) {
    const theta = (k / ARC_SAMPLES) * TWO_PI - Math.PI / 2;
    const x = rx * Math.cos(theta);
    const y = ry * Math.sin(theta);
    cumLen[k] = cumLen[k - 1] + Math.hypot(x - prevX, y - prevY);
    prevX = x;
    prevY = y;
  }

  return {
    cumLen,
    totalLen: cumLen[ARC_SAMPLES],
    samples: ARC_SAMPLES,
  };
}

function thetaAtArcFraction(table: ArcTable, fraction: number): number {
  const wrapped = ((fraction % 1) + 1) % 1;
  const target = wrapped * table.totalLen;
  const { cumLen, samples } = table;

  let lo = 0;
  let hi = samples;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (cumLen[mid] <= target) {
      lo = mid;
    } else {
      hi = mid - 1;
    }
  }

  const nextIdx = Math.min(lo + 1, samples);
  const segLen = cumLen[nextIdx] - cumLen[lo];
  const frac = segLen > 0 ? (target - cumLen[lo]) / segLen : 0;
  return ((lo + frac) / samples) * TWO_PI - Math.PI / 2;
}

function getCardOrbitTransform(
  index: number,
  total: number,
  progressOffset: number,
  geometry: OrbitGeometry,
  arcTable: ArcTable
) {
  const fraction = index / total + progressOffset;
  const theta = thetaAtArcFraction(arcTable, fraction);
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  const x = geometry.rx * cosT;
  const y = geometry.ry * sinT;
  const tiltDeg = 8 * cosT;
  const zIndex = Math.round(10 + 10 * ((sinT + 1) / 2));

  return {
    transform: `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) rotate(${tiltDeg.toFixed(2)}deg)`,
    zIndex,
  };
}

export const DesktopOrbitGallery: React.FC = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressOffsetRef = useRef(0);
  const isVisibleRef = useRef(true);

  const [geometry, setGeometry] = useState<OrbitGeometry>(() =>
    computeGeometry(1180)
  );

  const arcTable = useMemo(
    () => buildArcTable(geometry.rx, geometry.ry),
    [geometry.rx, geometry.ry]
  );

  const geometryRef = useRef<OrbitGeometry>(geometry);
  const arcTableRef = useRef<ArcTable>(arcTable);

  useEffect(() => {
    geometryRef.current = geometry;
    arcTableRef.current = arcTable;
  }, [geometry, arcTable]);

  // Measure container width cleanly with ResizeObserver
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const next = computeGeometry(el.clientWidth);
      setGeometry((prev) =>
        prev.rx === next.rx &&
        prev.ry === next.ry &&
        prev.cardSize === next.cardSize &&
        prev.stageHeight === next.stageHeight
          ? prev
          : next
      );
    };

    update();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause RAF when section is off-screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Smooth 60fps GPU-only RAF loop with equal arc-length spacing
  useEffect(() => {
    const total = DISCOVERY_IMAGES.length;

    const applyFrame = (offset: number) => {
      const geo = geometryRef.current;
      const table = arcTableRef.current;
      for (let i = 0; i < total; i++) {
        const node = cardRefs.current[i];
        if (!node) continue;
        const { transform, zIndex } = getCardOrbitTransform(
          i,
          total,
          offset,
          geo,
          table
        );
        node.style.transform = transform;
        node.style.zIndex = String(zIndex);
      }
    };

    applyFrame(progressOffsetRef.current);

    if (prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      if (isVisibleRef.current && document.visibilityState === 'visible') {
        progressOffsetRef.current =
          (progressOffsetRef.current + dt / FULL_ORBIT_MS) % 1;
        applyFrame(progressOffsetRef.current);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, geometry, arcTable]);

  const initialPositions = useMemo(
    () =>
      DISCOVERY_IMAGES.map((_, idx) =>
        getCardOrbitTransform(
          idx,
          DISCOVERY_IMAGES.length,
          0,
          geometry,
          arcTable
        )
      ),
    [geometry, arcTable]
  );

  return (
    <div
      ref={stageRef}
      className="relative w-full overflow-hidden select-none"
      style={{ height: `${geometry.stageHeight}px` }}
    >
      {/* Subtle hairline elliptical guide ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#B57A34]/[0.10]"
        style={{
          width: `${geometry.rx * 2}px`,
          height: `${geometry.ry * 2}px`,
        }}
      />

      {/* Center Watermark Logo + Single Brand Tagline */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center pointer-events-none px-4">
        <div className="relative flex flex-col items-center justify-center text-center">
          {/* Soft brand halo behind the watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] lg:w-[320px] lg:h-[320px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(231, 205, 123, 0.22) 0%, rgba(224, 122, 34, 0.07) 45%, transparent 72%)',
            }}
          />

          {/* Official Babbadoo Logo Watermark (8%-12% opacity + subtle float) */}
          <div className="relative animate-babado-watermark-float">
            <Image
              src="/brand/babbadoo-logo.png"
              alt=""
              width={514}
              height={800}
              priority
              aria-hidden="true"
              className="h-[148px] lg:h-[188px] xl:h-[214px] w-auto object-contain opacity-[0.11] select-none"
            />
          </div>

          {/* Single Editorial Sentence */}
          <p className="relative z-20 mt-4 text-base md:text-lg lg:text-xl xl:text-[22px] font-bold text-[#1E1B1A] tracking-tight text-balance">
            {DISCOVERY_TAGLINE}
          </p>
        </div>
      </div>

      {/* 10 Uniform Floating Real Babbadoo Photography Cards */}
      {DISCOVERY_IMAGES.map((item, idx) => {
        const initStyle = initialPositions[idx];
        return (
          <div
            key={item.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="absolute left-1/2 top-1/2 will-change-transform"
            style={{
              width: `${geometry.cardSize}px`,
              height: `${geometry.cardSize}px`,
              transform: initStyle.transform,
              zIndex: initStyle.zIndex,
            }}
          >
            <div className="group relative w-full h-full rounded-[22px] overflow-hidden bg-[#EFECE6] border border-black/[0.06] shadow-[0_14px_30px_-10px_rgba(30,27,26,0.18),0_4px_12px_rgba(30,27,26,0.06)] transition-transform duration-300 ease-out hover:scale-[1.06] hover:shadow-[0_22px_42px_-10px_rgba(30,27,26,0.24)] hover:border-[#E07A22]/40">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 1024px) 120px, 160px"
                priority={idx < 4}
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />

              {/* Measured Bottom Contrast Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-black/80 via-black/30 to-transparent"
              />

              {/* Short Phrase Inside Image */}
              <span className="pointer-events-none absolute bottom-3 inset-x-3 text-start text-[12px] lg:text-[13.5px] xl:text-sm font-bold text-white leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                {item.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
