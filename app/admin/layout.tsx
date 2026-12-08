import type { Metadata } from 'next';
import './admin.css';

export const metadata: Metadata = {
  title: 'بابادو — لوحة التحكم',
  description: 'لوحة تحكم بابادو لإدارة الأنشطة والأعمال والشركاء.',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="adm">{children}</div>;
}
