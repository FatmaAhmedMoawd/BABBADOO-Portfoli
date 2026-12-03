import React from 'react';
import { cn } from '../lib/cn';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4;
  kicker?: string;
  isGold?: boolean;
  surface?: 'dark' | 'light';
}

export const Heading: React.FC<HeadingProps> = ({
  level = 2,
  kicker,
  isGold = false,
  surface = 'dark',
  className,
  children,
  ...props
}) => {
  const Component = `h${level}` as React.ElementType;
  const textColor = surface === 'light' ? 'text-zinc-900' : 'text-[#FFFFFF]';

  const levelStyles = {
    1: `font-fluid-h1 font-bold tracking-normal ${textColor}`,
    2: `font-fluid-h2 font-semibold tracking-normal ${textColor}`,
    3: `text-xl sm:text-2xl font-semibold ${textColor}`,
    4: `text-lg sm:text-xl font-medium ${textColor}`,
  };

  return (
    <div className="space-y-2.5">
      {kicker && (
        <span
          className={cn(
            'block text-xs sm:text-sm font-medium tracking-wide',
            surface === 'light' ? 'text-amber-700' : 'text-[#E7CD7B]'
          )}
        >
          {kicker}
        </span>
      )}
      <Component
        className={cn(
          levelStyles[level],
          isGold && 'text-gold-gradient',
          'text-balance text-start',
          className
        )}
        {...props}
      >
        {children}
      </Component>
    </div>
  );
};
