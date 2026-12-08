import React from 'react';
import Link from 'next/link';
import { ImagePlus, Save } from 'lucide-react';

export const metadata = { title: 'بابادو — إضافة شريك' };

export default function AdminAddPartnerPage() {
  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1 className="adm-page-title">إضافة شريك</h1>
          <p className="adm-page-sub">شعار الشريك واسمه والرابط الذي يفتحه الزائر.</p>
        </div>
      </div>

      <section className="adm-card">
        <form className="adm-form">
          <div className="adm-field">
            <span className="adm-label">شعار الشريك</span>
            <div className="adm-logo-slot">
              <div className="adm-slot" role="button" tabIndex={0}>
                <ImagePlus size={18} aria-hidden="true" />
                <span>الشعار</span>
              </div>
              <p className="adm-note">شعار بخلفية شفافة أو بيضاء، يظهر داخل دائرة على الموقع.</p>
            </div>
          </div>

          <div className="adm-field">
            <label className="adm-label" htmlFor="partner-name">
              اسم الشريك
            </label>
            <input
              className="adm-input"
              id="partner-name"
              name="name"
              type="text"
              placeholder="مثال: لافندر"
            />
          </div>

          <div className="adm-field">
            <label className="adm-label" htmlFor="partner-link">
              الرابط
            </label>
            <input
              className="adm-input"
              id="partner-link"
              name="link"
              type="url"
              placeholder="https://"
              dir="ltr"
            />
          </div>

          <div className="adm-form-actions">
            <button type="button" className="adm-btn adm-btn-primary">
              <Save size={16} aria-hidden="true" />
              حفظ الشريك
            </button>
            <Link href="/admin/partners" className="adm-btn adm-btn-ghost">
              إلغاء
            </Link>
          </div>

          <p className="adm-note">هذه معاينة تصميم فقط، ولن يتم حفظ الشريك في هذه النسخة.</p>
        </form>
      </section>
    </>
  );
}
