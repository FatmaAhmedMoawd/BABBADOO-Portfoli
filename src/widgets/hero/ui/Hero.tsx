import React from 'react';
import Image from 'next/image';
import { homeContentAr } from '@/shared/content/ar/home';
import { Reveal } from '@/shared/ui/Reveal';
import { FACEBOOK_PROFILE_URL } from '@/shared/config/socials';

const HERO_WATERMARK_URL = '/brand/babbadoo-logo.webp';

/**
 * Social tiles under the hero buttons.
 *
 * A tile with an `href` is a real link to a confirmed account; the rest stay
 * inert placeholders labelled "الحساب قريبًا" until their URLs are confirmed.
 */

/**
 * PLACEHOLDER hero figures.
 * Example numbers shown where the "شركاؤنا +10 شريك" row used to sit.
 * Replace with the real counts once they are confirmed.
 */
/** Partner logos already shipped with the site, used in the hero trust strip. */
const STACK_LOGOS = [
  '/assets/clients/abdullah-omar-logo.webp',
  '/assets/clients/islam-cash-logo.webp',
  '/assets/clients/sakr-logo.webp',
  '/assets/clients/sorour-logo.webp',
  '/assets/clients/helmy-logo.webp',
  '/assets/clients/elbob-logo.webp',
] as const;

const YouTubeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#FF0000"
      d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.08 0 12 0 12s0 3.92.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.81Z"
    />
    <path fill="#fff" d="M9.55 15.57 15.82 12 9.55 8.43v7.14Z" />
  </svg>
);

const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#010101"
      d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z"
    />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="babbadoo-ig-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FEDA75" />
        <stop offset="26%" stopColor="#FA7E1E" />
        <stop offset="52%" stopColor="#D62976" />
        <stop offset="76%" stopColor="#962FBF" />
        <stop offset="100%" stopColor="#4F5BD5" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="7" fill="url(#babbadoo-ig-gradient)" />
    <circle cx="12" cy="12" r="4.1" fill="none" stroke="#fff" strokeWidth="1.8" />
    <circle cx="17.1" cy="6.9" r="1.15" fill="#fff" />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#0A66C2"
      d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45Z"
    />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#1877F2"
      d="M13.9 21.9v-8.4h2.82l.42-3.27H13.9V8.14c0-.95.27-1.59 1.62-1.59h1.73V3.62c-.3-.04-1.33-.12-2.53-.12-2.5 0-4.22 1.53-4.22 4.34v2.39H7.6v3.27h2.9v8.4h3.4Z"
    />
  </svg>
);

const XIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#0F1419"
      d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z"
    />
  </svg>
);

type SocialTile = {
  id: string;
  label: string;
  Icon: React.FC<{ className?: string }>;
  /** Rotation in degrees, matching the staggered wave in the reference. */
  tilt: number;
  /** Vertical offset in px, so the row reads as a soft wave. */
  offset: number;
  /** Per-icon sizing: the Instagram mark is a filled square, the rest are glyphs. */
  iconClassName: string;
  /** Confirmed profile URL. Tiles without one render as inert placeholders. */
  href?: string;
};

const SOCIAL_TILES: SocialTile[] = [
  { id: 'facebook', label: 'فيسبوك', Icon: FacebookIcon, tilt: 0, offset: 0, iconClassName: 'h-6 w-6 sm:h-7 sm:w-7', href: FACEBOOK_PROFILE_URL },
  { id: 'tiktok', label: 'تيك توك', Icon: TikTokIcon, tilt: 0, offset: 0, iconClassName: 'h-5 w-5 sm:h-6 sm:w-6' },
  { id: 'instagram', label: 'إنستجرام', Icon: InstagramIcon, tilt: 0, offset: 0, iconClassName: 'h-7 w-7 sm:h-8 sm:w-8' },
  { id: 'linkedin', label: 'لينكدإن', Icon: LinkedInIcon, tilt: 0, offset: 0, iconClassName: 'h-5 w-5 sm:h-6 sm:w-6' },
  { id: 'x', label: 'إكس (تويتر)', Icon: XIcon, tilt: 0, offset: 0, iconClassName: 'h-5 w-5 sm:h-6 sm:w-6' },
];

/**
 * Decorative floating cards around the hero.
 * Every card uses a real category from the site's own business categories
 * (titles, sector labels and summaries copied from the businesses section),
 * so nothing is invented for the mock-up.
 */
type HeroCard = {
  id: string;
  imageSrc: string;
  title: string;
  /** Short label used by the small mobile tiles, so nothing gets truncated. */
  shortTitle: string;
  meta: string;
  summary: string;
};

