export const flags = {
  showWorks: false, // true only when ≥1 approved, documented work exists
  showEmergingBrands: false, // initiative is internal draft
  showPricing: false,
  showAppDownloads: false,
  showEnglish: false, // i18n-ready, Arabic only now
  showLegalPages: false, // privacy/terms drafts hidden until finalized
  contactFormEnabled: true, // enables contact form with real API submission & graceful fallback
} as const;
