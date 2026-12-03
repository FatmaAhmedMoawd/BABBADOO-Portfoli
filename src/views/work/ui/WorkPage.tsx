import React from 'react';
import { flags } from '@/shared/config/flags';
import { facts } from '@/shared/content/facts';
import { workContentAr } from '@/shared/content/ar/work';
import { SiteHeader } from '@/widgets/site-header';
import { SiteFooter } from '@/widgets/site-footer';
import { SkipLink } from '@/features/skip-link';
import { Card } from '@/shared/ui/Card';
import { Heading } from '@/shared/ui/Heading';
import { Button } from '@/shared/ui/Button';
import { getBreadcrumbJsonLd } from '@/shared/lib/seo';

export const WorkPage: React.FC = () => {
  const { hero, emptyState, projects, illustrativeDisclaimer } = workContentAr;
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'الرئيسية', path: '/' },
    { name: 'أعمالنا', path: '/work' },
  ]);

  const hasApprovedWorks = flags.showWorks && facts.worksApproved.value.length > 0;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SkipLink />
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* Work Hero */}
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

        {/* Content Section */}
        <section className="py-16 sm:py-24">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
            {!hasApprovedWorks ? (
              <div className="max-w-2xl mx-auto text-center p-8 sm:p-12 rounded-[var(--radius-l)] bg-[#231F20] border border-[#E7CD7B]/20 space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                  {emptyState.title.text}
                </h2>
                <p className="text-sm sm:text-base text-[#E0DDDC] leading-relaxed">
                  {emptyState.description.text}
                </p>
                <div className="pt-4 flex justify-center">
                  <Button href="/contact" variant="primary" size="md">
                    تواصل لمناقشة مشروعك
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-start">
                  {projects.map((proj) => (
                    <Card key={proj.id} className="p-6">
                      <h3 className="text-xl font-bold text-[#FFFFFF]">{proj.businessName}</h3>
                      <p className="text-sm text-[#E0DDDC]">{proj.need}</p>
                    </Card>
                  ))}
                </div>
                <p className="text-xs text-[#E0DDDC]/60 text-start">
                  {illustrativeDisclaimer.text}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
};
