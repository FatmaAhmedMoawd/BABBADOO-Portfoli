import React from 'react';
import { contactContentAr } from '@/shared/content/ar/contact';
import { flags } from '@/shared/config/flags';
import { ContactForm } from '@/features/contact-form';
import { Card } from '@/shared/ui/Card';
import { Reveal } from '@/shared/ui/Reveal';
import { ContactPoints } from './ContactPoints';

export const ContactSection: React.FC = () => {
  const { hero, fallbackChannel } = contactContentAr;

  return (
    <section
      id="contact"
      className="relative bg-white text-[#181615] py-16 sm:py-20 lg:py-24 border-t border-zinc-200/80 overflow-x-clip scroll-mt-24"
    >
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <Reveal
          variant="fromTop"
          duration={0.4}
          className="max-w-2xl mx-auto text-center space-y-3.5 sm:space-y-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B57A34]/35 bg-[#E7CD7B]/16 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#8A5A1E]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#B57A34]" />
            {hero.badge.text}
          </span>
          <h2 className="font-fluid-h1 font-bold text-[#181615] leading-tight text-balance">
            {hero.headline.text}
          </h2>
          <p className="font-fluid-body text-zinc-600 leading-relaxed text-balance">
            {hero.lead.text}
          </p>
        </Reveal>

        {/* Centered Single-Focus Form */}
        <div className="mt-10 sm:mt-12 lg:mt-14 w-full max-w-[680px] mx-auto">
          {flags.contactFormEnabled ? (
            <ContactForm surface="light" />
          ) : (
            <Card surface="light" className="p-8 sm:p-10 text-center space-y-4">
              <h3 className="text-xl font-bold text-zinc-900">
                {fallbackChannel.notice.text}
              </h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                يتم حاليًا تحديث قنوات المراسلة المباشرة. نرجو متابعة الإعلانات القادمة فور التفعيل الرسمي.
              </p>
            </Card>
          )}
        </div>

        {/* Three service points */}
        <ContactPoints className="mt-10 sm:mt-12 max-w-[900px] mx-auto" />
      </div>
    </section>
  );
};
