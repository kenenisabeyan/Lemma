import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  HelpCircle, 
  HardHat, 
  Search, 
  MessageSquare, 
  ArrowUpRight, 
  BookOpen, 
  CheckCircle2, 
  Sparkles,
  X,
  Compass,
  FileCheck2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { usePageContent } from '../../context/PageContentContext';
import { handleCmsAction } from '../../utils/navAction';
import { EngineeringGlossary } from '../../components/engineering/EngineeringGlossary';
import { Hero3DCanvas } from '../../components/engineering/Hero3DCanvas';
import { TechMarquee } from '../../components/common/TechMarquee';
import { BlueprintReveal } from '../../components/engineering/BlueprintReveal';
import {
  ScrollReveal,
  ScrollTextMask,
  ScrollSpotlightCard,
  ScrollDatumDivider,
  ScrollListGroup,
  ScrollListItem,
  SlidingFilterTab
} from '../../components/common/ScrollMotion';

export const FaqPage = () => {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { section } = usePageContent('faq');
  const heroCms = section('hero');
  const ctaCms = section('ctaBanner');

  const { data } = useFetch('/faqs');

  const defaultFaqs = [
    {
      id: '1',
      question: 'What does the 5th-Year Civil Engineering Capstone at ASTU entail?',
      answer: 'At Adama Science and Technology University (ASTU) School of Civil Engineering & Architecture (SoCEA), 5th-year students undertake comprehensive capstone engineering theses spanning multi-story reinforced concrete structural analysis, seismic resistance under Rift Valley geology, highway alignment per ERA standards, and geotechnical soil stabilization.',
      category: 'Capstone & Academics'
    },
    {
      id: '2',
      question: 'How do Lemma Amensisa and the 5th-year student brothers collaborate?',
      answer: 'Our cohort works as an integrated engineering design team. We combine specialized strengths across ETABS structural modeling, AutoCAD Civil 3D corridor geometry, SAP2000 finite element bridge analysis, and ASTU geotechnical soil mechanics lab testing.',
      category: 'Student Cohort'
    },
    {
      id: '3',
      question: 'What building codes and highway standards govern your ASTU engineering designs?',
      answer: 'Our engineering work strictly adheres to the Ethiopian Building Code Standards (EBCS EN 1990 to 1998, harmonized with Eurocodes) and Ethiopian Roads Administration (ERA 2013/2024) Geometric, Pavement, and Drainage Design Manuals.',
      category: 'EBCS & Standards'
    },
    {
      id: '4',
      question: 'Are the ASTU 5th-year candidates available for post-graduation recruitment and project roles?',
      answer: 'Yes. Our graduating civil engineering cohort (Class of 2026) is completing final thesis defenses and actively seeking structural engineering, highway infrastructure, and construction management roles with engineering consultancies and contractors across Ethiopia.',
      category: 'Recruitment'
    },
    {
      id: '5',
      question: 'How do you tackle expansive black cotton soil prevalent in the Adama / Rift Valley region?',
      answer: 'Through ASTU materials and soil laboratory investigations, we analyze Atterberg limits and free swell index, specifying lime/cement chemical stabilization, moisture barrier membranes, and isolated pad footings tied with stiffened grade/strap beams.',
      category: 'Technical Lab'
    }
  ];

  const faqs = (data?.faqs && data.faqs.length > 0) ? data.faqs : defaultFaqs;
  const categories = ['All', ...new Set(faqs.map(f => f.category).filter(Boolean))];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-transparent text-inherit relative selection:bg-[#D3AE36] selection:text-white transition-colors duration-200">
      
      {/* ========================================================================= */}
      {/* 1. CINEMATIC FAQ & CLIENT ADVISORY HERO SECTION                           */}
      {/* ========================================================================= */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#F8F9FA] dark:bg-[#12151C] transition-colors">
        
        {/* Ambient Sheen & Radiant Studio Lights */}
        <div className="absolute -top-1/4 left-1/4 h-[55vh] w-[55vh] rounded-full bg-[#D3AE36]/[0.02] dark:bg-[#D3AE36]/10 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 h-[45vh] w-[45vh] rounded-full bg-[#D3AE36]/[0.02] dark:bg-[#D3AE36]/10 blur-[120px] pointer-events-none" />

        {/* Architectural CAD Blueprint & 3D Three.js Civil Engineering Simulation */}
        <div className="absolute inset-0 overflow-hidden select-none z-10 pointer-events-none">
          <Hero3DCanvas />
          {/* Precision Blueprint Vignette Edge Fade */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F8F9FA] dark:from-[#12151C] to-transparent pointer-events-none"></div>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Scope, Headline, Transparency */}
            <div className="lg:col-span-7 flex flex-col items-start text-left gap-5">
              
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/60 dark:bg-white/10 backdrop-blur-xl shadow-xs"
              >
                <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse" />
                <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                  {heroCms.badge}
                </span>
              </motion.div>

              {/* Headline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="space-y-1.5"
              >
                <h1 className="font-extrabold text-2xl sm:text-3xl md:text-[2.2rem] xl:text-[2.45rem] tracking-tight leading-tight text-zinc-900 dark:text-zinc-100">
                  {heroCms.headlineStart}{' '}
                  <span className="text-[#D3AE36] drop-shadow-[0_4px_20px_rgba(211,174,54,0.3)]">
                    {heroCms.headlineAccent}
                  </span>
                  <br />
                  <span className="text-[#D3AE36] opacity-95 inline-block">{heroCms.headlineEnd}</span>
                </h1>
              </motion.div>

              {/* Narrative Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full space-y-4"
              >
                <div className="space-y-2 max-w-xl">
                  <p className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 text-sm sm:text-base leading-relaxed text-left">
                    {heroCms.description}
                  </p>

                  {/* Micro-Bullet Highlights */}
                  <ScrollListGroup immediate stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-xs">
                    <ScrollListItem className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.05]">
                      <span className="text-[#D3AE36] font-bold">✦</span>
                      <span className="text-[#1E2025]/85 dark:text-[#F8F9FA]/85 text-[11px] truncate">
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-semibold">{heroCms.bullet1Title || 'ASTU Cohort:'}</strong> {heroCms.bullet1Text || 'Class of 2026 Candidates'}
                      </span>
                    </ScrollListItem>
                    <ScrollListItem className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.05]">
                      <span className="text-[#D3AE36] font-bold">✦</span>
                      <span className="text-[#1E2025]/85 dark:text-[#F8F9FA]/85 text-[11px] truncate">
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-semibold">{heroCms.bullet2Title || 'EBCS & ERA:'}</strong> {heroCms.bullet2Text || 'Full Code Verification'}
                      </span>
                    </ScrollListItem>
                  </ScrollListGroup>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <button
                  type="button"
                  onClick={() => handleCmsAction(navigate, heroCms.primaryCtaPath, '#faq-accordion')}
                  className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-95 text-[#12151C] px-8 sm:px-9 py-3.5 sm:py-4 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-[0_10px_25px_rgba(211,174,54,0.35)] hover:shadow-[0_14px_32px_rgba(211,174,54,0.5)] flex items-center gap-2 cursor-pointer"
                >
                  <span>{heroCms.primaryCta || 'Explore Questions'}</span>
                  <HelpCircle size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleCmsAction(navigate, heroCms.secondaryCtaPath, '#glossary')}
                  className="rounded-full text-zinc-800 dark:text-zinc-200 hover:text-[#D3AE36] dark:hover:text-[#D3AE36] active:scale-95 px-6 py-3.5 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>{heroCms.secondaryCta || 'Engineering Glossary'}</span>
                  <BookOpen size={14} className="text-[#D3AE36]" />
                </button>
              </motion.div>

              {/* Quick KPI Stats Row */}
              <ScrollListGroup immediate stagger={0.09} delayChildren={0.32} className="grid grid-cols-3 gap-2.5 pt-1 w-full max-w-lg">
                <ScrollListItem className="py-2 text-left">
                  <span className="block text-xl sm:text-2xl font-black text-zinc-900 dark:text-white font-mono">{heroCms.kpi1Value || '5th'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi1Label || 'Academic Year'}</span>
                </ScrollListItem>
                <ScrollListItem className="py-2 text-left">
                  <span className="block text-xl sm:text-2xl font-black text-[#D3AE36] font-mono">{heroCms.kpi2Value || '5'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi2Label || 'Focus Areas'}</span>
                </ScrollListItem>
                <ScrollListItem className="py-2 text-left">
                  <span className="block text-xl sm:text-2xl font-black text-[#D3AE36] font-mono">{heroCms.kpi3Value || 'ASTU'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi3Label || 'SoCEA Brotherhood'}</span>
                </ScrollListItem>
              </ScrollListGroup>

            </div>

            {/* Right Column: Quick FAQ Topic Selector Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 flex flex-col gap-3"
            >
              <div className="w-full">
                
                <div className="flex items-center justify-between pb-3 mb-4 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse"></span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">{heroCms.quickCardTitle || 'Top Consultation Inquiries'}</span>
                  </div>
                  <span className="text-[10px] text-zinc-500 font-mono">{heroCms.quickCardBadge || 'Quick Answer'}</span>
                </div>

                <ScrollListGroup immediate stagger={0.09} delayChildren={0.25} className="flex flex-col gap-3">
                  {faqs.slice(0, 3).map((f, idx) => (
                    <ScrollListItem key={f.id || idx} direction="right">
                    <button
                      onClick={() => {
                        setSelectedCategory('All');
                        setSearchQuery('');
                        setOpenIndex(idx);
                        const el = document.getElementById('faq-accordion');
                        if (el) {
                          const y = el.getBoundingClientRect().top + window.pageYOffset - 85;
                          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
                        }
                      }}
                      className="w-full p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] transition-all text-left group shadow-xs cursor-pointer hover:bg-black/[0.05] dark:hover:bg-white/[0.06]"
                    >
                      <span className="text-[10px] font-mono text-[#D3AE36] uppercase tracking-wider block mb-1 font-bold">
                        {f.category} Discipline
                      </span>
                      <h4 className="text-xs font-bold text-[#1E2025] dark:text-[#F8F9FA] group-hover:text-[#D3AE36] transition-colors line-clamp-1 mb-1">
                        {f.question}
                      </h4>
                      <p className="text-[11px] text-zinc-500 dark:text-[#F8F9FA]/70 line-clamp-1">
                        {f.answer}
                      </p>
                    </button>
                    </ScrollListItem>
                  ))}
                </ScrollListGroup>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Infinite Marquee Ticker */}
      <TechMarquee />

      {/* ========================================================================= */}
      {/* 2. FILTER & SEARCH DOCK AND FAQ ACCORDION                                 */}
      {/* ========================================================================= */}
      <section id="faq-accordion" className="py-20 sm:py-24 bg-[#DFE2EB] dark:bg-[#1E2025] transition-colors scroll-mt-24 relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal variant="rise">
          <div className="py-4 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 pb-6 mb-8">
          
          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none items-center">
            {categories.map((cat) => {
              const count = cat === 'All'
                ? faqs.length
                : faqs.filter(f => f.category === cat).length;
              const isSelected = selectedCategory === cat;

              return (
                <SlidingFilterTab
                  key={cat}
                  isActive={isSelected}
                  layoutGroup="faq-category-pill"
                  onClick={() => setSelectedCategory(cat)}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                    isSelected 
                      ? 'bg-[#12151C] text-[#D3AE36] font-black' 
                      : 'bg-black/[0.05] dark:bg-white/[0.08] text-zinc-600 dark:text-[#F8F9FA]/60 font-bold'
                  }`}>
                    {count}
                  </span>
                </SlidingFilterTab>
              );
            })}
          </div>

          {/* Search Input with Reset */}
          <div className="relative min-w-[280px] sm:min-w-[340px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 w-4 h-4" />
            <input
              type="text"
              placeholder={heroCms.searchPlaceholder || 'Search questions, codes, fees...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/[0.04] dark:bg-white/[0.06] rounded-full pl-10 pr-9 py-2.5 text-xs text-[#1E2025] dark:text-[#F8F9FA] placeholder:text-zinc-400 dark:placeholder:text-[#F8F9FA]/40 focus:outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-[#F8F9FA]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          </div>
          </ScrollReveal>

          {/* Accordion List */}
          <div className="flex flex-col gap-4 mb-24">
            {filteredFaqs.length === 0 ? (
              <div className="py-20 text-center rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-8">
                <HelpCircle className="mx-auto w-12 h-12 text-[#D3AE36] mb-3 opacity-75" />
                <p className="text-[#1E2025] dark:text-[#F8F9FA] text-base font-bold mb-1">No FAQ items match your search.</p>
                <p className="text-zinc-500 dark:text-[#F8F9FA]/60 text-xs font-mono uppercase tracking-wider mb-4">Try clearing your filters or search keywords.</p>
                <button
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="rounded-full bg-[#D3AE36] text-[#12151C] px-6 py-2.5 text-xs font-mono uppercase font-bold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <ScrollReveal
                  key={faq.id || index}
                  variant="rise"
                  delay={Math.min(index * 0.05, 0.25)}
                >
                <div 
                  className="rounded-3xl transition-all duration-300 bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-7 group"
                >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left font-black text-base sm:text-lg text-[#1E2025] dark:text-[#F8F9FA] group-hover:text-[#D3AE36] dark:group-hover:text-[#D3AE36] flex justify-between items-center gap-4 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="p-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#D3AE36] shrink-0">
                      <HelpCircle size={18} />
                    </span>
                    <span className="leading-snug">{faq.question}</span>
                  </span>
                  <div className={`p-2 rounded-xl transition-all duration-300 shrink-0 ${isOpen ? 'bg-[#D3AE36] text-[#12151C] rotate-180' : 'bg-black/[0.04] dark:bg-white/[0.06] text-zinc-500 dark:text-zinc-400'}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                  <div className="mt-5 pt-5">
                    <div className="p-4 sm:p-5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] mb-3">
                      <p className="text-sm sm:text-base text-[#1E2025]/90 dark:text-[#F8F9FA]/90 leading-relaxed font-sans">
                        <strong className="text-[#D3AE36] font-semibold">✦ Technical Clarification: </strong>
                        {faq.answer}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono font-bold text-zinc-500 dark:text-[#F8F9FA]/60">
                      <span className="flex items-center gap-1.5 text-[#D3AE36]">
                        <CheckCircle2 size={13} /> Code &amp; Academic Verified
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] uppercase tracking-wider">
                        Discipline: {faq.category}
                      </span>
                    </div>
                  </div>
                  </motion.div>
                )}
                </AnimatePresence>
              </div>
              </ScrollReveal>
            );
          })}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. STRUCTURAL ENGINEERING GLOSSARY & BANNER SECTION                       */}
      {/* ========================================================================= */}
      <section id="glossary" className="py-20 sm:py-24 bg-[#F8F9FA] dark:bg-[#12151C] transition-colors scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollDatumDivider label="Engineering Glossary & Reference" className="mb-10" />
          
          <ScrollReveal variant="rise" className="mb-12">
            <EngineeringGlossary />
          </ScrollReveal>

          {/* Bottom Consultation Banner */}
          <BlueprintReveal className="mt-16">
          <div className="rounded-3xl bg-transparent sm:bg-black/[0.02] sm:dark:bg-white/[0.03] p-8 sm:p-10 flex flex-col sm:flex-row justify-between items-center gap-8">
            <div className="text-left max-w-2xl">
              <span className="text-[10px] font-mono uppercase text-[#D3AE36] tracking-wider block mb-1 font-bold">{ctaCms.eyebrow}</span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#1E2025] dark:text-[#F8F9FA] mb-2">
                {ctaCms.headline}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-[#F8F9FA]/70 leading-relaxed">
                {ctaCms.description}
              </p>
            </div>
            <button
              onClick={() => handleCmsAction(navigate, ctaCms.ctaPath, '/contact#contact-form')}
              className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] text-[#12151C] px-8 py-4 text-xs font-mono font-extrabold uppercase tracking-wider transition-all shadow-[0_10px_25px_rgba(211,174,54,0.3)] shrink-0 flex items-center gap-2 hover:scale-[1.02] cursor-pointer"
            >
              <span>{ctaCms.ctaLabel || 'Connect With Brothers'}</span>
              <ArrowUpRight size={15} className="text-[#12151C]" />
            </button>
          </div>
          </BlueprintReveal>

        </div>
      </section>
    </div>
  );
};
