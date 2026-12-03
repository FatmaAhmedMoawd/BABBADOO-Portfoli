'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Clock,
  Compass,
  Info,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  Route,
  Search,
  Store,
  Users,
} from 'lucide-react';

export type MarqueeIconName =
  | 'compass'
  | 'map-pin'
  | 'info'
  | 'store'
  | 'route'
  | 'clock'
  | 'message-circle'
  | 'search'
  | 'award'
  | 'users';

export interface MarqueeItem {
  text: string;
  icon: MarqueeIconName;
}

const MARQUEE_ICONS: Record<
  MarqueeIconName,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  compass: Compass,
  'map-pin': MapPin,
  info: Info,
  store: Store,
  route: Route,
  clock: Clock,
  'message-circle': MessageCircle,
  search: Search,
  award: Award,
  users: Users,
};

const MARQUEE_ICON_COLORS: Record<MarqueeIconName, string> = {
  compass: 'text-cyan-600',
  'map-pin': 'text-amber-600',
  info: 'text-violet-600',
  store: 'text-sky-600',
  route: 'text-emerald-600',
  clock: 'text-amber-700',
  'message-circle': 'text-teal-600',
  search: 'text-indigo-600',
  award: 'text-lime-600',
  users: 'text-emerald-600',
};

interface AboutTrustMarqueeProps {
  trustStatement: string;
  items: readonly MarqueeItem[];
}

export const AboutTrustMarquee: React.FC<AboutTrustMarqueeProps> = ({
  trustStatement,
  items,
}) => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="md:rounded-[var(--radius-m)] md:border md:border-zinc-200 md:bg-gradient-to-b md:from-zinc-50 md:via-white md:to-amber-50/40 md:shadow-xs md:px-8 md:py-7">
      <div className="flex flex-col items-center">
        {/* عبارة الثقة البارزة مع لمسة بابادو الذهبية */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <p className="text-lg sm:text-xl md:text-[1.45rem] font-bold tracking-wide leading-snug text-zinc-900 about-title-gold-sheen text-balance">
            {trustStatement}
          </p>

          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.85,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-3 block h-[2px] w-28 sm:w-40 origin-center rounded-full bg-gradient-to-r from-transparent via-amber-600 to-transparent"
          />
        </motion.div>

        {/* الشريط الأفقي المتحرك بأيقونات متنوعة ومعبّرة */}
        <div
          dir="ltr"
          className="mt-6 md:mt-7 lg:mt-8 relative w-full overflow-hidden marquee-edge-fade py-1"
          aria-label="مميزات منظومة بابادو"
        >
          <div
            data-paused={isPaused ? 'true' : 'false'}
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
            className="flex w-max animate-marquee-track"
          >
            {[0, 1].map((dupIndex) => (
              <ul
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center gap-8 sm:gap-10 pr-8 sm:pr-10"
              >
                {items.map((item, idx) => {
                  const ItemIcon = MARQUEE_ICONS[item.icon];
                  const iconColor = MARQUEE_ICON_COLORS[item.icon];
                  return (
                    <li
                      key={`${dupIndex}-${idx}`}
                      dir="rtl"
                      className="inline-flex items-center gap-2.5 whitespace-nowrap text-xs sm:text-sm font-medium text-zinc-800"
                    >
                      <ItemIcon
                        className={`w-5 h-5 md:w-6 md:h-6 shrink-0 ${iconColor}`}
                        aria-hidden={true}
                      />
                      <span>{item.text}</span>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>

        {/* زر التحكم (تشغيل / إيقاف مؤقت) أسفل الشريط في المنتصف */}
        <div className="mt-6 md:mt-7 lg:mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={
              isPaused ? 'تشغيل الشريط المتحرك' : 'إيقاف الشريط المتحرك مؤقتاً'
            }
            aria-pressed={isPaused}
            title={isPaused ? 'تشغيل' : 'إيقاف مؤقت'}
            className="babado-btn-outlined babado-btn-surface-light w-10 h-10 min-w-[40px] min-h-[40px] rounded-full border border-zinc-300 bg-white hover:border-amber-600 hover:bg-amber-50 text-amber-700 shadow-xs flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            {isPaused ? (
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            ) : (
              <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