const HERO_CARDS: Record<'supermarket' | 'pharmacy' | 'restaurants' | 'bakery' | 'mobile' | 'stationery' | 'apparel' | 'homeware', HeroCard> = {
  supermarket: {
    id: 'supermarket',
    imageSrc: '/assets/categories/01-supermarket.webp',
    title: 'سوبر ماركت وبقالة',
    shortTitle: 'سوبر ماركت',
    meta: 'تجزئة يومية',
    summary: 'عرض الأقسام الأساسية ومواعيد العمل وتفاصيل التوصيل القريب.',
  },
  pharmacy: {
    id: 'pharmacy',
    imageSrc: '/assets/categories/02-pharmacy.webp',
    title: 'صيدليات ورعاية طبية',
    shortTitle: 'صيدلية',
    meta: 'رعاية صحية',
    summary: 'توضيح خدمات الصيدلية وساعات التواجد وأرقام التواصل المباشر.',
  },
  restaurants: {
    id: 'restaurants',
    imageSrc: '/assets/categories/04-restaurants.webp',
    title: 'مطاعم وكافيهات',
    shortTitle: 'مطاعم',
    meta: 'مطاعم وضيافة',
    summary: 'تقديم قائمة الأصناف وأجواء المكان ووسائل الحجز والطلب.',
  },
  bakery: {
    id: 'bakery',
    imageSrc: '/assets/categories/03-bakery.webp',
    title: 'مخابز وحلويات',
    shortTitle: 'مخابز',
    meta: 'مخبوزات طازجة',
    summary: 'إبراز الأصناف اليومية وطلبات المناسبات ومواعيد التجهيز.',
  },
  apparel: {
    id: 'apparel',
    imageSrc: '/assets/categories/07-apparel.webp',
    title: 'ملابس وأحذية',
    shortTitle: 'ملابس',
    meta: 'أزياء وموضة',
    summary: 'إظهار التخصصات والمقاسات والمواسم المتوفرة للعملاء بوضوح.',
  },
  homeware: {
    id: 'homeware',
    imageSrc: '/assets/categories/08-homeware.webp',
    title: 'أدوات منزلية',
    shortTitle: 'أدوات منزلية',
    meta: 'تجهيزات منزلية',
    summary: 'تنظيم عرض التشكيلات المنزلية وتفاصيل الفروع والضمان المتاح.',
  },
  mobile: {
    id: 'mobile',
    imageSrc: '/assets/categories/10-shipping.webp',
    title: 'شركات شحن وتوصيل',
    shortTitle: 'موبايلات',
    meta: 'أجهزة وتقنية',
    summary: 'بيان الأجهزة المتاحة وخدمات الصيانة والملحقات المعتمدة.',
  },
  stationery: {
    id: 'stationery',
    imageSrc: '/assets/categories/12-companies.webp',
    title: 'شركات ومشاريع متنوعة',
    shortTitle: 'مكتبات',
    meta: 'مكتبات وقرطاسية',
    summary: 'عرض المستلزمات الدراسية والخدمات المكتبية والطباعة.',
  },
};

