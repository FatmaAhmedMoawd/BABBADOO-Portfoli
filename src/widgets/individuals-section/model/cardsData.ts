export type IndividualOrbitIconId =
  | 'compass'
  | 'clock'
  | 'check-circle'
  | 'phone-call'
  | 'map-pin'
  | 'sliders'
  | 'store'
  | 'navigation';

export interface IndividualOrbitCard {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly tag: string;
  readonly icon: IndividualOrbitIconId;
  readonly bgColor: string;
  readonly borderColor: string;
  readonly iconBgColor: string;
  readonly iconColor: string;
  readonly titleColor: string;
  readonly descColor: string;
  readonly accentLineColor: string;
  readonly radiusClass: string;
  readonly tiltDeg: number;
  readonly scaleFactor: number;
  readonly radialOffsetPx: number;
  readonly baseZIndex: number;
  readonly shadowColor: string;
}

export const INDIVIDUAL_ORBIT_CARDS: readonly IndividualOrbitCard[] = [
  {
    id: 'discover-nearby',
    title: 'اكتشاف الأنشطة القريبة',
    description: 'تعّرف على المتاجر والخدمات المحيطة بك في مدينتك بوضوح.',
    tag: 'استكشاف',
    icon: 'compass',
    bgColor: '#FFFFFF',
    borderColor: 'rgba(30, 27, 26, 0.09)',
    iconBgColor: '#F7EFE0',
    iconColor: '#B57A34',
    titleColor: '#1E1B1A',
    descColor: '#1E1B1A',
    accentLineColor: 'rgba(181, 122, 52, 0.35)',
    radiusClass: 'rounded-[22px]',
    tiltDeg: -3.4,
    scaleFactor: 1.03,
    radialOffsetPx: -8,
    baseZIndex: 18,
    shadowColor: 'rgba(30, 27, 26, 0.11)',
  },
  {
    id: 'working-hours',
    title: 'مواعيد العمل الفعلية',
    description: 'اعرف أوقات الفتح والإغلاق المحدّثة لكل نشاط قبل التحرك.',
    tag: 'مواعيد',
    icon: 'clock',
    bgColor: '#ECF6F0',
    borderColor: 'rgba(21, 128, 61, 0.14)',
    iconBgColor: '#D7EFE0',
    iconColor: '#15803D',
    titleColor: '#16281E',
    descColor: '#14261B',
    accentLineColor: 'rgba(21, 128, 61, 0.32)',
    radiusClass: 'rounded-[26px]',
    tiltDeg: 3.1,
    scaleFactor: 0.96,
    radialOffsetPx: 10,
    baseZIndex: 14,
    shadowColor: 'rgba(21, 128, 61, 0.12)',
  },
  {
    id: 'available-services',
    title: 'الخدمات المتاحة فعليًا',
    description: 'اطّلع على الخدمة المتوفرة والحجز المسبق أو الاستلام المباشر.',
    tag: 'خدمات',
    icon: 'check-circle',
    bgColor: '#FBF6EB',
    borderColor: 'rgba(181, 122, 52, 0.18)',
    iconBgColor: '#F2E5C4',
    iconColor: '#9A6320',
    titleColor: '#1E1B1A',
    descColor: '#1E1B1A',
    accentLineColor: 'rgba(181, 122, 52, 0.38)',
    radiusClass: 'rounded-[20px]',
    tiltDeg: -2.5,
    scaleFactor: 1.01,
    radialOffsetPx: -5,
    baseZIndex: 17,
    shadowColor: 'rgba(181, 122, 52, 0.14)',
  },
  {
    id: 'direct-contact',
    title: 'أرقام وتواصل مباشر',
    description: 'تواصل مع النشاط عبر الاتصال أو الرسائل بدون وسطاء.',
    tag: 'تواصل',
    icon: 'phone-call',
    bgColor: '#EDF3FA',
    borderColor: 'rgba(36, 82, 133, 0.14)',
    iconBgColor: '#DCE8F6',
    iconColor: '#245285',
    titleColor: '#162436',
    descColor: '#142233',
    accentLineColor: 'rgba(36, 82, 133, 0.30)',
    radiusClass: 'rounded-[28px]',
    tiltDeg: 3.6,
    scaleFactor: 0.95,
    radialOffsetPx: 9,
    baseZIndex: 13,
    shadowColor: 'rgba(36, 82, 133, 0.13)',
  },
  {
    id: 'clear-route',
    title: 'مسار وصول واضح',
    description: 'حدد موقع النشاط بدقة واختر الطريق الأنسب للوصول بثقة.',
    tag: 'وصول',
    icon: 'map-pin',
    bgColor: '#F3ECE2',
    borderColor: 'rgba(110, 86, 59, 0.14)',
    iconBgColor: '#E7DAC8',
    iconColor: '#6E563B',
    titleColor: '#211C17',
    descColor: '#211C17',
    accentLineColor: 'rgba(110, 86, 59, 0.30)',
    radiusClass: 'rounded-[24px]',
    tiltDeg: -3.2,
    scaleFactor: 1.04,
    radialOffsetPx: -7,
    baseZIndex: 19,
    shadowColor: 'rgba(110, 86, 59, 0.14)',
  },
  {
    id: 'organized-choice',
    title: 'مقارنة منظمة للخيارات',
    description: 'قارن بين الأنشطة القريبة بناءً على بيانات واضحة ومرتبة.',
    tag: 'مقارنة',
    icon: 'sliders',
    bgColor: '#F8EED2',
    borderColor: 'rgba(181, 122, 52, 0.22)',
    iconBgColor: '#EEDCA9',
    iconColor: '#8F5B1B',
    titleColor: '#241C10',
    descColor: '#241C10',
    accentLineColor: 'rgba(143, 91, 27, 0.34)',
    radiusClass: 'rounded-[21px]',
    tiltDeg: 2.7,
    scaleFactor: 0.97,
    radialOffsetPx: 8,
    baseZIndex: 15,
    shadowColor: 'rgba(181, 122, 52, 0.16)',
  },
  {
    id: 'local-directory',
    title: 'الدليل المحلي',
    description: 'دليل تعريفي يجمع الأنشطة والخدمات اليومية في مكان واحد.',
    tag: 'دليل',
    icon: 'store',
    bgColor: '#F6F4F0',
    borderColor: 'rgba(35, 31, 32, 0.11)',
    iconBgColor: '#E9E4DB',
    iconColor: '#231F20',
    titleColor: '#1E1B1A',
    descColor: '#1E1B1A',
    accentLineColor: 'rgba(35, 31, 32, 0.25)',
    radiusClass: 'rounded-[27px]',
    tiltDeg: -3.7,
    scaleFactor: 1.02,
    radialOffsetPx: -4,
    baseZIndex: 16,
    shadowColor: 'rgba(35, 31, 32, 0.11)',
  },
  {
    id: 'next-step',
    title: 'الخطوة التالية مباشرة',
    description: 'انتقل من الاستكشاف إلى الحجز أو الزيارة حسب المتاح.',
    tag: 'بداية',
    icon: 'navigation',
    bgColor: '#FBF1E6',
    borderColor: 'rgba(224, 122, 34, 0.18)',
    iconBgColor: '#F6DFC6',
    iconColor: '#C25E1A',
    titleColor: '#231A14',
    descColor: '#231A14',
    accentLineColor: 'rgba(224, 122, 34, 0.35)',
    radiusClass: 'rounded-[23px]',
    tiltDeg: 2.9,
    scaleFactor: 0.98,
    radialOffsetPx: 6,
    baseZIndex: 14,
    shadowColor: 'rgba(224, 122, 34, 0.14)',
  },
] as const;
