'use client';

import { useCallback, useMemo, useState } from 'react';
import { searchSite, type SearchEntry, type SearchGroup } from '../model/searchIndex';
import { openSearchEntry } from '../model/openResult';

export interface SiteSearchState {
  readonly query: string;
  readonly groups: readonly SearchGroup[];
  readonly flat: readonly SearchEntry[];
  readonly activeIndex: number;
  readonly isOpen: boolean;
  readonly showPanel: boolean;
  readonly onChange: (value: string) => void;
  readonly onFocus: () => void;
  readonly onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  readonly choose: (entry: SearchEntry) => void;
  readonly setActiveIndex: (index: number) => void;
  readonly close: () => void;
}

export const useSiteSearch = (): SiteSearchState => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const groups = useMemo(() => searchSite(query), [query]);
  const flat = useMemo(() => groups.flatMap((group) => group.results), [groups]);
  const showPanel = isOpen && query.trim().length > 0;

  const close = useCallback(() => {
    setIsOpen(false);
    setActiveIndex(0);
  }, []);

  const choose = useCallback(
    (entry: SearchEntry) => {
      setQuery('');
      setIsOpen(false);
      setActiveIndex(0);
      openSearchEntry(entry);
    },
    [],
  );

  const onChange = useCallback((value: string) => {
    setQuery(value);
    setActiveIndex(0);
    setIsOpen(true);
  }, []);

  const onFocus = useCallback(() => setIsOpen(true), []);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Escape') {
        if (isOpen) {
          event.preventDefault();
          close();
        }
        return;
      }
      if (event.key === 'Tab') {
        close();
        return;
      }
      if (flat.length === 0) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setIsOpen(true);
        setActiveIndex((index) => (index + 1) % flat.length);
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setIsOpen(true);
        setActiveIndex((index) => (index - 1 + flat.length) % flat.length);
        return;
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        const entry = flat[Math.min(Math.max(activeIndex, 0), flat.length - 1)];
        if (entry) choose(entry);
      }
    },
    [activeIndex, choose, close, flat, isOpen],
  );

  return { query, groups, flat, activeIndex, isOpen, showPanel, onChange, onFocus, onKeyDown, choose, setActiveIndex, close };
};
