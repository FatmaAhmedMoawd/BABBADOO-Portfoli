import React from 'react';
import Link from 'next/link';
import { SiteHeader } from '@/widgets/site-header';
import { SiteFooter } from '@/widgets/site-footer';
import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="py-24 sm:py-32 text-center">
        <div className="babbadoo-container px-4 sm:px-6 lg:px-8 max-w-xl mx-auto space-y-6">
          <span className="text-4xl sm:text-6xl font-extrabold text-[#E7CD7B] tracking-tight block">
            404
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
            الصفحة غير موجودة
          </h1>
          <p className="text-sm sm:text-base text-[#E0DDDC] font-medium leading-relaxed">
            الصفحة التي تبحث عنها قد تكون نُقلت أو أن الرابط غير صحيح. يمكنك العودة إلى الصفحة الرئيسية أو التواصل معنا.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button href="/" variant="primary" size="md">
              <span>العودة للرئيسية</span>
              <Icon name="arrow-left" size={16} />
            </Button>
            <Button href="/contact" variant="secondary" size="md">
              تواصل مع الدعم
            </Button>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
