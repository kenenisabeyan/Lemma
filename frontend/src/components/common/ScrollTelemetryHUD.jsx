import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { ArrowUp, Compass } from 'lucide-react';

/**
 * Interactive floating Structural Elevation Telemetry Rail (desktop right edge)
 * & Back-to-Top elevation trigger (all screens) synced to scroll progress.
 */
export const ScrollTelemetryHUD = () => {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  const [percent, setPercent] = useState(0);
  const [sections, setSections] = useState([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);

  // Discover visible <section> landmarks dynamically via MutationObserver as route & async data render
  useEffect(() => {
    const discoverSections = () => {
      const mainEl = document.querySelector('main');
      if (!mainEl) return;
      const found = Array.from(mainEl.querySelectorAll('section')).map((sec, idx) => {
        const heading = sec.querySelector('h1, h2');
        const rawText = heading?.innerText?.replace(/\s+/g, ' ').trim() || `Section ${idx + 1}`;
        const shortTitle = idx === 0
          ? 'Top / Hero'
          : rawText.length > 26
          ? `${rawText.slice(0, 24)}…`
          : rawText;
        return {
          idx,
          el: sec,
          title: shortTitle
        };
      });
      setSections(found);
    };

    let debounceTimer = null;
    const scheduleDiscover = () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(discoverSections, 120);
    };

    setActiveIdx(0);
    const initialTimer = setTimeout(discoverSections, 120);
    const mainEl = document.querySelector('main');
    const observer = mainEl
      ? new MutationObserver(scheduleDiscover)
      : null;

    if (mainEl && observer) {
      observer.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(debounceTimer);
      observer?.disconnect();
    };
  }, [pathname]);

  // Update live elevation percentage and active section waypoint on scroll
  useEffect(() => {
    const unsub = scrollYProgress.on('change', (val) => {
      const clamped = Math.max(0, Math.min(1, val));
      setPercent(Math.round(clamped * 100));
      setShowBackTop(clamped > 0.14);

      if (sections.length > 0) {
        const viewportMid = window.innerHeight * 0.38;
        let current = 0;
        for (let i = 0; i < sections.length; i++) {
          const rect = sections[i].el.getBoundingClientRect();
          if (rect.top <= viewportMid) {
            current = i;
          }
        }
        setActiveIdx(current);
      }
    });

    return () => unsub();
  }, [scrollYProgress, sections]);

  const scrollToSection = (secEl) => {
    if (!secEl) return;
    const navbarHeight = 76;
    const y = secEl.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Simulated architectural datum elevation matching scroll travel (0.0m -> 120.0m)
  const elevationMeters = (percent * 1.2).toFixed(1);

  return (
    <>
      {/* Desktop Blueprint Elevation HUD Rail */}
      {sections.length > 1 && (
        <aside
          aria-label="Section Scroll Navigation"
          className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 pointer-events-none select-none"
        >
          <div className="pointer-events-auto flex flex-col items-end gap-2 px-2.5 py-3 rounded-2xl bg-white/75 dark:bg-[#181C26]/80 backdrop-blur-md shadow-sm">
            {/* Live Datum Readout */}
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#D3AE36] px-1">
              <Compass size={11} className="animate-spin" style={{ animationDuration: '12s' }} />
              <span>EL +{elevationMeters}m</span>
            </div>

            {/* Interactive Track & Waypoints */}
            <div className="relative flex flex-col items-center gap-2.5 py-1">
              <div className="absolute top-1 bottom-1 w-[2px] bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="w-full bg-[#D3AE36] origin-top"
                  style={{ height: '100%', scaleY: smoothProgress }}
                />
              </div>

              {sections.map((sec, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={`${sec.title}-${idx}`}
                    type="button"
                    onClick={() => scrollToSection(sec.el)}
                    className="group relative flex items-center justify-center w-4 h-4 cursor-pointer"
                    aria-label={`Jump to ${sec.title}`}
                  >
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-2.5 h-2.5 bg-[#D3AE36] shadow-[0_0_8px_rgba(211,174,54,0.8)]'
                          : 'w-1.5 h-1.5 bg-zinc-400/70 dark:bg-zinc-500/80 group-hover:bg-[#D3AE36] group-hover:scale-125'
                      }`}
                    />
                    <span className="pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 absolute right-6 whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#12151C] text-[#F8F9FA] text-[10px] font-mono font-bold shadow-lg">
                      {sec.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400 px-1 font-semibold">
              {percent}%
            </span>
          </div>
        </aside>
      )}

      {/* Floating Scroll-to-Top Datum Pill */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.9 }}
            whileHover={{ y: -3, scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#12151C]/90 dark:bg-[#232936]/95 text-[#F8F9FA] hover:text-[#D3AE36] backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.28)] text-[11px] font-mono font-bold uppercase tracking-wider cursor-pointer"
          >
            <span className="hidden sm:inline text-[#D3AE36]">{percent}%</span>
            <ArrowUp size={14} className="text-[#D3AE36]" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
