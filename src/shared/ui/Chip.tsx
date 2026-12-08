import React from 'react';
import { cn } from '../lib/cn';

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'gold' | 'neutral' | 'subtle';
  surface?: 'dark' | 'light';
}

export const Chip: React.FC<ChipProps> = ({
  variant = 'gold',
  surface = 'dark',
  className,
  children,
  ...props
}) => {
  const variants =
    surface === 'light'
      ? {
          gold: 'border border-amber-300 text-amber-800 bg-amber-50',
          neutral: 'border border-zinc-300 text-zinc-700 bg-zinc-100',
          subtle: 'border border-zinc-200 text-zinc-600 bg-zinc-50',
        }
      : {
          gold: 'border border-[#E7CD7B]/40 text-[#E7CD7B] bg-[#231F20]/90',
          neutral: 'border border-[#E0DDDC]/30 text-[#E0DDDC] font-medium bg-[#231F20]/80',
          subtle: 'border border-[#E7CD7B]/20 text-[#E0DDDC] font-medium/80 bg-[#030404]/80',
        };

  return (
    <span
      className={cn(
        'inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-[var(--radius-s)] tracking-normal whitespace-nowrap',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
