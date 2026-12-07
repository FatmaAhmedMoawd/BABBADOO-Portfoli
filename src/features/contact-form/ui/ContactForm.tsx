'use client';

import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  RotateCcw,
  Send,
} from 'lucide-react';
import { contactFormSchema, type ContactFormData } from '../model/schema';
import { contactContentAr } from '@/shared/content/ar/contact';
import { Button } from '@/shared/ui/Button';
import { RevealGroup, RevealItem } from '@/shared/ui/Reveal';
import { cn } from '@/shared/lib/cn';

export interface ContactFormProps {
  initialRequestType?: 'join' | 'branding' | 'collab' | 'other';
  surface?: 'dark' | 'light';
  className?: string;
}

const EASE_CALM = [0.16, 1, 0.3, 1] as const;

/** Babbadoo WhatsApp line that receives the form requests. */
const WHATSAPP_NUMBER = '201026370649';

export const ContactForm: React.FC<ContactFormProps> = ({
  initialRequestType = 'join',
  surface = 'dark',
  className,
}) => {
  const isLight = surface === 'light';
  const prefersReducedMotion = useReducedMotion() ?? false;
  const renderedAtRef = useRef<number>(0);

  const [formData, setFormData] = useState<Omit<ContactFormData, 'renderedAt'>>({
    name: '',
    contactMethod: '',
    businessName: '',
    city: '',
    requestType: initialRequestType,
    message: '',
    website_field: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [hasValidationError, setHasValidationError] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    renderedAtRef.current = Date.now();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => {
        const next = { ...prev, [name]: undefined };
        const stillHasErrors = Object.values(next).some(Boolean);
        if (!stillHasErrors) {
          setHasValidationError(false);
        }
        return next;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setErrors({});
    setHasValidationError(false);

    const fullPayload: ContactFormData = {
      ...formData,
      renderedAt: renderedAtRef.current,
    };

    const result = contactFormSchema.safeParse(fullPayload);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ContactFormData, string>> = {};
      let firstInvalidField: string | null = null;
      result.error.issues.forEach((issue) => {
        const fieldName = issue.path[0] as keyof ContactFormData;
        if (fieldName && !fieldErrors[fieldName]) {
          fieldErrors[fieldName] = issue.message;
          if (!firstInvalidField) {
            firstInvalidField = String(fieldName);
          }
        }
      });
      setErrors(fieldErrors);
      setHasValidationError(true);
      if (firstInvalidField) {
        const el = document.getElementById(firstInvalidField);
        el?.focus({ preventScroll: true });
      }
      return;
    }

    setStatus('submitting');

    // The request leaves through WhatsApp, prefilled with what she just wrote.
    const requestTypeLabel =
      contactContentAr.form.fields.requestType.options.find(
        (opt) => opt.value === result.data.requestType
      )?.label.text ?? result.data.requestType;

    const lines = [
      'طلب جديد من موقع بابادو',
      '',
      `الاسم: ${result.data.name}`,
      `وسيلة التواصل: ${result.data.contactMethod}`,
      `اسم النشاط: ${result.data.businessName?.trim() || '—'}`,
      `المدينة: ${result.data.city}`,
      `نوع الطلب: ${requestTypeLabel}`,
      '',
      'التفاصيل:',
      result.data.message,
    ];

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;

    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!opened) window.location.href = whatsappUrl;
    setStatus('success');
  };

  const resetForm = () => {
    setStatus('idle');
    setErrorMessage('');
    setErrors({});
    setHasValidationError(false);
    renderedAtRef.current = Date.now();
    setFormData({
      name: '',
      contactMethod: '',
      businessName: '',
      city: '',
      requestType: initialRequestType,
      message: '',
      website_field: '',
    });
  };

  if (status === 'success') {
    return (
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: EASE_CALM }}
        className={cn(
          'relative overflow-hidden p-7 sm:p-10 lg:p-12 rounded-[22px] border text-center space-y-5',
          isLight
            ? 'bg-[#FAF7F2] border-[#E7CD7B]/50 shadow-[0_20px_50px_-24px_rgba(24,22,21,0.12)]'
            : 'bg-[#161415] border-[#E7CD7B]/35 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]',
          className
        )}
        role="alert"
        aria-live="polite"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#E7CD7B]/80 to-transparent"
        />

        <div
          className={cn(
            'w-14 h-14 mx-auto rounded-2xl border flex items-center justify-center',
            isLight
              ? 'bg-[#E7CD7B]/20 border-[#B57A34]/35 text-[#8A5A1E]'
              : 'bg-[#E7CD7B]/15 border-[#E7CD7B]/45 text-[#E7CD7B]'
          )}
        >
          <CheckCircle2 className="w-7 h-7" strokeWidth={2} aria-hidden="true" />
        </div>

        <div className="space-y-2.5 max-w-md mx-auto">
          <h3
            className={cn(
              'text-xl sm:text-2xl font-bold tracking-tight',
              isLight ? 'text-[#181615]' : 'text-[#FFFFFF]'
            )}
          >
            افتح واتساب وابعت الرسالة
          </h3>
          <p
            className={cn(
              'text-sm sm:text-base leading-relaxed',
              isLight ? 'text-zinc-600' : 'text-[#E0DDDC]/85'
            )}
          >
            {contactContentAr.form.success.text}
          </p>
        </div>

        <div className="pt-2 flex justify-center">
          <Button
            type="button"
            variant="outline"
            surface={surface}
            size="md"
            onClick={resetForm}
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>إرسال رسالة أخرى</span>
          </Button>
        </div>
      </motion.div>
    );
  }

  const { fields } = contactContentAr.form;

  const labelClass = cn(
    'flex items-center justify-between gap-2 text-sm font-semibold',
    isLight ? 'text-[#181615]' : 'text-[#FFFFFF]'
  );

  const requiredBadgeClass = cn(
    'text-xs font-bold',
    isLight ? 'text-[#B57A34]' : 'text-[#E7CD7B]'
  );

  const inputBaseClass = cn(
    'w-full min-h-[48px] sm:min-h-[50px] px-4 py-3 rounded-xl border text-base sm:text-[15px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
    isLight
      ? 'bg-white text-[#181615] placeholder:text-zinc-400 focus:outline-none focus:border-[#B57A34] focus:ring-4 focus:ring-[#E7CD7B]/30 focus-visible:outline-none'
      : 'bg-[#0A0A0A] text-[#FFFFFF] placeholder:text-[#E0DDDC]/40 focus:outline-none focus:border-[#E7CD7B] focus:ring-4 focus:ring-[#E7CD7B]/20 focus-visible:outline-none'
  );

  const inputIdleBorder = isLight
    ? 'border-[#E0DDDC] hover:border-[#B57A34]/65'
    : 'border-[#E7CD7B]/20 hover:border-[#E7CD7B]/55';

  const inputErrorBorder = isLight
    ? 'border-red-500/80 hover:border-red-600 focus:border-red-600 focus:ring-red-500/15'
    : 'border-red-400/75 hover:border-red-400 focus:border-red-400 focus:ring-red-500/20';

  const errorTextClass = cn(
    'flex items-center gap-1.5 text-xs font-medium pt-0.5',
    isLight ? 'text-red-700' : 'text-red-300'
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        'relative overflow-hidden p-5 sm:p-8 lg:p-10 rounded-[22px] border space-y-5 sm:space-y-6 text-start',
        isLight
          ? 'bg-[#FAF7F2] border-[#E7CD7B]/40 shadow-[0_20px_50px_-24px_rgba(24,22,21,0.10)]'
          : 'bg-[#161415] border-[#E7CD7B]/25 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]',
        className
      )}
    >
      {/* Subtle Top Golden Hairline Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#E7CD7B]/75 to-transparent"
      />

      {/* Honeypot field (hidden from screen reader and visual layout) */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website_field">Leave this empty</label>
        <input
          id="website_field"
          type="text"
          name="website_field"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website_field}
          onChange={handleChange}
        />
      </div>

      {/* Animated Status Alerts: Server Error or Client Validation Summary */}
      <AnimatePresence mode="wait">
        {status === 'error' && errorMessage && (
          <motion.div
            key="server-error"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EASE_CALM }}
            className={cn(
              'flex items-start gap-3 p-4 rounded-xl border text-sm',
              isLight
                ? 'bg-[#FEF2F2] border-red-200 text-red-900'
                : 'bg-red-950/40 border-red-500/35 text-red-100'
            )}
            role="alert"
            aria-live="polite"
          >
            <span
              className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                isLight ? 'bg-red-100 text-red-700' : 'bg-red-500/20 text-red-300'
              )}
            >
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="space-y-0.5 min-w-0">
              <p className="font-bold text-sm">تعذّر إرسال الرسالة</p>
              <p className={cn('text-xs sm:text-[13px] leading-relaxed', isLight ? 'text-red-700' : 'text-red-200/90')}>
                {errorMessage}
              </p>
            </div>
          </motion.div>
        )}

        {status !== 'error' && hasValidationError && (
          <motion.div
            key="validation-error"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EASE_CALM }}
            className={cn(
              'flex items-start gap-3 p-4 rounded-xl border text-sm',
              isLight
                ? 'bg-amber-50/90 border-[#B57A34]/35 text-[#181615]'
                : 'bg-[#E7CD7B]/10 border-[#E7CD7B]/35 text-[#FFFFFF]'
            )}
            role="alert"
            aria-live="polite"
          >
            <span
              className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                isLight
                  ? 'bg-[#E7CD7B]/35 text-[#8A5A1E]'
                  : 'bg-[#E7CD7B]/20 text-[#E7CD7B]'
              )}
            >
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="space-y-0.5 min-w-0">
              <p className="font-bold text-sm">يرجى مراجعة البيانات المطلوبة</p>
              <p className={cn('text-xs sm:text-[13px] leading-relaxed', isLight ? 'text-zinc-600' : 'text-[#E0DDDC]/80')}>
                تأكد من استكمال الحقول الموضحة بالأسفل بشكل صحيح قبل الإرسال.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <RevealGroup stagger={0.06} className="space-y-5 sm:space-y-6">
        {/* Field: Name */}
        <RevealItem variant="fromBottom" duration={0.38} className="space-y-2 min-w-0">
        <label htmlFor="name" className={labelClass}>
          <span>
            {fields.name.label.text}{' '}
            <span className={requiredBadgeClass} aria-hidden="true">
              *
            </span>
          </span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          placeholder={fields.name.placeholder.text}
          className={cn(inputBaseClass, errors.name ? inputErrorBorder : inputIdleBorder)}
        />
        {errors.name && (
          <p id="name-error" className={errorTextClass}>
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.name}</span>
          </p>
        )}
        </RevealItem>

        {/* Field: Contact Method */}
        <RevealItem variant="fromBottom" duration={0.38} className="space-y-2 min-w-0">
        <label htmlFor="contactMethod" className={labelClass}>
          <span>
            {fields.contactMethod.label.text}{' '}
            <span className={requiredBadgeClass} aria-hidden="true">
              *
            </span>
          </span>
        </label>
        <input
          id="contactMethod"
          name="contactMethod"
          type="text"
          required
          dir="ltr"
          value={formData.contactMethod}
          onChange={handleChange}
          aria-invalid={!!errors.contactMethod}
          aria-describedby={errors.contactMethod ? 'contactMethod-error' : undefined}
          placeholder={fields.contactMethod.placeholder.text}
          className={cn(
            inputBaseClass,
            'text-start',
            errors.contactMethod ? inputErrorBorder : inputIdleBorder
          )}
        />
        {errors.contactMethod && (
          <p id="contactMethod-error" className={errorTextClass}>
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.contactMethod}</span>
          </p>
        )}
        </RevealItem>

        {/* Grid: Business Name (Optional) & City (Required) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <RevealItem variant="fromBottom" duration={0.38} className="space-y-2 min-w-0">
          <label htmlFor="businessName" className={labelClass}>
            <span>
              اسم النشاط أو المؤسسة{' '}
              <span
                className={cn(
                  'text-xs font-normal',
                  isLight ? 'text-zinc-500' : 'text-[#E0DDDC]/65'
                )}
              >
                (اختياري)
              </span>
            </span>
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            value={formData.businessName}
            onChange={handleChange}
            placeholder={fields.businessName.placeholder.text}
            className={cn(inputBaseClass, inputIdleBorder)}
          />
          </RevealItem>

          <RevealItem variant="fromBottom" duration={0.38} className="space-y-2 min-w-0">
          <label htmlFor="city" className={labelClass}>
            <span>
              {fields.city.label.text}{' '}
              <span className={requiredBadgeClass} aria-hidden="true">
                *
              </span>
            </span>
          </label>
          <input
            id="city"
            name="city"
            type="text"
            required
            value={formData.city}
            onChange={handleChange}
            aria-invalid={!!errors.city}
            aria-describedby={errors.city ? 'city-error' : undefined}
            placeholder={fields.city.placeholder.text}
            className={cn(inputBaseClass, errors.city ? inputErrorBorder : inputIdleBorder)}
          />
          {errors.city && (
            <p id="city-error" className={errorTextClass}>
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.city}</span>
            </p>
          )}
          </RevealItem>
        </div>

        {/* Field: Request Type */}
        <RevealItem variant="fromBottom" duration={0.38} className="space-y-2 min-w-0">
        <label htmlFor="requestType" className={labelClass}>
          <span>
            {fields.requestType.label.text}{' '}
            <span className={requiredBadgeClass} aria-hidden="true">
              *
            </span>
          </span>
        </label>
        <div className="relative">
          <select
            id="requestType"
            name="requestType"
            value={formData.requestType}
            onChange={handleChange}
            className={cn(
              inputBaseClass,
              'appearance-none pe-11 cursor-pointer',
              inputIdleBorder
            )}
          >
            {fields.requestType.options.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                className={isLight ? 'bg-white text-[#181615]' : 'bg-[#0A0A0A] text-[#FFFFFF]'}
              >
                {opt.label.text}
              </option>
            ))}
          </select>
          <ChevronDown
            className={cn(
              'pointer-events-none w-4 h-4 absolute top-1/2 -translate-y-1/2 end-4',
              isLight ? 'text-[#B57A34]' : 'text-[#E7CD7B]'
            )}
            aria-hidden="true"
          />
        </div>
        </RevealItem>

        {/* Field: Message */}
        <RevealItem variant="fromBottom" duration={0.38} className="space-y-2 min-w-0">
        <label htmlFor="message" className={labelClass}>
          <span>
            {fields.message.label.text}{' '}
            <span className={requiredBadgeClass} aria-hidden="true">
              *
            </span>
          </span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          placeholder={fields.message.placeholder.text}
          className={cn(
            inputBaseClass,
            'min-h-[128px] py-3.5 leading-relaxed resize-y',
            errors.message ? inputErrorBorder : inputIdleBorder
          )}
        />
        {errors.message && (
          <p id="message-error" className={errorTextClass}>
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
        </RevealItem>

        {/* Submit Action */}
        <RevealItem variant="fromBottom" duration={0.38} className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <Button
          type="submit"
          variant="primary"
          surface={surface}
          size="lg"
          disabled={status === 'submitting'}
          className="w-full sm:w-auto sm:min-w-[210px] rounded-full"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden="true" />
              <span>{contactContentAr.form.submitting.text}</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{contactContentAr.form.submitButton.text}</span>
            </>
          )}
        </Button>

        <p
          className={cn(
            'text-xs text-center sm:text-end',
            isLight ? 'text-zinc-500' : 'text-[#E0DDDC]/60'
          )}
        >
          الحقول المميزة بـ{' '}
          <span className={requiredBadgeClass} aria-hidden="true">
            *
          </span>{' '}
          مطلوبة لإتمام الطلب
        </p>
        </RevealItem>
      </RevealGroup>
    </form>
  );
};
