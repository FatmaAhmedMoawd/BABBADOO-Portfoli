/**
 * Mock data for the /admin design preview.
 *
 * Everything here is read from the site's own content modules, so the preview
 * shows her real activity names, work names and partner names instead of
 * invented ones. Nothing is written anywhere: this file is read-only data.
 */
import type { StaticImageData } from 'next/image';
import { BUSINESS_CATEGORIES } from '@/widgets/businesses-section/model/activitiesData';
import { EXAMPLE_WORKS } from '@/widgets/works-gallery/model/worksData';
import { PARTNER_SERVICES } from '@/widgets/partner-services-section/model/partnerServicesData';

export interface AdminActivity {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly imageSrc: string;
  readonly details: string;
}

export interface AdminWork {
  readonly id: string;
  readonly name: string;
  readonly logo: string;
  readonly photos: readonly string[];
  readonly summary: string;
}

export interface AdminPartner {
  readonly id: string;
  readonly name: string;
  readonly logo: StaticImageData | string;
  readonly link: string;
  readonly summary: string;
}

export const adminActivities: readonly AdminActivity[] = BUSINESS_CATEGORIES.map((item) => ({
  id: item.id,
  title: item.title,
  category: item.sectorLabel,
  imageSrc: item.imageSrc,
  details: item.summary,
}));

export const adminActivityCategories: readonly string[] = BUSINESS_CATEGORIES.map(
  (item) => item.title
);

export const adminWorks: readonly AdminWork[] = EXAMPLE_WORKS.map((item) => ({
  id: item.id,
  name: item.name,
  logo: item.logo.src,
  photos: item.photos.map((photo) => photo.src),
  summary: item.summary,
}));

export const adminPartners: readonly AdminPartner[] = PARTNER_SERVICES.map((item) => ({
  id: item.id,
  name: item.title,
  logo: item.imageSrc,
  link: `babbadoo.app/partners/${item.id}`,
  summary: item.summary,
}));

export const adminAccount = {
  name: 'فاطمة أحمد',
  initial: 'ف',
  email: 'info@babbadoo.app',
} as const;
