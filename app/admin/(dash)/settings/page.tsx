import React from 'react';

export const metadata = { title: 'بابادو — الإعدادات' };

export default function AdminSettingsPage() {
  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1 className="adm-page-title">الإعدادات</h1>
          <p className="adm-page-sub">بيانات الدخول وروابط التواصل التي تظهر في الموقع.</p>
        </div>
      </div>

      <section className="adm-card">
        <form className="adm-form">
          <div className="adm-field">
            <label className="adm-label" htmlFor="settings-email">
              بريد الدخول
            </label>
            <input
              className="adm-input"
              id="settings-email"
              name="email"
              type="email"
              placeholder="info@babbadoo.app"
              dir="ltr"
            />
          </div>

          <div className="adm-field">
            <label className="adm-label" htmlFor="settings-password">
              كلمة مرور جديدة
            </label>
            <input
              className="adm-input"
              id="settings-password"
              name="password"
              type="password"
              placeholder="••••••••"
              dir="ltr"
            />
          </div>

          <p className="adm-note">هذه معاينة تصميم فقط. تغيير كلمة المرور يُفعّل بعد ربط اللوحة بقاعدة البيانات.</p>
        </form>
      </section>
    </>
  );
}
