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
    alternates: {
      canonical: url,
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
          url: `${siteConfig.url}/brand/logo.svg`,
          width: 320,
          height: 80,
          alt: `${siteConfig.nameAr} - ${siteConfig.nameEn}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteConfig.url}/brand/logo.svg`],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: facts.brandNameAr.value,
    alternateName: facts.brandNameLatin.value,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/logo.svg`,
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

export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: facts.brandNameAr.value,
    alternateName: facts.brandNameLatin.value,
    url: siteConfig.url,
    description: siteConfig.taglineAr,
    inLanguage: 'ar',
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
