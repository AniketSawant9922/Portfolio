import React, { useMemo, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { createRevealVariants } from './variants';

const MOTION_TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  li: motion.li,
  span: motion.span,
};

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  as = 'div',
  amount = 0.2,
}) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef(null);

  const variants = useMemo(() => createRevealVariants(y, delay), [y, delay]);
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
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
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
