import type { SearchEntry } from './searchIndex';

/**
 * Where a result opens. Each target section already knows how to show one item:
 * the activities listen for babbadoo:goto-activity, the works for
 * babbadoo:goto-work, and the partner cards carry their own ids. When the
 * target is not on the current page we go to the page that owns it, at its hash,
 * and SiteSearchHash finishes the jump on arrival.
 */

export const hashForEntry = (entry: SearchEntry): string => `${entry.section}-${entry.id}`;

export const openSearchEntry = (entry: SearchEntry): void => {
  const hash = hashForEntry(entry);

  if (entry.section === 'activity') {
    if (document.getElementById('businesses')) {
      window.dispatchEvent(new CustomEvent('babbadoo:goto-activity', { detail: entry.id }));
      return;
    }
    window.location.assign(`/#${hash}`);
    return;
  }

  if (entry.section === 'work') {
    if (document.getElementById('works')) {
      window.dispatchEvent(new CustomEvent('babbadoo:goto-work', { detail: entry.id }));
      return;
    }
    window.location.assign(`/#${hash}`);
    return;
  }

  const target = document.getElementById(hash);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.history.replaceState(null, '', `#${hash}`);
    return;
  }
  window.location.assign(`/work#${hash}`);
};
