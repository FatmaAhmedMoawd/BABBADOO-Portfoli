import { MetadataRoute } from 'next';
import { siteConfig } from '@/shared/config/site';

/**
 * The homepage plus /work, which is the only other public page with its own
 * content. /about, /individuals, /businesses and /contact are permanent
 * redirects to a section of the homepage, so listing them would submit
 * redirects instead of pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteConfig.url}/work`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}
