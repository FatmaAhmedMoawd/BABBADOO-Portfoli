import type { MetadataRoute } from 'next';
import { siteConfig } from '@/shared/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.nameAr} | ${siteConfig.taglineAr}`,
    short_name: siteConfig.nameAr,
    description: siteConfig.taglineAr,
    start_url: '/',
    display: 'standalone',
    background_color: '#030404',
    theme_color: '#030404',
    lang: 'ar',
    dir: 'rtl',
    icons: [
      {
        src: '/brand/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/brand/apple-icon-180.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
