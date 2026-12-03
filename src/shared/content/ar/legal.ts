import { createCopy } from '../types';

export const legalContentAr = {
  privacy: {
    title: createCopy('سياسة الخصوصية', 'brief', 'confirmed'),
    lastUpdated: createCopy('قيد الاعتماد القانوني', 'brief', 'confirmed'),
    intro: createCopy(
      'تلتزم بابادو بحماية بيانات المستخدمين وأصحاب الأنشطة. يتم التعامل مع كافة البيانات المسجلة عبر نماذج التواصل لغرض المتابعة المباشرة فقط وبسرية تامة.',
      'seed',
      'confirmed'
    ),
  },
  terms: {
    title: createCopy('الشروط والأحكام', 'brief', 'confirmed'),
    lastUpdated: createCopy('قيد الاعتماد القانوني', 'brief', 'confirmed'),
    intro: createCopy(
      'تحكم هذه الشروط استخدام منصة وبوابة بابادو التعريفية. كافة الخدمات التعاقدية تُبرم باتفاقيات مستقلة ومفصلة مع أصحاب الأنشطة.',
      'seed',
      'confirmed'
    ),
  },
} as const;
