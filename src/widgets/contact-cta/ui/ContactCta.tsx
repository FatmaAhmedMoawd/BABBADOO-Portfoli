import React from 'react';
import { homeContentAr } from '@/shared/content/ar/home';
import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';

export const ContactCta: React.FC = () => {
  const { contactCta } = homeContentAr;

  return (
    <section className="py-14 sm:py-20 border-t border-[#231F20] bg-gradient-to-b from-[#030404] to-[#231F20]/40">
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="font-fluid-h2 font-bold text-[#FFFFFF] text-balance">
            {contactCta.title.text}
          </h2>
          <p className="text-sm sm:text-base text-[#E0DDDC] font-medium max-w-xl mx-auto leading-relaxed">
            {contactCta.description.text}
          </p>
          <div className="pt-2 flex justify-center">
            <Button href="#contact" variant="primary" size="lg">
              <span>{contactCta.cta.text}</span>
              <Icon name="arrow-left" size={18} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
