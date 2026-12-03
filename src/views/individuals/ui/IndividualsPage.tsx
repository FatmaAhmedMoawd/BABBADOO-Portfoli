import React from 'react';
import { individualsContentAr } from '@/shared/content/ar/individuals';
import { SiteHeader } from '@/widgets/site-header';
import { SiteFooter } from '@/widgets/site-footer';
import { SkipLink } from '@/features/skip-link';
import { Card } from '@/shared/ui/Card';
import { Heading } from '@/shared/ui/Heading';
import { Chip } from '@/shared/ui/Chip';
import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import { getBreadcrumbJsonLd } from '@/shared/lib/seo';

export const IndividualsPage: React.FC = () => {
  const { hero, features, currentVsUpcoming, cta } = individualsContentAr;
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'الرئيسية', path: '/' },
    { name: 'بابادو للأفراد', path: '/individuals' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SkipLink />
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* Hero Section */}
        <section className="pt-10 sm:pt-16 pb-12 sm:pb-16 border-b border-[#231F20]">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8 text-start">
            <div className="max-w-3xl space-y-4">
              <span className="text-xs font-semibold text-[#E7CD7B] tracking-wide block">
                {hero.badge.text}
              </span>
              <h1 className="font-fluid-h1 font-bold text-[#FFFFFF] leading-tight">
                {hero.headline.text}
              </h1>
              <p className="font-fluid-body text-[#E0DDDC] leading-relaxed">
                {hero.lead.text}
              </p>
            </div>
          </div>
        </section>

        {/* Features / Value Pillars */}
        <section className="py-14 sm:py-20 border-b border-[#231F20]">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8 text-start">
            <div className="mb-10">
              <Heading level={2} kicker={features.subtitle.text}>
                {features.title.text}
              </Heading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {features.items.map((item, idx) => (
                <Card key={idx} variant="interactive" className="p-6 sm:p-8 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-[#E7CD7B]">
                      ميزة 0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-[#FFFFFF]">
                      {item.title.text}
                    </h3>
                    <p className="text-sm text-[#E0DDDC] leading-relaxed">
                      {item.description.text}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Current vs Upcoming Section */}
        <section className="py-14 sm:py-20 border-b border-[#231F20] bg-gradient-to-b from-[#030404] to-[#231F20]/30">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8 text-start">
            <div className="mb-10">
              <Heading level={2}>{currentVsUpcoming.title.text}</Heading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Available Now */}
              <Card className="p-8 sm:p-10 border-[#E7CD7B]/40 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="text-xs font-semibold text-[#E7CD7B] tracking-wide block">
                    متاح الآن
                  </span>
                  <h3 className="text-2xl font-bold text-[#FFFFFF]">
                    {currentVsUpcoming.availableNow.title.text}
                  </h3>
                  <p className="text-sm sm:text-base text-[#E0DDDC] leading-relaxed">
                    {currentVsUpcoming.availableNow.description.text}
                  </p>
                </div>
              </Card>

              {/* Upcoming Memberships & App */}
              <Card className="p-8 sm:p-10 border-[#E7CD7B]/20 flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <Chip variant="gold">
                      {currentVsUpcoming.upcoming.statusChip.text}
                    </Chip>
                  </div>
                  <h3 className="text-2xl font-bold text-[#FFFFFF]">
                    {currentVsUpcoming.upcoming.title.text}
                  </h3>
                  <p className="text-sm sm:text-base text-[#E0DDDC] leading-relaxed">
                    {currentVsUpcoming.upcoming.description.text}
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Action CTA */}
        <section className="py-14 sm:py-20 bg-[#231F20]/50 text-center">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
              {cta.title.text}
            </h2>
            <p className="text-sm sm:text-base text-[#E0DDDC] leading-relaxed">
              {cta.description.text}
            </p>
            <div className="pt-2 flex justify-center">
              <Button href="/contact" variant="primary" size="lg">
                <span>{cta.button.text}</span>
                <Icon name="arrow-left" size={18} />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
};
