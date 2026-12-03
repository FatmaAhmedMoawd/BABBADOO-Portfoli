/**
 * Typography configuration for Babbadoo.
 *
 * Using preconnected Google Fonts stylesheets in RootLayout head
 * prevents the intermittent Next.js build failure on Vercel / CI:
 * `TypeError: Cannot read properties of null (reading '1') at loader.js:122`
 * caused when Google Fonts CDN serves dynamic /l/font?kit= URLs
 * that Next.js's internal regex fails to parse during build time.
 */

export const ibmPlexArabic = {
  variable: 'font-ibm-plex-arabic',
  className: 'font-ibm-plex-arabic',
};

export const plusJakartaSans = {
  variable: 'font-plus-jakarta',
  className: 'font-plus-jakarta',
};

export const cairo = {
  variable: 'font-cairo',
  className: 'font-cairo',
};

