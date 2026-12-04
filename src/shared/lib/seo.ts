import type { Metadata } from 'next';
import { siteConfig } from '../config/site';
import { facts } from '../content/facts';

export interface PageSeoProps {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}

export function constructMetadata({
  title,
  description,
  path = '',
  noIndex = false,
}: PageSeoProps): Metadata {
  const url = `${siteConfig.url}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(siteConfig.url),
    applicationName: siteConfig.nameAr,
    keywords: [
      'بابادو',
      'BABBADOO',
      'الزقازيق',
      'الشرقية',
      'السوق المحلي',
      'أنشطة وخدمات قريبة',
      'حضور رقمي للأنشطة',
      'منظومة محلية',
    ],
    authors: [{ name: siteConfig.nameAr }],
    creator: siteConfig.nameAr,
    publisher: siteConfig.nameAr,
    category: 'business',
    formatDetection: { telephone: true, email: true, address: false },
    alternates: {
      canonical: url,
      languages: {
        'ar-EG': url,
        ar: url,
        'x-default': url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.nameAr,
      locale: siteConfig.locale,
      type: 'website',
      images: [
        {
          url: '/opengraph-image.png',
          width: 1200,
          height: 630,
          alt: `${siteConfig.nameAr} - ${siteConfig.nameEn}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: '/opengraph-image.png',
          width: 1200,
          height: 630,
          alt: `${siteConfig.nameAr} - ${siteConfig.nameEn}`,
        },
      ],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: facts.brandNameAr.value,
    alternateName: facts.brandNameLatin.value,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/babbadoo-logo.png`,
    slogan: facts.taglineAr.value,
    address: {
      '@type': 'PostalAddress',
      addressLocality: facts.city.value,
      addressRegion: facts.governorate.value,
      addressCountry: 'EG',
    },
    sameAs: facts.socials.value.length > 0 ? facts.socials.value : undefined,
  };
}

export function getLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteConfig.url}/#localbusiness`,
    name: facts.brandNameAr.value,
    alternateName: facts.brandNameLatin.value,
    url: siteConfig.url,
    image: `${siteConfig.url}/opengraph-image.png`,
    logo: `${siteConfig.url}/brand/babbadoo-logo.png`,
    description:
      'منظومة للسوق المحلي تربط الناس بالأنشطة والخدمات القريبة، وتساعد أصحاب الأعمال على تطوير حضورهم الرقمي في الزقازيق ومحافظة الشرقية.',
    slogan: facts.taglineAr.value,
    email: 'info@babbadoo.app',
    telephone: '+201036366655',
    address: {
      '@type': 'PostalAddress',
      addressLocality: facts.city.value,
      addressRegion: facts.governorate.value,
      addressCountry: 'EG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 30.5877,
      longitude: 31.502,
    },
    areaServed: [
      { '@type': 'City', name: facts.city.value },
      { '@type': 'AdministrativeArea', name: facts.governorate.value },
    ],
    inLanguage: 'ar-EG',
    sameAs: facts.socials.value.length > 0 ? facts.socials.value : undefined,
  };
}

export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: facts.brandNameAr.value,
    alternateName: facts.brandNameLatin.value,
    url: siteConfig.url,
    description: siteConfig.taglineAr,
    inLanguage: 'ar-EG',
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}
