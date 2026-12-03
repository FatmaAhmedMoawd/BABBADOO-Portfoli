import { createCopy } from '../types';

export const siteContentAr = {
  brandName: createCopy('بابادو', 'brief', 'confirmed'),
  brandNameLatin: createCopy('BABBADOO', 'brief', 'confirmed'),
  tagline: createCopy('كل حاجة… ببساطة', 'seed', 'confirmed'),
  taglineEn: createCopy('Everything. Simply.', 'brief', 'confirmed'),
  city: createCopy('الزقازيق', 'brief', 'confirmed'),
  governorate: createCopy('الشرقية', 'brief', 'confirmed'),
  country: createCopy('مصر', 'brief', 'confirmed'),
  skipLink: createCopy('تخطي إلى المحتوى الرئيسي', 'brief', 'confirmed'),
  headerCta: createCopy('عرّفنا بنشاطك', 'brief', 'confirmed'),
  nav: {
    home: createCopy('الرئيسية', 'brief', 'confirmed'),
    about: createCopy('عن بابادو', 'brief', 'confirmed'),
    individuals: createCopy('بابادو للأفراد', 'brief', 'confirmed'),
    businesses: createCopy('بابادو للأنشطة', 'brief', 'confirmed'),
    work: createCopy('أعمالنا', 'brief', 'confirmed'),
    contact: createCopy('تواصل معنا', 'brief', 'confirmed'),
  },
  footer: {
    description: createCopy(
      'منظومة للسوق المحلي تربط الناس بالأنشطة والخدمات القريبة، وتساعد أصحاب الأعمال على تطوير حضورهم الرقمي وتجربة عملائهم.',
      'brief',
      'confirmed'
    ),
    origin: createCopy('انطلقت من الزقازيق، محافظة الشرقية', 'brief', 'confirmed'),
    copyright: createCopy('جميع الحقوق محفوظة © بابادو', 'brief', 'confirmed'),
    rightsReserved: createCopy('بابادو | كل حاجة… ببساطة', 'brief', 'confirmed'),
    contactPendingNotice: createCopy('قناة التواصل قيد التجهيز المباشر', 'seed', 'confirmed'),
  },
  accessibility: {
    openMenu: createCopy('فتح القائمة الرئيسية', 'brief', 'confirmed'),
    closeMenu: createCopy('إغلاق القائمة', 'brief', 'confirmed'),
    carouselNext: createCopy('العنصر التالي', 'brief', 'confirmed'),
    carouselPrev: createCopy('العنصر السابق', 'brief', 'confirmed'),
    carouselPause: createCopy('إيقاف مؤقت', 'brief', 'confirmed'),
    carouselPlay: createCopy('تشغيل', 'brief', 'confirmed'),
    slideLabel: createCopy('شريحة', 'brief', 'confirmed'),
  },
} as const;
