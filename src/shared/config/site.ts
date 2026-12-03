import { flags } from './flags';
import { facts } from '../content/facts';

export const siteConfig = {
  nameAr: facts.brandNameAr.value,
  nameEn: facts.brandNameLatin.value,
  taglineAr: facts.taglineAr.value,
  taglineEn: facts.taglineEn.value,
  city: facts.city.value,
  governorate: facts.governorate.value,
  country: facts.country.value,
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://babbadoo.net',
  locale: 'ar_EG',
  lang: 'ar',
  dir: 'rtl' as const,
  navLinks: [
    { href: '#home', label: 'الرئيسية' },
    { href: '#about', label: 'عن بابادو' },
    { href: '#individuals', label: 'بابادو للأفراد' },
    { href: '#businesses', label: 'بابادو للأنشطة' },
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
