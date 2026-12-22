import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1];
export const SCROLL_VIEWPORT = { once: true, amount: 0.12 };

/**
 * Scroll-triggered directional / blur / masked reveal for text, sections, and CTAs.
 */
export const ScrollReveal = ({
  children,
  variant = 'rise',
  delay = 0,
  duration = 0.65,
  className = ''
}) => {
  const presets = {
    rise: {
      hidden: { opacity: 0, y: 28, filter: 'blur(4px)' },
      visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
    },
    masked: {
      hidden: { opacity: 0, y: '35%' },
      visible: { opacity: 1, y: '0%' }
    },
    slideLeft: {
      hidden: { opacity: 0, x: -36 },
      visible: { opacity: 1, x: 0 }
    },
    slideRight: {
      hidden: { opacity: 0, x: 36 },
      visible: { opacity: 1, x: 0 }
    },
    zoom: {
      hidden: { opacity: 0, scale: 0.94, y: 18 },
      visible: { opacity: 1, scale: 1, y: 0 }
    },
    fade: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 }
    }
  };

  const selected = presets[variant] || presets.rise;

  if (variant === 'masked') {
    return (
      <div className={`overflow-hidden ${className}`}>
        <motion.div
          initial={selected.hidden}
          whileInView={selected.visible}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={selected.hidden}
      whileInView={selected.visible}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Masked architectural heading reveal with an optional animated gold datum rule.
 */
export const ScrollTextMask = ({
  children,
  delay = 0,
  showRule = false,
  ruleAlign = 'center',
  className = ''
}) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 34, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.72, delay, ease: ARCHITECTURAL_EASE }}
      >
        {children}
      </motion.div>

      {showRule && (
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.75, delay: delay + 0.15, ease: ARCHITECTURAL_EASE }}
          className={`h-[2px] w-20 bg-gradient-to-r from-[#D3AE36] via-[#F5E7B2] to-[#D3AE36]/20 mt-4 rounded-full ${
            ruleAlign === 'center' ? 'mx-auto origin-center' : 'origin-left'
          }`}
        />
      )}
    </div>
  );
};

/**
 * Word-by-word kinetic text reveal for callouts and subtitles on scroll.
 */
export const KineticWords = ({ text, className = '', delay = 0 }) => {
  const words = typeof text === 'string' ? text.split(' ') : [];
  if (!words.length) return <span className={className}>{text}</span>;

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={SCROLL_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.032,
            delayChildren: delay
          }
        }
      }}
      className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
          <motion.span
            variants={{
              hidden: { y: '105%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: { duration: 0.5, ease: ARCHITECTURAL_EASE }
              }
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

/**
 * Coordinates staggered entrance across grids of cards/rows on scroll.
 */
export const ScrollStaggerGrid = ({
  children,
  className = '',
  stagger = 0.08,
  delayChildren = 0.04
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={SCROLL_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const ScrollStaggerItem = ({ children, className = '' }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 26, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.58, ease: ARCHITECTURAL_EASE }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Continuous scroll-driven vertical parallax & subtle depth zoom.
 */
export const ScrollParallax = ({
  children,
  offsetPx = 24,
  scaleRange = [0.985, 1.015],
  className = ''
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001
  });

  const y = useTransform(smoothProgress, [0, 1], [offsetPx, -offsetPx]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [scaleRange[0], 1, scaleRange[1]]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y, scale }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Interactive cursor-tracked radial gold spotlight card + subtle lift on hover.
 * Updates DOM CSS variables directly on pointer move to avoid React re-renders.
 */
export const ScrollSpotlightCard = ({
  children,
  className = '',
  onClick,
  delay = 0
}) => {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration: 0.58, delay, ease: ARCHITECTURAL_EASE }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.992 }}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card relative overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Animated horizontal architectural datum line that draws in on scroll.
 */
export const ScrollDatumDivider = ({ label, className = '' }) => {
  return (
    <div className={`flex items-center gap-4 my-2 ${className}`}>
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.85, ease: ARCHITECTURAL_EASE }}
        className="flex-1 h-px origin-right bg-gradient-to-r from-transparent via-[#D3AE36]/40 to-[#D3AE36]"
      />
      {label && (
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#D3AE36] shrink-0 px-3 py-1 rounded-full bg-[#D3AE36]/10"
        >
          {label}
        </motion.span>
      )}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.85, ease: ARCHITECTURAL_EASE }}
        className="flex-1 h-px origin-left bg-gradient-to-l from-transparent via-[#D3AE36]/40 to-[#D3AE36]"
      />
    </div>
  );
};

