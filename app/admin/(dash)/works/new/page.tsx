import React from 'react';
import Link from 'next/link';
import { ImagePlus, Save } from 'lucide-react';

export const metadata = { title: 'بابادو — إضافة عمل' };

export default function AdminAddWorkPage() {
  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1 className="adm-page-title">إضافة عمل</h1>
          <p className="adm-page-sub">ارفع ثلاث صور للعمل، واكتب اسم النشاط، وأضف شعاره.</p>
        </div>
      </div>

      <section className="adm-card">
        <form className="adm-form">
          <div className="adm-field">
            <span className="adm-label">صور العمل <span>(ثلاث صور)</span></span>
            <div className="adm-slots">
              {[1, 2, 3].map((slot) => (
                <div className="adm-slot" role="button" tabIndex={0} key={slot}>
                  <ImagePlus size={20} aria-hidden="true" />
                  <span>صورة {slot}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="adm-field">
            <label className="adm-label" htmlFor="work-name">
              اسم العمل
            </label>
            <input
              className="adm-input"
              id="work-name"
              name="name"
              type="text"
              placeholder="مثال: مكتبة سرور"
            />
          </div>

          <div className="adm-field">
            <span className="adm-label">شعار النشاط</span>
            <div className="adm-logo-slot">
              <div className="adm-slot" role="button" tabIndex={0}>
                <ImagePlus size={18} aria-hidden="true" />
                <span>الشعار</span>
              </div>
              <p className="adm-note">شعار بخلفية شفافة أو بيضاء، مربّع أو أفقي.</p>
            </div>
          </div>

          <div className="adm-form-actions">
            <button type="button" className="adm-btn adm-btn-primary">
              <Save size={16} aria-hidden="true" />
              حفظ العمل
            </button>
            <Link href="/admin/works" className="adm-btn adm-btn-ghost">
              إلغاء
            </Link>
          </div>

          <p className="adm-note">هذه معاينة تصميم فقط، ولن يتم حفظ العمل في هذه النسخة.</p>
        </form>
      </section>
    </>
  );
}
