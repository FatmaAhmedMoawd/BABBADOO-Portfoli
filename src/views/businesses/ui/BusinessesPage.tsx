import React from 'react';
import { businessesContentAr } from '@/shared/content/ar/businesses';
import { SiteHeader } from '@/widgets/site-header';
import { SiteFooter } from '@/widgets/site-footer';
import { SkipLink } from '@/features/skip-link';
import { Card } from '@/shared/ui/Card';
import { Heading } from '@/shared/ui/Heading';
import { Chip } from '@/shared/ui/Chip';
import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import { getBreadcrumbJsonLd } from '@/shared/lib/seo';

export const BusinessesPage: React.FC = () => {
  const { hero, paths, clarification } = businessesContentAr;
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'الرئيسية', path: '/' },
    { name: 'بابادو للأنشطة', path: '/businesses' },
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
              <div className="pt-2">
                <Button href="/contact?type=business" variant="primary" size="lg">
                  <span>{hero.primaryCta.text}</span>
                  <Icon name="arrow-left" size={18} />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Two Independent Paths */}
        <section className="py-14 sm:py-20 border-b border-[#231F20]">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8 text-start">
            <div className="mb-10 sm:mb-12">
              <Heading level={2} kicker={paths.subtitle.text}>
                {paths.title.text}
              </Heading>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Path A: Platform Join */}
              <Card id="join" className="p-8 sm:p-10 flex flex-col justify-between border-[#E7CD7B]/30">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <Chip variant="neutral">{paths.pathA.badge.text}</Chip>
                  </div>
                  <h3 className="text-2xl font-bold text-[#FFFFFF]">
                    {paths.pathA.title.text}
                  </h3>
                  <p className="text-sm sm:text-base text-[#E0DDDC] leading-relaxed">
                    {paths.pathA.description.text}
                  </p>

                  <ul className="space-y-3 pt-2">
                    {paths.pathA.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E0DDDC]">
                        <span className="text-[#E7CD7B] mt-0.5">
                          <Icon name="check" size={16} />
                        </span>
                        <span>{benefit.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-[#E7CD7B]/20">
                  <Button href={paths.pathA.href} variant="outline" size="md" className="w-full sm:w-auto">
                    <span>{paths.pathA.cta.text}</span>
                    <Icon name="arrow-left" size={16} />
                  </Button>
                </div>
              </Card>

              {/* Path B: Branding & Content Development */}
              <Card id="branding" className="p-8 sm:p-10 flex flex-col justify-between border-[#E7CD7B]/40 bg-[#231F20]">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <Chip variant="gold">{paths.pathB.badge.text}</Chip>
                  </div>
                  <h3 className="text-2xl font-bold text-[#FFFFFF]">
                    {paths.pathB.title.text}
                  </h3>
                  <p className="text-sm sm:text-base text-[#E0DDDC] leading-relaxed">
                    {paths.pathB.description.text}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {paths.pathB.services.map((srv, idx) => (
                      <div key={idx} className="p-3.5 rounded-[var(--radius-s)] bg-[#030404] border border-[#E7CD7B]/20 space-y-1">
                        <span className="text-xs font-semibold text-[#E7CD7B] block">
                          {srv.name.text}
                        </span>
                        <p className="text-xs text-[#E0DDDC]/80 leading-relaxed">
                          {srv.desc.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-[#E7CD7B] italic">
                    {paths.pathB.notice.text}
                  </p>
                </div>

                <div className="pt-8 mt-6 border-t border-[#E7CD7B]/20">
                  <Button href={paths.pathB.href} variant="primary" size="md" className="w-full sm:w-auto">
                    <span>{paths.pathB.cta.text}</span>
                    <Icon name="arrow-left" size={16} />
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Clarification Box */}
        <section className="py-12 sm:py-16 bg-[#231F20]/40">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8 text-start max-w-4xl mx-auto">
            <div className="p-6 sm:p-8 rounded-[var(--radius-m)] border border-[#E7CD7B]/25 bg-[#030404] space-y-3">
              <h4 className="text-sm font-bold text-[#E7CD7B]">
                {clarification.title.text}
              </h4>
              <p className="text-sm text-[#E0DDDC] leading-relaxed">
                {clarification.text.text}
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
};
