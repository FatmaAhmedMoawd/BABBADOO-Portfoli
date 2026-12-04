import type { StaticImageData } from 'next/image';
import mrShaheenImg from '@/assets/images/partner_mr_shaheen_cleaning_1796284375249.webp';
import lavenderImg from '@/assets/images/partner_lavender_laundry_1796284376366.webp';
import abdullahOmarImg from '@/assets/images/partner_abdullah_omar_market_1796284375469.webp';
import sorourImg from '@/assets/images/partner_sorour_stationery_1796284376272.webp';
import helmyImg from '@/assets/images/partner_helmy_atelier_1796284377866.webp';

export type PartnerCardTone = 'cream' | 'sage' | 'butter' | 'beige';

export interface PartnerServiceItem {
  readonly id: string;
  readonly number: string;
  readonly partnerLabel: string;
  readonly title: string;
  readonly secondaryName?: string;
  readonly summary: string;
  readonly imageSrc: StaticImageData | string;
  readonly imageAlt: string;
  readonly width: number;
  readonly height: number;
  readonly panelTone: PartnerCardTone;
}

export const PARTNER_SERVICES: readonly PartnerServiceItem[] = [
  {
    id: 'mr-shaheen',
    number: '01',
    partnerLabel: 'شريك ضمن عائلة بابادو في جازان',
    title: 'مستر شاهين للتنظيف والمكافحة',
    summary: 'نشاط التنظيف والمكافحة في جازان.',
    imageSrc: mrShaheenImg,
    imageAlt: 'مستر شاهين للتنظيف والمكافحة — نشاط التنظيف والمكافحة في جازان',
    width: 800,
    height: 600,
    panelTone: 'cream',
  },
  {
    id: 'lavender',
    number: '02',
    partnerLabel: 'شريك جديد في عائلة بابادو',
    title: 'لافندر',
    summary:
      'غسيل وكي الملابس، العناية بالبقع الصعبة، وتنظيف المفروشات والسجاد والستائر، مع العناية بالتفاصيل التي تفرق مع العميل وبيته.',
    imageSrc: lavenderImg,
    imageAlt: 'لافندر — غسيل وكي الملابس وتنظيف المفروشات والسجاد والستائر',
    width: 800,
    height: 600,
    panelTone: 'sage',
  },
  {
    id: 'abdullah-omar-supermarket',
    number: '03',
    partnerLabel: 'شريك جديد في عائلة بابادو',
    title: 'سوبر ماركت عبد الله وعمر',
    secondaryName: 'محسن جودة لاشين',
    summary: 'شريك جديد ضمن عائلة بابادو.',
    imageSrc: abdullahOmarImg,
    imageAlt: 'سوبر ماركت عبد الله وعمر — شريك جديد في عائلة بابادو',
    width: 800,
    height: 600,
    panelTone: 'butter',
  },
  {
    id: 'sorour-library',
    number: '04',
    partnerLabel: 'شريك جديد في عائلة بابادو',
    title: 'مكتبة سرور',
    summary:
      'طباعة وتصوير، أدوات مكتبية ومستلزمات دراسية، خدمات إلكترونية، دفع فواتير وشحن رصيد.',
    imageSrc: sorourImg,
    imageAlt: 'مكتبة سرور — طباعة وتصوير وأدوات مكتبية وخدمات إلكترونية',
    width: 800,
    height: 600,
    panelTone: 'beige',
  },
  {
    id: 'helmy-atelier',
    number: '05',
    partnerLabel: 'شريك جديد في عائلة بابادو',
    title: 'مشغل حلمي',
    summary:
      'تصميم وتطريز وتخصيص قطع المناسبات: مناديل تجمع اسمَي العروسين، وشاحات تحمل ذكريات المناسبة، وملابس المواليد والقطع الخاصة باللحظات العائلية المميزة.',
    imageSrc: helmyImg,
    imageAlt: 'مشغل حلمي — تصميم وتطريز وتخصيص قطع المناسبات وملابس المواليد',
    width: 800,
    height: 600,
    panelTone: 'cream',
  },
] as const;
