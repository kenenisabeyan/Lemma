import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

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
