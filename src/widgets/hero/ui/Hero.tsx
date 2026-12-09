import React from 'react';
import Image from 'next/image';
import { homeContentAr } from '@/shared/content/ar/home';
import { ALL_WORKS } from '@/widgets/works-gallery/model/worksData';
import { FACEBOOK_PROFILE_URL } from '@/shared/config/socials';
import {
  FacebookGlyph,
  TikTokGlyph,
  InstagramGlyph,
  LinkedInGlyph,
  XGlyph,
  type BrandGlyphProps,
} from '@/shared/ui/social-brand-icons';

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
  { src: '/assets/clients/abdullah-omar-logo.webp', name: 'عبدالله وعمر سوبر ماركت' },
  { src: '/assets/clients/islam-cash-logo.webp', name: 'إسلام كاش' },
  { src: '/assets/clients/sakr-logo.webp', name: 'صيدلية صقر' },
  { src: '/assets/clients/sorour-logo.webp', name: 'مكتبة سرور' },
  { src: '/assets/clients/helmy-logo.webp', name: 'مشغل حلمي' },
  { src: '/assets/clients/elbob-logo.webp', name: 'البوب ELBOB' },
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

type SocialTile = {
  id: string;
  label: string;
  Icon: React.FC<BrandGlyphProps>;
  /** The platform's own colour: tints the tile border and shadow. */
  accent: string;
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
  { id: 'facebook', label: 'فيسبوك', Icon: FacebookGlyph, accent: '#1877F2', tilt: 0, offset: 0, iconClassName: 'h-6 w-6 sm:h-6 sm:w-6', href: FACEBOOK_PROFILE_URL },
  { id: 'tiktok', label: 'تيك توك', Icon: TikTokGlyph, accent: '#010101', tilt: 0, offset: 0, iconClassName: 'h-6 w-6 sm:h-6 sm:w-6' },
  { id: 'instagram', label: 'إنستجرام', Icon: InstagramGlyph, accent: '#E1306C', tilt: 0, offset: 0, iconClassName: 'h-7 w-7 sm:h-7 sm:w-7' },
  { id: 'linkedin', label: 'لينكدإن', Icon: LinkedInGlyph, accent: '#0A66C2', tilt: 0, offset: 0, iconClassName: 'h-6 w-6 sm:h-6 sm:w-6' },
  { id: 'x', label: 'إكس (تويتر)', Icon: XGlyph, accent: '#000000', tilt: 0, offset: 0, iconClassName: 'h-6 w-6 sm:h-6 sm:w-6' },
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
  /** What the photo itself shows, for the image's alt text. */
  alt: string;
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
    alt: 'سيدة تتسوق في ممر سوبر ماركت برفوف خضار وفاكهة طازجة',
    title: 'سوبر ماركت وبقالة',
    shortTitle: 'سوبر ماركت',
    meta: 'تجزئة يومية',
    summary: 'عرض الأقسام الأساسية ومواعيد العمل وتفاصيل التوصيل القريب.',
  },
  pharmacy: {
    id: 'pharmacy',
    imageSrc: '/assets/categories/02-pharmacy.webp',
    alt: 'صيدلية من الداخل برفوف منتجات وموظفة خلف الكاونتر',
    title: 'صيدليات ورعاية طبية',
    shortTitle: 'صيدلية',
    meta: 'رعاية صحية',
    summary: 'توضيح خدمات الصيدلية وساعات التواجد وأرقام التواصل المباشر.',
  },
  restaurants: {
    id: 'restaurants',
    imageSrc: '/assets/categories/04-restaurants.webp',
    alt: 'مقهى من الداخل بطاولات خشبية وفنجان قهوة وزبائن جالسين',
    title: 'مطاعم وكافيهات',
    shortTitle: 'مطاعم',
    meta: 'مطاعم وضيافة',
    summary: 'تقديم قائمة الأصناف وأجواء المكان ووسائل الحجز والطلب.',
  },
  bakery: {
    id: 'bakery',
    imageSrc: '/assets/categories/03-bakery.webp',
    alt: 'مخبز بعرض خبز وكرواسون وحلويات وخباز خلف الكاونتر',
    title: 'مخابز وحلويات',
    shortTitle: 'مخابز',
    meta: 'مخبوزات طازجة',
    summary: 'إبراز الأصناف اليومية وطلبات المناسبات ومواعيد التجهيز.',
  },
  apparel: {
    id: 'apparel',
    imageSrc: '/assets/categories/07-apparel.webp',
    alt: 'متجر ملابس بستاندات قمصان وجاكيتات وأحذية معروضة',
    title: 'ملابس وأحذية',
    shortTitle: 'ملابس',
    meta: 'أزياء وموضة',
    summary: 'إظهار التخصصات والمقاسات والمواسم المتوفرة للعملاء بوضوح.',
  },
  homeware: {
    id: 'homeware',
    imageSrc: '/assets/categories/08-homeware.webp',
    alt: 'متجر أدوات منزلية برفوف أطباق وأكواب وأدوات خشبية',
    title: 'أدوات منزلية',
    shortTitle: 'أدوات منزلية',
    meta: 'تجهيزات منزلية',
    summary: 'تنظيم عرض التشكيلات المنزلية وتفاصيل الفروع والضمان المتاح.',
  },
  mobile: {
    id: 'mobile',
    imageSrc: '/assets/categories/photos/10-shipping.jpg',
    alt: 'مندوب توصيل على سكوتر بحقيبة توصيل كبيرة تحمل شعار بابادو',
    title: 'شركات شحن وتوصيل',
    shortTitle: 'موبايلات',
    meta: 'أجهزة وتقنية',
    summary: 'بيان الأجهزة المتاحة وخدمات الصيانة والملحقات المعتمدة.',
  },
  stationery: {
    id: 'stationery',
    imageSrc: '/assets/categories/photos/12-companies-branded.jpg',
    alt: 'استقبال مكتبي حديث بجدار عليه شعار بابادو ونباتات وإضاءة دافئة',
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
      <Image src={card.imageSrc} alt={card.alt} fill sizes="48px" className="object-cover" />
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
      <Image src={card.imageSrc} alt={card.alt} fill sizes="26px" className="object-cover" />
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
        <Image src={card.imageSrc} alt={card.alt} fill sizes="240px" className="object-cover" />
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
      <p className="mt-1 px-1 pb-1 text-center text-[13.5px] leading-[1.6] text-[#4A3F2E] font-medium">{card.summary}</p>
    </div>
  </div>
);

