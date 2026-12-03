import { z } from 'zod';

// Email or Egyptian phone number validator
const phoneOrEmailRegex = /(^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$)|(^01[0125][0-9]{8}$)|(^\+?[0-9]{8,15}$)/;

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'يرجى إدخال اسم صحيح لا يقل عن حرفين' })
    .max(100, { message: 'الاسم طويل جدًا' }),
  contactMethod: z
    .string()
    .min(5, { message: 'اكتب وسيلة تواصل صحيحة عشان نقدر نرد عليك.' })
    .refine((val) => phoneOrEmailRegex.test(val.replace(/\s+/g, '')), {
      message: 'اكتب وسيلة تواصل صحيحة عشان نقدر نرد عليك.',
    }),
  businessName: z.string().max(120).optional().default(''),
  city: z
    .string()
    .min(2, { message: 'يرجى كتابة اسم المدينة' })
    .max(80, { message: 'اسم المدينة طويل جدًا' }),
  requestType: z.enum(['join', 'branding', 'collab', 'other'], {
    message: 'يرجى اختيار نوع الطلب',
  }),
  message: z
    .string()
    .min(5, { message: 'يرجى كتابة وصف موجز لا يقل عن 5 أحرف' })
    .max(2000, { message: 'الوصف لا يجب أن يتجاوز 2000 حرف' }),
  // Honeypot field for bot protection
  website_field: z.string().max(0, { message: 'Bot detected' }).optional().default(''),
  // Timestamp trap to prevent instant scripted submits (< 2s)
  renderedAt: z.number().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
