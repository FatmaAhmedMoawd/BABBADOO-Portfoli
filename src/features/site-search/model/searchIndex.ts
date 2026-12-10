import { BUSINESS_CATEGORIES } from '@/widgets/businesses-section/model/activitiesData';
import { ALL_WORKS } from '@/widgets/works-gallery/model/worksData';
import { PARTNER_SERVICES } from '@/widgets/partner-services-section/model/partnerServicesData';
import { matchesTokens, normalizeAr, queryTokens } from './normalize';

/**
 * One index over everything the site can take you to: the activities, the works
 * and the partners. Order inside the index is the order the items already have
 * on their own sections, so results come back in the same order every time.
 */

export type SearchSection = 'activity' | 'work' | 'partner';

export const SECTION_LABELS: Readonly<Record<SearchSection, string>> = {
  activity: 'الأنشطة',
  work: 'أعمالنا',
  partner: 'شركاؤنا',
};

export interface SearchEntry {
  readonly id: string;
  readonly section: SearchSection;
  readonly sectionLabel: string;
  readonly title: string;
  /** Short line under the title: the activity's sector, the work's place, the partner's label. */
  readonly meta: string;
  /** Normalised text the query is matched against. */
  readonly haystack: string;
}

const buildEntry = (
  section: SearchSection,
  id: string,
  title: string,
  meta: string,
  extra: readonly (string | undefined)[],
): SearchEntry => ({
  id,
  section,
  sectionLabel: SECTION_LABELS[section],
  title,
  meta,
  haystack: normalizeAr([title, meta, ...extra].filter(Boolean).join(' ')),
});

export const SEARCH_INDEX: readonly SearchEntry[] = [
  ...BUSINESS_CATEGORIES.map((item) =>
    buildEntry('activity', item.id, item.title, item.sectorLabel, [item.summary, item.imageAlt]),
  ),
  ...ALL_WORKS.map((item) => buildEntry('work', item.id, item.name, item.place, [item.summary])),
  ...PARTNER_SERVICES.map((item) =>
    buildEntry('partner', item.id, item.title, item.partnerLabel, [item.summary, item.secondaryName, item.imageAlt]),
  ),
];

export interface SearchGroup {
  readonly section: SearchSection;
  readonly label: string;
  readonly results: readonly SearchEntry[];
}

/** Matches grouped by section, sections always in the same order. */
export const searchSite = (query: string, perSection = 6): readonly SearchGroup[] => {
  const tokens = queryTokens(query);
  if (tokens.length === 0) return [];

  const matched = SEARCH_INDEX.filter((entry) => matchesTokens(entry.haystack, tokens));
  if (matched.length === 0) return [];

  const groups: SearchGroup[] = [];
  for (const section of ['activity', 'work', 'partner'] as const) {
    const results = matched.filter((entry) => entry.section === section).slice(0, perSection);
    if (results.length > 0) groups.push({ section, label: SECTION_LABELS[section], results });
  }
  return groups;
};