export const Hero: React.FC = () => {
  const { hero } = homeContentAr;

  return (
    <section
      id="home"
      data-hc-tint="hero"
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

      {/*
        Server-rendered and visible without JS: the entrance is a CSS animation
        that starts on parse (see .hero-enter in tokens.css). It must never start
        from opacity 0 or wait on React state, or the hero paints blank until hydration.
      */}
      <div className="babbadoo-container hero-enter pointer-events-none relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col items-center justify-center lg:pt-[clamp(5.25rem,14vh,9.5rem)] [@media(min-width:1024px)_and_(max-height:649px)]:pt-[4.6rem]">
          <h1 className="text-3xl sm:text-4xl lg:text-[clamp(1.75rem,min(3.4vw,5.6vh),4.25rem)] font-bold text-[#1E1B1A] leading-[1.48] tracking-tight">
            <span data-hc-hero="ink" className="lg:whitespace-nowrap">{hero.headlineLine1.text}</span>{' '}
            <br />
            <span data-hc-hero="accent" className="lg:whitespace-nowrap bg-gradient-to-l from-[#8A5A1F] to-[#B57A34] bg-clip-text text-transparent">
              {hero.headlineLine2.text}
            </span>
          </h1>

          <p className="mt-5 sm:mt-6 lg:mt-[clamp(0.6rem,2.4vh,1.75rem)] text-base lg:text-[clamp(14px,2.1vh,21px)] text-[#5A514D] font-medium max-w-3xl lg:max-w-[34rem] mx-auto leading-relaxed">
            {hero.description.text}
          </p>

          {/*
            Trust strip: real partner logos, and the count is read from the gallery
            data itself so it stays true when a brand is added or removed.
          */}
          <div
            className="mt-7 sm:mt-8 lg:mt-[clamp(0.8rem,2.8vh,2.25rem)] flex items-center justify-center"
            aria-label="شركاء بابادو"
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="whitespace-nowrap text-[12.5px] font-semibold text-[#5A514D] sm:text-[13.5px]">
                {`${ALL_WORKS.length} نشاط معانا`}
              </span>
              <div className="flex items-center" dir="ltr" aria-hidden="true">
                {STACK_LOGOS.map((logo, i) => (
                  <span
                    key={logo.src}
                    className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[#EBDCB8] bg-white shadow-[0_2px_6px_rgba(150,112,44,0.16)] sm:h-9 sm:w-9"
                    style={{ marginLeft: i === 0 ? 0 : -10, zIndex: STACK_LOGOS.length - i }}
                  >
                    {/* Small round logo: the optimizer serves a 32/36px-sized file per DPR
                        instead of the 360px original. */}
                    <Image
                      src={logo.src}
                      alt={`شعار ${logo.name}`}
                      fill
                      sizes="(min-width: 640px) 36px, 32px"
                      className="object-contain p-[3px]"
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
            {SOCIAL_TILES.map(({ id, label, Icon, accent, tilt, offset, iconClassName, href }, index) => {
              const tileClassName =
                'flex h-12 w-12 sm:h-14 sm:w-14 2xl:h-16 2xl:w-16 [@media(min-width:1024px)_and_(max-height:649px)]:h-12 [@media(min-width:1024px)_and_(max-height:649px)]:w-12 items-center justify-center rounded-[16px] sm:rounded-[20px] border bg-white transition-[transform,box-shadow] duration-300 [transform:rotate(var(--tile-tilt))] hover:[transform:rotate(0deg)_translateY(-3px)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2';
              // The square takes a light border and shadow in the icon's own colour.
              const tileStyle = {
                '--tile-tilt': `${tilt}deg`,
                color: accent,
                borderColor: `color-mix(in srgb, ${accent} 22%, transparent)`,
                boxShadow: `0 10px 22px -8px color-mix(in srgb, ${accent} 45%, transparent), inset 0 0 0 1px color-mix(in srgb, ${accent} 10%, transparent)`,
              } as React.CSSProperties;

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
      </div>
    </section>
  );
};
