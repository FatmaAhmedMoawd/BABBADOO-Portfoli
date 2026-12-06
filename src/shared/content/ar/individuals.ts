import { createCopy } from '../types';

export const individualsContentAr = {
  meta: {
    title: createCopy('بابادو للأفراد | اكتشف الأنشطة والخدمات القريبة', 'brief', 'confirmed'),
    description: createCopy(
      'نشرح لك الاختيارات القريبة منك بوضوح، وتعرف ما هو متاح فعلًا قبل ما تتحرك. تجربة يومية أسهل مع بابادو.',
      'brief',
      'confirmed'
    ),
  },
  hero: {
    badge: createCopy('تجربة الأفراد في بابادو', 'seed', 'confirmed'),
    headline: createCopy('نشرح لك الاختيارات القريبة منك بوضوح', 'brief', 'confirmed'),
    lead: createCopy(
      'وتعرف ما هو متاح فعلًا قبل ما تتحرك. نوفر لك معلومات منظمة ومحدثة عن الأنشطة والمتاجر والخدمات في مدينتك، لتتخذ قرارك بثقة وراحة.',
      'brief',
      'confirmed'
    ),
  },
  features: {
    title: createCopy('كيف تفيدك بابادو في يومك؟', 'seed', 'confirmed'),
    subtitle: createCopy('ثلاث مزايا محورية تجعل اكتشاف المدينة أسرع وأدق', 'seed', 'confirmed'),
    items: [
      {
        title: createCopy('معلومات حقيقية ومؤكدة', 'seed', 'confirmed'),
        description: createCopy('بيانات واضحة عن مواعيد العمل، أرقام التواصل، والخدمات المتاحة فعليًا دون إضاعة وقتك.', 'seed', 'confirmed'),
      },
      {
        title: createCopy('اكتشاف الأنشطة المتميزة القريبة', 'seed', 'confirmed'),
        description: createCopy('التعرف على أماكن وخدمات جديدة في منطقتك بجودة عالية وقيمة حقيقية قد لا تكون علمت بها سابقًا.', 'seed', 'confirmed'),
      },
      {
        title: createCopy('خطوة تالية مباشرة', 'seed', 'confirmed'),
        description: createCopy('طرق تواصل واضحة ومسارات مباشرة للوصول إلى المكان أو حجز الخدمة حسب ما يوفره النشاط.', 'seed', 'confirmed'),
      },
    ],
  },
  currentVsUpcoming: {
    title: createCopy('ما هو متاح الآن وما نبنيه', 'seed', 'confirmed'),
    availableNow: {
      title: createCopy('المتاح حاليًا', 'seed', 'confirmed'),
      description: createCopy('التصفح والاطلاع على الدليل التعريفي الأولي للأنشطة والخدمات في محافظة الشرقية، والتواصل المباشر مع أصحاب الأعمال.', 'seed', 'confirmed'),
    },
    upcoming: {
      title: createCopy('مزايا العضويات والخدمات الإضافية', 'seed', 'confirmed'),
      statusChip: createCopy('قيد التطوير — تُعلن عند تفعيلها', 'brief', 'confirmed'),
      description: createCopy('نعمل على تطوير باقات ومزايا مخصصة وبرامج عضوية لتسهيل الطلب والتوصيل والمكافآت، وسيتم الإعلان عنها فور جاهزيتها الرسمية.', 'seed', 'confirmed'),
    },
  },
  cta: {
    title: createCopy('ترغب في معرفة المزيد؟', 'seed', 'confirmed'),
    description: createCopy('يسعدنا تواصلك معنا والاستماع إلى مقترحاتك لتطوير تجربة الأفراد في المدينة.', 'seed', 'confirmed'),
    button: createCopy('تواصل مع فريق بابادو', 'brief', 'confirmed'),
  },
} as const;
