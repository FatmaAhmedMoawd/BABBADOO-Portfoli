import { flags } from './flags';
import { facts } from '../content/facts';

/**
 * Canonical public URL of the site.
 * Set NEXT_PUBLIC_SITE_URL to the final domain (no trailing slash).
 * When it is not set, Vercel's own production/preview URL is used so the
 * canonical, sitemap, robots and share tags always match the deployed host.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');

  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercelHost) return `https://${vercelHost.replace(/\/+$/, '')}`;

  return 'http://localhost:3000';
}

export const siteUrl = resolveSiteUrl();

export const siteConfig = {
  nameAr: facts.brandNameAr.value,
  nameEn: facts.brandNameLatin.value,
  taglineAr: facts.taglineAr.value,
  taglineEn: facts.taglineEn.value,
  city: facts.city.value,
  governorate: facts.governorate.value,
  country: facts.country.value,
  url: siteUrl,
  locale: 'ar_EG',
  lang: 'ar',
  dir: 'rtl' as const,
  navLinks: [
    { href: '#home', label: 'الرئيسية' },
    { href: '#about', label: 'عن بابادو' },
    { href: '#individuals', label: 'بابادو للأفراد' },
    { href: '#businesses', label: 'بابادو للأنشطة' },
    { href: '#works', label: 'أعمالنا' },
    { href: '#contact', label: 'تواصل معنا' },
  ],
  headerCtas: [
    { label: 'اعرف بابادو', href: '#about', variant: 'primary' as const },
    { label: 'عندك نشاط؟', href: '#businesses', variant: 'secondary' as const },
  ],
  headerCta: {
    label: 'اعرف بابادو',
    href: '#about',
  },
} as const;
