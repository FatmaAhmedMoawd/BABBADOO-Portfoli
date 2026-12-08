import React from 'react';
import { AdminShell } from '@/admin/ui/AdminShell';

export default function AdminSectionLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell active="partners">{children}</AdminShell>;
}
