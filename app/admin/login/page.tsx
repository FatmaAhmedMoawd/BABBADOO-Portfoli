import React from 'react';
import Image from 'next/image';

export const metadata = { title: 'بابادو — تسجيل الدخول' };

export default function AdminLoginPage() {
  return (
    <main className="adm-login">
      <form className="adm-login-card">
        <div className="adm-login-brand">
          <Image src="/brand/babbadoo-logo.webp" alt="شعار بابادو" width={54} height={68} priority />
          <h1 className="adm-login-title">تسجيل الدخول</h1>
          <p className="adm-login-sub">لوحة تحكم بابادو لإدارة الأنشطة والأعمال والشركاء.</p>
        </div>

        <div className="adm-field">
          <label className="adm-label" htmlFor="admin-email">
            البريد الإلكتروني
          </label>
          <input
            className="adm-input"
            id="admin-email"
            name="email"
            type="email"
            placeholder="name@babbadoo.app"
            autoComplete="username"
            dir="ltr"
          />
        </div>

        <div className="adm-field">
          <label className="adm-label" htmlFor="admin-password">
            كلمة المرور
          </label>
          <input
            className="adm-input"
            id="admin-password"
            name="password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            dir="ltr"
          />
        </div>

        <button type="button" className="adm-btn adm-btn-primary adm-btn-block">
          دخول
        </button>

        <p className="adm-login-foot">
          هذه اللوحة مخصّصة لفريق بابادو فقط. الدخول محمي بكلمة مرور واحدة تُدار من داخل المشروع.
        </p>
      </form>
    </main>
  );
}
