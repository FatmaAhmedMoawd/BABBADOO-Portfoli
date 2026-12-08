'use client';

import React from 'react';
import Image from 'next/image';
import { BUSINESS_CATEGORIES } from '@/widgets/businesses-section/model/activitiesData';

const SHORT_TITLES: Record<string, string> = {
  stationery: 'مكتبات وأدوات',
  mobile: 'موبايلات واكسسوارات',
};

const SIDE_CATEGORIES = [
  { id: 'supermarket', title: 'بقالة', line: 'منتجات يومية وعروض قريبة منك', icon: 'M3 9l1.5-5h15L21 9M4 9v11h16V9M9 20v-6h6v6' },
  { id: 'supermarket', title: 'سوبر ماركت', line: 'أقسام أساسية وتوصيل قريب', icon: 'M3 4h2l2.4 11h10.2L20 7H6.5' },
  { id: 'pharmacy', title: 'صيدليات ورعاية', line: 'ساعات التواجد وأرقام التواصل', icon: 'M12 5v14M5 12h14' },
  { id: 'bakery', title: 'مخابز وحلويات', line: 'أصناف يومية وطلبات المناسبات', icon: 'M4 14a8 6 0 0116 0v4H4z' },
  { id: 'restaurants', title: 'مطاعم وكافيهات', line: 'قوائم الأصناف والحجز والطلب', icon: 'M7 3v8M5 3v5a2 2 0 004 0V3M17 3c-2 2-2 6 0 8v10' },
] as const;

const ACTIVITY_ICONS: Record<string, string> = {
  supermarket: 'M3 4h2l2.4 11h10.2L20 7H6.5',
  pharmacy: 'M12 5v14M5 12h14',
  bakery: 'M4 14a8 6 0 0116 0v4H4z',
  restaurants: 'M7 3v8M5 3v5a2 2 0 004 0V3M17 3c-2 2-2 6 0 8v10',
  stationery: 'M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z',
  mobile: 'M8 3h8v18H8zM11 18h2',
  apparel: 'M6 4l-3 4 3 2v10h12V10l3-2-3-4-3 2h-6z',
  homeware: 'M4 11h16l-1.5 9h-13zM8 11V8a4 4 0 018 0v3',
  autoparts: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z',
  shipping: 'M2 7h12v9H2zM14 10h4l3 3v3h-7M6 19h.01M17 19h.01',
  services: 'M14 6a4 4 0 00-5 5l-6 6 3 3 6-6a4 4 0 005-5l-3 3-2-2z',
  companies: 'M4 8h16v12H4zM9 8V5h6v3',
  jewelry: 'M7 4h10l4 6-9 11L3 10z',
};

const Icon: React.FC<{ d: string }> = ({ d }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

interface Props {
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  onActivity: (e: React.MouseEvent<HTMLAnchorElement>, id: string) => void;
}

export const ActivitiesMegaMenu: React.FC<Props> = ({ onNavigate, onActivity }) => (
  <div
    id="activities-mega-menu"
    className="hidden md:grid text-[#2A2421] absolute inset-x-[-1px] top-full z-50 grid-cols-[270px_1fr_300px] gap-6 rounded-b-2xl border border-t-0 border-[#E9DDBB] bg-white p-6 shadow-[0_24px_60px_rgba(120,90,30,0.18)]"
  >
    <div>
      <h6 className="mb-3 text-xs font-semibold tracking-wide text-[#8A7A5A]">الفئات</h6>
      {SIDE_CATEGORIES.map((c, i) => (
        <a
          key={c.title}
          href={`#activity-${c.id}`}
          onClick={(e) => onActivity(e, c.id)}
          className={`mb-1 flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-[#FBF6EA] ${i === 0 ? 'bg-[#FBF6EA] shadow-[0_2px_10px_rgba(120,90,30,0.1)]' : ''}`}
        >
          <span
            className={`grid h-[38px] w-[38px] flex-none place-items-center rounded-xl border ${i === 0 ? 'border-[#D8A94A] bg-gradient-to-br from-[#F1DA94] to-[#D8A94A] text-[#4A3210]' : 'border-[#E3D3AC] bg-white text-[#B57A34]'}`}
          >
            <Icon d={c.icon} />
          </span>
          <span>
            <b className="block text-[14.5px]">{c.title}</b>
            <small className="mt-0.5 block text-xs text-[#7A6A50] font-medium">{c.line}</small>
          </span>
        </a>
      ))}
    </div>

    <div className="border-x border-[#EFE4C8] px-6">
      <h6 className="mb-3 text-xs font-semibold tracking-wide text-[#8A7A5A]">الأنشطة</h6>
      <div className="grid grid-cols-2 gap-x-5 gap-y-1">
        {BUSINESS_CATEGORIES.map((a) => (
          <a
            key={a.id}
            href={`#activity-${a.id}`}
            onClick={(e) => onActivity(e, a.id)}
            className="flex items-center gap-2.5 whitespace-nowrap rounded-[10px] px-1.5 py-[9px] text-sm font-medium transition-colors hover:bg-[#FBF6EA] hover:text-[#8A5A1F]"
          >
            <span className="grid place-items-center text-[#B57A34]">
              <Icon d={ACTIVITY_ICONS[a.id] ?? ACTIVITY_ICONS.services} />
            </span>
            {SHORT_TITLES[a.id] ?? a.title}
          </a>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-start gap-5 border-t border-[#EFE4C8] pt-4 text-[12.5px] text-[#7A6A50] font-medium">
        <span className="whitespace-nowrap">كل رابط بينقلك لقسمه في الصفحة</span>
        <a
          href="#contact"
          onClick={(e) => onNavigate(e, '#contact')}
          className="whitespace-nowrap rounded-full border border-[#E0CFA2] bg-white px-5 py-2 text-[13.5px] font-semibold text-[#2A2421] hover:border-[#B57A34]"
        >
          عندك نشاط؟ عّرفنا بيه
        </a>
      </div>
    </div>

    <a
      href="#businesses"
      onClick={(e) => onNavigate(e, '#businesses')}
      className="flex flex-col overflow-hidden rounded-2xl border border-[#E3D3AC] bg-[#FBF6EA] text-center"
    >
      <Image src="/assets/categories/04-restaurants.webp" alt="" width={672} height={504} className="h-[270px] w-full object-cover" />
      <div className="p-4">
        <p className="text-base font-bold leading-relaxed">اكتشف الأنشطة القريبة منك في مكان واحد</p>
        <span className="mt-2.5 inline-block text-[13px] font-bold text-[#8A5A1F]">تصفح كل الأنشطة ←</span>
      </div>
    </a>
  </div>
);
