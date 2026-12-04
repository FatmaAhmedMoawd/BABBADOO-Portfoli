import type { StaticImageData } from 'next/image';
import stage1Img from '@/assets/images/stage_find_local_1796247600559.webp';
import stage2Img from '@/assets/images/stage_understand_details_1796247600783.webp';
import stage3Img from '@/assets/images/stage_choose_best_1796247601779.webp';
import stage4Img from '@/assets/images/stage_act_connect_1796247600646.webp';

export interface DiscoveryImageItem {
  readonly id: string;
  readonly src: StaticImageData | string;
  readonly label: string;
  readonly alt: string;
}

export const DISCOVERY_TAGLINE = 'بابادو... اكتشف عالمًا أقرب إليك';

export const DISCOVERY_IMAGES: readonly DiscoveryImageItem[] = [
  {
    id: 'discover',
    src: stage1Img,
    label: 'اكتشف',
    alt: 'اكتشف — استكشاف الأنشطة والمقاهي القريبة عبر الهاتف',
  },
  {
    id: 'understand',
    src: stage2Img,
    label: 'افهم',
    alt: 'افهم — الاطلاع على تفاصيل النشاط والخدمات قبل التحرك',
  },
  {
    id: 'choose',
    src: stage3Img,
    label: 'اختار',
    alt: 'اختار — مقارنة واختيار المنتجات والخدمات المناسبة',
  },
  {
    id: 'act',
    src: stage4Img,
    label: 'اتحرك',
    alt: 'اتحرك — تواصل مباشر مع أصحاب الأنشطة المحلية',
  },
  {
    id: 'new-places',
    src: '/assets/categories/04-restaurants.webp',
    label: 'أماكن جديدة',
    alt: 'أماكن جديدة — مطاعم وكافيهات محلية بأجواء هادئة',
  },
  {
    id: 'nearby-services',
    src: '/assets/categories/03-bakery.webp',
    label: 'خدمات قريبة',
    alt: 'خدمات قريبة — مخابز وحلويات طازجة يوميًا',
  },
  {
    id: 'different-experiences',
    src: '/assets/categories/07-apparel.webp',
    label: 'تجارب مختلفة',
    alt: 'تجارب مختلفة — معارض الملابس والأزياء المحلية',
  },
  {
    id: 'smarter-choices',
    src: '/assets/categories/08-homeware.webp',
    label: 'اختيارات أذكى',
    alt: 'اختيارات أذكى — متاجر الأدوات والمستلزمات المنزلية',
  },
  {
    id: 'clearer-details',
    src: '/assets/categories/13-jewelry.webp',
    label: 'تفاصيل أوضح',
    alt: 'تفاصيل أوضح — محلات الذهب والمجوهرات',
  },
  {
    id: 'world-around-you',
    src: '/assets/categories/01-supermarket.webp',
    label: 'عالم من حولك',
    alt: 'عالم من حولك — السوبر ماركت والاحتياجات الغذائية اليومية',
  },
] as const;
