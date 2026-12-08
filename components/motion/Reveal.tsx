import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { DUR, EASE } from './tokens';

/** Apparition douce (fondu + léger glissement) quand l'élément entre à l'écran. */
const Reveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number; y?: number }> = ({
  children,
  className,
  delay = 0,
  y = 24,
}) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: DUR.enter, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
