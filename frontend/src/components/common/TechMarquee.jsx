import React, { useRef, useState } from 'react';
import { motion, useScroll, useVelocity, useSpring, useTransform, useAnimationFrame, useMotionValue } from 'framer-motion';
import { usePageContent } from '../../context/PageContentContext';

export const TechMarquee = ({ className = '' }) => {
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const baseX = useMotionValue(0);
  const { section } = usePageContent('global');
  const marqueeCms = section('marquee');
  const marqueeItems = Array.isArray(marqueeCms.items) ? marqueeCms.items : [];

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 320 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.2], { clamp: false });

  useAnimationFrame((_, delta) => {
    if (isPaused || !trackRef.current) return;
    const halfWidth = trackRef.current.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const dt = Math.min(delta, 50) / 1000;
    const boost = velocityFactor.get();
    const moveBy = -52 * dt * (1 + Math.abs(boost) * 0.65) * (boost < -0.45 ? -1 : 1);

    let next = baseX.get() + moveBy;
    if (next <= -halfWidth) next += halfWidth;
    if (next > 0) next -= halfWidth;
    baseX.set(next);
  });

  return (
    <section 
      aria-label="Software Stack, Engineering Standards & Credentials" 
      className={`relative bg-[#F8F9FA] dark:bg-[#12151C] py-3 sm:py-3.5 overflow-hidden transition-colors ${className}`}
    >
      {/* Precision Top & Bottom Hairline Gold Accents */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D3AE36]/35 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#D3AE36]/35 to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-4">
        
        {/* Fixed Left Live Telemetry Stamp */}
        <div className="hidden lg:flex items-center gap-2 shrink-0 pr-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D3AE36] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D3AE36]"></span>
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-extrabold text-[#D3AE36] whitespace-nowrap">
            {marqueeCms.stampLabel}
          </span>
        </div>

        {/* Marquee Track with Masked Fade Edges & Scroll-Velocity Momentum */}
        <div
          className="flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div
            ref={trackRef}
            style={{ x: baseX }}
            className="flex w-max items-center gap-8 sm:gap-10 py-1 will-change-transform"
          >
            {marqueeItems.concat(marqueeItems).map((item, idx) => (
              <div 
                key={idx} 
                className="group flex items-center gap-2.5 whitespace-nowrap cursor-default transition-all"
              >
                {/* Category Micro-Badge */}
                <span className="px-2 py-0.5 rounded-sm bg-[#D3AE36]/10 dark:bg-[#D3AE36]/15 text-[#D3AE36] font-mono text-[9px] font-bold tracking-widest uppercase">
                  {item.category}
                </span>

                {/* Engineering Title */}
                <span className="font-mono text-xs text-[#1E2025] dark:text-[#F8F9FA] tracking-wide group-hover:text-[#D3AE36] transition-colors font-medium">
                  {item.title}
                </span>

                {/* Precision CAD Separator Crosshair */}
                <span className="text-[#31394D] dark:text-[#31394D] font-mono text-xs ml-4 select-none">
                  +
                </span>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};
