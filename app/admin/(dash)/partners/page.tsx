import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { adminPartners } from '@/admin/data';

export const metadata = { title: 'بابادو — شركاء بابادو' };

export default function AdminPartnersPage() {
  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1 className="adm-page-title">شركاء بابادو</h1>
          <p className="adm-page-sub">الشركاء الظاهرون في قسم «خدمات الشركاء» على الموقع.</p>
        </div>
        <Link href="/admin/partners/new" className="adm-btn adm-btn-primary">
          <Plus size={17} aria-hidden="true" />
          إضافة شريك
        </Link>
      </div>

      <section className="adm-card" aria-label="قائمة الشركاء">
        <div className="adm-list-head adm-row-partners">
          <span>الشعار</span>
          <span>الشريك</span>
          <span>الرابط</span>
          <span>إجراءات</span>
        </div>

        {adminPartners.map((partner) => (
          <div className="adm-row adm-row-partners" key={partner.id}>
            <span className="adm-logo-plate">
              <Image src={partner.logo} alt="" width={56} height={56} />
            </span>
            <div>
              <p className="adm-row-title">{partner.name}</p>
              <p className="adm-row-meta">{partner.summary}</p>
            </div>
            <div className="adm-row-link">
              <span className="adm-link">{partner.link}</span>
            </div>
            <div className="adm-row-actions">
              <button type="button" className="adm-icon-btn" aria-label={`تعديل ${partner.name}`}>
                <Pencil size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="adm-icon-btn"
                data-danger="true"
                aria-label={`حذف ${partner.name}`}
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}

        <p className="adm-list-foot">{adminPartners.length} شركاء معروضون.</p>
      </section>
    </>
  );
}
