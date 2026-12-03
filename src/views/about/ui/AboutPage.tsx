import React from 'react';
import { aboutContentAr } from '@/shared/content/ar/about';
import { SiteHeader } from '@/widgets/site-header';
import { SiteFooter } from '@/widgets/site-footer';
import { SkipLink } from '@/features/skip-link';
import { Card } from '@/shared/ui/Card';
import { Heading } from '@/shared/ui/Heading';
import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import { getBreadcrumbJsonLd } from '@/shared/lib/seo';

export const AboutPage: React.FC = () => {
  const { hero, story, vision, mission, startLocation, values } = aboutContentAr;
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'الرئيسية', path: '/' },
    { name: 'عن بابادو', path: '/about' },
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
        {/* About Hero */}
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

        {/* Story Section */}
        <section className="py-14 sm:py-20 border-b border-[#231F20]">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start text-start">
              <div className="lg:col-span-4">
                <Heading level={2}>{story.title.text}</Heading>
              </div>
              <div className="lg:col-span-8">
                <Card className="p-8 sm:p-10">
                  <p className="text-base sm:text-lg text-[#FFFFFF] leading-relaxed">
                    {story.content.text}
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission Grid */}
        <section className="py-14 sm:py-20 border-b border-[#231F20] bg-gradient-to-b from-[#030404] to-[#231F20]/30">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-start">
              {/* Vision Card */}
              <Card className="p-8 sm:p-10 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="text-xs font-semibold text-[#E7CD7B] tracking-wide block">
                    نظرتنا للمستقبل
                  </span>
                  <h2 className="text-2xl font-bold text-[#FFFFFF]">
                    {vision.title.text}
                  </h2>
                  <p className="text-sm sm:text-base text-[#E0DDDC] leading-relaxed">
                    {vision.content.text}
                  </p>
                </div>
              </Card>

              {/* Mission Card */}
              <Card className="p-8 sm:p-10 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="text-xs font-semibold text-[#E7CD7B] tracking-wide block">
                    دورنا اليومي
                  </span>
                  <h2 className="text-2xl font-bold text-[#FFFFFF]">
                    {mission.title.text}
                  </h2>
                  <p className="text-sm sm:text-base text-[#E0DDDC] leading-relaxed">
                    {mission.content.text}
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Where We Start */}
        <section className="py-14 sm:py-20 border-b border-[#231F20]">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8 text-start">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E7CD7B]">
                <Icon name="location" size={18} />
                <span>{startLocation.title.text}</span>
              </div>
              <h2 className="font-fluid-h2 font-bold text-[#FFFFFF]">
                {startLocation.city.text}، {startLocation.governorate.text}
              </h2>
              <p className="text-base text-[#E0DDDC] leading-relaxed">
                {startLocation.description.text}
              </p>
            </div>
          </div>
        </section>

        {/* Governed Values */}
        <section className="py-14 sm:py-20 border-b border-[#231F20]">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8 text-start">
            <div className="mb-10">
              <Heading level={2} kicker={values.description.text}>
                {values.title.text}
              </Heading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.items.map((val, idx) => (
                <Card key={idx} variant="interactive" className="p-6 sm:p-8">
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-[#E7CD7B]">
                      0{idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-[#FFFFFF]">
                      {val.title.text}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#E0DDDC] leading-relaxed">
                      {val.description.text}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 sm:py-20 bg-[#231F20]/50 text-center">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
              كن جزءًا من الحكاية
            </h2>
            <p className="text-sm sm:text-base text-[#E0DDDC] leading-relaxed">
              سواء كنت صاحب نشاط في الزقازيق أو شريكًا مهتمًا، يسعدنا تواصلك لنبدأ الحوار.
            </p>
            <div className="pt-2 flex justify-center">
              <Button href="/contact" variant="primary" size="lg">
                <span>تواصل معنا الآن</span>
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
