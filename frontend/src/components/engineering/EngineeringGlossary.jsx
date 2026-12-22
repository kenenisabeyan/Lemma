import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Search, 
  ShieldCheck, 
  ChevronRight, 
  ExternalLink, 
  HelpCircle, 
  Sparkles,
  Layers,
  Activity,
  CheckCircle2
} from 'lucide-react';
import {
  ScrollReveal,
  ScrollSpotlightCard,
  SlidingFilterTab
} from '../common/ScrollMotion';
import { usePageContent } from '../../context/PageContentContext';

export const EngineeringGlossary = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTerm, setSelectedTerm] = useState(null);
  const { section } = usePageContent('labs');
  const glossaryCms = section('glossary');

  const glossaryItems = Array.isArray(glossaryCms.items) && glossaryCms.items.length > 0
    ? glossaryCms.items
    : [];

  const categories = ['All', ...new Set(glossaryItems.map((i) => i.category).filter(Boolean))];

  const filtered = glossaryItems.filter((item) => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory;
    const matchQuery = searchQuery === '' || 
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="py-6 relative overflow-hidden">
      
      {/* Header */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D3AE36] font-bold">
            <BookOpen size={14} className="animate-pulse" />
            <span>{glossaryCms.eyebrow || 'Authoritative Structural Engineering Knowledge Base'}</span>
          </div>
          <h3 className="text-2xl lg:text-3xl font-extrabold text-[#1E2025] tracking-tight dark:text-[#F8F9FA]">
            {glossaryCms.titlePrefix || 'Structural Engineering Glossary &'} <span className="text-[#D3AE36]">{glossaryCms.titleAccent || 'Code Formula'}</span> {glossaryCms.titleSuffix || 'Reference'}
          </h3>
          <p className="text-xs sm:text-sm text-[#1E2025]/80 dark:text-[#F8F9FA]/80 mt-1 max-w-2xl leading-relaxed">
            {glossaryCms.subtitle || 'Plain-English explanations, governing mathematical formulas, and legal building code citations for architects, developers, and project teams.'}
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" size={15} />
          <input 
            type="text"
            placeholder="Search formulas or terms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/[0.04] dark:bg-white/[0.05] rounded-full focus:ring-1 focus:ring-[#D3AE36] text-xs text-[#1E2025] dark:text-[#F8F9FA] placeholder:text-zinc-400 dark:placeholder:text-[#F8F9FA]/40 pl-9 pr-4 py-2.5 outline-none font-mono transition-all"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <ScrollReveal variant="fade">
      <div className="relative z-10 flex flex-wrap gap-2 my-6">
        {categories.map((cat) => (
          <SlidingFilterTab
            key={cat}
            isActive={activeCategory === cat}
            layoutGroup="glossary-category-pill"
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </SlidingFilterTab>
        ))}
      </div>
      </ScrollReveal>

      {/* Grid of Glossary Items */}
      <div className="relative z-10 grid md:grid-cols-2 gap-6 my-6">
        {filtered.length === 0 ? (
          <div className="md:col-span-2 py-16 text-center rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-8">
            <BookOpen className="mx-auto w-10 h-10 text-[#D3AE36] mb-3 opacity-75" />
            <p className="text-[#1E2025] dark:text-[#F8F9FA] text-base font-bold mb-1">No engineering terms match your search.</p>
            <p className="text-zinc-500 dark:text-[#F8F9FA]/60 text-xs font-mono uppercase tracking-wider mb-4">Reset search or switch categories.</p>
            <button
              type="button"
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] text-[#12151C] px-6 py-2 text-xs font-mono font-bold uppercase cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : filtered.map((item, idx) => {
          const isExpanded = selectedTerm === item.term;
          return (
            <ScrollSpotlightCard
              key={item.term}
              delay={Math.min(idx * 0.06, 0.25)}
              className="rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-7 hover:bg-black/[0.05] dark:hover:bg-white/[0.06] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start gap-3 mb-3">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-md bg-black/[0.05] dark:bg-white/[0.06] text-[10px] font-mono text-[#D3AE36] uppercase tracking-wider inline-block mb-1.5 font-bold">
                      {item.category}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-[#1E2025] group-hover:text-[#D3AE36] dark:group-hover:text-[#D3AE36] transition-colors dark:text-[#F8F9FA] leading-snug">
                      {item.term}
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#D3AE36]/15 text-[10px] font-mono text-[#D3AE36] shrink-0 font-bold">
                    {item.code.split(' ')[0]}
                  </span>
                </div>

                {/* Formula Callout */}
                <div className="p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] font-mono text-xs text-[#D3AE36] font-extrabold flex items-center justify-between mb-3">
                  <span>{item.formula}</span>
                  <span className="text-[9px] text-zinc-500 dark:text-[#F8F9FA]/60 uppercase">{item.code}</span>
                </div>

                <p className="text-xs sm:text-sm text-[#1E2025]/85 dark:text-[#F8F9FA]/85 leading-relaxed mb-3">
                  {item.summary}
                </p>

                {/* Expanded Detailed Breakdown */}
                <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                  <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/5 space-y-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.05]">
                      <strong className="text-[#D3AE36] block mb-1 font-bold">✦ Engineering Mechanics:</strong>
                      <p className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 leading-relaxed">{item.explanation}</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.05]">
                      <strong className="text-[#D3AE36] block mb-1 font-bold">✦ Practical Impact on Job Site:</strong>
                      <p className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 leading-relaxed">{item.significance}</p>
                    </div>
                  </div>
                  </motion.div>
                )}
                </AnimatePresence>
              </div>

              <div className="mt-4 pt-3.5 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedTerm(isExpanded ? null : item.term)}
                  className="text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36] hover:underline transition-colors flex items-center gap-1 cursor-pointer"
                >
                  {isExpanded ? 'Collapse Details' : 'Deep Technical Breakdown →'}
                </button>
                <span className="text-[10px] font-mono text-zinc-500 dark:text-[#F8F9FA]/60">
                  {item.code}
                </span>
              </div>
            </ScrollSpotlightCard>
          );
        })}
      </div>

      {/* Footer */}
      <div className="relative z-10 pt-6 flex flex-wrap items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-[#F8F9FA]/70 gap-4">
        <div className="flex items-center gap-2">
          <ShieldCheck size={14} className="text-[#D3AE36]" />
          <span>{glossaryCms.footerLeft || 'Curated under EBCS EN 1990 to 1998 and ERA 2024 Standards'}</span>
        </div>
        <div className="text-[#D3AE36] font-bold">
          {glossaryCms.footerRight || 'ASTU SoCEA 5th Year Brotherhood Verified'}
        </div>
      </div>

    </div>
  );
};
