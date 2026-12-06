import React from 'react';
import { Hero } from '@/widgets/hero';
import { ApproachSection } from '@/widgets/approach-section';
import { AboutSection } from '@/widgets/about-section';
import { AudienceSectionB } from '@/widgets/audience-section';
import { WhyChooseUs } from '@/widgets/why-choose-us';
import { IndividualsSection } from '@/widgets/individuals-section';
import { BusinessesSection } from '@/widgets/businesses-section';
import { WorksGallery } from '@/widgets/works-gallery';
import { PartnerServicesSection } from '@/widgets/partner-services-section';
import { ContactSection } from '@/widgets/contact-section';
import { SiteHeader } from '@/widgets/site-header';
import { SiteFooter } from '@/widgets/site-footer';
import { SkipLink } from '@/features/skip-link';
import {
  getLocalBusinessJsonLd,
  getOrganizationJsonLd,
  getWebSiteJsonLd,
} from '@/shared/lib/seo';

export const HomePage: React.FC = () => {
  const orgJsonLd = getOrganizationJsonLd();
  const webSiteJsonLd = getWebSiteJsonLd();
  const localBusinessJsonLd = getLocalBusinessJsonLd();

  return (
    <>
      {/* Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      <SkipLink />
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* سيكشن 1: الرئيسية */}
        <Hero />
        <ApproachSection />

        {/* سيكشن 2: عن بابادو */}
        <AboutSection />

        {/* سيكشن 3: من نخدم */}
        <AudienceSectionB />

        {/* سيكشن 3: بابادو للأفراد */}
        <IndividualsSection />

        {/* سيكشن 4: بابادو للأنشطة */}
        <BusinessesSection />

        {/* ليه تختارنا */}
        <WhyChooseUs />

        {/* سابقة أعمال */}
        <WorksGallery />

        {/* سيكشن 5: حلول وخدمات من خلال شركائنا */}
        <PartnerServicesSection />

        {/* سيكشن 6: تواصل معنا */}
        <ContactSection />
      </main>

      {/* الفوتر */}
      <SiteFooter surface="light" />
    </>
  );
};
