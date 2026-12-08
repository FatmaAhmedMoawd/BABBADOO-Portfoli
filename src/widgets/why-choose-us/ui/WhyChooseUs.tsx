import React from 'react';
import { Reveal } from '@/shared/ui/Reveal';
import { REASONS } from '../model/reasonsData';

const PIN_TONES = ['#C99A3F', '#B57A34', '#E0BB63', '#9A6A2A'];
const PANEL_TONES = ['#FBF1DC', '#F7EBD0', '#FBF1DC', '#F7EBD0'];
const TILTS = [
  'rotate-[2.5deg] lg:rotate-[2deg]',
  '-rotate-[2.5deg] lg:-rotate-[3deg]',
  'rotate-[2.5deg] lg:-rotate-[2deg]',
  '-rotate-[2.5deg] lg:rotate-[3deg]',
];
// desktop placement inside a 920 x 640 board (RTL: card 1 on the right)
const DESKTOP_POS = [
  'lg:right-[18px] lg:top-0',
  'lg:left-[18px] lg:top-[70px]',
  'lg:right-[18px] lg:top-[300px]',
  'lg:left-[18px] lg:top-[385px]',
];

const Pin: React.FC<{ color: string }> = ({ color }) => (
  <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 block h-6 w-6 -translate-x-1/2">
    <span className="absolute inset-0 rounded-full shadow-[0_5px_8px_rgba(90,64,20,0.35)]" style={{ background: `radial-gradient(circle at 35% 30%, #FFF4CF 0%, ${color} 55%, #7A5220 130%)` }} />
    <span className="absolute left-[6px] top-[5px] h-1.5 w-1.5 rounded-full bg-white/70" />
  </span>
);

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-us"
      className="relative overflow-x-clip border-t border-zinc-200/80 bg-[#FAF6EE] py-14 text-[#1E1B1A] scroll-mt-24 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_43px,rgba(181,122,52,0.08)_43px,rgba(181,122,52,0.08)_44px)]"
      />
      <div className="babbadoo-container relative px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <Reveal variant="fromBottom" duration={0.4}>
            <h2 className="text-2xl font-bold leading-tight text-balance sm:text-3xl lg:text-[2.35rem]">
              ليه تختارنا
            </h2>
          </Reveal>
          <Reveal variant="fromBottom" duration={0.4} delay={0.06}>
            <p className="text-sm leading-relaxed text-zinc-600 text-balance sm:text-base">
              أربع حاجات بتفرق لما تكون بتدور على نشاط، أو بتحاول نشاطك يظهر للناس.
            </p>
          </Reveal>
        </div>

        <div className="relative mx-auto mt-12 flex max-w-[380px] flex-col gap-16 sm:max-w-[420px] lg:mt-14 lg:block lg:h-[640px] lg:max-w-[920px]">
          {/* dashed connectors, desktop only */}
          <svg
            aria-hidden="true"
            viewBox="0 0 920 640"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            fill="none"
          >
            <g stroke="#9C8A66" strokeWidth="3" strokeLinecap="round" strokeDasharray="9 11" opacity="0.75">
              <path d="M534 100 C 490 96, 440 130, 392 165" />
              <path d="M250 252 C 280 345, 430 335, 534 388" />
              <path d="M534 468 C 490 500, 440 500, 392 485" />
            </g>
          </svg>

          {REASONS.map((reason, index) => (
            <Reveal
              key={reason.id}
              variant="fromBottom"
              duration={0.4}
              delay={index * 0.06}
              className={`relative lg:absolute lg:w-[370px] ${DESKTOP_POS[index]}`}
            >
              {index < REASONS.length - 1 && (
                <svg aria-hidden="true" viewBox="0 0 300 64" preserveAspectRatio="none" className="pointer-events-none absolute left-1/2 top-full h-16 w-[78%] -translate-x-1/2 lg:hidden" fill="none">
                  <path
                    d={index % 2 === 0 ? 'M250 4 C 250 36, 50 28, 50 60' : 'M50 4 C 50 36, 250 28, 250 60'}
                    stroke="#9C8A66" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 10" opacity="0.8"
                  />
                </svg>
              )}
              <div className={`relative rounded-[22px] border border-black/[0.05] bg-white p-3 shadow-[0_22px_40px_-24px_rgba(90,64,20,0.55)] ${TILTS[index]}`}>
                <Pin color={PIN_TONES[index]} />
                <div className="rounded-[16px] px-5 pb-5 pt-4" style={{ backgroundColor: PANEL_TONES[index] }}>
                  <span className="text-[15px] font-semibold text-[#B57A34]">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="mt-1 text-[19px] font-extrabold leading-snug text-[#1E1B1A] sm:text-[21px]">{reason.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.75] text-[#5A514D] font-medium sm:text-sm">{reason.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
