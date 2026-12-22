import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Move, Building2, ShieldCheck, Activity, Compass, RotateCcw } from 'lucide-react';
import { usePageContent } from '../../context/PageContentContext';
import { resolveSectionMedia } from '../../utils/pageContentSchema';

const CARD_LAYOUT_PRESETS = [
  { icon: Building2, accentBg: 'bg-[#D3AE36]', defaultPos: 'top-8 left-4 2xl:left-12', visibility: 'hidden xl:block', depthMultiplier: 20, tiltFactor: 12 },
  { icon: Compass, accentBg: 'bg-[#D3AE36]', defaultPos: 'top-12 right-4 2xl:right-12', visibility: 'hidden xl:block', depthMultiplier: -18, tiltFactor: -10 },
  { icon: ShieldCheck, accentBg: 'bg-[#D3AE36]', defaultPos: 'bottom-10 left-4 2xl:left-12', visibility: 'hidden md:block', depthMultiplier: 16, tiltFactor: -8 },
  { icon: Activity, accentBg: 'bg-[#D3AE36]', defaultPos: 'bottom-8 right-4 2xl:right-12', visibility: 'hidden md:block', depthMultiplier: -18, tiltFactor: 10 }
];

const FloatingHeroCardItem = ({ card, idx, smoothMouseX, smoothMouseY, badgeChip, verifiedStamp, onDragStart }) => {
  const Icon = card.icon;
  const rotateX = useTransform(smoothMouseY, [-1, 1], [card.tiltFactor, -card.tiltFactor]);
  const rotateY = useTransform(smoothMouseX, [-1, 1], [-card.tiltFactor, card.tiltFactor]);
  const translateX = useTransform(smoothMouseX, [-1, 1], [-card.depthMultiplier, card.depthMultiplier]);
  const translateY = useTransform(smoothMouseY, [-1, 1], [-card.depthMultiplier * 0.7, card.depthMultiplier * 0.7]);

  return (
    <motion.div
      drag
      dragConstraints={{ left: -180, right: 180, top: -160, bottom: 160 }}
      dragElastic={0.2}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
      onDragStart={onDragStart}
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 + idx * 0.15 }}
      style={{
        x: translateX,
        y: translateY,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1000
      }}
      whileHover={{ scale: 1.05, zIndex: 40, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45)' }}
      whileDrag={{ scale: 1.1, zIndex: 50, cursor: 'grabbing', boxShadow: '0 30px 60px -12px rgba(211,174,54, 0.5)' }}
      className={`absolute ${card.defaultPos} z-20 pointer-events-auto cursor-grab active:cursor-grabbing w-64 lg:w-72 rounded-2xl bg-[#F8F9FA]/90 dark:bg-[#12151C]/90 backdrop-blur-2xl p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.8)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.65)] hover:shadow-[0_20px_50px_rgba(211,174,54,0.22)] dark:hover:shadow-[0_20px_50px_rgba(211,174,54,0.3)] transition-all select-none group ${card.visibility || 'hidden md:block'}`}
    >
      <div className="relative overflow-hidden rounded-xl bg-[#12151C] aspect-[16/10]">
        <img
          src={resolveSectionMedia(card.image, 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80')}
          alt={card.title}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 filter brightness-95 contrast-105"
          draggable={false}
        />
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-1000 bg-gradient-to-r from-transparent via-[#D3AE36]/20 to-transparent transition-transform pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12151C] via-[#12151C]/40 to-transparent pointer-events-none" />
        <span className="absolute top-2 left-2 text-[8px] font-mono text-[#D3AE36]/70 tracking-widest">+</span>
        <span className="absolute top-2 right-2 text-[8px] font-mono text-[#D3AE36]/70 tracking-widest">+</span>
        <span className="absolute bottom-2 left-2 text-[8px] font-mono text-[#D3AE36]/70 tracking-widest">+</span>
        <span className="absolute bottom-2 right-2 text-[8px] font-mono text-[#D3AE36]/70 tracking-widest">+</span>
        <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#12151C]/80 backdrop-blur-md text-[10px] font-mono text-[#F8F9FA] font-bold shadow-sm">
          <Move size={10} className="text-[#D3AE36] animate-pulse" />
          <span className="tracking-wider">{badgeChip}</span>
        </div>
        <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-[#12151C]/80 backdrop-blur-md text-[9px] font-mono text-[#D3AE36] font-bold">
          {card.tag}
        </div>
        <div className="absolute bottom-2.5 inset-x-2.5 flex items-end justify-between">
          <div>
            <span className="text-[10px] font-mono text-[#D3AE36] block font-bold tracking-wider">{card.code}</span>
            <h4 className="text-xs font-extrabold text-[#F8F9FA] tracking-tight drop-shadow-sm">{card.title}</h4>
          </div>
          <div className="w-7 h-7 rounded-lg bg-[#232936]/80 backdrop-blur-md flex items-center justify-center text-[#D3AE36] shrink-0 group-hover:scale-110 transition-transform shadow-xs">
            <Icon size={14} />
          </div>
        </div>
      </div>
      <div className="pt-3 px-1 flex items-center justify-between text-xs">
        <div className="overflow-hidden">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#1E2025]/70 dark:text-[#F8F9FA]/70 block truncate font-medium">
            {card.project}
          </span>
          <span className="text-[11px] font-bold text-[#1E2025] dark:text-[#F8F9FA] flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${card.accentBg} animate-pulse`}></span>
            {card.metric}
          </span>
        </div>
        <div className="text-[9px] font-mono text-[#D3AE36] px-2 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.06] backdrop-blur-md uppercase tracking-widest shrink-0 font-bold">
          {verifiedStamp}
        </div>
      </div>
    </motion.div>
  );
};

export const Moveable3DHeroCards = () => {
  const [resetKey, setResetKey] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const { section } = usePageContent('labs');
  const cardsCms = section('heroCards3d');

  // Mouse coordinate motion values for 3D parallax tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for fluid 3D tilt
  const springConfig = { damping: 25, stiffness: 120 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) * 2 - 1; // -1 to 1
      const y = (e.clientY / innerHeight) * 2 - 1; // -1 to 1
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const rawCards = Array.isArray(cardsCms.cards) && cardsCms.cards.length > 0 ? cardsCms.cards : [];
  const cards = rawCards.map((item, idx) => ({
    ...CARD_LAYOUT_PRESETS[idx % CARD_LAYOUT_PRESETS.length],
    ...item,
    id: item.id || `card-${idx}`
  }));

  const handleReset = () => {
    setResetKey((prev) => prev + 1);
    setHasInteracted(false);
  };

  return (
    <div key={resetKey} className="absolute inset-0 pointer-events-none z-20 overflow-hidden hidden md:block">
      {hasInteracted && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 right-8 z-50 pointer-events-auto"
        >
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#12151C]/90 dark:bg-[#232936]/90 border border-[#D3AE36]/40 hover:border-[#D3AE36] text-[#D3AE36] text-[10px] font-mono font-bold uppercase tracking-widest backdrop-blur-md shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <RotateCcw size={12} />
            <span>{cardsCms.resetLabel || 'Reset 3D Space'}</span>
          </button>
        </motion.div>
      )}

      {cards.map((card, idx) => (
        <FloatingHeroCardItem
          key={card.id}
          card={card}
          idx={idx}
          smoothMouseX={smoothMouseX}
          smoothMouseY={smoothMouseY}
          badgeChip={cardsCms.badgeChip || 'INTERACTIVE 3D'}
          verifiedStamp={cardsCms.verifiedStamp || 'EBCS VERIFIED'}
          onDragStart={() => setHasInteracted(true)}
        />
      ))}
    </div>
  );
};
