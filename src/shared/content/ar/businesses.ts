import { createCopy } from '../types';

export const businessesContentAr = {
  meta: {
    title: createCopy('بابادو للأنشطة | حضور رقمي أوضح لنشاطك', 'brief', 'confirmed'),
    description: createCopy(
      'قيمة نشاطك تستحق تظهر بوضوح. مسارات مخصصة للانضمام إلى منظومة بابادو أو تطوير الهوية والمحتوى في الزقازيق.',
      'brief',
      'confirmed'
    ),
  },
  hero: {
    badge: createCopy('لأصحاب الأعمال والأنشطة', 'seed', 'confirmed'),
    headline: createCopy('قيمة نشاطك تستحق تظهر بوضوح', 'brief', 'confirmed'),
    lead: createCopy(
      'عرّفنا بنشاطك وهدفك، ونناقش معاك المسار المناسب: الاهتمام بالانضمام لبابادو، أو احتياج لتطوير الهوية والمحتوى بحسب الخدمة المتاحة والاتفاق.',
      'brief',
      'confirmed'
    ),
    primaryCta: createCopy('عرّفنا بنشاطك', 'brief', 'confirmed'),
  },
  paths: {
    title: createCopy('مساران مستقلان لدعم نشاطك', 'seed', 'confirmed'),
    subtitle: createCopy('اختر المسار المناسب لاحتياجك الحالي، أو ناقش كلاهما معنا', 'seed', 'confirmed'),
    pathA: {
      id: 'platform-join',
      badge: createCopy('المسار الأول', 'seed', 'confirmed'),
      title: createCopy('الاهتمام بالانضمام لمنظومة بابادو', 'brief', 'confirmed'),
      description: createCopy(
        'تقديم رقمي منظم لنشاطك ضمن دليل الأنشطة والخدمات في المدينة، يتيح للعملاء اكتشاف خدماتك والتواصل المباشر معك بكل سهولة.',
        'seed',
        'confirmed'
      ),
      benefits: [
        createCopy('صفحة تعريفية منظمة تضم كافة بيانات نشاطك بدقة', 'seed', 'confirmed'),
        createCopy('وصول مباشر إلى المهتمين بخدماتك في منطقتك الجغرافية', 'seed', 'confirmed'),
        createCopy('جاهزية للربط مع أدوات الإدارة والمزايا المستقبلية فور تفعيلها', 'seed', 'confirmed'),
      ],
      cta: createCopy('سجل اهتمامك بالانضمام', 'seed', 'confirmed'),
      href: '/contact?type=join',
    },
    pathB: {
      id: 'branding',
      badge: createCopy('المسار الثاني — مستقل عن المنصة', 'brief', 'confirmed'),
      title: createCopy('تطوير الهوية والمحتوى', 'brief', 'confirmed'),
      description: createCopy(
        'خدمات إبداعية وتنفيذية مخصصة للأنشطة التجارية لتطوير حضورها البصري والرقمي، بحسب الخدمة المتاحة والاتفاق الفعلي بين الطرفين.',
        'brief',
        'confirmed'
      ),
      services: [
        {
          name: createCopy('بناء وتطوير الهوية البصرية', 'brief', 'confirmed'),
          desc: createCopy('تصميم شعارات وأنظمة بصرية تعكس طابع النشاط وقيمته بدقة واحترافية.', 'seed', 'confirmed'),
        },
        {
          name: createCopy('التصميم وصناعة المحتوى', 'brief', 'confirmed'),
          desc: createCopy('صياغة رسائل تسويقية وتصاميم رقمية تبرز جودة منتجاتك ومزاياك.', 'seed', 'confirmed'),
        },
        {
          name: createCopy('التصوير الفوتوغرافي والفيديو', 'brief', 'confirmed'),
          desc: createCopy('توثيق منتجاتك ومكانك بجودة بصرية متميزة تعزز ثقة العميل في اختيارك.', 'seed', 'confirmed'),
        },
        {
          name: createCopy('استراتيجيات التسويق والانتشار', 'brief', 'confirmed'),
          desc: createCopy('حلول تسويقية عملية تركز على تعزيز الحضور المحلي والتفاعل المستمر.', 'seed', 'confirmed'),
        },
      ],
      notice: createCopy('تُحدد تفاصيل الخدمة والتسليمات بعد دراسة الاحتياج والاتفاق المباشر.', 'brief', 'confirmed'),
      cta: createCopy('اطلب تطوير الهوية والمحتوى', 'seed', 'confirmed'),
      href: '/contact?type=branding',
    },
  },
  clarification: {
    title: createCopy('توضيح هام لأصحاب الأنشطة', 'seed', 'confirmed'),
    text: createCopy(
      'خدمات تطوير الهوية والمحتوى هي مسار إبداعي وتنفيذي مستقل تمامًا، ولا تعني بالضرورة الانضمام الفوري للمنصة أو فرض أي التزامات حصرية. نساعدك في المسار الذي يناسب أولوياتك.',
      'seed',
      'confirmed'
    ),
  },
} as const;
