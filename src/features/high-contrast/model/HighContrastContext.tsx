'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from 'react';
import { useButtonsOnlyPalette } from './useButtonsOnlyPalette';

const STORAGE_KEY = 'babado-high-contrast-buttons';
const HC_CLASS = 'hc-buttons';
const CHANGE_EVENT = 'babado-high-contrast-change';

interface HighContrastContextValue {
  isHighContrast: boolean;
  setHighContrast: (value: boolean) => void;
  toggleHighContrast: () => void;
}

const HighContrastContext = createContext<HighContrastContextValue | undefined>(
  undefined
);

function subscribe(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      const enabled = e.newValue === 'true';
      document.documentElement.classList.toggle(HC_CLASS, enabled);
      callback();
    }
  };

  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener('storage', handleStorage);

  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener('storage', handleStorage);
  };
}

function getSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return (
      document.documentElement.classList.contains(HC_CLASS) ||
      window.localStorage.getItem(STORAGE_KEY) === 'true'
    );
  } catch {
    return document.documentElement.classList.contains(HC_CLASS);
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export const HighContrastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  useButtonsOnlyPalette();

  const isHighContrast = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setHighContrast = useCallback((value: boolean) => {
    try {
      const root = document.documentElement;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduce) {
        root.classList.add('hc-fade');
        window.setTimeout(() => root.classList.remove('hc-fade'), 520);
      }
      root.classList.toggle(HC_CLASS, value);
      window.localStorage.setItem(STORAGE_KEY, value ? 'true' : 'false');
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleHighContrast = useCallback(() => {
    const next = !getSnapshot();
    setHighContrast(next);
  }, [setHighContrast]);

  const value = useMemo(
    () => ({
      isHighContrast,
      setHighContrast,
      toggleHighContrast,
    }),
    [isHighContrast, setHighContrast, toggleHighContrast]
  );

  return (
    <HighContrastContext.Provider value={value}>
      {children}
    </HighContrastContext.Provider>
  );
};

export function useHighContrast(): HighContrastContextValue {
  const ctx = useContext(HighContrastContext);
  if (!ctx) {
    throw new Error('useHighContrast must be used within a HighContrastProvider');
  }
  return ctx;
}
