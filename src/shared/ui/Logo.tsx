import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '../lib/cn';

export interface LogoProps {
  variant?: 'full' | 'dark' | 'light' | 'mark';
  className?: string;
  isLink?: boolean;
  priority?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'hero';
}

export const Logo: React.FC<LogoProps> = ({
  className,
  isLink = true,
  priority = false,
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'h-8 sm:h-9 max-h-9',
    md: 'h-10 sm:h-11 max-h-11',
    lg: 'h-12 sm:h-14 max-h-14',
    hero: 'h-64 sm:h-80 md:h-96 max-h-[420px]',
  };

  // The logo file is 400x623 but it renders 24-260px wide. Without `sizes`
  // next/image assumes a 400px slot and the header downloads a ~400px file for
  // a 23px mark, so each size declares its real display width.
  const sizeWidths: Record<NonNullable<LogoProps['size']>, string> = {
    sm: '(min-width: 640px) 26px, 22px',
    md: '(min-width: 640px) 31px, 27px',
    lg: '(min-width: 640px) 39px, 34px',
    hero: '(min-width: 768px) 270px, 175px',
  };

  const content = (
    <div className={cn('inline-flex items-center shrink-0 select-none', className)}>
      <Image
        src="/brand/babbadoo-logo.webp"
        alt="شعار بابادو BABBADOO"
        width={400}
        height={623}
        sizes={sizeWidths[size]}
        priority={priority}
        className={cn('w-auto object-contain transition-transform duration-200 hover:scale-[1.03]', sizeClasses[size])}
      />
    </div>
  );

  if (isLink) {
    return (
      <Link
        href="/#home"
        className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CD7B] rounded-[var(--radius-s)]"
        aria-label="شعار بابادو - الانتقال للرئيسية"
      >
        {content}
      </Link>
    );
  }

  return content;
};