const CompactCard: React.FC<{ card: HeroCard; className?: string; tilt: number }> = ({ card, className, tilt }) => (
  <div
    style={{ '--card-tilt': `${tilt}deg` } as React.CSSProperties}
    className={`flex items-center justify-center gap-3 rounded-[20px] border border-black/[0.05] bg-white/95 px-3 py-3 shadow-[0_16px_36px_rgba(150,112,44,0.14)] [transform:rotate(var(--card-tilt))] ${className ?? ''}`}
  >
    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[13px] bg-[#F3EBD9]">
      <Image src={card.imageSrc} alt="" fill sizes="48px" className="object-cover" />
    </span>
    <span className="text-center whitespace-nowrap text-[15px] font-bold leading-tight text-[#2A2421]">{card.title}</span>
  </div>
);

const MiniCard: React.FC<{ card: HeroCard; className?: string; tilt: number }> = ({ card, className, tilt }) => (
  <div
    style={{ '--card-tilt': `${tilt}deg` } as React.CSSProperties}
    className={`flex items-center gap-2 rounded-[14px] border border-black/[0.05] bg-white/95 py-1.5 pe-2.5 ps-1.5 shadow-[0_12px_26px_rgba(150,112,44,0.14)] [transform:rotate(var(--card-tilt))] ${className ?? ''}`}
  >
    <span className="relative h-[26px] w-[26px] shrink-0 overflow-hidden rounded-[8px] bg-[#F3EBD9]">
      <Image src={card.imageSrc} alt="" fill sizes="26px" className="object-cover" />
    </span>
    <span className="whitespace-nowrap text-[10px] font-semibold text-[#2A2421]">{card.shortTitle}</span>
  </div>
);

const WideCard: React.FC<{ card: HeroCard; className?: string; tilt: number }> = ({
  card,
  className,
  tilt,
}) => (
  <div className={className ?? ''}>
    <div
      style={{ '--card-tilt': `${tilt}deg` } as React.CSSProperties}
      className="hero-card group pointer-events-auto relative rounded-[20px] border border-black/[0.05] bg-white/95 p-2.5 shadow-[0_18px_42px_rgba(150,112,44,0.15)] transition-[translate,box-shadow] duration-300 ease-out [transform:rotate(var(--card-tilt))] hover:[translate:0_-6px] hover:shadow-[0_26px_52px_rgba(150,112,44,0.22)] motion-reduce:transition-none motion-reduce:hover:[translate:0_0]"
    >
      <div className="relative h-[116px] w-full overflow-hidden rounded-[14px] bg-[#F3EBD9]">
        <Image src={card.imageSrc} alt="" fill sizes="240px" className="object-cover" />
        <span
          aria-hidden="true"
          className="hero-card-arrow pointer-events-none absolute end-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#8A5A1F] shadow-[0_6px_14px_rgba(120,90,30,0.25)]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5" />
            <path d="M11 18l-6-6 6-6" />
          </svg>
        </span>
      </div>
      <p className="mt-2.5 px-1 text-center text-[17px] font-bold text-[#2A2421]">{card.title}</p>
      <p className="mt-1 px-1 pb-1 text-center text-[13.5px] leading-[1.6] text-[#4A3F2E]">{card.summary}</p>
    </div>
  </div>
);

export const Hero: React.FC = () => {
  const { hero } = homeContentAr;

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-72px)] lg:min-h-0 lg:h-[calc(100svh-92px)] flex items-center justify-center pt-10 pb-24 sm:pt-12 sm:pb-28 md:py-16 lg:py-3 lg:items-start overflow-hidden scroll-mt-24 text-center text-[#1E1B1A] bg-[linear-gradient(180deg,#FBF6EA_0%,#FDFBF5_55%,#FCFBF9_100%)]"
    >
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden">
        {/* faint dotted texture, desktop only, faded out behind the headline */}
        <div className="hero-dots absolute inset-0 max-lg:hidden" />
        {/* soft gold glow */}
        <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] 2xl:w-[1300px] 2xl:h-[1300px] max-w-[140vw] max-h-[140vw] rounded-full bg-[radial-gradient(circle,rgba(231,205,123,0.28)_0%,rgba(231,205,123,0.10)_40%,rgba(252,251,249,0)_70%)]" />
        {/* faint logo */}
        <div className="max-md:hidden absolute bottom-5 sm:bottom-8 lg:bottom-10 end-4 sm:end-10 lg:end-16 w-32 sm:w-40 md:w-48 lg:w-56 aspect-square opacity-[0.07] animate-hero-logo-2">
          <Image src={HERO_WATERMARK_URL} alt="" fill sizes="(max-width: 768px) 160px, 224px" className="object-contain" />
        </div>
      </div>

      {/* floating cards around the hero — decorative only */}
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 z-0">
        {/* small cards: top corners and mid sides */}
        <CompactCard card={HERO_CARDS.mobile} tilt={-3} className="hero-top-card absolute start-[2%] top-3 w-[17rem] max-lg:hidden origin-top-left rtl:origin-top-right" />
        <CompactCard card={HERO_CARDS.stationery} tilt={3} className="hero-top-card absolute end-[2%] top-3 w-[17rem] max-lg:hidden origin-top-right rtl:origin-top-left" />

        {/* large overlapping tilted clusters rising up the sides, bleeding off the edge */}
        <div className="absolute start-0 h-[30rem] w-[28rem] hero-cluster max-lg:hidden bottom-8 origin-bottom-left rtl:origin-bottom-right">
          <WideCard card={HERO_CARDS.bakery} tilt={-6} className="hero-float hero-float-a absolute bottom-[14.5rem] start-[-5rem] w-[23.5rem]" />
          <WideCard card={HERO_CARDS.restaurants} tilt={3} className="hero-float hero-float-b absolute bottom-[0.5rem] start-[2.5rem] w-[22.5rem]" />
        </div>
        <div className="absolute end-0 h-[30rem] w-[28rem] hero-cluster max-lg:hidden bottom-8 origin-bottom-right rtl:origin-bottom-left">
          <WideCard card={HERO_CARDS.apparel} tilt={6} className="hero-float hero-float-c absolute bottom-[14.5rem] end-[-5rem] w-[23.5rem]" />
          <WideCard card={HERO_CARDS.homeware} tilt={-3} className="hero-float hero-float-d absolute bottom-[0.5rem] end-[2.5rem] w-[22.5rem]" />
        </div>
      </div>

      <Reveal variant="fade" trigger="mount" duration={0.45} className="babbadoo-container pointer-events-none relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col items-center justify-center lg:pt-[clamp(5.25rem,14vh,9.5rem)] [@media(min-width:1024px)_and_(max-height:649px)]:pt-[4.6rem]">
          <h1 className="text-3xl sm:text-4xl lg:text-[clamp(1.75rem,min(3.4vw,5.6vh),4.25rem)] font-bold text-[#1E1B1A] leading-[1.48] tracking-tight">
            <span className="lg:whitespace-nowrap">{hero.headlineLine1.text}</span>
            <br />
            <span className="lg:whitespace-nowrap bg-gradient-to-l from-[#8A5A1F] to-[#B57A34] bg-clip-text text-transparent">
              {hero.headlineLine2.text}
            </span>
          </h1>

          <p className="mt-5 sm:mt-6 lg:mt-[clamp(0.6rem,2.4vh,1.75rem)] text-base lg:text-[clamp(14px,2.1vh,21px)] text-[#5A514D] max-w-3xl lg:max-w-[34rem] mx-auto leading-relaxed">
            {hero.description.text}
          </p>

          {/* Trust strip: real partner logos, no invented figures */}
          <div
            className="mt-7 sm:mt-8 lg:mt-[clamp(0.8rem,2.8vh,2.25rem)] flex items-center justify-center"
            aria-label="شركاء بابادو"
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="whitespace-nowrap text-[12.5px] font-semibold text-[#5A514D] sm:text-[13.5px]">
                أكثر من 15 نشاط معانا
              </span>
              <div className="flex items-center" dir="ltr" aria-hidden="true">
                {STACK_LOGOS.map((logo, i) => (
                  <span
                    key={logo}
                    className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[#EBDCB8] bg-white shadow-[0_2px_6px_rgba(150,112,44,0.16)] sm:h-9 sm:w-9"
                    style={{ marginLeft: i === 0 ? 0 : -10, zIndex: STACK_LOGOS.length - i }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={logo}
                      alt=""
                      className="h-full w-full object-contain p-[3px]"
                      draggable={false}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pointer-events-auto mt-6 sm:mt-7 lg:mt-[clamp(0.8rem,2.8vh,2rem)] w-full md:w-auto flex flex-col md:flex-row items-stretch md:items-center justify-center gap-4 md:gap-5">
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-b from-[#F0D98A] to-[#D9B35A] px-6 md:px-12 py-3.5 [@media(min-width:1024px)_and_(max-height:649px)]:py-2.5 text-lg font-bold text-[#1E1B1A] shadow-[0_10px_28px_rgba(201,154,63,0.40)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2 md:min-w-[230px]"
            >
              {hero.primaryCta.text}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl border border-[#E0CFA2] bg-white px-6 md:px-12 py-3.5 [@media(min-width:1024px)_and_(max-height:649px)]:py-2.5 text-lg font-bold text-[#3A3330] shadow-sm transition-colors duration-200 hover:border-[#B57A34] hover:bg-[#FBF3DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2 md:min-w-[230px]"
            >
              تواصل معنا
            </a>
          </div>

          <ul
            dir="ltr"
            aria-label="حسابات بابادو على منصات التواصل"
            className="pointer-events-auto mt-12 sm:mt-14 lg:mt-[clamp(2.5rem,10vh,7rem)] [@media(min-width:1024px)_and_(max-height:649px)]:mt-[3.25rem] flex items-start justify-center gap-5 sm:gap-7 lg:gap-8"
          >
            {SOCIAL_TILES.map(({ id, label, Icon, tilt, offset, iconClassName, href }, index) => {
              const tileClassName =
                'flex h-12 w-12 sm:h-14 sm:w-14 2xl:h-16 2xl:w-16 [@media(min-width:1024px)_and_(max-height:649px)]:h-12 [@media(min-width:1024px)_and_(max-height:649px)]:w-12 items-center justify-center rounded-[16px] sm:rounded-[20px] border border-black/[0.04] bg-white shadow-[0_10px_22px_rgba(120,90,30,0.16)] transition-[transform,box-shadow] duration-300 [transform:rotate(var(--tile-tilt))] hover:[transform:rotate(0deg)_translateY(-3px)] hover:shadow-[0_14px_28px_rgba(120,90,30,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2';
              const tileStyle = { '--tile-tilt': `${tilt}deg` } as React.CSSProperties;

              return (
                <li key={id} style={{ transform: `translateY(${offset}px)` }}>
                  <div className="hero-social-float" style={{ animationDelay: `${index * 0.32}s` }}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`بابادو على ${label}`}
                        title={label}
                        style={tileStyle}
                        className={tileClassName}
                      >
                        <Icon className={iconClassName} />
                      </a>
                    ) : (
                      <span
                        role="img"
                        aria-label={`بابادو على ${label} (الحساب قريبًا)`}
                        title={label}
                        style={tileStyle}
                        className={tileClassName}
                      >
                        <Icon className={iconClassName} />
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </section>
  );
};
