import React from 'react';
import { contactContentAr } from '@/shared/content/ar/contact';
import { flags } from '@/shared/config/flags';
import { SiteHeader } from '@/widgets/site-header';
import { SiteFooter } from '@/widgets/site-footer';
import { SkipLink } from '@/features/skip-link';
import { ContactForm } from '@/features/contact-form';
import { Card } from '@/shared/ui/Card';
import { getBreadcrumbJsonLd } from '@/shared/lib/seo';

export interface ContactPageProps {
  requestType?: 'join' | 'branding' | 'collab' | 'other';
}

export const ContactPage: React.FC<ContactPageProps> = ({ requestType = 'join' }) => {
  const { hero, fallbackChannel } = contactContentAr;
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'الرئيسية', path: '/' },
    { name: 'تواصل معنا', path: '/contact' },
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
        <section className="py-14 sm:py-20 lg:py-24">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
            {/* Centered Header */}
            <div className="max-w-2xl mx-auto text-center space-y-3.5 sm:space-y-4">
              <span className="text-xs font-semibold text-[#E7CD7B] tracking-wide block">
                {hero.badge.text}
              </span>
              <h1 className="font-fluid-h1 font-bold text-[#FFFFFF] leading-tight text-balance">
                {hero.headline.text}
              </h1>
              <p className="font-fluid-body text-[#E0DDDC] leading-relaxed text-balance">
                {hero.lead.text}
              </p>
            </div>

            {/* Centered Single-Focus Form */}
            <div className="mt-10 sm:mt-12 lg:mt-14 w-full max-w-[680px] mx-auto">
              {flags.contactFormEnabled ? (
                <ContactForm initialRequestType={requestType} />
              ) : (
                <Card className="p-8 sm:p-10 text-center space-y-4">
                  <h2 className="text-xl font-bold text-[#FFFFFF]">
                    {fallbackChannel.notice.text}
                  </h2>
                  <p className="text-sm text-[#E0DDDC] leading-relaxed">
                    يتم حاليًا تحديث قنوات المراسلة المباشرة. نرجو متابعة الإعلانات القادمة فور التفعيل الرسمي.
                  </p>
                </Card>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
};
