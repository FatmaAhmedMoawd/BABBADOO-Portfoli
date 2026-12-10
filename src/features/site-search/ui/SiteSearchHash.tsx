'use client';

import { useEffect } from 'react';

/**
 * Arriving from another page with #work-<id> or #partner-<id>: the sections need
 * a moment to mount, then we hand the id to the gallery or scroll to the card.
 * #activity-<id> is already handled by the activities section itself.
 */
export const SiteSearchHash: React.FC = () => {
  useEffect(() => {
    const raw = window.location.hash;
    if (!raw) return;
    const id = decodeURIComponent(raw.slice(1));

    if (id.startsWith('work-')) {
      const timer = window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('babbadoo:goto-work', { detail: id.slice('work-'.length) }));
      }, 400);
      return () => window.clearTimeout(timer);
    }

    if (id.startsWith('partner-')) {
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 400);
      return () => window.clearTimeout(timer);
    }
  }, []);

  return null;
};
