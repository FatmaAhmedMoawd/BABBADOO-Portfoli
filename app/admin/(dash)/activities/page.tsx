import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { adminActivities } from '@/admin/data';

export const metadata = { title: 'بابادو — الأنشطة' };

export default function AdminActivitiesPage() {
  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1 className="adm-page-title">الأنشطة</h1>
          <p className="adm-page-sub">كل فئات الأنشطة الظاهرة في قسم «بابادو للأنشطة» على الموقع.</p>
        </div>
        <Link href="/admin/activities/new" className="adm-btn adm-btn-primary">
          <Plus size={17} aria-hidden="true" />
          إضافة نشاط
        </Link>
      </div>

      <section className="adm-card" aria-label="قائمة الأنشطة">
        <div className="adm-list-head">
          <span>الصورة</span>
          <span>النشاط</span>
          <span>الفئة</span>
          <span>إجراءات</span>
        </div>

        {adminActivities.map((activity) => (
          <div className="adm-row" key={activity.id}>
            <Image
              className="adm-thumb"
              src={activity.imageSrc}
              alt=""
              width={56}
              height={56}
            />
            <div>
              <p className="adm-row-title">{activity.title}</p>
              <p className="adm-row-meta">{activity.details}</p>
            </div>
            <span className="adm-chip">{activity.category}</span>
            <div className="adm-row-actions">
              <button
                type="button"
                className="adm-icon-btn"
                aria-label={`تعديل ${activity.title}`}
              >
                <Pencil size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="adm-icon-btn"
                data-danger="true"
                aria-label={`حذف ${activity.title}`}
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}

        <p className="adm-list-foot">
          {adminActivities.length} نشاط، بنفس ترتيب الأقسام على الموقع.
        </p>
      </section>
    </>
  );
}
