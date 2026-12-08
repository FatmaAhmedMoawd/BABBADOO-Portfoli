'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Compass,
  Layers,
  Mail,
  Phone,
  PhoneCall,
} from 'lucide-react';
import { flags } from '@/shared/config/flags';
import { FACEBOOK_PROFILE_URL } from '@/shared/config/socials';
import { siteContentAr } from '@/shared/content/ar/site';
import { cn } from '@/shared/lib/cn';
import { Logo } from '@/shared/ui/Logo';
import { Reveal } from '@/shared/ui/Reveal';

export interface SiteFooterProps {
  surface?: 'dark' | 'light';
}

const CONTACT_EMAIL = 'info@babbadoo.app';
const CONTACT_PHONE_DISPLAY = '01036366655';
const CONTACT_PHONE_TEL = '+201036366655';
const WHATSAPP_URL = 'https://wa.me/201036366655';

const SECTION_LINKS = [
  { href: '/#home', hash: '#home', label: 'الرئيسية' },
  { href: '/#about', hash: '#about', label: 'عن بابادو' },
  { href: '/#individuals', hash: '#individuals', label: 'بابادو للأفراد' },
  { href: '/#businesses', hash: '#businesses', label: 'بابادو للأنشطة' },
  { href: '/#partner-services', hash: '#partner-services', label: 'خدمات الشركاء' },
] as const;

const PAGE_LINKS = [
  { href: '/about', label: 'حكايتنا ورؤيتنا' },
  { href: '/individuals', label: 'دليل الأفراد' },
  { href: '/businesses', label: 'بوابة الأنشطة' },
  { href: '/work', label: 'أعمالنا' },
  { href: '/contact', label: 'تواصل معنا' },
] as const;

const LinkedInIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.08c-.24.68-1.42 1.31-1.96 1.39-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.68-.62-2.96-1.28-4.89-4.26-5.04-4.46-.15-.2-1.2-1.6-1.2-3.05s.76-2.17 1.03-2.46c.27-.29.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.29.39-.24.66-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.07.12.07.71-.17 1.39Z" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
  </svg>
);

const XIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const SiteFooter: React.FC<SiteFooterProps> = ({ surface = 'dark' }) => {
  const pathname = usePathname();

  const handleHashLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    if (pathname === '/') {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', hash);
      }
    }
  };

  return (
    <footer
      dir="rtl"
      data-surface={surface}
      className="w-full overflow-x-hidden transition-colors bg-[#141F3D]"
    >
      <Reveal variant="fromBottom" distance={16} duration={0.42} className="w-full">
        {/* Round 76: one full-bleed navy surface. No card, no rounded corners,
            no side gap; only the gold hairline across the top. */}
        <div className="relative w-full overflow-hidden bg-[#141F3D]">
          {/* Subtle top gold hairline accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#E7CD7B]/35 to-transparent"
          />

          <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 md:px-10 lg:px-12 xl:px-16 pt-6 sm:pt-9 lg:pt-12 pb-5 sm:pb-7 lg:pb-8">
            {/* Responsive Grid:
                - Mobile (<640px): Brand top (2 cols), Links side-by-side (1+1 col), Contact bottom (2 cols)
                - Small Tablet (640-767px): Brand top (2 cols), Links side-by-side (1+1 col), Contact (2 cols)
                - Tablet (768-1023px): Brand horizontal header (3 cols), 3 columns below in one row
                - Desktop (>=1024px): Full 4-column horizontal layout */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)_minmax(0,0.85fr)_minmax(0,1.15fr)] gap-x-4 gap-y-6 sm:gap-x-8 sm:gap-y-7 md:gap-x-7 md:gap-y-8 lg:gap-8 xl:gap-12 pb-6 sm:pb-8 lg:pb-10 border-b border-white/[0.08] text-start">
              {/* Column 1: Brand Identity + Short Bio + Social Media */}
              <div className="col-span-2 md:col-span-3 lg:col-span-1 min-w-0 pb-5 border-b border-white/[0.07] sm:pb-6 md:pb-7 lg:pb-0 lg:border-b-0 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:flex-col lg:items-stretch lg:justify-start lg:gap-5">
                <div className="space-y-3 sm:space-y-4 min-w-0">
                  <Link
                    href="/#home"
                    onClick={(e) => handleHashLinkClick(e, '#home')}
                    className="inline-flex items-center gap-3 sm:gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CD7B] rounded-xl"
                  >
                    <Logo variant="dark" isLink={false} size="md" />
                    <div className="flex flex-col">
                      <span className="text-base sm:text-lg font-bold tracking-tight text-[#E7CD7B] group-hover:text-[#f2da8e] transition-colors">
                        {siteContentAr.brandName.text}
                      </span>
                      <span className="text-xs text-[#D4D0CD] font-medium/65">
                        {siteContentAr.tagline.text}
                      </span>
                    </div>
                  </Link>

                  <p className="text-center md:text-start mx-auto md:mx-0 text-[13px] sm:text-[13.5px] leading-[1.75] sm:leading-[1.85] text-[#D4D0CD] font-medium/80 max-w-md lg:max-w-sm">
                    {siteContentAr.footer.description.text}
                  </p>
                </div>

                {/* Social Icons: LinkedIn - WhatsApp - Facebook - X */}
                <div className="grid grid-cols-4 gap-2.5 sm:flex sm:items-center sm:gap-2.5 shrink-0 pt-0.5 lg:pt-1">
                  <span
                    role="img"
                  aria-label="لينكدإن بابادو"
                    title="LinkedIn"
                    aria-disabled="true"
                    className="h-10 w-full sm:w-9 sm:h-9 rounded-xl bg-white/[0.04] border border-white/[0.09] text-[#D4D0CD] font-medium/85 hover:text-[#FAF6EE] hover:border-[#E7CD7B]/45 hover:bg-[#E7CD7B]/10 flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CD7B]"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </span>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="واتساب بابادو"
                    title="WhatsApp"
                    className="h-10 w-full sm:w-9 sm:h-9 rounded-xl bg-white/[0.04] border border-white/[0.09] text-[#D4D0CD] font-medium/85 hover:text-[#FAF6EE] hover:border-[#E7CD7B]/45 hover:bg-[#E7CD7B]/10 flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CD7B]"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>

                  <a
                    href={FACEBOOK_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="فيسبوك بابادو"
                    title="Facebook"
                    className="h-10 w-full sm:w-9 sm:h-9 rounded-xl bg-white/[0.04] border border-white/[0.09] text-[#D4D0CD] font-medium/85 hover:text-[#FAF6EE] hover:border-[#E7CD7B]/45 hover:bg-[#E7CD7B]/10 flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CD7B]"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>

                  <span
                    role="img"
                  aria-label="منصة X بابادو"
                    title="X"
                    aria-disabled="true"
                    className="h-10 w-full sm:w-9 sm:h-9 rounded-xl bg-white/[0.04] border border-white/[0.09] text-[#D4D0CD] font-medium/85 hover:text-[#FAF6EE] hover:border-[#E7CD7B]/45 hover:bg-[#E7CD7B]/10 flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CD7B]"
                  >
                    <XIcon className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Column 2: Main Page Sections */}
              <div className="col-span-1 min-w-0 space-y-3 sm:space-y-4">
                <h2 className="inline-flex items-center gap-2 text-sm font-bold text-[#E7CD7B]">
                  <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>أقسام الموقع</span>
                </h2>

                <ul className="space-y-1.5 sm:space-y-2.5 text-[13px] sm:text-[13.5px]">
                  {SECTION_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={(e) => handleHashLinkClick(e, item.hash)}
                        className="group relative text-[#D4D0CD] font-medium/80 hover:text-white transition-colors duration-200 inline-flex items-center py-1 sm:py-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E7CD7B] rounded"
                      >
                        <span className="relative z-10">{item.label}</span>
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 start-0 h-[2.5px] rounded-full bg-white transition-all duration-300 ease-out pointer-events-none w-0 group-hover:w-full"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Dedicated Site Pages */}
              <div className="col-span-1 min-w-0 space-y-3 sm:space-y-4">
                <h2 className="inline-flex items-center gap-2 text-sm font-bold text-[#E7CD7B]">
                  <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>استكشف بابادو</span>
                </h2>

                <ul className="space-y-1.5 sm:space-y-2.5 text-[13px] sm:text-[13.5px]">
                  {PAGE_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group relative text-[#D4D0CD] font-medium/80 hover:text-white transition-colors duration-200 inline-flex items-center py-1 sm:py-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E7CD7B] rounded"
                      >
                        <span className="relative z-10">{item.label}</span>
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 start-0 h-[2.5px] rounded-full bg-white transition-all duration-300 ease-out pointer-events-none w-0 group-hover:w-full"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Direct Contact Details */}
              <div className="col-span-2 md:col-span-1 min-w-0 pt-5 border-t border-white/[0.07] md:pt-0 md:border-t-0 space-y-3 sm:space-y-4">
                <h2 className="flex w-full items-center justify-center gap-2 text-sm font-bold text-[#E7CD7B] md:inline-flex md:w-auto md:justify-start">
                  <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>التواصل المباشر</span>
                </h2>

                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5 sm:gap-3 text-[13.5px]">
                  <li className="min-w-0">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="group flex md:inline-flex items-center justify-center md:justify-start gap-2.5 w-full md:w-auto min-h-[44px] md:min-h-0 px-3 py-2 md:p-0 rounded-xl md:rounded bg-white/[0.03] md:bg-transparent border border-white/[0.08] md:border-0 hover:border-[#E7CD7B]/35 text-[#F4F0E7] hover:text-[#E7CD7B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E7CD7B]"
                    >
                      <span className="w-8 h-8 md:w-7 md:h-7 rounded-lg bg-[#E7CD7B]/10 border border-[#E7CD7B]/20 text-[#E7CD7B] flex items-center justify-center shrink-0 group-hover:bg-[#E7CD7B]/18 transition-colors">
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span dir="ltr" className="font-medium tracking-wide truncate min-w-0">
                        {CONTACT_EMAIL}
                      </span>
                    </a>
                  </li>

                  <li className="min-w-0">
                    <a
                      href={`tel:${CONTACT_PHONE_TEL}`}
                      className="group flex md:inline-flex items-center justify-center md:justify-start gap-2.5 w-full md:w-auto min-h-[44px] md:min-h-0 px-3 py-2 md:p-0 rounded-xl md:rounded bg-white/[0.03] md:bg-transparent border border-white/[0.08] md:border-0 hover:border-[#E7CD7B]/35 text-[#F4F0E7] hover:text-[#E7CD7B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E7CD7B]"
                    >
                      <span className="w-8 h-8 md:w-7 md:h-7 rounded-lg bg-[#E7CD7B]/10 border border-[#E7CD7B]/20 text-[#E7CD7B] flex items-center justify-center shrink-0 group-hover:bg-[#E7CD7B]/18 transition-colors">
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span dir="ltr" className="font-medium tabular-nums tracking-wide whitespace-nowrap">
                        {CONTACT_PHONE_DISPLAY}
                      </span>
                    </a>
                  </li>

                </ul>
              </div>
            </div>

            {/* Quiet Bottom Bar */}
            <div className="pt-4 sm:pt-5 lg:pt-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-2 sm:gap-3 text-xs text-[#9E9A96] font-medium">
              <div className="flex items-center gap-2.5">
                <span dir="ltr" className="font-semibold text-[#D4D0CD]/75">
                  © Babbadoo 2369
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
                {flags.showLegalPages ? (
                  <>
                    <Link
                      href="/privacy"
                      className="text-[#9E9A96] font-medium hover:text-[#E7CD7B] transition-colors"
                    >
                      سياسة الخصوصية
                    </Link>
                    <Link
                      href="/terms"
                      className="text-[#9E9A96] font-medium hover:text-[#E7CD7B] transition-colors"
                    >
                      الشروط والأحكام
                    </Link>
                  </>
                ) : (
                  <span className="text-[#9E9A96] font-medium/85">
                    {siteContentAr.brandName.text} — {siteContentAr.tagline.text}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </footer>
  );
};
