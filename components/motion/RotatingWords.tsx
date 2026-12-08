import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { DUR, EASE, EASE_EXIT } from './tokens';

/**
 * Inspiré de « Text Carousel » (Originkit) : un mot remplace le précédent en
 * boucle. Les deux mots partagent la même cellule de grille pendant la
 * transition, pour qu'il n'y ait jamais d'instant vide.
 */
const RotatingWords: React.FC<{ words: readonly string[]; className?: string; interval?: number }> = ({
  words,
  className,
  interval = 2400,
}) => {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    setIndex(0);
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words, interval, reduce]);

  return (
    <span aria-hidden className={`relative inline-grid overflow-hidden align-bottom ${className ?? ''}`}>
      <AnimatePresence initial={false}>
        <motion.span
          key={words[index]}
          className="col-start-1 row-start-1 whitespace-nowrap"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0, transition: { duration: DUR.micro, ease: EASE_EXIT } }}
          transition={{ duration: DUR.swap, ease: EASE }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export default RotatingWords;
