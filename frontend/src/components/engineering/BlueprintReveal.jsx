import React from 'react';
import { motion } from 'framer-motion';

export const BlueprintReveal = ({ children, className = '', delay = 0 }) => {
  const drawLine = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 0.55,
      transition: { duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Decorative Blueprint Corner Vector Frame */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible" xmlns="http://www.w3.org/2000/svg">
        <motion.path
          d="M 0,0 L 36,0 M 0,0 L 0,36"
          stroke="#D3AE36"
          strokeWidth="1.5"
          fill="none"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={drawLine}
        />
        <motion.path
          d="M 100%,0 L calc(100% - 36px),0 M 100%,0 L 100%,36"
          stroke="#D3AE36"
          strokeWidth="1.5"
          fill="none"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={drawLine}
        />
        <motion.path
          d="M 0,100% L 36,100% M 0,100% L 0,calc(100% - 36px)"
          stroke="#D3AE36"
          strokeWidth="1.5"
          fill="none"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={drawLine}
        />
        <motion.path
          d="M 100%,100% L calc(100% - 36px),100% M 100%,100% L 100%,calc(100% - 36px)"
          stroke="#D3AE36"
          strokeWidth="1.5"
          fill="none"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={drawLine}
        />
      </svg>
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
