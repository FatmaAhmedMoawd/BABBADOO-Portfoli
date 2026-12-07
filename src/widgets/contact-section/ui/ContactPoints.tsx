import React from 'react';
import { Camera, Monitor, Palette } from 'lucide-react';
import { contactContentAr } from '@/shared/content/ar/contact';
import { cn } from '@/shared/lib/cn';

const POINT_ICONS = {
  identity: Palette,
  content: Camera,
  website: Monitor,
} as const;

export interface ContactPointsProps {
  className?: string;
}

/** The three service points that sit under the contact cards. */
export const ContactPoints: React.FC<ContactPointsProps> = ({ className }) => {
  const { items } = contactContentAr.points;

  return (
    <div className={cn('grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8', className)}>
      {items.map((item) => {
        const Icon = POINT_ICONS[item.id as keyof typeof POINT_ICONS] ?? Palette;

        return (
          <div key={item.id} className="flex items-center justify-center gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[13px] border border-[#B57A34]/28 bg-[#E7CD7B]/20 text-[#8A5A1E]">
              <Icon className="h-[22px] w-[22px]" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="text-[15px] font-bold leading-snug text-[#181615]">
                {item.title.text}
              </h3>
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#6B655C]">
                {item.description.text}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
