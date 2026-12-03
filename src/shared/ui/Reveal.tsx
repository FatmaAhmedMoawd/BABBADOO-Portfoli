'use client';

import React from 'react';
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from 'motion/react';

export type RevealVariant =
  | 'fade'
  | 'fromTop'
  | 'fromBottom'
  | 'fromRight'
  | 'fromLeft'
  | 'scaleUp'
  | 'zoomIn';

export type RevealTrigger = 'scroll' | 'mount';

export const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;
export const REVEAL_VIEWPORT = {
  once: true,
  amount: 'some',
  margin: '0px 0px -10% 0px',
} as const;

interface BuildVariantsOptions {
  variant: RevealVariant;
  distance: number;
  fromScale?: number;
  duration: number;
  delay: number;
}

function buildRevealVariants({
  variant,
  distance,
  fromScale,
  duration,
  delay,
}: BuildVariantsOptions): Variants {
  const transition = {
    duration,
    delay,
    ease: REVEAL_EASE,
  };

  switch (variant) {
    case 'fade':
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition },
      };
    case 'fromTop':
      return {
        hidden: { opacity: 0, y: -distance },
        visible: { opacity: 1, y: 0, transition },
      };
    case 'fromBottom':
      return {
        hidden: { opacity: 0, y: distance },
        visible: { opacity: 1, y: 0, transition },
      };
    case 'fromRight':
      return {
        hidden: { opacity: 0, x: distance },
        visible: { opacity: 1, x: 0, transition },
      };
    case 'fromLeft':
      return {
        hidden: { opacity: 0, x: -distance },
        visible: { opacity: 1, x: 0, transition },
      };
    case 'scaleUp':
      return {
        hidden: { opacity: 0, scale: fromScale ?? 0.9 },
        visible: { opacity: 1, scale: 1, transition },
      };
    case 'zoomIn':
      return {
        hidden: { opacity: 0, scale: fromScale ?? 0.92 },
        visible: { opacity: 1, scale: 1, transition },
      };
  }
}

export interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'variants'> {
  children: React.ReactNode;
  variant?: RevealVariant;
  trigger?: RevealTrigger;
  duration?: number;
  delay?: number;
  distance?: number;
  fromScale?: number;
  margin?: string;
  /**
   * Optional explicit visibility gate (useful when nested inside another animated wrapper).
   * When provided on scroll trigger, overrides `whileInView` with `animate={when ? 'visible' : 'hidden'}`.
   */
  when?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  variant = 'fromBottom',
  trigger = 'scroll',
  duration = 0.42,
  delay = 0,
  distance = 20,
  fromScale,
  margin = '0px 0px -10% 0px',
  when,
  className,
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const variants = prefersReducedMotion
    ? undefined
    : buildRevealVariants({
        variant,
        distance,
        fromScale,
        duration,
        delay,
      });

  if (prefersReducedMotion) {
    return (
      <motion.div
        initial={false}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        transition={{ duration: 0 }}
        className={className}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  if (trigger === 'mount') {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants}
        className={className}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  if (when !== undefined) {
    return (
      <motion.div
        initial="hidden"
        animate={when ? 'visible' : 'hidden'}
        variants={variants}
        className={className}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some', margin }}
      variants={variants}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export interface RevealGroupProps extends Omit<HTMLMotionProps<'div'>, 'variants'> {
  children: React.ReactNode;
  stagger?: number;
  delayChildren?: number;
  trigger?: RevealTrigger;
  margin?: string;
}

export const RevealGroup: React.FC<RevealGroupProps> = ({
  children,
  stagger = 0.06,
  delayChildren = 0,
  trigger = 'scroll',
  margin = '0px 0px -10% 0px',
  className,
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;

  if (prefersReducedMotion) {
    return (
      <motion.div
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0 }}
        className={className}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  const groupVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  if (trigger === 'mount') {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={groupVariants}
        className={className}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some', margin }}
      variants={groupVariants}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export interface RevealItemProps extends Omit<HTMLMotionProps<'div'>, 'variants'> {
  children: React.ReactNode;
  variant?: RevealVariant;
  duration?: number;
  distance?: number;
  fromScale?: number;
}

export const RevealItem: React.FC<RevealItemProps> = ({
  children,
  variant = 'fromBottom',
  duration = 0.4,
  distance = 20,
  fromScale,
  className,
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;

  if (prefersReducedMotion) {
    return (
      <motion.div
        initial={false}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        transition={{ duration: 0 }}
        className={className}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  const variants = buildRevealVariants({
    variant,
    distance,
    fromScale,
    duration,
    delay: 0,
  });

  return (
    <motion.div variants={variants} className={className} {...rest}>
      {children}
    </motion.div>
  );
};
