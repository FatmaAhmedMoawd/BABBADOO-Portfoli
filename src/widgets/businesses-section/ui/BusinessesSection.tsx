'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Building2 } from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/Button';
import { Reveal } from '@/shared/ui/Reveal';
import {
  BUSINESS_CATEGORIES,
  CATEGORIES_PER_PAGE,
  type BusinessCategoryItem,
  type CardPanelTone,
} from '../model/activitiesData';

const PANEL_TONE_CLASSES: Record<CardPanelTone, string> = {
  cream: 'bg-[#FAF1E6]',
  sage: 'bg-[#EAF1EC]',
  butter: 'bg-[#F8F4DE]',
  beige: 'bg-[#F3ECE1]',
};

const ROTATION_CLASSES = [
  '-rotate-[1.6deg]',
  'rotate-[1.35deg]',
  '-rotate-[1.35deg]',
  'rotate-[1.6deg]',
] as const;

const MOBILE_CATEGORIES_PER_PAGE = 1;

interface PortfolioCategoryCardProps {
  category: BusinessCategoryItem;
  tiltClass: string;
}

const PortfolioCategoryCard: React.FC<PortfolioCategoryCardProps> = ({
  category,
  tiltClass,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative w-full h-full pt-2 pb-4 px-1.5">
      <div
        className={cn(
          'group relative w-full h-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:rotate-0 motion-reduce:transform-none',
          tiltClass,
          'hover:rotate-0 hover:-translate-y-2 motion-reduce:hover:translate-y-0'
        )}
      >
        {/* Layered Charcoal Offset Shadow Backing */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl bg-[#231F20]/90 translate-x-[7px] translate-y-[9px] shadow-[0_18px_36px_-14px_rgba(3,4,4,0.34)] transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[10px] group-hover:translate-y-[13px] group-hover:bg-[#181615] group-hover:shadow-[0_24px_46px_-14px_rgba(3,4,4,0.42)] motion-reduce:transition-none"
        />

        {/* Physical Editorial Portfolio Card */}
        <article
          className={cn(
            'relative z-10 h-full flex flex-col rounded-2xl overflow-hidden border border-zinc-900/12',
            PANEL_TONE_CLASSES[category.panelTone]
          )}
        >
          {/* Upper Photographic Image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E7E0D3] shrink-0">
            {!imageError ? (
              <Image
                src={category.imageSrc}
                alt={category.imageAlt}
                width={category.width}
                height={category.height}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 284px"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-4 text-center bg-gradient-to-br from-[#F7F3EA] to-[#EAE2D3]">
                <Building2 className="w-6 h-6 text-[#B57A34]/75" aria-hidden="true" />
                <span className="text-xs font-semibold text-zinc-700">{category.title}</span>
              </div>
            )}

            {/* Subtle Photographic Bottom Gradient & Number Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent"
            />
            <span className="pointer-events-none absolute bottom-3 end-3.5 text-[11px] font-semibold tracking-wider text-white/90 tabular-nums drop-shadow-xs">
              {category.number}
            </span>
          </div>

          {/* Lower Editorial Content Panel */}
          <div
            className={cn(
              'flex-1 flex flex-col justify-between p-5 sm:p-6 text-start',
              PANEL_TONE_CLASSES[category.panelTone]
            )}
          >
            <div>
              <span className="block text-[11.5px] font-semibold tracking-wider text-zinc-600 mb-2">
                {category.sectorLabel}
              </span>

              <h3 className="text-lg sm:text-[1.15rem] font-bold text-[#181615] leading-snug">
                {category.title}
              </h3>

              <p className="mt-2 text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                {category.summary}
              </p>
            </div>

            {/* Bottom Editorial Metadata & Details Action */}
            <div className="mt-5 pt-3.5 border-t border-zinc-900/10 flex items-center justify-between gap-3">
              <span className="text-[11.5px] font-medium text-zinc-600 tabular-nums">
                فئة {category.number}
              </span>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9A430D] transition-colors duration-200 hover:text-[#7A340A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] rounded-sm"
              >
                <span>عرض التفاصيل</span>
                <ArrowLeft
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export interface BusinessesSectionProps {
  categories?: readonly BusinessCategoryItem[];
}

const normalizeAr = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();

export const SEARCH_EVENT = 'babbadoo:search';
export const SEARCH_STORAGE_KEY = 'babbadoo-search';

export const BusinessesSection: React.FC<BusinessesSectionProps> = ({
  categories: allCategories = BUSINESS_CATEGORIES,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(SEARCH_STORAGE_KEY);
      if (saved) {
        setQuery(saved);
        window.sessionStorage.removeItem(SEARCH_STORAGE_KEY);
      }
    } catch {
      /* storage unavailable */
    }
    const onSearch = (e: Event) => {
      setQuery(String((e as CustomEvent<string>).detail ?? ''));
      setCurrentPage(1);
    };
    window.addEventListener(SEARCH_EVENT, onSearch);
    return () => window.removeEventListener(SEARCH_EVENT, onSearch);
  }, []);

  const categories = useMemo(() => {
    const tokens = normalizeAr(query).split(' ').filter(Boolean);
    if (tokens.length === 0) return allCategories;
    return allCategories.filter((c) => {
      const hay = normalizeAr(`${c.title} ${c.sectorLabel} ${c.summary} ${c.imageAlt}`);
      return tokens.every((t) => hay.includes(t));
    });
  }, [allCategories, query]);

  const prefersReducedMotion = useReducedMotion() ?? false;
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTwoCol, setIsTwoCol] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingActivity, setPendingActivity] = useState<string | null>(null);

  useEffect(() => {
    const mobileMql = window.matchMedia('(max-width: 639px)');
    const tabletMql = window.matchMedia('(min-width: 640px) and (max-width: 1023px)');
    const syncViewport = () => {
      setIsMobile(mobileMql.matches);
      setIsTwoCol(tabletMql.matches);
    };
    syncViewport();
    mobileMql.addEventListener('change', syncViewport);
    tabletMql.addEventListener('change', syncViewport);
    return () => {
      mobileMql.removeEventListener('change', syncViewport);
      tabletMql.removeEventListener('change', syncViewport);
    };
  }, []);

  const perPage = isMobile ? MOBILE_CATEGORIES_PER_PAGE : CATEGORIES_PER_PAGE;
  const totalPages = Math.max(1, Math.ceil(categories.length / perPage));
  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    const goTo = (id: string) => {
      const idx = allCategories.findIndex((c) => c.id === id);
      if (idx < 0) return;
      setQuery('');
      setCurrentPage(Math.floor(idx / perPage) + 1);
      setPendingActivity(id);
    };
    const onGoto = (e: Event) => goTo(String((e as CustomEvent<string>).detail ?? ''));
    window.addEventListener('babbadoo:goto-activity', onGoto);
    const m = window.location.hash.match(/^#activity-(.+)$/);
    if (m) goTo(decodeURIComponent(m[1]));
    return () => window.removeEventListener('babbadoo:goto-activity', onGoto);
  }, [allCategories, perPage]);

  useEffect(() => {
    if (!pendingActivity) return;
    const t = window.setTimeout(() => {
      document.getElementById(`activity-${pendingActivity}`)?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
      setPendingActivity(null);
    }, 450);
    return () => window.clearTimeout(t);
  }, [pendingActivity, safePage, prefersReducedMotion]);

  const visibleCategories = useMemo(() => {
    const startIndex = (safePage - 1) * perPage;
    return categories.slice(startIndex, startIndex + perPage);
  }, [categories, safePage, perPage]);

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === safePage) return;
    setCurrentPage(clamped);

    if (gridContainerRef.current) {
      const rect = gridContainerRef.current.getBoundingClientRect();
      if (rect.top < 96) {
        gridContainerRef.current.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobile || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobile || !touchStartRef.current || e.changedTouches.length !== 1) return;
    const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x;
    const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      // RTL swipe: dragging right reveals next card; dragging left reveals previous card
      if (deltaX > 0) {
        handlePageChange(safePage + 1);
      } else {
        handlePageChange(safePage - 1);
      }
    }
  };

  return (
    <section
      id="businesses"
      className="bg-[#FAF7F2] text-[#181615] py-12 sm:py-16 border-t border-zinc-200/80 overflow-x-clip scroll-mt-24"
    >
      <Reveal
        variant="zoomIn"
        fromScale={0.92}
        duration={0.44}
        className="space-y-9 sm:space-y-11"
      >
        {/* 1. Centered Editorial Hero Section (Strictly 3 Elements: Headline, Description, CTA) */}
        <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-5xl mx-auto text-center flex flex-col items-center space-y-3.5">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] xl:text-[2.5rem] font-bold text-[#181615] leading-[1.25] tracking-tight lg:whitespace-nowrap">
              قيمة نشاطك تستحق أن تظهر بوضوح
            </h2>

            <p className="text-sm sm:text-base lg:text-[15.5px] xl:text-base text-zinc-600 leading-relaxed lg:whitespace-nowrap">
              نظم حضور نشاطك المحلي واعرض خدماتك ومنتجاتك بصورة واضحة ومرتبة أمام العملاء الباحثين عنك في مدينتك.
            </p>

            {/* Primary Site Background (#030404) CTA with Calm Golden Bezel */}
            <div className="pt-2 flex justify-center">
              <Button
                href="#contact"
                variant="glow"
                surface="light"
                glowTone="dark"
                size="lg"
                className="group/cta"
                coreClassName="px-8 py-3 min-h-[48px] text-sm sm:text-base font-bold gap-3"
              >
                <span>عرّفنا بنشاطك</span>
                <ArrowLeft
                  className="w-4 h-4 shrink-0 text-[#E7CD7B] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:-translate-x-1.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>
        </div>

        {/* 2. Paginated Category Cards Grid (Mobile & Desktop) */}
        <div
          ref={gridContainerRef}
          id="businesses-results"
          className="babbadoo-container px-4 sm:px-6 lg:px-8 scroll-mt-40 lg:scroll-mt-28"
          role="region"
          aria-label="فئات الأنشطة التجارية"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {query.trim() && (
            <div className="mb-4 flex flex-wrap items-center justify-center gap-3 text-sm text-zinc-700" role="status">
              <span>
                {categories.length > 0
                  ? `نتائج البحث عن «${query.trim()}»: ${categories.length}`
                  : `مفيش نتائج لـ «${query.trim()}»`}
              </span>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  window.dispatchEvent(new CustomEvent(SEARCH_EVENT, { detail: '' }));
                }}
                className="rounded-full border border-zinc-300 bg-white px-3 py-1 font-semibold hover:border-[#B57A34]"
              >
                مسح البحث
              </button>
            </div>
          )}
          <div
            key={`${perPage}-${safePage}-${query}`}
            className="flex flex-wrap justify-center gap-6 lg:gap-7 py-2"
          >
            {visibleCategories.map((category, idx) => {
              const isOddLast =
                visibleCategories.length % 2 === 1 &&
                idx === visibleCategories.length - 1;
              const tiltClass =
                visibleCategories.length === 1
                  ? 'rotate-0'
                  : isOddLast
                    ? 'rotate-[1.25deg]'
                    : ROTATION_CLASSES[idx % ROTATION_CLASSES.length];
              const isRightItem = isTwoCol
                ? idx % 2 === 0
                : idx < Math.ceil(visibleCategories.length / 2);

              return (
                <div
                  key={category.id}
                  id={`activity-${category.id}`}
                  className="scroll-mt-28 w-full max-w-[340px] sm:max-w-none sm:w-[calc(50%-12px)] lg:w-[calc(25%-21px)] flex"
                >
                  <Reveal
                    variant={isRightItem ? 'fromRight' : 'fromLeft'}
                    duration={0.4}
                    delay={idx * 0.06}
                    className="w-full h-full"
                  >
                    <PortfolioCategoryCard
                      category={category}
                      tiltClass={tiltClass}
                    />
                  </Reveal>
                </div>
              );
            })}
          </div>

          {/* Accessible Live Announcement */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            صفحة {safePage} من {totalPages}
          </div>

          {/* Pagination Controls (Mobile: arrow-only Prev/Next; Desktop/Tablet: numbered pagination) */}
          {totalPages > 1 && (
            <nav
              aria-label="التنقل بين صفحات فئات الأنشطة"
              className="mt-6 sm:mt-10 flex flex-col items-center"
            >
              {/* Mobile: Strictly Two Arrow Buttons (Previous & Next) */}
              <div className="flex sm:hidden items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={() => handlePageChange(safePage - 1)}
                  disabled={safePage <= 1}
                  aria-label="السابق"
                  className="babado-btn-outlined babado-btn-surface-light inline-flex items-center justify-center w-12 h-12 rounded-full bg-white border border-zinc-300/90 text-[#181615] hover:border-[#B57A34] hover:bg-[#FAF1E6] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-zinc-300/90 transition-all duration-200 cursor-pointer shrink-0 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
                >
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => handlePageChange(safePage + 1)}
                  disabled={safePage >= totalPages}
                  aria-label="التالي"
                  className="babado-btn-outlined babado-btn-surface-light inline-flex items-center justify-center w-12 h-12 rounded-full bg-white border border-zinc-300/90 text-[#181615] hover:border-[#B57A34] hover:bg-[#FAF1E6] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-zinc-300/90 transition-all duration-200 cursor-pointer shrink-0 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
                >
                  <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>
              </div>

              {/* Desktop & Tablet: Numbered Pagination with Prev/Next */}
              <div className="hidden sm:flex w-full max-w-xl items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => handlePageChange(safePage - 1)}
                  disabled={safePage <= 1}
                  aria-label="الصفحة السابقة"
                  className="babado-btn-outlined babado-btn-surface-light inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full bg-white border border-zinc-300/90 text-sm font-semibold text-[#181615] hover:border-[#B57A34] hover:bg-[#FAF1E6] hover:text-[#181615] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-zinc-300/90 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
                >
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>السابق</span>
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => {
                    const pageNum = i + 1;
                    const isActive = pageNum === safePage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        aria-label={`الانتقال إلى الصفحة ${pageNum}`}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'w-10 h-10 rounded-full text-sm font-bold tabular-nums inline-flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]',
                          isActive
                            ? 'babado-btn-filled babado-btn-surface-light bg-[#030404] text-[#E7CD7B] border border-[#030404] shadow-[0_6px_16px_-4px_rgba(3,4,4,0.28)]'
                            : 'babado-btn-outlined babado-btn-surface-light bg-white text-[#181615] border border-zinc-300/90 hover:border-[#B57A34] hover:text-[#B57A34] hover:bg-[#FAF1E6]'
                        )}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handlePageChange(safePage + 1)}
                  disabled={safePage >= totalPages}
                  aria-label="الصفحة التالية"
                  className="babado-btn-outlined babado-btn-surface-light inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full bg-white border border-zinc-300/90 text-sm font-semibold text-[#181615] hover:border-[#B57A34] hover:bg-[#FAF1E6] hover:text-[#181615] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-zinc-300/90 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
                >
                  <span>التالي</span>
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </nav>
          )}
        </div>
      </Reveal>
    </section>
  );
};
