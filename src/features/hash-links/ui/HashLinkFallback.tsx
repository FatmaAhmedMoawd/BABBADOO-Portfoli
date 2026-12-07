'use client';

import { useEffect } from 'react';

/**
 * Same-page hash links only work where the section exists. On the other pages
 * (about, individuals, businesses, work, contact) they would do nothing, so
 * this sends the click to the home page at that section instead.
 *
 * Runs in the capture phase so it decides before the component's own handler.
 * When the target section is on the current page it does nothing at all and
 * the normal smooth scroll takes over.
 */
export const HashLinkFallback: React.FC = () => {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement | null)?.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#' || !href.startsWith('#')) return;

      if (document.getElementById(href.slice(1))) return;

      event.preventDefault();
      window.location.assign(`/${href}`);
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
};
