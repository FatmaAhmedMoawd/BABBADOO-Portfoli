# BABBADOO (بابادو) — Corporate Portfolio Website

> **كل حاجة… ببساطة** — *Everything. Simply.*

A premium, fast, accessible, Arabic-first (RTL) corporate portfolio website for **BABBADOO** — a local-market ecosystem originating in Zagazig, Sharqia, Egypt.

---

## 1. Key Technologies

- **Framework**: Next.js 15+ (App Router) with React 19 and TypeScript.
- **Architecture**: Feature-Sliced Design (FSD).
- **Styling**: Tailwind CSS v4 with CSS design tokens (`tokens.css`).
- **Typography**: IBM Plex Sans Arabic (Body & Headings) + Plus Jakarta Sans (Latin Brand Wordmark).
- **Carousel**: Embla Carousel (`embla-carousel-react` + autoplay plugin) configured for RTL with WCAG pause/play controls.
- **Form & Validation**: Zod schema validation (Client & Server Route Handler).

---

## 2. Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Quality & Content Verification

```bash
# Run ESLint
npm run lint

# Verify content against forbidden claim rules and check brand logos
npm run check:content

# Verify official brand assets exist
npm run check:assets

# Production build
npm run build
```

---

## 3. Architecture & Code Organization

The application is structured according to Feature-Sliced Design (FSD):

- **`/app`**: Next.js App Router shell (layouts, pages, API route handlers, sitemap, robots, OG image).
- **`src/app`**: Global tokens, fonts, and base configurations.
- **`src/pages`**: Composite page views (`HomePage`, `AboutPage`, `IndividualsPage`, `BusinessesPage`, `WorkPage`, `ContactPage`).
- **`src/widgets`**: Distinct UI blocks (`SiteHeader`, `SiteFooter`, `Hero`, `BrandPromiseSlider`, `AudienceSlider`, `ValuesSlider`, `RoadmapSlider`, `AboutSnapshot`, `WorksShowcase`, `ContactCta`).
- **`src/features`**: User capabilities (`carousel`, `contact-form`, `mobile-nav`, `reveal-on-scroll`, `skip-link`).
- **`src/entities`**: Data models (`audience`, `value`, `roadmap-item`, `project`, `fact`).
- **`src/shared`**: Reusable UI kit (`Button`, `Card`, `Heading`, `Chip`, `Icon`, `Logo`), configuration (`site.ts`, `flags.ts`), facts registry (`facts.ts`), and typed Arabic copy (`src/shared/content/ar/`).

For more details, see [`ARCHITECTURE.md`](./ARCHITECTURE.md).

---

## 4. Feature Flags (`src/shared/config/flags.ts`)

Control the visibility of internal draft programs and unconfirmed modules:

```ts
export const flags = {
  showWorks: false,          // Displays portfolio case studies once >=1 approved work exists
  showEmergingBrands: false, // Internal initiative draft (default OFF)
  showPricing: false,        // Internal pricing draft (default OFF)
  showAppDownloads: false,   // App download CTA (default OFF until real app URLs exist)
  showEnglish: false,        // Latin translation toggle (default OFF; Arabic-first)
  showLegalPages: false,     // Legal privacy/terms (default OFF until finalized)
  contactFormEnabled: true,  // Contact inquiry form
};
```

---

## 5. Deployment Guide

### Vercel
1. Push this repository to GitHub/GitLab.
2. Import project into Vercel.
3. Configure environment variables (`NEXT_PUBLIC_SITE_URL`, `CONTACT_DESTINATION`).
4. Build command: `npm run build`.

### Firebase App Hosting / Cloud Run
1. Ensure `output: 'standalone'` is enabled in `next.config.ts` (configured by default).
2. Deploy via Firebase CLI:
   ```bash
   firebase apphosting:backends:create
   ```

---

## 6. Technical SEO & Human Checklist

- [x] Structured Data (JSON-LD): Organization, WebSite, and BreadcrumbList.
- [x] Dynamic `sitemap.xml` and `robots.txt`.
- [x] Canonical URL handling and strict title/meta descriptions per page.
- [ ] Connect Google Search Console and verify DNS records.
- [ ] Connect Bing Webmaster Tools.
- [ ] Create Google Business Profile for Zagazig office once street address is confirmed.

---

## 7. Documentation Index

- [`CONTENT_GUIDE.md`](./CONTENT_GUIDE.md): Arabic copywriting guide, forbidden claim checks, and voice guidelines.
- [`ASSETS_NEEDED.md`](./ASSETS_NEEDED.md): Official assets, phone numbers, and legal registrations checklist.
- [`QA_REPORT.md`](./QA_REPORT.md): Comprehensive quality assurance, viewport matrix, and compliance report.
