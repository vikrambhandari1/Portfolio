import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SubtleRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Minimalist, gallery-grade scroll reveal wrapper.
 * Keeps content immediately legible (never hidden at 0 opacity) while
 * providing a whisper-quiet compositor-only settling motion on scroll.
 */
export const SubtleReveal: React.FC<SubtleRevealProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.86, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
