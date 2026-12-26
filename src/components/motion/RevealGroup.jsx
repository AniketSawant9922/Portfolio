import React, { useMemo, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { createContainerVariants, createRevealVariants } from './variants';

const MOTION_TAGS = {
  div: motion.div,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  section: motion.section,
  article: motion.article,
};

export function RevealGroup({
  children,
  className = '',
  as = 'div',
  amount = 0.2,
  stagger = 0.1,
  delayChildren = 0.05,
}) {
  const shouldReduceMotion = useReducedMotion();
  const variants = useMemo(
    () => createContainerVariants(stagger, delayChildren),
    [stagger, delayChildren]
  );
  const viewport = useMemo(
    () => ({
      once: true,
      amount,
      margin: '0px 0px -60px 0px',
    }),
    [amount]
  );

  if (shouldReduceMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  const MotionTag = MOTION_TAGS[as] || motion.div;

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      {children}
    </MotionTag>
  );
}

export function RevealItem({ children, className = '', as = 'div', y = 28 }) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef(null);
  const variants = useMemo(() => createRevealVariants(y, 0), [y]);

  if (shouldReduceMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  const MotionTag = MOTION_TAGS[as] || motion.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      variants={variants}
      onAnimationStart={() => {
        if (ref.current) {
          ref.current.style.willChange = 'transform, opacity';
        }
      }}
      onAnimationComplete={() => {
        if (ref.current) {
          ref.current.style.willChange = 'auto';
        }
      }}
    >
      {children}
    </MotionTag>
  );
}
