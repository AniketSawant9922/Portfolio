export const REVEAL_EASE = [0.22, 1, 0.36, 1];
export const REVEAL_DURATION = 0.8;

export const CARD_VIEWPORT = {
  once: true,
  amount: 0.2,
  margin: '0px 0px -60px 0px',
};

export const TALL_VIEWPORT = {
  once: true,
  amount: 'some',
  margin: '0px 0px -60px 0px',
};

export function createRevealVariants(y = 28, delay = 0) {
  return {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: REVEAL_DURATION,
        delay,
        ease: REVEAL_EASE,
      },
    },
  };
}

export function createContainerVariants(staggerChildren = 0.1, delayChildren = 0.05) {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

export const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: REVEAL_DURATION,
      ease: REVEAL_EASE,
    },
  },
};
