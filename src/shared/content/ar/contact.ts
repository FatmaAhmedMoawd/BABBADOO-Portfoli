import { createCopy } from '../types';

export const contactContentAr = {
  meta: {
    title: createCopy('تواصل مع بابادو', 'brief', 'confirmed'),
    description: createCopy(
      'عندك نشاط أو فكرة تعاون؟ ابعت لنا احتياجك، وحدد الطريقة المناسبة للتواصل معاك.',
      'brief',
      'confirmed'
    ),
  },
  hero: {
    badge: createCopy('قنوات التواصل', 'seed', 'confirmed'),
    headline: createCopy('تواصل معنا', 'brief', 'confirmed'),
    lead: createCopy(
      'عندك نشاط أو فكرة تعاون؟ ابعت لنا احتياجك، وحدد الطريقة المناسبة للتواصل معاك.',
      'brief',
      'confirmed'
    ),
  },
  form: {
    fields: {
      name: {
        label: createCopy('الاسم الكامل', 'brief', 'confirmed'),
        placeholder: createCopy('أدخل اسمك الكريم', 'seed', 'confirmed'),
      },
      contactMethod: {
        label: createCopy('وسيلة التواصل (رقم الهاتف أو البريد الإلكتروني)', 'brief', 'confirmed'),
        placeholder: createCopy('01xxxxxxxxx أو yourname@example.com', 'seed', 'confirmed'),
      },
      businessName: {
        label: createCopy('اسم النشاط أو المؤسسة (اختياري)', 'brief', 'confirmed'),
        placeholder: createCopy('مثال: متجر كذا / عيادة كذا', 'seed', 'confirmed'),
      },
      city: {
        label: createCopy('المدينة', 'brief', 'confirmed'),
        placeholder: createCopy('مدينتك الحالية', 'seed', 'confirmed'),
      },
      requestType: {
        label: createCopy('نوع الطلب', 'brief', 'confirmed'),
        options: [
          { value: 'join', label: createCopy('اهتمام بالانضمام لبابادو', 'brief', 'confirmed') },
          { value: 'branding', label: createCopy('تطوير هوية ومحتوى', 'brief', 'confirmed') },
          { value: 'collab', label: createCopy('فكرة تعاون أو شراكة', 'brief', 'confirmed') },
          { value: 'other', label: createCopy('استفسار آخر', 'brief', 'confirmed') },
        ],
      },
      message: {
        label: createCopy('وصف مختصر للاحتياج', 'brief', 'confirmed'),
        placeholder: createCopy('اكتب باختصار طبيعة نشاطك أو الفكرة التي ترغب في مناقشتها...', 'seed', 'confirmed'),
      },
    },
    submitButton: createCopy('إرسال الطلب', 'brief', 'confirmed'),
    submitting: createCopy('جاري الإرسال...', 'seed', 'confirmed'),
    success: createCopy(
      'جهزنا رسالتك على واتساب. افتح واتساب واضغط إرسال عشان توصلنا.',
      'brief',
      'confirmed'
    ),
    fieldError: createCopy(
      'اكتب وسيلة تواصل صحيحة عشان نقدر نرد عليك.',
      'brief',
      'confirmed'
    ),
    sendFailure: createCopy(
      'الرسالة ما اتبعتتش. حاول مرة تانية أو استخدم وسيلة التواصل الظاهرة.',
      'brief',
      'confirmed'
    ),
  },
  fallbackChannel: {
    title: createCopy('قنوات التواصل المباشرة', 'seed', 'confirmed'),
    notice: createCopy('قناة التواصل قيد التجهيز المباشر', 'brief', 'confirmed'),
    locationLabel: createCopy('المدينة والمقر الحالي:', 'seed', 'confirmed'),
    locationValue: createCopy('محافظة الشرقية، مصر', 'brief', 'confirmed'),
  },
  points: {
    items: [
      {
        id: 'identity',
        title: createCopy('هوية بصرية كاملة', 'brief', 'confirmed'),
        description: createCopy('لوجو وألوان وشكل البراند.', 'brief', 'confirmed'),
      },
      {
        id: 'content',
        title: createCopy('محتوى وسوشيال ميديا', 'brief', 'confirmed'),
        description: createCopy('تصوير وتصميم وبوستات.', 'brief', 'confirmed'),
      },
      {
        id: 'website',
        title: createCopy('موقع إلكتروني', 'brief', 'confirmed'),
        description: createCopy('من التصميم لحد ما يطلع لايف.', 'brief', 'confirmed'),
      },
    ],
  },
} as const;
