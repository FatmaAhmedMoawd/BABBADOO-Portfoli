import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { AdminNav, type AdminSection } from '@/admin/ui/AdminNav';
import { adminAccount } from '@/admin/data';

export const AdminShell: React.FC<{ active: AdminSection; children: React.ReactNode }> = ({
  active,
  children,
}) => (
  <div className="adm-shell">
    <aside className="adm-side">
      <div className="adm-brand">
        <Image
          className="adm-brand-mark"
          src="/brand/babbadoo-logo.webp"
          alt="شعار بابادو"
          width={34}
          height={44}
        />
        <div>
          <span className="adm-brand-name">بابادو</span>
          <span className="adm-brand-sub">لوحة التحكم</span>
        </div>
      </div>

      <AdminNav active={active} />

      <p className="adm-side-foot">معاينة تصميم. لا يتم حفظ أي بيانات في هذه النسخة.</p>
    </aside>

    <div className="adm-main">
      <header className="adm-topbar">
        <div className="adm-topbar-user">
          <span className="adm-avatar" aria-hidden="true">
            {adminAccount.initial}
          </span>
          <span>{adminAccount.name}</span>
        </div>

        <div className="adm-topbar-actions">
          <span className="adm-preview-tag">معاينة تصميم</span>
          <Link href="/admin/login" className="adm-btn adm-btn-ghost adm-btn-sm">
            <LogOut size={15} aria-hidden="true" />
            خروج
          </Link>
        </div>
      </header>

      <main className="adm-content">{children}</main>
    </div>
  </div>
);
