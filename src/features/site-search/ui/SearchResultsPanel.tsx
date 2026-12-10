'use client';

import React from 'react';
import { cn } from '@/shared/lib/cn';
import type { SearchEntry, SearchGroup } from '../model/searchIndex';

export interface SearchResultsPanelProps {
  readonly id: string;
  readonly groups: readonly SearchGroup[];
  readonly flat: readonly SearchEntry[];
  readonly activeIndex: number;
  readonly query: string;
  readonly className?: string;
  readonly onChoose: (entry: SearchEntry) => void;
  readonly onHover: (index: number) => void;
}

/** Results under the search box: grouped by section, keyboard first. */
export const SearchResultsPanel: React.FC<SearchResultsPanelProps> = ({
  id,
  groups,
  flat,
  activeIndex,
  query,
  className,
  onChoose,
  onHover,
}) => (
  <div
    id={id}
    role="listbox"
    aria-label="نتائج البحث"
    className={cn(
      'max-h-[min(70vh,420px)] overflow-y-auto rounded-2xl border border-[#E9DDBB] bg-white p-1.5 text-start shadow-[0_18px_44px_-18px_rgba(120,90,30,0.45)]',
      className,
    )}
  >
    {groups.length === 0 && (
      <p className="px-3 py-4 text-[13px] leading-relaxed text-[#7A6A50]">
        مفيش نتائج لـ «{query.trim()}»
      </p>
    )}

    {groups.map((group) => (
      <div key={group.section} role="group" aria-label={group.label} className="pb-1">
        <div className="flex items-center justify-between px-3 pb-1 pt-2">
          <span className="text-[11px] font-bold tracking-wide text-[#8A5A1F]">{group.label}</span>
          <span className="text-[10.5px] font-semibold text-[#A08A63]">{group.results.length}</span>
        </div>
        {group.results.map((entry) => {
          const index = flat.indexOf(entry);
          const isActive = index === activeIndex;
          return (
            <button
              key={`${entry.section}-${entry.id}`}
              type="button"
              role="option"
              id={`${id}-option-${index}`}
              aria-selected={isActive}
              tabIndex={-1}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => onHover(index)}
              onClick={() => onChoose(entry)}
              className={cn(
                'flex w-full items-start gap-2 rounded-xl px-3 py-2 text-start transition-colors',
                isActive ? 'bg-[#FBF3DF]' : 'hover:bg-[#FBF6EA]',
              )}
            >
              <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C99A3F]" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-bold leading-6 text-[#2A2421]">{entry.title}</span>
                <span className="block truncate text-[11.5px] leading-5 text-[#7A6A50]">
                  {entry.sectionLabel} · {entry.meta}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    ))}
  </div>
);
