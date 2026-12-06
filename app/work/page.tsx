import type { Metadata } from 'next';
import { WorkPage } from '@/views/work';
import { constructMetadata } from '@/shared/lib/seo';
import { workContentAr } from '@/shared/content/ar/work';

export const metadata: Metadata = constructMetadata({
  title: workContentAr.meta.title.text,
  description: workContentAr.meta.description.text,
  path: '/work',
});

export default function Page() {
  return <WorkPage />;
}
