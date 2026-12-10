'use client';

import React, { useCallback, useId } from 'react';
import { cn } from '@/shared/lib/cn';
import { useSiteSearch } from './useSiteSearch';
import { SearchResultsPanel } from './SearchResultsPanel';
import type { SearchEntry } from '../model/searchIndex';

const SearchIcon: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-4 w-4 shrink-0 text-[#8A5A1F]"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export interface SiteSearchFieldProps {
  readonly variant: 'desktop' | 'mobile';
  readonly onClose?: () => void;
}

/**
 * The site search: one box that finds anything on the site and takes you to it.
 * Results say which section they come from; the keyboard drives it (arrows,
 * Enter, Escape) and the panel follows the input with aria-activedescendant.
 */
export const SiteSearchField: React.FC<SiteSearchFieldProps> = ({ variant, onClose }) => {
  const search = useSiteSearch();
  const uid = useId();
  const listId = `${uid}-results`;
  const isMobile = variant === 'mobile';

  const choose = useCallback(
    (entry: SearchEntry) => {
      search.choose(entry);
      onClose?.();
    },
    [onClose, search],
  );

  const activeOptionId =
    search.showPanel && search.flat.length > 0 ? `${listId}-option-${search.activeIndex}` : undefined;

  const input = (
    <input
      type="search"
      name="q"
      value={search.query}
      onChange={(event) => search.onChange(event.target.value)}
      onFocus={search.onFocus}
      onKeyDown={search.onKeyDown}
      autoFocus={isMobile}
      autoComplete="off"
      role="combobox"
      aria-expanded={search.showPanel}
      aria-controls={listId}
      aria-autocomplete="list"
      aria-activedescendant={activeOptionId}
      aria-label="ابحث في الموقع"
      placeholder="ابحث في الموقع"
      enterKeyHint="search"
      className={cn(
        'min-w-0 flex-1 bg-transparent text-[#2A2421] placeholder:text-[#7A6A50] !outline-none focus:!outline-none focus-visible:!outline-none !shadow-none !ring-0 [&::-webkit-search-cancel-button]:appearance-none',
        isMobile ? 'text-base' : 'text-[13.5px]',
      )}
    />
  );

  const panel = search.showPanel ? (
    <SearchResultsPanel
      id={listId}
      groups={search.groups}
      flat={search.flat}
      activeIndex={search.activeIndex}
      query={search.query}
      onChoose={choose}
      onHover={search.setActiveIndex}
      className={isMobile ? 'mt-2' : 'absolute start-0 top-full z-50 mt-2 w-[360px]'}
    />
  ) : null;

  if (isMobile) {
    return (
      <form
        role="search"
        aria-label="بحث في الموقع"
        onSubmit={(event) => event.preventDefault()}
        className="md:hidden absolute inset-x-3 top-full -mt-0.5 z-30 rounded-2xl border border-[#E9DDBB] bg-white p-2 shadow-[0_12px_30px_rgba(120,90,30,0.18)]"
      >
        <div className="flex items-center gap-2">
          <div
            data-hc-search=""
            className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-[#E0CFA2] bg-[#FBF6EA]/70 px-3.5 transition-colors focus-within:border-[#C99A3F]"
          >
            <SearchIcon />
            {input}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full px-3 py-2 text-sm font-bold text-[#3A3330] hover:text-[#8A5A1F] focus-visible:outline-none"
          >
            إغلاق
          </button>
        </div>
        {panel}
      </form>
    );
  }

  return (
    <div className="relative ms-4 hidden lg:block xl:ms-5">
      <form
        role="search"
        aria-label="بحث في الموقع"
        onSubmit={(event) => event.preventDefault()}
        data-hc-search=""
        className="flex h-10 w-40 items-center gap-2 rounded-full border border-[#E0CFA2] bg-[#FBF6EA]/70 pe-3 ps-3 transition-colors hover:border-[#C99A3F] focus-within:border-[#C99A3F] xl:w-52"
      >
        <SearchIcon />
        {input}
      </form>
      {panel}
    </div>
  );
};
