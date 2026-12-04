import { MetadataRoute } from 'next';
import { siteConfig } from '@/shared/config/site';

/**
 * Only the homepage is listed: every other public URL (/about, /individuals,
 * /businesses, /work, /contact) is a permanent redirect to a section of the
 * homepage, so listing them here would submit redirects instead of pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
