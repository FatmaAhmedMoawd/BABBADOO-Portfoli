import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema } from '@/features/contact-form/model/schema';
import { contactContentAr } from '@/shared/content/ar/contact';
import { flags } from '@/shared/config/flags';

// Simple in-memory rate limiting map: ip -> lastSubmissionTimestamp
const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_WINDOW_MS = 10000; // 10 seconds per IP

export async function POST(req: NextRequest) {
  try {
    if (!flags.contactFormEnabled) {
      return NextResponse.json(
        { success: false, message: contactContentAr.fallbackChannel.notice.text },
        { status: 503 }
      );
    }

    // Rate Limiting by IP
    const clientIp =
      req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      req.headers.get('x-real-ip') ||
      'anonymous';

    const lastTime = rateLimitMap.get(clientIp);
    const now = Date.now();
    if (lastTime && now - lastTime < RATE_LIMIT_WINDOW_MS) {
      return NextResponse.json(
        {
          success: false,
          message: 'يرجى الانتظار بضع ثوانٍ قبل محاولة إرسال رسالة أخرى.',
        },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Zod Schema Validation
    const validationResult = contactFormSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: contactContentAr.form.fieldError.text,
          errors: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Honeypot check: bots fill hidden inputs
    if (data.website_field && data.website_field.length > 0) {
      // Quietly reject bot
      return NextResponse.json({ success: true });
    }

    // Time-trap check: submitted in under 1.5 seconds is automated
    if (data.renderedAt && now - data.renderedAt < 1500) {
      return NextResponse.json(
        { success: false, message: 'طلب غير صالح، يرجى إعادة المحاولة.' },
        { status: 400 }
      );
    }

    // Record rate limit
    rateLimitMap.set(clientIp, now);

    // Optional destination integration (webhook / email / store)
    const destination = process.env.CONTACT_DESTINATION;
    if (destination) {
      // In production, forward to destination endpoint or email service securely
    }

    // Clean logging without any PII (no names, phones, emails, or messages)
    console.info(`[Contact] Request received: type=${data.requestType}, city=${data.city}, timestamp=${new Date().toISOString()}`);

    return NextResponse.json({
      success: true,
      message: contactContentAr.form.success.text,
    });
  } catch {
    // Return sanitized failure
    return NextResponse.json(
      {
        success: false,
        message: contactContentAr.form.sendFailure.text,
      },
      { status: 500 }
    );
  }
}
