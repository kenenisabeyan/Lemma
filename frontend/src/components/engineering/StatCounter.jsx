import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';

export const StatCounter = ({ value, label, subtext }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const rawString = String(value ?? '');
  const numericMatch = rawString.match(/^([^0-9.-]*)(\d+(?:\.\d+)?)(.*)$/);
  const targetNum = numericMatch ? parseFloat(numericMatch[2]) : null;
  const hasDecimals = numericMatch?.[2]?.includes('.');

  const [displayValue, setDisplayValue] = useState(rawString);

  useEffect(() => {
    if (!isInView || targetNum === null) return;
    const controls = animate(0, targetNum, {
      duration: 1.25,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const formatted = hasDecimals ? latest.toFixed(1) : Math.round(latest).toString();
        setDisplayValue(`${numericMatch[1]}${formatted}${numericMatch[3]}`);
      }
    });
    return () => controls.stop();
  }, [isInView, targetNum, rawString]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="p-6 text-center relative group transition-all duration-300"
    >
      <h3 className="text-4xl lg:text-5xl font-extrabold text-[#1E2025] mb-2 font-mono tracking-tight group-hover:text-[#D3AE36] transition-colors dark:text-[#F8F9FA]">
        {targetNum !== null ? displayValue : rawString}
      </h3>
      <p className="text-xs text-[#1E2025] dark:text-[#F8F9FA]/80 uppercase tracking-[0.2em] font-bold">{label}</p>
      {subtext && <p className="text-[10px] text-[#D3AE36] mt-1.5 font-mono font-semibold">{subtext}</p>}
    </motion.div>
  );
};
