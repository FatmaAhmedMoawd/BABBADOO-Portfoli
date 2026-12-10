import React from 'react';
import { workContentAr } from '@/shared/content/ar/work';
import { SiteHeader } from '@/widgets/site-header';
import { SiteFooter } from '@/widgets/site-footer';
import { SkipLink } from '@/features/skip-link';
import Image from 'next/image';
import { PARTNER_SERVICES } from '@/widgets/partner-services-section/model/partnerServicesData';
import { getBreadcrumbJsonLd } from '@/shared/lib/seo';

export const WorkPage: React.FC = () => {
  const { platform } = workContentAr;
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'الرئيسية', path: '/' },
    { name: 'أعمالنا', path: '/work' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SkipLink />
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="bg-[#FAF6EE] text-[#1E1B1A] focus:outline-none">
        {/* Work Hero */}
        <section className="border-b border-zinc-200/80 pb-12 pt-10 sm:pb-16 sm:pt-14">
          <div className="babbadoo-container px-4 text-start sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <span className="block text-xs font-semibold tracking-wide text-[#8A5A1F]">
                {platform.badge.text}
              </span>
              <h1 className="font-fluid-h1 font-bold leading-tight text-balance text-[#1E1B1A]">
                {platform.headline.text}
              </h1>
              <p className="font-fluid-body leading-relaxed text-[#5A514D] font-medium">{platform.lead.text}</p>
            </div>
          </div>
        </section>

        {/* Activities on the platform */}
        <section className="bg-white py-14 sm:py-20">
          <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
            <div className="space-y-10">
              <div className="mx-auto max-w-2xl space-y-3 text-center">
                <h2 className="text-2xl font-bold leading-tight text-balance text-[#1E1B1A] sm:text-3xl lg:text-[2.35rem]">
                  أنشطة انضمت للمنظومة
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 text-start sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {PARTNER_SERVICES.map((partner, index) => {
                  const isFeatured = index === 0;
                  const isCompanion = index === 1;
                  return (
                    <article
                      key={partner.id}
                      id={`partner-${partner.id}`}
                      className={`flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[var(--radius-l)] border border-[#EDE2C9] bg-[#FDFAF3] shadow-[0_12px_30px_-24px_rgba(120,90,30,0.5)] transition-[border-color,box-shadow,translate] duration-300 hover:border-[#D9B35A] hover:[translate:0_-3px] hover:shadow-[0_18px_36px_-24px_rgba(120,90,30,0.55)] motion-reduce:transition-none motion-reduce:hover:[translate:0_0] ${
                        isFeatured ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div
                        className={`relative w-full overflow-hidden bg-[#F1E7D2] ${
                          isFeatured
                            ? 'aspect-[4/3] sm:aspect-[16/10]'
                            : isCompanion
                              ? 'aspect-[4/3] sm:aspect-auto sm:min-h-[240px] sm:flex-1'
                              : 'aspect-[4/3]'
                        }`}
                      >
                        <Image
                          src={partner.imageSrc}
                          alt={partner.imageAlt}
                          fill
                          sizes={
                            isFeatured
                              ? '(max-width: 639px) 92vw, (max-width: 1023px) 92vw, 62vw'
                              : '(max-width: 639px) 92vw, (max-width: 1023px) 45vw, 30vw'
                          }
                          className="object-cover object-center"
                        />
                      </div>
                      <div className={`space-y-2 ${isFeatured ? 'p-5 sm:p-6 lg:p-7' : 'p-5 sm:p-6'}`}>
                        <h3
                          className={`font-bold text-[#1E1B1A] ${
                            isFeatured ? 'text-lg sm:text-xl lg:text-2xl' : 'text-base sm:text-[17px]'
                          }`}
                        >
                          {partner.title}
                        </h3>
                        <p
                          className={`leading-relaxed text-[#5A514D] font-medium ${
                            isFeatured ? 'text-sm sm:text-[15px]' : 'text-[13px] sm:text-sm'
                          }`}
                        >
                          {partner.summary}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter surface="light" />
    </>
  );
};
