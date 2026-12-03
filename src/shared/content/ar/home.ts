import { createCopy } from '../types';

export const homeContentAr = {
  hero: {
    eyebrow: createCopy('منصة ذكية للأنشطة والخدمات القريبة', 'seed', 'confirmed'),
    headlineLine1: createCopy('اكتشف كل ما تحتاجه في يومك من حولك بسهولة', 'brief', 'confirmed'),
    headlineLine2: createCopy('دليلك الموثوق للخدمات المحلية', 'brief', 'confirmed'),
    headline: createCopy(
      'اكتشف كل ما تحتاجه في يومك من حولك بسهولة — دليلك الموثوق للخدمات المحلية',
      'brief',
      'confirmed'
    ),
    description: createCopy(
      'منظومة متكاملة تقرّبك من الأنشطة والخدمات القريبة بخطوات سهلة وتمنح أصحاب الأعمال حضوراً أوضح ووصولاً أسرع للعملاء.',
      'brief',
      'confirmed'
    ),
    primaryCta: createCopy('اعرف بابادو', 'brief', 'confirmed'),
    secondaryCta: createCopy('عندك نشاط؟', 'brief', 'confirmed'),
  },
  definition: {
    title: createCopy('ما هي بابادو؟', 'seed', 'confirmed'),
    lead: createCopy(
      'بابادو منظومة للسوق المحلي انطلقت من مدينة الزقازيق بمحافظة الشرقية، تهدف إلى وصل الأفراد بالأنشطة والخدمات المحيطة بهم بطريقة واضحة ومنظمة، ومساعدة أصحاب الأعمال على إبراز قيمتهم وتطوير حضورهم الرقمي، لتكون تفاصيل الحياة والخدمات اليومية أسهل وأكثر وضوحًا.',
      'seed',
      'confirmed'
    ),
  },
  promise: {
    sectionTitle: createCopy('وعد بابادو', 'seed', 'confirmed'),
    sectionSubtitle: createCopy('ثلاث خطوات لتجربة يومية منظمة', 'seed', 'confirmed'),
    cards: [
      {
        id: 'find',
        title: createCopy('ألاقي', 'brief', 'confirmed'),
        description: createCopy('طرق أوضح لاكتشاف المكان والخدمة المناسبة من حولك دون تشتت.', 'brief', 'confirmed'),
      },
      {
        id: 'understand',
        title: createCopy('أفهم', 'brief', 'confirmed'),
        description: createCopy('معلومات ومحتوى دقيق يساعدان على اتخاذ قرار الشراء والاختيار المناسب.', 'brief', 'confirmed'),
      },
      {
        id: 'act',
        title: createCopy('أتحرك', 'brief', 'confirmed'),
        description: createCopy('خطوة تالية واضحة وسريعة حسب نوع الخدمة المتاحة فعلًا لدى النشاط.', 'brief', 'confirmed'),
      },
    ],
  },
  aboutSnapshot: {
    title: createCopy('حكايتنا باختصار', 'seed', 'confirmed'),
    description: createCopy(
      'بابادو تربط الناس بالسوق المحلي، وتساعد الأنشطة على تطوير حضورها الرقمي. نبدأ من الزقازيق، برؤية لتجربة يومية أبسط وأكثر وضوحًا.',
      'brief',
      'confirmed'
    ),
    cta: createCopy('اقرأ حكايتنا', 'brief', 'confirmed'),
  },
  aboutSection: {
    top: {
      title: createCopy('عن بابادو', 'brief', 'confirmed'),
      description: createCopy(
        'بابادو منظومة رقمية متكاملة للسوق المحلي انطلقت من مدينة الزقازيق بمحافظة الشرقية، لتجمع في مكان واحد بين سهولة وصول الأفراد إلى الأنشطة والخدمات القريبة ومساعدة أصحاب الأعمال على عرض خدماتهم ومعلوماتهم بوضوح وتنظيم. نعمل على إزالة التشتت وتبسيط تفاصيل البحث والاختيار، بحيث يفهم العميل ما هو متاح فعلاً قبل أن يتحرك، ويحصل النشاط المحلي على حضور رقمي يليق بقيمته الحقيقية.',
        'brief',
        'confirmed'
      ),
      trustStatement: createCopy('منظومة مصممة لخدمة المجتمع والأنشطة المحلية', 'seed', 'confirmed'),
      marqueeItems: [
        {
          icon: 'compass' as const,
          ...createCopy('اكتشف أقرب الأنشطة والخدمات حولك', 'brief', 'confirmed'),
        },
        {
          icon: 'map-pin' as const,
          ...createCopy('انطلاقة محلية من قلب الزقازيق والشرقية', 'brief', 'confirmed'),
        },
        {
          icon: 'info' as const,
          ...createCopy('معلومات واضحة تساعدك قبل أن تتحرك', 'brief', 'confirmed'),
        },
        {
          icon: 'store' as const,
          ...createCopy('حضور رقمي مرتب لأصحاب الأعمال التجارية', 'brief', 'confirmed'),
        },
        {
          icon: 'route' as const,
          ...createCopy('مسار مخصص للأفراد ومسار للأنشطة', 'brief', 'confirmed'),
        },
        {
          icon: 'clock' as const,
          ...createCopy('تفاصيل الخدمات وساعات العمل في مكان واحد', 'brief', 'confirmed'),
        },
        {
          icon: 'message-circle' as const,
          ...createCopy('تواصل مباشر مع الأنشطة القريبة منك', 'brief', 'confirmed'),
        },
        {
          icon: 'search' as const,
          ...createCopy('دليل منظم يختصر وقت البحث اليومي', 'brief', 'confirmed'),
        },
        {
          icon: 'award' as const,
          ...createCopy('إبراز القيمة الحقيقية لكل نشاط محلي', 'brief', 'confirmed'),
        },
        {
          icon: 'users' as const,
          ...createCopy('تجربة بسيطة وواضحة تخدم المجتمع المحلي', 'brief', 'confirmed'),
        },
      ],
    },
    bottom: {
      badge: createCopy('كيف نجمع الطرفين؟', 'seed', 'confirmed'),
      headline: createCopy('وصول أسهل للأنشطة المحلية، وحضور رقمي أوضح لأصحابها', 'brief', 'confirmed'),
      subtitle: createCopy(
        'منصة واحدة تنظّم رحلة البحث اليومي للمستخدم وتمنح كل نشاط أدوات عرض عملية تعكس جودة خدماته.',
        'brief',
        'confirmed'
      ),
      primaryCta: createCopy('اعرف بابادو', 'brief', 'confirmed'),
      secondaryCta: createCopy('عندك نشاط؟', 'brief', 'confirmed'),
      cards: [
        {
          id: 'discover',
          icon: 'compass' as const,
          title: createCopy('اكتشاف الأنشطة', 'brief', 'confirmed'),
          points: [
            createCopy('وصول سريع للخدمات والأماكن القريبة حولك', 'brief', 'confirmed'),
            createCopy('تصنيف منظم يساعدك على المقارنة والاختيار بثقة', 'brief', 'confirmed'),
          ],
          linkLabel: createCopy('اعرف المزيد', 'brief', 'confirmed'),
          href: '#individuals',
        },
        {
          id: 'manage',
          icon: 'layers' as const,
          title: createCopy('إدارة النشاط', 'brief', 'confirmed'),
          points: [
            createCopy('عرض مرتب للخدمات والبيانات وساعات العمل', 'brief', 'confirmed'),
            createCopy('تحديث مستمر للمعلومات يقلل الأسئلة المتكررة', 'brief', 'confirmed'),
          ],
          linkLabel: createCopy('اعرف المزيد', 'brief', 'confirmed'),
          href: '#businesses',
        },
        {
          id: 'users',
          icon: 'users' as const,
          title: createCopy('للمستخدمين', 'brief', 'confirmed'),
          points: [
            createCopy('معلومات دقيقة توضح المتاح فعلاً قبل التحرك', 'brief', 'confirmed'),
            createCopy('تجربة بسيطة تحترم وقتك وتختصر خطوات البحث', 'brief', 'confirmed'),
          ],
          linkLabel: createCopy('اعرف المزيد', 'brief', 'confirmed'),
          href: '#individuals',
        },
        {
          id: 'businesses',
          icon: 'briefcase' as const,
          title: createCopy('لأصحاب الأعمال', 'brief', 'confirmed'),
          points: [
            createCopy('إبراز القيمة الحقيقية لنشاطك أمام جمهور مدينتك', 'brief', 'confirmed'),
            createCopy('مسارات تواصل مباشرة مع العملاء المهتمين بخدمتك', 'brief', 'confirmed'),
          ],
          linkLabel: createCopy('اعرف المزيد', 'brief', 'confirmed'),
          href: '#businesses',
        },
      ],
    },
  },
  audience: {
    sectionTitle: createCopy('من نخدم؟', 'seed', 'confirmed'),
    sectionSubtitle: createCopy('مسارات مخصصة لتلبية احتياج كل شريحة في السوق المحلي', 'seed', 'confirmed'),
    cards: [
      {
        id: 'individuals',
        title: createCopy('للأفراد', 'brief', 'confirmed'),
        description: createCopy('اكتشاف الاختيارات القريبة وفهم ما هو متاح فعلًا قبل التحرك، لتوفير الوقت والجهد.', 'brief', 'confirmed'),
        cta: createCopy('تعرف على تجربة الأفراد', 'seed', 'confirmed'),
        href: '#individuals',
      },
      {
        id: 'businesses',
        title: createCopy('لأصحاب الأنشطة', 'brief', 'confirmed'),
        description: createCopy('تقديم رقمي أوضح وحضور منظم يساعد العملاء في الوصول إلى نشاطك وفهم قيمتك.', 'brief', 'confirmed'),
        cta: createCopy('اكتشف مسار الأنشطة', 'seed', 'confirmed'),
        href: '#businesses',
      },
      {
        id: 'branding',
        title: createCopy('لتطوير الهوية والمحتوى', 'brief', 'confirmed'),
        description: createCopy('مسار مستقل عن الانضمام للمنصة لإنتاج وتطوير هوية ومحتوى بصري يرتقي بتجربة نشاطك.', 'brief', 'confirmed'),
        cta: createCopy('تفاصيل تطوير الهوية', 'seed', 'confirmed'),
        href: '#businesses',
      },
      {
        id: 'partners',
        title: createCopy('لجهات التعاون', 'brief', 'confirmed'),
        description: createCopy('ناقش معنا فرص التعاون والمبادرات المشتركة لتنمية وتسهيل بيئة الأعمال المحلية.', 'brief', 'confirmed'),
        cta: createCopy('ناقش معنا فرصة تعاون', 'brief', 'confirmed'),
        href: '#contact',
      },
    ],
  },
  values: {
    sectionTitle: createCopy('قيمنا ومبادئنا', 'seed', 'confirmed'),
    sectionSubtitle: createCopy('الأسس التي نبني عليها كل قرار وواجهة في بابادو', 'seed', 'confirmed'),
    cards: [
      {
        id: 'clarity',
        title: createCopy('وضوح المعلومات والشروط', 'brief', 'confirmed'),
        description: createCopy('تقديم معلومات واضحة لا لبس فيها، وصريحة دون مبالغات أو وعود غير مؤكدة.', 'seed', 'confirmed'),
      },
      {
        id: 'simplicity',
        title: createCopy('بساطة التجربة', 'brief', 'confirmed'),
        description: createCopy('تصميم خطوات واضحة ومباشرة تقلل التعقيد وتوفر وقت المستخدم وصاحب العمل.', 'seed', 'confirmed'),
      },
      {
        id: 'respect',
        title: createCopy('احترام وقت الناس', 'brief', 'confirmed'),
        description: createCopy('الوصول السريع إلى المطلوب بأقل جهد ممكن وتجنب تشتيت الانتباه.', 'seed', 'confirmed'),
      },
      {
        id: 'value',
        title: createCopy('الاهتمام بقيمة النشاط الحقيقي', 'brief', 'confirmed'),
        description: createCopy('التركيز على القيمة الفعلية التي يقدمها صاحب النشاط للعميل وإبراز تميزه.', 'seed', 'confirmed'),
      },
      {
        id: 'learning',
        title: createCopy('تحسين مستمر مبني على التعلم', 'brief', 'confirmed'),
        description: createCopy('التطوير المستمر المستند إلى الملاحظات الحقيقية والاحتياجات الفعلية لمجتمعنا المحلي.', 'seed', 'confirmed'),
      },
    ],
  },
  roadmap: {
    sectionTitle: createCopy('ما نبنيه', 'brief', 'confirmed'),
    sectionSubtitle: createCopy('خطوات بناء المنظومة بمراحل مدروسة تخدم مجتمعنا', 'seed', 'confirmed'),
    statusChip: createCopy('قيد التطوير — يُعلن عند التفعيل', 'brief', 'confirmed'),
    cards: [
      {
        id: 'directory',
        title: createCopy('دليل الأنشطة والخدمات', 'brief', 'confirmed'),
        description: createCopy('دليل منظم للأنشطة والخدمات في المدينة يساعدك على البحث والمقارنة والتواصل المباشر.', 'seed', 'confirmed'),
      },
      {
        id: 'perks',
        title: createCopy('مزايا واكتشافات خاصة', 'brief', 'confirmed'),
        description: createCopy('اكتشاف العروض والمزايا الموسمية الحقيقية من الأنشطة المحلية بكل شفافية.', 'seed', 'confirmed'),
      },
      {
        id: 'ordering',
        title: createCopy('مسارات الطلب والتوصيل', 'brief', 'confirmed'),
        description: createCopy('تسهيل خطوات الطلب المباشر والتوصيل المنظم للأنشطة المؤهلة عند اكتمال الربط.', 'seed', 'confirmed'),
      },
      {
        id: 'tools',
        title: createCopy('أدوات لإدارة حضور الأنشطة', 'brief', 'confirmed'),
        description: createCopy('لوحات تحكم وأدوات عملية تُمكّن التجار وأصحاب الخدمات من تحديث بياناتهم والتواصل مع جمهورهم.', 'seed', 'confirmed'),
      },
    ],
  },
  contactCta: {
    title: createCopy('عندك نشاط أو فكرة تعاون؟', 'brief', 'confirmed'),
    description: createCopy('ابعت لنا احتياجك، وحدد الطريقة المناسبة للتواصل معاك.', 'brief', 'confirmed'),
    cta: createCopy('تواصل معنا', 'brief', 'confirmed'),
  },
} as const;
