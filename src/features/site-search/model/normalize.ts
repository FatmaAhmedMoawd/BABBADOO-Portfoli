/**
 * Arabic-aware normalisation for the site search (round 85).
 *
 * Her rule: search any word that exists anywhere on the site and it brings her
 * to it. People type أ or ا, ة or ه, ي or ى, and they add or drop the ال prefix,
 * so every spelling has to land on the same result. Matching is by substring, so
 * a part of a word finds the word.
 */

const TASHKEEL = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

const LETTER_MAP: ReadonlyArray<readonly [RegExp, string]> = [
  [/[أإآٱ]/g, 'ا'],
  [/ى/g, 'ي'],
  [/ئ/g, 'ي'],
  [/ؤ/g, 'و'],
  [/ة/g, 'ه'],
];

export const normalizeAr = (value: string): string => {
  let out = value.toLowerCase().replace(TASHKEEL, '');
  for (const [pattern, replacement] of LETTER_MAP) out = out.replace(pattern, replacement);
  return out.replace(/\s+/g, ' ').trim();
};

/** The typed word, plus the same word with the ال prefix dropped. */
export const tokenVariants = (token: string): readonly string[] => {
  if (token.length > 3 && token.startsWith('ال')) return [token, token.slice(2)];
  return [token];
};

export const queryTokens = (query: string): readonly string[] =>
  normalizeAr(query).split(' ').filter(Boolean);

/** Every typed word has to appear somewhere in the haystack (already normalised). */
export const matchesTokens = (haystack: string, tokens: readonly string[]): boolean =>
  tokens.every((token) => tokenVariants(token).some((variant) => haystack.includes(variant)));
