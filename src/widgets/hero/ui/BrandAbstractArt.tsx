import React from 'react';
import Image from 'next/image';

export const BrandAbstractArt: React.FC = () => {
  return (
    <div className="relative w-full max-w-[420px] aspect-square mx-auto flex items-center justify-center select-none">
      {/* Ambient background gold glow */}
      <div className="absolute inset-0 rounded-full bg-[#E7CD7B]/10 blur-3xl scale-95" />
      <div className="absolute inset-8 rounded-full bg-[#B57A34]/15 blur-2xl" />

      {/* Outer framing card with luxury dark glass aesthetic */}
      <div className="relative z-10 w-full h-full rounded-[var(--radius-l)] bg-gradient-to-b from-[#231F20]/95 via-[#1a1718]/90 to-[#030404]/95 border border-[#E7CD7B]/30 shadow-2xl backdrop-blur-sm flex flex-col items-center justify-center p-8 sm:p-12 overflow-hidden group">
        {/* Subtle decorative golden corner accents */}
        <div className="absolute top-4 start-4 w-5 h-5 border-t border-s border-[#E7CD7B]/40 rounded-tl-sm pointer-events-none" />
        <div className="absolute top-4 end-4 w-5 h-5 border-t border-e border-[#E7CD7B]/40 rounded-tr-sm pointer-events-none" />
        <div className="absolute bottom-4 start-4 w-5 h-5 border-b border-s border-[#E7CD7B]/40 rounded-bl-sm pointer-events-none" />
        <div className="absolute bottom-4 end-4 w-5 h-5 border-b border-e border-[#E7CD7B]/40 rounded-br-sm pointer-events-none" />

        {/* Subtle concentric circles in background */}
        <div className="absolute inset-10 rounded-full border border-[#E7CD7B]/10 pointer-events-none" />
        <div className="absolute inset-20 rounded-full border border-[#E7CD7B]/15 pointer-events-none" />

        {/* The Official BABBADOO Gold Monogram Logo */}
        <div className="relative z-20 flex items-center justify-center h-full w-full py-4 transition-transform duration-500 group-hover:scale-105">
          <Image
            src="/brand/babbadoo-logo.png"
            alt="شعار بابادو الرسمي"
            width={514}
            height={800}
            priority={true}
            className="h-full w-auto max-h-[260px] sm:max-h-[300px] object-contain drop-shadow-[0_12px_24px_rgba(231,205,123,0.25)]"
          />
        </div>

        {/* Brand name and city subtitle below logo */}
        <div className="relative z-20 pt-4 flex items-center gap-2 text-xs font-semibold text-[#E7CD7B] tracking-wider">
          <span>BABBADOO</span>
          <span aria-hidden="true" className="text-[#E7CD7B]/50">·</span>
          <span className="text-[#E0DDDC]">الزقازيق</span>
        </div>
      </div>
    </div>
  );
};
