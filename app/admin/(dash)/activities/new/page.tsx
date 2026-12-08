import React from 'react';
import Link from 'next/link';
import { ImagePlus, Save } from 'lucide-react';
import { adminActivityCategories } from '@/admin/data';

export const metadata = { title: 'بابادو — إضافة نشاط' };

export default function AdminAddActivityPage() {
  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1 className="adm-page-title">إضافة نشاط</h1>
          <p className="adm-page-sub">أضف صورة النشاط واسمه والفئة والتفاصيل التي تظهر للزائر.</p>
        </div>
      </div>

      <section className="adm-card">
        <form className="adm-form">
          <div className="adm-field">
            <span className="adm-label">صورة النشاط</span>
            <div className="adm-dropzone" role="button" tabIndex={0}>
              <ImagePlus size={26} aria-hidden="true" color="#8a6a1f" />
              <span className="adm-dropzone-title">اسحب الصورة هنا أو اضغط للاختيار</span>
              <span className="adm-dropzone-hint">JPG أو PNG، صورة أفقية أو مربعة</span>
            </div>
          </div>

          <div className="adm-field">
            <label className="adm-label" htmlFor="activity-title">
              اسم النشاط
            </label>
            <input
              className="adm-input"
              id="activity-title"
              name="title"
              type="text"
              placeholder="مثال: سوبر ماركت وبقالة"
            />
          </div>

          <div className="adm-field">
            <label className="adm-label" htmlFor="activity-category">
              الفئة
            </label>
            <select className="adm-select" id="activity-category" name="category" defaultValue="">
              <option value="" disabled>
                اختر الفئة
              </option>
              {adminActivityCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="adm-field">
            <label className="adm-label" htmlFor="activity-details">
              التفاصيل
            </label>
            <textarea
              className="adm-textarea"
              id="activity-details"
              name="details"
              placeholder="اكتب وصفًا قصيرًا يوضح ما يقدمه النشاط للعميل."
            />
          </div>

          <div className="adm-form-actions">
            <button type="button" className="adm-btn adm-btn-primary">
              <Save size={16} aria-hidden="true" />
              حفظ النشاط
            </button>
            <Link href="/admin/activities" className="adm-btn adm-btn-ghost">
              إلغاء
            </Link>
          </div>

          <p className="adm-note">هذه معاينة تصميم فقط، ولن يتم حفظ النشاط في هذه النسخة.</p>
        </form>
      </section>
    </>
  );
}
