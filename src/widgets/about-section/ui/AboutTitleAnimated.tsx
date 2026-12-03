'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface AboutTitleAnimatedProps {
  title: string;
}

export const AboutTitleAnimated: React.FC<AboutTitleAnimatedProps> = ({
  title,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <div className="inline-flex flex-col items-start gap-3">
      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-zinc-900 leading-tight text-balance about-title-gold-sheen">
        {title}
      </h2>

      <motion.span
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={prefersReducedMotion ? undefined : { scaleX: 1, opacity: 1 }}
        animate={prefersReducedMotion ? { scaleX: 1, opacity: 1 } : undefined}
        viewport={{ once: true, amount: 'some', margin: '0px 0px -10% 0px' }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
        }
        className="block h-[2px] w-20 sm:w-24 origin-right rounded-full bg-gradient-to-l from-amber-600 via-amber-500/70 to-transparent"
      />
    </div>
  );
};
