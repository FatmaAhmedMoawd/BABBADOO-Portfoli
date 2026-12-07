'use client';

import React from 'react';
import { Contrast } from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import { useHighContrast } from '../model/HighContrastContext';

export interface HighContrastToggleProps {
  className?: string;
  iconClassName?: string;
}

export const HighContrastToggle: React.FC<HighContrastToggleProps> = ({
  className,
  iconClassName,
}) => {
  const { isHighContrast, toggleHighContrast } = useHighContrast();

  return (
    <button
      type="button"
      role="button"
      aria-label="تغيير تباين الأزرار"
      aria-pressed={isHighContrast}
      onClick={toggleHighContrast}
      className={cn(
        'hc-toggle group relative inline-flex items-center justify-center p-2 rounded-full cursor-pointer select-none bg-transparent border-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E09F3E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]',
        isHighContrast
          ? 'text-[#E09F3E] drop-shadow-[0_0_8px_rgba(224,159,62,0.65)]'
          : 'text-[#E7CD7B] hover:text-[#E09F3E] hover:drop-shadow-[0_0_8px_rgba(224,159,62,0.5)]',
        'hover:scale-110 active:scale-95 motion-reduce:transform-none motion-reduce:transition-none',
        className
      )}
    >
      <Contrast
        className={cn(
          'w-5 h-5 shrink-0 transition-transform duration-300 ease-out motion-reduce:transition-none',
          isHighContrast && 'rotate-180',
          iconClassName
        )}
        aria-hidden="true"
      />
    </button>
  );
};
