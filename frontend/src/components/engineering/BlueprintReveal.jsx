import React from 'react';
import { motion } from 'framer-motion';

const CORNER_BRACKETS = [
  { pos: 'top-0 left-0', d: 'M 0 36 L 0 0 L 36 0' },
  { pos: 'top-0 right-0', d: 'M 0 0 L 36 0 L 36 36' },
  { pos: 'bottom-0 left-0', d: 'M 0 0 L 0 36 L 36 36' },
  { pos: 'bottom-0 right-0', d: 'M 36 0 L 36 36 L 0 36' }
];

export const BlueprintReveal = ({ children, className = '', delay = 0 }) => {
  const drawLine = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 0.55,
      transition: { duration: 1.15, delay, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Decorative Blueprint Corner Vector Frame */}
      {CORNER_BRACKETS.map(({ pos, d }) => (
        <svg
          key={pos}
          viewBox="0 0 36 36"
          width="36"
          height="36"
          aria-hidden="true"
          className={`absolute ${pos} pointer-events-none z-0 overflow-visible`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.path
            d={d}
            stroke="#D3AE36"
            strokeWidth="1.5"
            fill="none"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={drawLine}
          />
        </svg>
      ))}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, delay: delay + 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
};
