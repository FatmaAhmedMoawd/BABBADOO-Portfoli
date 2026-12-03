import { createCopy } from '../types';

export const aboutContentAr = {
  meta: {
    title: createCopy('عن بابادو | الحكاية والرؤية والرسالة', 'brief', 'confirmed'),
    description: createCopy(
      'تعرف على حكاية بابادو ورؤيتها في تسهيل الحياة اليومية وربط الأفراد بالأنشطة والخدمات المحلية بدءًا من الزقازيق.',
      'brief',
      'confirmed'
    ),
  },
  hero: {
    badge: createCopy('حكايتنا ورؤيتنا', 'seed', 'confirmed'),
    headline: createCopy('نبني تجربة يومية أبسط وأكثر وضوحًا', 'seed', 'confirmed'),
    lead: createCopy(
      'من قلب الزقازيق بالشرقية، انطلقت فكرة بابادو لتنظيم الوصول للخدمات وتطوير الحضور الرقمي للأنشطة المحلية.',
      'brief',
      'confirmed'
    ),
  },
  story: {
    title: createCopy('البداية والحكاية', 'seed', 'confirmed'),
    content: createCopy(
      'كل يوم فيه احتياجات صغيرة بتاخد وقت أكبر من المفروض: مكان ندور عليه، خدمة عايز تفهم تفاصيلها، أو منتج مش عارف تلاقيه فين. وفي المقابل، فيه أنشطة عندها قيمة حقيقية لكن محتاجة تعرضها بشكل أوضح. من هنا بتتبنى بابادو: منظومة تقرّب الطرفين، وتنظم المعلومة، وتسهّل الخطوة اللي بعدها.',
      'brief',
      'confirmed'
    ),
  },
  vision: {
    title: createCopy('رؤيتنا', 'brief', 'confirmed'),
    content: createCopy(
      'أن تساهم بابادو في تطوير أسلوب حياة الناس في مصر بمنظومة رقمية تسهّل الوصول للأنشطة التجارية والخدمات والاحتياجات اليومية.',
      'brief',
      'confirmed'
    ),
  },
  mission: {
    title: createCopy('رسالتنا', 'brief', 'confirmed'),
    content: createCopy(
      'نربط الأفراد بالأنشطة والخدمات القريبة من خلال تجربة واضحة ومنظمة، ونساعد الأنشطة التجارية في تطوير حضورها الرقمي ووصولها للعملاء.',
      'brief',
      'confirmed'
    ),
  },
  startLocation: {
    title: createCopy('أين نبدأ؟', 'brief', 'confirmed'),
    city: createCopy('الزقازيق', 'brief', 'confirmed'),
    governorate: createCopy('محافظة الشرقية', 'brief', 'confirmed'),
    description: createCopy(
      'نبدأ خطواتنا الأولى وتركيزنا الميداني من مدينة الزقازيق بمحافظة الشرقية، لنصنع نموذجًا ناجحًا يلبي الاحتياجات الحقيقية للمجتمع المحلي، مع تطلع مستقبلي للتوسع المدروس وفق معايير الجاهزية والارتقاء بالتجربة.',
      'brief',
      'confirmed'
    ),
  },
  values: {
    title: createCopy('القيم الحاكمة لعملنا', 'seed', 'confirmed'),
    description: createCopy('المبادئ الثابتة التي توجه مسارنا في التطوير والتعامل اليومي', 'seed', 'confirmed'),
    items: [
      {
        title: createCopy('وضوح المعلومات والشروط', 'brief', 'confirmed'),
        description: createCopy('نلتزم بالشفافية والوضوح الكامل في كل ما يُعرض، دون غموض أو وعود براقة غير دقيقة.', 'seed', 'confirmed'),
      },
      {
        title: createCopy('بساطة التجربة', 'brief', 'confirmed'),
        description: createCopy('التقليل المستمر للخطوات المعقدة، وجعل كل تفاعل بديهيًا وسهلًا على الجميع.', 'seed', 'confirmed'),
      },
      {
        title: createCopy('احترام وقت الناس', 'brief', 'confirmed'),
        description: createCopy('كل ثانية لها قيمة؛ صُممت منظومتنا لتمنحك الإجابة والخطوة المناسبة فورًا دون إهدار.', 'seed', 'confirmed'),
      },
      {
        title: createCopy('الاهتمام بقيمة النشاط الحقيقي', 'brief', 'confirmed'),
        description: createCopy('تسليط الضوء على الجودة والجهد الأصيل لأصحاب الأنشطة، وتوفير أدوات تليق بقيمتهم.', 'seed', 'confirmed'),
      },
      {
        title: createCopy('تحسين مستمر مبني على التعلم', 'brief', 'confirmed'),
        description: createCopy('نستمع لمجتمعنا ونتعلم من كل ملاحظة لنطوّر خدماتنا باستمرار بما يلبي الواقع.', 'seed', 'confirmed'),
      },
    ],
  },
} as const;
