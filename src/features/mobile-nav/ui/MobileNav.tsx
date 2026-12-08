'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/shared/config/site';
import { siteContentAr } from '@/shared/content/ar/site';
import { Icon } from '@/shared/ui/Icon';
import { Button } from '@/shared/ui/Button';
import { HighContrastToggle } from '@/features/high-contrast';
import { cn } from '@/shared/lib/cn';

export interface MobileNavTriggerProps {
  isOpen: boolean;
  onToggle: () => void;
  buttonRef?: React.RefObject<HTMLButtonElement | null>;
}

export const MobileNavTrigger: React.FC<MobileNavTriggerProps> = ({
  isOpen,
  onToggle,
  buttonRef,
}) => {
  return (
    <div className="md:hidden flex items-center">
      <button
        ref={buttonRef}
        type="button"
        onClick={onToggle}
        aria-label={
          isOpen
            ? siteContentAr.accessibility.closeMenu.text
            : siteContentAr.accessibility.openMenu.text
        }
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
        className="babado-mobile-menu-trigger w-10 h-10 -me-1 flex items-center justify-center rounded-full text-[#3A3330] hover:text-[#8A5A1F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
      >
        {isOpen ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-8 h-8 shrink-0"
            aria-hidden="true"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-8 h-8 shrink-0"
            aria-hidden="true"
          >
            <line x1="5" y1="7" x2="19" y2="7" />
            <line x1="2.5" y1="12" x2="21.5" y2="12" />
            <line x1="5" y1="17" x2="19" y2="17" />
          </svg>
        )}
      </button>
    </div>
  );
};

export interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection?: string;
  onNavigate?: (href: string) => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  isOpen,
  onClose,
  activeSection = '#home',
  onNavigate,
  triggerRef,
}) => {
  const pathname = usePathname();
  // Round 80: same rule as the desktop header, /#section off the home page.
  const sectionHref = (hash: string) => (pathname === '/' ? hash : `/${hash}`);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const drawerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(76);

  // Close drawer on route change
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (isOpen) {
      onClose();
    }
  }

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    onClose();
    if (onNavigate) {
      onNavigate(href);
    }
    if (href.startsWith('#')) {
      const id = href.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', href);
      }
    }
  };

  // Lock body scroll, handle Escape, and close if resized to desktop (>= 768px)
  useEffect(() => {
    // Round 76: the header paints over the drawer's top strip, so it carries
    // the drawer's wash while the drawer is open (see tokens.css).
    document.documentElement.classList.toggle('drawer-open', isOpen);

    if (!isOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        triggerRef?.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = '';
      document.documentElement.classList.remove('drawer-open');
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen, onClose, triggerRef]);

  // The drawer paints over the whole viewport, so the scroll area starts below the header.
  useEffect(() => {
    if (!isOpen) return;
    const height = document.querySelector('header')?.getBoundingClientRect().height;
    if (height) setHeaderHeight(Math.round(height));
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-nav-drawer"
      ref={drawerRef}
      role="dialog"
      aria-modal="true"
      aria-label="قائمة التصفح"
      className="md:hidden fixed inset-0 z-40 bg-[#FBF6EA] text-start"
    >
      <div className="absolute inset-x-0 bottom-0 overflow-y-auto" style={{ top: headerHeight }}>
        <div className="babbadoo-container flex min-h-full flex-col px-4 pt-[18px] pb-[76px]">

        {/* One row per section; the current one sits in a soft gold box */}
        <nav aria-label="قائمة التصفح للموبايل" className="flex flex-col gap-[3px]">
          {siteConfig.navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={sectionHref(link.href)}
                onClick={(e) => handleLinkClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                {...(isActive ? { 'data-hc-drawer-active': '' } : { 'data-hc-drawer-row': '' })}
                className={cn(
                  'group flex items-center justify-between rounded-[13px] border px-3.5 py-[13px] text-[15.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]',
                  isActive
                    ? 'border-[#E4CE93] bg-[#F3E3BC] font-bold text-[#8A5A1F] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]'
                    : 'border-transparent font-semibold text-[#2A2421] hover:bg-white/70 hover:text-[#8A5A1F]'
                )}
              >
                <span>{link.label}</span>
                <Icon
                  name="arrow-left"
                  size={18}
                  className={cn(
                    'w-4 h-4 transition-transform duration-200',
                    isActive
                      ? 'text-[#B57A34]'
                      : 'text-[#B9AC93] group-hover:text-[#8A5A1F] group-hover:-translate-x-0.5'
                  )}
                />
              </a>
            );
          })}
        </nav>

        {/* Secondary actions, gathered into one card at the bottom */}
        <div className="mt-auto pt-6">
          <div data-hc-drawer-card="" className="rounded-[18px] border border-[#E9DDBB] bg-white p-3.5 shadow-[0_10px_24px_-18px_rgba(120,90,30,0.55)]">
            <div className="flex items-center justify-between px-1 pb-3 text-[12.5px] text-[#5A514D] font-medium">
              <span className="font-medium">تغيير تباين الأزرار</span>
              <HighContrastToggle className="!text-[#8A5A1F] focus-visible:ring-offset-white" />
            </div>
            <a
              href={sectionHref('#about')}
              data-hc-drawer-cta="fill"
              onClick={(e) => handleLinkClick(e, '#about')}
              className="babado-btn-filled babado-btn-surface-light mb-2.5 flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-b from-[#F0D98A] to-[#D9B35A] text-[15px] font-bold text-[#1E1B1A] shadow-[0_8px_18px_-10px_rgba(201,154,63,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2"
            >
              اعرف بابادو
            </a>
            <a
              href="#contact"
              data-hc-drawer-cta="outline"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="babado-btn-outlined babado-btn-surface-light flex h-12 w-full items-center justify-center rounded-full border border-[#C99A3F] bg-transparent text-[15px] font-bold text-[#8A5A1F] hover:bg-[#C99A3F]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2"
            >
              تواصل معنا
            </a>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export interface MobileNavProps {
  activeSection?: string;
  onNavigate?: (href: string) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeSection = '#home', onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <MobileNavTrigger
        isOpen={isOpen}
        onToggle={() => setIsOpen((prev) => !prev)}
        buttonRef={triggerButtonRef}
      />
      <MobileNavDrawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        activeSection={activeSection}
        onNavigate={onNavigate}
        triggerRef={triggerButtonRef}
      />
    </>
  );
};
