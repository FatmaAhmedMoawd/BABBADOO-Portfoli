import { createCopy } from '../types';

export interface WorkProject {
  readonly id: string;
  readonly businessName: string;
  readonly sector: string;
  readonly need: string;
  readonly role: string;
  readonly deliverables: readonly string[];
  readonly date: string;
  readonly status: 'عمل منفذ' | 'تصور إبداعي' | 'موكاب توضيحي' | 'منشور';
  readonly result?: string;
  readonly isIllustrative: boolean;
  readonly permissionGranted: boolean;
}

export const workContentAr = {
  meta: {
    title: createCopy('أنشطة انضمت لبابادو | الأنشطة على المنظومة', 'brief', 'confirmed'),
    description: createCopy(
      'الأنشطة اللي انضمت لمنظومة بابادو، بصورها ووصفها زي ما هي عند كل نشاط.',
      'brief',
      'confirmed'
    ),
  },
  platform: {
    badge: createCopy('أنشطة المنظومة', 'brief', 'confirmed'),
    headline: createCopy('الأنشطة اللي بقت على بابادو', 'brief', 'confirmed'),
    lead: createCopy(
      'صفحة بتجمع الأنشطة اللي انضمت للمنظومة، وصور كل نشاط ووصفه زي ما هي عنده.',
      'brief',
      'confirmed'
    ),
  },
  hero: {
    badge: createCopy('معرض الأعمال', 'seed', 'confirmed'),
    headline: createCopy('أعمال وتصورات إبداعية مبنية بحرفية', 'seed', 'confirmed'),
    lead: createCopy(
      'نعرض هنا فقط الأعمال المصرح بنشرها والمحققة رسميًا، إلى جانب قسم منفصل للتصورات الإبداعية التوضيحية.',
      'brief',
      'confirmed'
    ),
  },
  emptyState: {
    title: createCopy('المعرض قيد التحديث والتوثيق', 'brief', 'confirmed'),
    description: createCopy(
      'يتم تجهيز نماذج الأعمال ودراسات الحالة المعتمدة، وسيتم نشرها فور اكتمال التوثيق وأخذ الموافقات الرسمية.',
      'brief',
      'confirmed'
    ),
  },
  illustrativeDisclaimer: createCopy(
    'ملاحظة: النماذج المصنفة كـ «تصور إبداعي» أو «موكاب توضيحي» هي نماذج لتوضيح الرؤية والقدرة التصميمية وليست عقودًا أو نتائج تجارية معلنة.',
    'brief',
    'confirmed'
  ),
  projects: [] as const as readonly WorkProject[],
} as const;
