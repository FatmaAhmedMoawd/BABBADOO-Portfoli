import React from 'react';
import Link from 'next/link';
import { Handshake, Images, LayoutGrid, Settings } from 'lucide-react';

export type AdminSection = 'activities' | 'works' | 'partners' | 'settings';

const ITEMS = [
  { section: 'activities', href: '/admin/activities', label: 'الأنشطة', Icon: LayoutGrid },
  { section: 'works', href: '/admin/works', label: 'الأعمال', Icon: Images },
  { section: 'partners', href: '/admin/partners', label: 'شركاء بابادو', Icon: Handshake },
  { section: 'settings', href: '/admin/settings', label: 'الإعدادات', Icon: Settings },
] as const;

/**
 * Plain server component on purpose: the preview needs no client JavaScript,
 * and keeping /admin free of client components leaves the public pages' bundle
 * and markup untouched. The active item is passed down by each section layout.
 */
export const AdminNav: React.FC<{ active: AdminSection }> = ({ active }) => (
  <nav className="adm-nav" aria-label="أقسام لوحة التحكم">
    {ITEMS.map(({ section, href, label, Icon }) => {
      const isActive = section === active;
      return (
        <Link
          key={section}
          href={href}
          className="adm-nav-item"
          data-active={isActive ? 'true' : 'false'}
          aria-current={isActive ? 'page' : undefined}
        >
          <Icon size={17} aria-hidden="true" />
          <span>{label}</span>
        </Link>
      );
    })}
  </nav>
);