/**
 * Spring-damped 3D cursor-tilt container with smooth scroll entrance for media/hero spotlights.
 */
export const ScrollTiltFrame = ({ children, className = '', maxTilt = 5, delay = 0 }) => {
  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const rotateX = useSpring(rxRaw, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(ryRaw, { stiffness: 180, damping: 24 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rxRaw.set(-py * maxTilt * 2);
    ryRaw.set(px * maxTilt * 2);
  };

  const handleMouseLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration: 0.65, delay, ease: ARCHITECTURAL_EASE }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 950, rotateX, rotateY }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Scroll-scrubbed vertical progression rail for multi-phase engineering narratives and timelines.
 */
export const ScrollScrubBeam = ({ containerRef, className = '' }) => {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 70%']
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#1E2025]/10 dark:bg-white/10 overflow-hidden ${className}`}
    >
      <motion.div
        style={{ scaleY, height: '100%' }}
        className="w-full origin-top bg-gradient-to-b from-[#D3AE36] via-[#F5E7B2] to-[#D3AE36] shadow-[0_0_12px_rgba(211,174,54,0.65)]"
      />
    </div>
  );
};

/**
 * Coordinates staggered entrance across lists of individual micro-contents
 * (contact cards, bullet points, KPI tiles, tags, feature chips, or form rows).
 */
export const ScrollListGroup = ({
  children,
  className = '',
  stagger = 0.055,
  delayChildren = 0.03,
  immediate = false
}) => {
  return (
    <motion.div
      initial="hidden"
      {...(immediate ? { animate: 'visible' } : { whileInView: 'visible', viewport: SCROLL_VIEWPORT })}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const ScrollListItem = ({
  children,
  className = '',
  direction = 'up'
}) => {
  const offset =
    direction === 'left'
      ? { x: -20, y: 0 }
      : direction === 'right'
      ? { x: 20, y: 0 }
      : { x: 0, y: 18 };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, ...offset, scale: 0.98 },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: { duration: 0.48, ease: ARCHITECTURAL_EASE }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Immediate mount transition wrapper for above-the-fold single content blocks.
 */
export const MountReveal = ({
  children,
  delay = 0,
  y = 18,
  className = ''
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, delay, ease: ARCHITECTURAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Interactive filter/navigation tab button with Framer Motion shared layoutId sliding highlight.
 */
export const SlidingFilterTab = ({
  isActive,
  layoutGroup,
  onClick,
  children,
  className = '',
  activeTextClass = 'text-[#12151C] font-extrabold',
  inactiveTextClass = 'bg-black/[0.04] dark:bg-white/[0.06] text-[#1E2025] dark:text-[#F8F9FA]/75 hover:text-[#D3AE36]'
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`relative px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 flex items-center gap-2 cursor-pointer ${
      isActive ? activeTextClass : inactiveTextClass
    } ${className}`}
  >
    {isActive && (
      <motion.span
        layoutId={layoutGroup}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        className="absolute inset-0 rounded-full bg-[#D3AE36] shadow-[0_4px_14px_rgba(211,174,54,0.3)]"
      />
    )}
    <span className="relative z-10 flex items-center gap-2">{children}</span>
  </button>
);
