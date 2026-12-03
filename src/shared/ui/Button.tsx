import React from 'react';
import Link from 'next/link';
import { cn } from '../lib/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'glow' | 'glow-subtle';
  size?: 'sm' | 'md' | 'lg';
  surface?: 'dark' | 'light';
  glowTone?: 'gold' | 'orange' | 'dark';
  href?: string;
  isExternal?: boolean;
  coreClassName?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      coreClassName,
      variant = 'primary',
      size = 'md',
      surface = 'dark',
      glowTone = 'gold',
      href,
      isExternal,
      children,
      ...props
    },
    ref
  ) => {
    const isGlowVariant = variant === 'glow' || variant === 'glow-subtle';

    const focusRingClass =
      surface === 'light'
        ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]'
        : 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CD7B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030404]';

    const baseStyles = cn(
      'inline-flex items-center justify-center font-medium transition-all duration-200 select-none cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed',
      focusRingClass
    );

    const standardVariants =
      surface === 'light'
        ? {
            primary:
              'bg-[#E7CD7B] text-[#030404] font-semibold border border-[#B57A34]/35 hover:bg-[#edd68a] hover:shadow-[0_4px_16px_rgba(181,122,52,0.22)] active:bg-[#d8be69] shadow-sm',
            secondary:
              'bg-white text-zinc-900 border border-zinc-300 hover:border-amber-600 hover:bg-amber-50/70 hover:text-amber-800 active:bg-amber-100/60 shadow-xs',
            outline:
              'bg-white text-amber-800 border border-amber-600/50 hover:border-amber-700 hover:bg-amber-50 active:bg-amber-100/60',
            ghost:
              'bg-transparent text-zinc-800 hover:text-amber-800 hover:bg-zinc-100 active:bg-zinc-200/70',
          }
        : {
            primary:
              'bg-[#E7CD7B] text-[#030404] font-semibold hover:bg-[#f2da8e] hover:shadow-[0_0_24px_rgba(231,205,123,0.35)] active:bg-[#d8be69] shadow-sm',
            secondary:
              'bg-[#231F20]/80 text-[#FFFFFF] border border-[#E7CD7B]/40 hover:border-[#E7CD7B] hover:bg-[#E7CD7B]/10 hover:text-[#E7CD7B] hover:shadow-[0_0_18px_rgba(231,205,123,0.14)] active:bg-[#1a1718]',
            outline:
              'bg-transparent text-[#E7CD7B] border border-[#E7CD7B]/40 hover:border-[#E7CD7B] hover:bg-[#E7CD7B]/10 active:bg-[#E7CD7B]/20',
            ghost:
              'bg-transparent text-[#FFFFFF] hover:text-[#E7CD7B] hover:bg-[#231F20]/50 active:bg-[#231F20]',
          };

    const sizes = {
      sm: 'text-xs px-4 py-2 min-h-[38px] rounded-full gap-1.5',
      md: 'text-sm px-6 py-2.5 min-h-[44px] rounded-full gap-2',
      lg: 'text-base px-8 py-3.5 min-h-[52px] rounded-full gap-2.5 font-semibold',
    };

    const glowCoreSizes = {
      sm: 'text-xs px-4 py-1.5 min-h-[36px] gap-1.5 font-semibold',
      md: 'text-sm px-6 py-2 min-h-[40px] gap-2 font-semibold',
      lg: 'text-base sm:text-lg px-7 sm:px-9 py-3 min-h-[48px] gap-2.5 font-bold',
    };

    const isFilledVariant = variant === 'primary';
    const surfaceMarkerClass =
      surface === 'light' ? 'babado-btn-surface-light' : 'babado-btn-surface-dark';

    const combinedClassName = isGlowVariant
      ? cn(
          'babado-glow-shell',
          variant === 'glow' ? 'babado-glow-full' : 'babado-glow-subtle',
          surface === 'light' ? 'babado-glow-light' : 'babado-glow-dark',
          glowTone === 'orange'
            ? 'babado-glow-tone-orange'
            : glowTone === 'dark'
              ? 'babado-glow-tone-dark'
              : 'babado-glow-tone-gold',
          surfaceMarkerClass,
          focusRingClass,
          className
        )
      : cn(
          baseStyles,
          standardVariants[variant as keyof typeof standardVariants],
          sizes[size],
          isFilledVariant ? 'babado-btn-filled' : 'babado-btn-outlined',
          surfaceMarkerClass,
          className
        );

    const renderedChildren = isGlowVariant ? (
      <span className={cn('babado-glow-core', glowCoreSizes[size], coreClassName)}>
        <span className="babado-glow-sparkles" aria-hidden="true" />
        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {children}
        </span>
      </span>
    ) : (
      children
    );

    if (href) {
      if (isExternal || href.startsWith('#')) {
        return (
          <a
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className={combinedClassName}
            onClick={props.onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
          >
            {renderedChildren}
          </a>
        );
      }
      return (
        <Link
          href={href}
          className={combinedClassName}
          onClick={props.onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
        >
          {renderedChildren}
        </Link>
      );
    }

    return (
      <button ref={ref} className={combinedClassName} {...props}>
        {renderedChildren}
      </button>
    );
  }
);

Button.displayName = 'Button';
