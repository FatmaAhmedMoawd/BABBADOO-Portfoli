'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/shared/config/site';
import { Logo } from '@/shared/ui/Logo';
import { MobileNavDrawer, MobileNavTrigger } from '@/features/mobile-nav';
import { HighContrastToggle, useHighContrast } from '@/features/high-contrast';
import { cn } from '@/shared/lib/cn';
import { ActivitiesMegaMenu } from './ActivitiesMegaMenu';
import { SiteSearchField, SiteSearchHash } from '@/features/site-search';

export const SiteHeader: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const { isHighContrast } = useHighContrast();
  // Round 80: on any route other than the home page, section links have to
  // point at /#section, because a bare #section resolves against /work.
  const pathname = usePathname();
  const sectionHref = useCallback((hash: string) => (pathname === '/' ? hash : `/${hash}`), [pathname]);
  const [hasHero, setHasHero] = useState(false);

  useEffect(() => {
    setHasHero(Boolean(document.getElementById('home')));
  }, []);

  // In contrast mode the bar carries the hero's wash while the hero sits behind it.
  const heroPanel = isHighContrast && hasHero && !isScrolled;

  useEffect(() => {
    if (!isMegaOpen) return;
    const onDown = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setIsMegaOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMegaOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [isMegaOpen]);

  const goToActivity = (id: string) => {
    setIsMegaOpen(false);
    if (document.getElementById('businesses')) {
      window.dispatchEvent(new CustomEvent('babbadoo:goto-activity', { detail: id }));
    } else {
      window.location.href = `/#activity-${id}`;
    }
  };

  const closeMobileSearch = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'individuals', 'businesses', 'works', 'contact'];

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
      const id = href.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(href);
        window.history.pushState(null, '', href);
      }
    }
  };

  return (
    <>
      <SiteSearchHash />
      <header
        data-hc-hero-panel={heroPanel ? '' : undefined}
        data-hc-headerbar=""
        className={cn(
          'sticky top-0 w-full border-b border-[#E9DDBB] bg-white transition-shadow duration-300 px-3 sm:px-5 lg:px-8 pt-3 pb-2 md:pt-4',
          isMobileMenuOpen ? 'z-50 md:z-40' : 'z-40',
          isScrolled
            ? 'shadow-[0_6px_22px_rgba(120,90,30,0.12)]'
            : 'shadow-[0_2px_10px_rgba(120,90,30,0.05)]'
        )}
      >
        <div
          ref={barRef}
          onKeyDown={(e) => { if (e.key === 'Escape') setIsMegaOpen(false); }}
          className="relative mx-auto max-w-[1240px] px-3 sm:px-5 lg:px-6 h-14 md:h-[68px]"
        >
          <div className="flex flex-row-reverse md:flex-row items-center justify-between gap-3 lg:gap-6 xl:gap-8 h-full">
            <div className="shrink-0 flex items-center">
              <a
                href={sectionHref('#home')}
                onClick={(e) => handleNavClick(e, '#home')}
                className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] rounded-lg"
                aria-label="الرئيسية"
              >
                <Logo variant="dark" isLink={false} priority={true} size="sm" />
              </a>
              <SiteSearchField variant="desktop" />
            </div>

            <nav
              aria-label="التصفح الرئيسي"
              className="hidden md:flex items-center md:gap-3 lg:gap-4 xl:gap-6 text-[13.5px] lg:text-[15px] xl:text-base font-semibold"
            >
              {siteConfig.navLinks.map((link) => {
                const isActive = activeSection === link.href;
                if (link.href === '#businesses') {
                  return (
                    <span key={link.href} className="inline-flex items-center">
                      <button
                        type="button"
                        data-hc-nav=""
                        onClick={() => setIsMegaOpen((o) => !o)}
                        aria-haspopup="true"
                        aria-expanded={isMegaOpen}
                        aria-controls="activities-mega-menu"
                        className={cn(
                          'group relative inline-flex items-center gap-1 py-2 px-1 whitespace-nowrap shrink-0 transition-colors duration-200 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] rounded-lg',
                          isActive || isMegaOpen ? 'text-[#8A5A1F] font-bold' : 'text-[#3A3330] hover:text-[#8A5A1F]'
                        )}
                      >
                        <span className="relative z-10 inline-block">
                          {link.label}
                          <span aria-hidden="true" data-hc-nav-underline="" className={cn('absolute inset-x-0 -bottom-[6px] h-[2.5px] rounded-full bg-[#C99A3F] transition-all duration-300 ease-out pointer-events-none', isActive || isMegaOpen ? 'w-full' : 'w-0 group-hover:w-full')} />
                        </span>
                        <svg aria-hidden="true" viewBox="0 0 24 24" className={cn('h-3.5 w-3.5 transition-transform', isMegaOpen && 'rotate-180')} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                      </button>
                    </span>
                  );
                }
                return (
                  <a
                    key={link.href}
                    href={sectionHref(link.href)}
                    data-hc-nav=""
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={cn(
                      'group relative py-2 px-1 whitespace-nowrap shrink-0 transition-colors duration-200 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] rounded-lg',
                      isActive
                        ? 'text-[#8A5A1F] font-bold'
                        : 'text-[#3A3330] hover:text-[#8A5A1F]'
                    )}
                  >
                    <span className="relative z-10 inline-block">
                      {link.label}
                      <span
                        aria-hidden="true" data-hc-nav-underline=""
                        className={cn(
                          'absolute inset-x-0 -bottom-[6px] h-[2.5px] rounded-full bg-[#C99A3F] transition-all duration-300 ease-out pointer-events-none',
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        )}
                      />
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 sm:gap-2.5 lg:gap-3 shrink-0">
              <a
                href={sectionHref('#businesses')}
                onClick={(e) => handleNavClick(e, '#businesses')}
                className="hidden md:inline-flex lg:hidden items-center justify-center rounded-xl border border-[#E0CFA2] bg-white px-4 lg:px-5 py-2.5 text-[13px] lg:text-[15px] font-bold text-[#3A3330] transition-colors hover:border-[#B57A34] hover:bg-[#FBF3DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
              >
                عندك نشاط؟
              </a>
              <a
                href={sectionHref('#businesses')}
                onClick={(e) => handleNavClick(e, '#businesses')}
                className="hidden lg:inline-flex items-center justify-center rounded-xl bg-gradient-to-b from-[#F0D98A] to-[#D9B35A] px-4 lg:px-5 py-2.5 text-[13px] lg:text-[15px] font-bold text-[#1E1B1A] shadow-[0_6px_16px_rgba(201,154,63,0.35)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
              >
                عندك نشاط؟
              </a>
              <a
                href={sectionHref('#about')}
                onClick={(e) => handleNavClick(e, '#about')}
                className="hidden md:inline-flex lg:hidden items-center justify-center rounded-xl bg-gradient-to-b from-[#F0D98A] to-[#D9B35A] px-4 lg:px-5 py-2.5 text-[13px] lg:text-[15px] font-bold text-[#1E1B1A] shadow-[0_6px_16px_rgba(201,154,63,0.35)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
              >
                اعرف بابادو
              </a>
              <HighContrastToggle
                className="hidden md:inline-flex !text-[#8A5A1F] hover:!text-[#B57A34]"
              />
              <MobileNavTrigger
                isOpen={isMobileMenuOpen}
                onToggle={() => setIsMobileMenuOpen((prev) => !prev)}
                buttonRef={mobileTriggerRef}
              />
              {!isMobileMenuOpen && (
                <button
                  type="button"
                  onClick={() => (isSearchOpen ? closeMobileSearch() : setIsSearchOpen(true))}
                  aria-label={isSearchOpen ? 'إغلاق البحث' : 'بحث عن نشاط'}
                  aria-expanded={isSearchOpen}
                  className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full text-[#3A3330] hover:text-[#8A5A1F] focus-visible:outline-none"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                </button>
              )}
              {!isMobileMenuOpen && (
                <a
                  href={sectionHref('#businesses')}
                  onClick={(e) => handleNavClick(e, '#businesses')}
                  className="md:hidden inline-flex items-center justify-center rounded-xl bg-gradient-to-b from-[#F0D98A] to-[#D9B35A] px-3 py-1.5 min-h-[34px] text-xs font-bold text-[#1E1B1A] whitespace-nowrap"
                >
                  عندك نشاط؟
                </a>
              )}
              {!isMobileMenuOpen && (
                <HighContrastToggle className="md:hidden !text-[#8A5A1F]" />
              )}
            </div>
          </div>
          {isMegaOpen && (
            <ActivitiesMegaMenu
              onNavigate={(e, href) => { setIsMegaOpen(false); handleNavClick(e, href); }}
              onActivity={(e, id) => { e.preventDefault(); goToActivity(id); }}
            />
          )}
        </div>
        {isSearchOpen && !isMobileMenuOpen && (
          <SiteSearchField variant="mobile" onClose={closeMobileSearch} />
        )}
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
