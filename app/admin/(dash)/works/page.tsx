import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { adminWorks } from '@/admin/data';

export const metadata = { title: 'بابادو — الأعمال' };

export default function AdminWorksPage() {
  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1 className="adm-page-title">الأعمال</h1>
          <p className="adm-page-sub">أعمال بابادو مع كل شريك: ثلاث صور وشعار واسم النشاط.</p>
        </div>
        <Link href="/admin/works/new" className="adm-btn adm-btn-primary">
          <Plus size={17} aria-hidden="true" />
          إضافة عمل
        </Link>
      </div>

      <section className="adm-card" aria-label="قائمة الأعمال">
        <div className="adm-list-head adm-row-works">
          <span>الصور</span>
          <span>العمل</span>
          <span>إجراءات</span>
        </div>

        {adminWorks.map((work) => (
          <div className="adm-row adm-row-works" key={work.id}>
            <div className="adm-thumb-row">
              {work.photos.map((photo, index) => (
                <Image
                  className="adm-thumb-sm"
                  key={photo}
                  src={photo}
                  alt=""
                  width={52}
                  height={52}
                  aria-hidden={index > 0}
                />
              ))}
            </div>
            <div>
              <p className="adm-row-title">{work.name}</p>
              <p className="adm-row-meta">
                {work.photos.length} صور — {work.summary}
              </p>
            </div>
            <div className="adm-row-actions">
              <button type="button" className="adm-icon-btn" aria-label={`تعديل ${work.name}`}>
                <Pencil size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="adm-icon-btn"
                data-danger="true"
                aria-label={`حذف ${work.name}`}
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}

        <p className="adm-list-foot">{adminWorks.length} عمل معروض.</p>
      </section>
    </>
  );
}
