import React from 'react';
import type { StaticImageData } from 'next/image';
import { homeContentAr } from '@/shared/content/ar/home';
import discoverImg from '@/assets/images/about_discover_local_1796280250486.webp';
import manageImg from '@/assets/images/about_manage_business_1796280250665.webp';
import usersImg from '@/assets/images/about_users_experience_1796280252719.webp';
import businessesImg from '@/assets/images/about_business_owners_1796280251475.webp';
import { AboutTitleAnimated } from './AboutTitleAnimated';
import { AboutBottomSidebar } from './AboutBottomSidebar';
import { AboutBottomCardData } from './AboutBottomCard';
import { AboutCards3DCarousel } from './AboutCards3DCarousel';
import { Reveal } from '@/shared/ui/Reveal';

const CARD_MEDIA: Record<string, { image: StaticImageData; alt: string }> = {
  discover: {
    image: discoverImg,
    alt: 'شارع تجاري محلي حديث يضم أنشطة وخدمات متنوعة بتصميم دافئ وإضاءة نهارية',
  },
  manage: {
    image: manageImg,
    alt: 'مكتب عمل حديث يعرض شاشة منظمة لإدارة بيانات النشاط والخدمات وساعات العمل',
  },
  users: {
    image: usersImg,
    alt: 'شخص يتصفح تفاصيل الأنشطة والخدمات القريبة عبر هاتفه بسهولة قبل التحرك',
  },
  businesses: {
    image: businessesImg,
    alt: 'صاحب نشاط محلي يستقبل عميلاً داخل متجره بتنظيم وأجواء احترافية دافئة',
  },
};

export const AboutSection: React.FC = () => {
  const { top, bottom } = homeContentAr.aboutSection;

  const cardsData: AboutBottomCardData[] = bottom.cards.map((card) => {
    const media = CARD_MEDIA[card.id] ?? CARD_MEDIA.discover;
    return {
      id: card.id,
      icon: card.icon,
      title: card.title.text,
      points: card.points.map((point) => point.text),
      linkLabel: card.linkLabel.text,
      href: card.href,
      image: media.image,
      imageAlt: media.alt,
    };
  });

  return (
    <section
      id="about"
      className="bg-white text-zinc-900 py-16 sm:py-24 border-t border-zinc-200 overflow-x-hidden scroll-mt-24"
    >
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8 text-start space-y-10 sm:space-y-12">
        {/* الجزء العلوي: تعريف «عن بابادو» */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-start">
          {/* عمود العنوان */}
          <div className="lg:col-span-4">
            <Reveal variant="fromRight" duration={0.4}>
              <AboutTitleAnimated title={top.title.text} />
            </Reveal>
          </div>

          {/* عمود النص التعريفي */}
          <div className="lg:col-span-8">
            <Reveal variant="fromRight" duration={0.42} delay={0.06}>
              <p className="text-base sm:text-lg text-zinc-700 leading-[1.9] text-justify max-w-3xl">
                {top.description.text}
              </p>
            </Reveal>
          </div>
        </div>

        {/* خط فاصل خفيف بين الجزء العلوي والسفلي */}
        <div className="h-px w-full bg-gradient-to-l from-transparent via-amber-600/25 to-transparent" />

        {/* الجزء السفلي: تقسيم المحتوى + كاروسيل الكروت ثلاثي الأبعاد */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start lg:items-center">
          {/* العمود الجانبي (5 أعمدة) */}
          <AboutBottomSidebar
            badgeText={bottom.badge.text}
            headlineText={bottom.headline.text}
            subtitleText={bottom.subtitle.text}
            primaryCtaText={bottom.primaryCta.text}
            secondaryCtaText={bottom.secondaryCta.text}
          />

          {/* عمود الكاروسيل التفاعلي ثلاثي الأبعاد (7 أعمدة) */}
          <div className="lg:col-span-7 min-w-0">
            <AboutCards3DCarousel cards={cardsData} />
          </div>
        </div>
      </div>
    </section>
  );
};
