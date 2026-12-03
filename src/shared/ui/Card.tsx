import React from 'react';
import { cn } from '../lib/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  surface?: 'dark' | 'light';
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'md',
  surface = 'dark',
  className,
  children,
  ...props
}) => {
  const paddings = {
    none: 'p-0',
    sm: 'p-4 sm:p-5',
    md: 'p-6 sm:p-7',
    lg: 'p-8 sm:p-10',
  };

  const variants =
    surface === 'light'
      ? {
          default: 'bg-zinc-50 border border-zinc-200',
          elevated: 'bg-white border border-zinc-200 shadow-lg shadow-zinc-200/60',
          interactive:
            'bg-zinc-50 border border-zinc-200 hover:border-amber-400 hover:bg-white transition-all duration-300 hover:shadow-md hover:shadow-zinc-200/70',
        }
      : {
          default: 'bg-[#231F20] border border-[#E7CD7B]/20',
          elevated: 'bg-[#231F20] border border-[#E7CD7B]/30 shadow-lg shadow-black/40',
          interactive:
            'bg-[#231F20] border border-[#E7CD7B]/20 hover:border-[#E7CD7B]/50 transition-all duration-300 hover:shadow-md hover:shadow-black/50',
        };

  return (
    <div
      className={cn(
        'rounded-[var(--radius-m)] text-start relative overflow-hidden',
        variants[variant],
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
