import React from 'react';
import { siteContentAr } from '@/shared/content/ar/site';

export const SkipLink: React.FC = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:px-5 focus:py-3 focus:bg-[#E7CD7B] focus:text-[#030404] focus:font-semibold focus:rounded-[var(--radius-s)] focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]"
    >
      {siteContentAr.skipLink.text}
    </a>
  );
};
