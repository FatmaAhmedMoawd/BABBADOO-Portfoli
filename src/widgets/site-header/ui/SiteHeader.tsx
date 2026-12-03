'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { siteConfig } from '@/shared/config/site';
import { Logo } from '@/shared/ui/Logo';
import { Button } from '@/shared/ui/Button';
import { MobileNavDrawer, MobileNavTrigger } from '@/features/mobile-nav';
import { HighContrastToggle } from '@/features/high-contrast';
import { cn } from '@/shared/lib/cn';

export const SiteHeader: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'individuals', 'businesses', 'contact'];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (window.scrollY < 40) {
        setActiveSection('#home');
        return;
      }

      const scrollPosition = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(`#${sectionIds[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCloseMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('#')) {
      e.preventDefault();
      const id = href.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(href);
        window.history.pushState(null, '', href);
      }
    }
  };

  return (
    <>
      <header
        className={cn(
          'sticky top-0 w-full transition-colors duration-300 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.6)] h-16 md:h-auto',
          isMobileMenuOpen ? 'z-50 md:z-40' : 'z-40',
          isScrolled
            ? 'bg-[#0D0D0D]/95 border-b border-[#E7CD7B]/20 md:py-3'
            : 'bg-[#111111]/95 border-b border-white/10 md:py-5',
          isMobileMenuOpen && 'max-md:bg-[#0D0D0D] max-md:border-b max-md:border-[#E7CD7B]/20'
        )}
      >
        <div className="babbadoo-container h-full px-4 sm:px-6 lg:px-8">
          <div className="flex flex-row-reverse md:flex-row items-center justify-between gap-3 lg:gap-6 xl:gap-8 h-full">
            {/* Zone 1: Single element brand mark (Logo on left on mobile, right on desktop RTL) */}
            <div className="shrink-0 flex items-center">
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, '#home')}
                className="inline-flex items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E7CD7B] rounded-[var(--radius-s)]"
                aria-label="الرئيسية"
              >
                <Logo variant="dark" isLink={false} priority={true} size="md" />
              </a>
            </div>

            {/* Zone 2: Navigation links with yellow hover and pulling underline animation (Desktop only) */}
            <nav
              aria-label="التصفح الرئيسي"
              className="hidden md:flex items-center md:gap-3 lg:gap-6 xl:gap-7 text-[13.5px] lg:text-[15px] xl:text-base font-semibold"
            >
              {siteConfig.navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={cn(
                      'group relative py-2 px-1 whitespace-nowrap shrink-0 transition-colors duration-200 select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E7CD7B] rounded-[var(--radius-s)]',
                      isActive
                        ? 'text-[#E7CD7B] font-bold'
                        : 'text-[#E0DDDC] hover:text-[#E7CD7B]'
                    )}
                  >
                    <span className="relative z-10 transition-colors duration-200">
                      {link.label}
                    </span>

                    {/* Underline animation that pulls / expands on hover and when active */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute bottom-0 start-0 h-[2.5px] rounded-full bg-[#E7CD7B] transition-all duration-300 ease-out pointer-events-none',
                        isActive
                          ? 'w-full shadow-[0_0_8px_rgba(231,205,123,0.6)]'
                          : 'w-0 group-hover:w-full'
                      )}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Two Action Buttons + High Contrast Toggle on Desktop + Mobile Controls */}
            <div className="flex items-center gap-2 sm:gap-2.5 lg:gap-3 shrink-0">
              <Button
                href="#about"
                variant="glow-subtle"
                surface="dark"
                glowTone="gold"
                size="md"
                className="hidden md:inline-flex md:min-w-0 lg:min-w-[124px] xl:min-w-[132px]"
                coreClassName="md:px-3.5 lg:px-5 xl:px-6 py-2 md:text-[13px] lg:text-[15px] font-bold"
                onClick={(e) => handleNavClick(e as unknown as React.MouseEvent<HTMLAnchorElement>, '#about')}
              >
                اعرف بابادو
              </Button>
              <Button
                href="#businesses"
                variant="secondary"
                size="md"
                className="hidden md:inline-flex md:min-w-0 lg:min-w-[124px] xl:min-w-[132px] md:px-3.5 lg:px-5 xl:px-6 py-2.5 md:text-[13px] lg:text-[15px] font-bold rounded-full"
                onClick={(e) => handleNavClick(e as unknown as React.MouseEvent<HTMLAnchorElement>, '#businesses')}
              >
                عندك نشاط؟
              </Button>
              <HighContrastToggle
                className="hidden md:inline-flex"
              />
              <MobileNavTrigger
                isOpen={isMobileMenuOpen}
                onToggle={() => setIsMobileMenuOpen((prev) => !prev)}
                buttonRef={mobileTriggerRef}
              />
              {!isMobileMenuOpen && (
                <Button
                  href="#about"
                  variant="glow-subtle"
                  surface="dark"
                  glowTone="gold"
                  size="sm"
                  className="md:hidden"
                  coreClassName="px-3.5 py-1.5 min-h-[34px] text-xs font-bold"
                  onClick={(e) => handleNavClick(e as unknown as React.MouseEvent<HTMLAnchorElement>, '#about')}
                >
                  اعرف بابادو
                </Button>
              )}
              {!isMobileMenuOpen && (
                <HighContrastToggle
                  className="md:hidden"
                />
              )}
            </div>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        onClose={handleCloseMobileMenu}
        activeSection={activeSection}
        onNavigate={(href) => setActiveSection(href)}
        triggerRef={mobileTriggerRef}
      />
    </>
  );
};
