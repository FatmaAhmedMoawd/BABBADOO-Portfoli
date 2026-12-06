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
  const [prevPathname, setPrevPathname] = useState(pathname);
  const drawerRef = useRef<HTMLDivElement>(null);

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
      e.preventDefault();
      const id = href.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', href);
      }
    }
  };

  // Lock body scroll, handle Escape, and close if resized to desktop (>= 768px)
  useEffect(() => {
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
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-nav-drawer"
      ref={drawerRef}
      role="dialog"
      aria-modal="true"
      aria-label="قائمة التصفح"
      className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col bg-[#FBF6EA] border-t border-[#E9DDBB] overflow-y-auto text-start"
    >
      <div className="babbadoo-container flex-1 flex flex-col justify-between px-4 py-6">
        {/* Vertical Navigation Links */}
        <nav aria-label="قائمة التصفح للموبايل" className="divide-y divide-[#2A2421]/10">
          {siteConfig.navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={cn(
                  'group flex items-center justify-between py-4 px-1 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] rounded-md',
                  isActive
                    ? 'text-[#8A5A1F] font-bold'
                    : 'text-[#2A2421] font-semibold hover:text-[#8A5A1F]'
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
                      : 'text-[#2A2421]/40 group-hover:text-[#8A5A1F] group-hover:-translate-x-0.5'
                  )}
                />
              </a>
            );
          })}
        </nav>

        {/* Bottom 3 Full-Width Stacked Arabic Action Buttons + High Contrast Toggle */}
        <div className="pt-6 mt-4 space-y-3 pb-4">
          <div className="flex items-center justify-between px-2 py-1 mb-1 text-sm">
            <span className="font-medium text-xs text-[#5A514D]">تغيير تباين الأزرار</span>
            <HighContrastToggle className="!text-[#8A5A1F] focus-visible:ring-offset-[#FBF6EA]" />
          </div>
          <a
            href="#about"
            onClick={(e) => handleLinkClick(e, '#about')}
            className="babado-btn-filled babado-btn-surface-light flex w-full items-center justify-center rounded-full bg-gradient-to-b from-[#F0D98A] to-[#D9B35A] py-3.5 text-base font-bold text-[#1E1B1A] shadow-[0_8px_22px_rgba(201,154,63,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF6EA]"
          >
            اعرف بابادو
          </a>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="babado-btn-outlined babado-btn-surface-light flex w-full items-center justify-center rounded-full border border-[#C99A3F] bg-transparent py-3.5 text-base font-bold text-[#8A5A1F] hover:bg-[#C99A3F]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF6EA]"
          >
            تواصل معنا
          </a>
          <div className="pt-3 mt-1 border-t border-[#2A2421]/10">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="babado-btn-outlined babado-btn-surface-light flex w-full items-center justify-center rounded-full border border-[#E0CFA2] bg-white py-3.5 text-base font-bold text-[#2A2421] hover:border-[#B57A34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF6EA]"
            >
              تسجيل الدخول
            </a>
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
