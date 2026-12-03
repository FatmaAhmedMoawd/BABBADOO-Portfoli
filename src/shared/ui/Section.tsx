import React from 'react';
import { cn } from '../lib/cn';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
}

export const Section: React.FC<SectionProps> = ({
  as: Component = 'section',
  className,
  children,
  ...props
}) => {
  return (
    <Component
      className={cn('py-14 sm:py-20 lg:py-28 relative overflow-hidden', className)}
      {...props}
    >
      {children}
    </Component>
  );
};
