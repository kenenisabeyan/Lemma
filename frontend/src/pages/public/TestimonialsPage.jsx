import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Quote, 
  Star, 
  Building, 
  ShieldCheck, 
  ArrowUpRight, 
  Search, 
  Sparkles, 
  MessageSquareQuote,
  X,
  CheckCircle2,
  Building2
} from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { resolveMediaUrl } from '../../services/api';
import { usePageContent } from '../../context/PageContentContext';
import { handleCmsAction } from '../../utils/navAction';
import { Hero3DCanvas } from '../../components/engineering/Hero3DCanvas';
import { TechMarquee } from '../../components/common/TechMarquee';
import { BlueprintReveal } from '../../components/engineering/BlueprintReveal';
import {
  ScrollReveal,
  ScrollSpotlightCard,
  ScrollDatumDivider,
  ScrollTiltFrame,
  ScrollListGroup,
  ScrollListItem,
  SlidingFilterTab
} from '../../components/common/ScrollMotion';

export const TestimonialsPage = () => {
  const navigate = useNavigate();
  const { data } = useFetch('/testimonials');
  const { section } = usePageContent('testimonials');
  const heroCms = section('hero');
  const ctaCms = section('ctaBanner');

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const defaultTestimonials = [
    {
      id: '1',
      clientName: 'Dr. Dawit Mengistu, PhD',
      clientRole: 'Associate Professor & Capstone Advisor',
      clientCompany: 'ASTU School of Civil Engineering & Architecture (SoCEA)',
      category: 'Academic Faculty',
      avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80',
      content: 'Lemma Amensisa and his 5th-year brothers demonstrated exemplary structural rigor on their B+G+10 RC tower capstone. Their mastery of ETABS seismic modeling per EBCS EN 1998 sets a benchmark for graduating engineers.',
      rating: 5
    },
    {
      id: '2',
      clientName: 'Eng. Tigist Bekele, PE',
      clientRole: 'Senior Highway Design Engineer',
      clientCompany: 'Oromia Construction Corporation (OCC)',
      category: 'Industry Mentors',
      avatarUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80',
      content: 'During their university internship, Lemma and his team performed highway corridor alignments using AutoCAD Civil 3D and verified earthwork balancing with exceptional attention to ERA standards.',
      rating: 5
    },
    {
      id: '3',
      clientName: 'Yonas Tadesse',
      clientRole: '5th Year Civil Engineering Colleague',
      clientCompany: 'ASTU SoCEA Brotherhood · Class of 2026',
      category: 'Student Cohort',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80',
      content: 'Collaborating with Lemma across 5 years of rigorous structural mechanics, surveying field camps, and late-night capstone modeling built an unbreakable brotherhood of engineering excellence.',
      rating: 5
    }
  ];

  const testimonials = data?.testimonials?.length ? data.testimonials : defaultTestimonials;
  const categories = ['All', 'Academic Faculty', 'Industry Mentors', 'Student Cohort'];

  const matchesCategory = (t, cat) => {
    if (cat === 'All') return true;
    if (t.category === cat) return true;
    const role = (t.clientRole || '').toLowerCase();
    const company = (t.clientCompany || '').toLowerCase();
    if (cat === 'Student Cohort') {
      return role.includes('brother') || role.includes('student') || role.includes('colleague') || role.includes('co-researcher') || company.includes('brotherhood');
    }
    if (cat === 'Academic Faculty') {
      return !matchesCategory(t, 'Student Cohort') && (role.includes('professor') || role.includes('advisor') || role.includes('lecturer') || company.includes('university') || company.includes('astu'));
    }
    if (cat === 'Industry Mentors') {
      return role.includes('engineer') || role.includes('supervisor') || role.includes('architect') || role.includes('vp') || company.includes('oromia') || company.includes('corporation') || company.includes('properties') || company.includes('design');
    }
    return false;
  };

  const filteredTestimonials = testimonials.filter(t => {
    const roleMatches = matchesCategory(t, selectedCategory);

    const textMatches = searchQuery === '' ||
      t.clientName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.clientRole?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.clientCompany?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.content?.toLowerCase().includes(searchQuery.toLowerCase());

    return roleMatches && textMatches;
  });

  const featuredTestimonial = testimonials[0] || defaultTestimonials[0];

  return (
    <div className="min-h-screen bg-transparent text-inherit relative selection:bg-[#D3AE36] selection:text-white transition-colors duration-200">
      
      {/* ========================================================================= */}
      {/* 1. CINEMATIC TESTIMONIALS HERO SECTION                                    */}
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
            
            {/* Left Column: Scope, Headline, Trust Metrics */}
            <div className="lg:col-span-7 flex flex-col items-start text-left gap-5">
              
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/60 dark:bg-white/10 backdrop-blur-xl shadow-xs"
              >
                <div className="flex gap-0.5 text-[#D3AE36]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11} fill="#D3AE36" className="text-[#D3AE36]" />
                  ))}
                </div>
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
                    {heroCms.headlineAccent1}
                  </span>
                  <br />
                  <span className="text-[#D3AE36] opacity-95 inline-block">
                    {heroCms.headlineEnd}
                  </span>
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
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-semibold">{heroCms.bullet1Title || 'Faculty:'}</strong> {heroCms.bullet1Text || '5.0★ Capstone Rigor'}
                      </span>
                    </ScrollListItem>
                    <ScrollListItem className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.05]">
                      <span className="text-[#D3AE36] font-bold">✦</span>
                      <span className="text-[#1E2025]/85 dark:text-[#F8F9FA]/85 text-[11px] truncate">
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-semibold">{heroCms.bullet2Title || 'OCC Site:'}</strong> {heroCms.bullet2Text || 'Field Verified Honors'}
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
                  onClick={() => handleCmsAction(navigate, heroCms.primaryCtaPath, '#testimonials-grid')}
                  className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-95 text-[#12151C] px-8 sm:px-9 py-3.5 sm:py-4 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-[0_10px_25px_rgba(211,174,54,0.35)] hover:shadow-[0_14px_32px_rgba(211,174,54,0.5)] flex items-center gap-2 cursor-pointer"
                >
                  <span>{heroCms.primaryCta || 'Read Endorsements'}</span>
                  <MessageSquareQuote size={15} />
                </button>
                <button
                  onClick={() => handleCmsAction(navigate, heroCms.secondaryCtaPath, '/contact#contact-form')}
                  className="rounded-full text-zinc-800 dark:text-zinc-200 hover:text-[#D3AE36] dark:hover:text-[#D3AE36] active:scale-95 px-6 py-3.5 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>{heroCms.secondaryCta || 'Connect With Us'}</span>
                  <Building2 size={14} className="text-[#D3AE36]" />
                </button>
              </motion.div>

              {/* Quick KPI Stats Row */}
              <ScrollListGroup immediate stagger={0.09} delayChildren={0.32} className="grid grid-cols-3 gap-2.5 pt-1 w-full max-w-lg">
                <ScrollListItem className="py-2 text-left">
                  <span className="block text-xl sm:text-2xl font-black text-zinc-900 dark:text-white font-mono">{heroCms.kpi1Value || '5th'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi1Label || 'Academic Year'}</span>
                </ScrollListItem>
                <ScrollListItem className="py-2 text-left">
                  <span className="block text-xl sm:text-2xl font-black text-[#D3AE36] font-mono">{heroCms.kpi2Value || '5.0★'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi2Label || 'Faculty Score'}</span>
                </ScrollListItem>
                <ScrollListItem className="py-2 text-left">
                  <span className="block text-xl sm:text-2xl font-black text-[#D3AE36] font-mono">{heroCms.kpi3Value || 'ASTU'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi3Label || 'SoCEA Brotherhood'}</span>
                </ScrollListItem>
              </ScrollListGroup>

            </div>

            {/* Right Column: Featured Architectural Endorsement Card */}
            <div className="lg:col-span-5">
            <ScrollTiltFrame maxTilt={4}>
            <div
              className="flex flex-col gap-4"
            >
              <div className="relative w-full rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-7 group">
                
                <div className="flex items-center justify-between pb-3 mb-4 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse"></span>
                    <span className="font-bold text-[#1E2025] dark:text-[#F8F9FA] uppercase tracking-wider">{heroCms.spotlightTitle || 'Spotlight Endorsement'}</span>
                  </div>
                  <Quote size={18} className="text-[#D3AE36]" />
                </div>

                <div className="flex gap-1 text-[#D3AE36] mb-4">
                  {[...Array(featuredTestimonial.rating || 5)].map((_, i) => (
                    <Star key={i} size={15} fill="#D3AE36" className="text-[#D3AE36]" />
                  ))}
                </div>

                <div className="p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] mb-5">
                  <p className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 text-sm sm:text-base leading-relaxed italic font-light">
                    "{featuredTestimonial.content}"
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4">
                  {featuredTestimonial.avatarUrl ? (
                    <img
                      src={resolveMediaUrl(featuredTestimonial.avatarUrl)}
                      alt={featuredTestimonial.clientName}
                      className="w-12 h-12 rounded-full object-cover shadow-xs"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-center text-[#D3AE36] font-bold text-xs">
                      CL
                    </div>
                  )}
                  <div className="overflow-hidden">
                    <h4 className="text-sm font-bold text-[#1E2025] dark:text-[#F8F9FA] truncate">{featuredTestimonial.clientName}</h4>
                    <p className="text-xs text-zinc-500 dark:text-[#F8F9FA]/60 truncate">{featuredTestimonial.clientRole}</p>
                    <span className="inline-block rounded-full bg-[#D3AE36]/10 px-2.5 py-0.5 text-[10px] font-mono text-[#D3AE36] uppercase tracking-wider mt-1 font-bold">
                      {featuredTestimonial.clientCompany}
                    </span>
                  </div>
                </div>

              </div>
            </div>
            </ScrollTiltFrame>
            </div>

          </div>
        </div>
      </section>

      {/* Infinite Marquee Ticker */}
      <TechMarquee />

      {/* ========================================================================= */}
      {/* 2. FILTER & SEARCH TELEMETRY DOCK & TESTIMONIALS                          */}
      {/* ========================================================================= */}
      <section id="testimonials-grid" className="py-20 sm:py-24 bg-[#DFE2EB] dark:bg-[#1E2025] transition-colors scroll-mt-24 relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="rise">
          <div className="py-4 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 pb-6 mb-8">
          
          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none items-center">
            {categories.map((cat) => {
              const count = testimonials.filter(t => matchesCategory(t, cat)).length;
              const isSelected = selectedCategory === cat;

              return (
                <SlidingFilterTab
                  key={cat}
                  isActive={isSelected}
                  layoutGroup="testimonials-category-pill"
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
              placeholder={heroCms.searchPlaceholder || 'Search by client, firm, or quote...'}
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

          {/* Testimonials Cards Grid */}
          <div>
            {filteredTestimonials.length === 0 ? (
              <div className="py-24 text-center rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-8">
                <MessageSquareQuote className="mx-auto w-12 h-12 text-[#D3AE36] mb-3 opacity-75" />
                <p className="text-[#1E2025] dark:text-[#F8F9FA] text-base font-bold mb-1">No endorsements match the selected criteria.</p>
                <p className="text-zinc-500 dark:text-[#F8F9FA]/60 text-xs font-mono uppercase tracking-wider mb-4">Try clearing your filters or search keywords.</p>
                <button
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] text-[#12151C] px-6 py-2.5 text-xs font-mono uppercase font-bold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredTestimonials.map((t, idx) => (
                  <ScrollSpotlightCard 
                    key={t.id}
                    delay={Math.min(idx * 0.08, 0.32)}
                    className="group rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-4 pb-3">
                        <div className="flex gap-1 text-[#D3AE36]">
                          {[...Array(t.rating || 5)].map((_, i) => (
                            <Star key={i} size={15} fill="#D3AE36" className="text-[#D3AE36]" />
                          ))}
                        </div>
                        <div className="p-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#D3AE36] group-hover:scale-110 transition-transform">
                          <Quote size={16} />
                        </div>
                      </div>

                      <div className="p-4 sm:p-5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] mb-6">
                        <p className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 text-sm leading-relaxed italic font-light">
                          "{t.content}"
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 pt-4">
                      {t.avatarUrl ? (
                        <img src={resolveMediaUrl(t.avatarUrl)} alt={t.clientName} className="w-12 h-12 rounded-full object-cover shadow-2xs" />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-center text-[#D3AE36] font-bold text-xs">
                          {t.clientName ? t.clientName.substring(0, 2).toUpperCase() : 'CL'}
                        </div>
                      )}
                      <div className="overflow-hidden">
                        <h4 className="text-sm font-bold text-[#1E2025] dark:text-[#F8F9FA] truncate">{t.clientName}</h4>
                        <p className="text-xs text-zinc-500 dark:text-[#F8F9FA]/60 truncate">{t.clientRole}</p>
                        <span className="inline-block rounded-full bg-[#D3AE36]/10 px-2 py-0.5 text-[10px] font-mono text-[#D3AE36] uppercase tracking-wider mt-1 font-bold truncate max-w-full">
                          {t.clientCompany}
                        </span>
                      </div>
                    </div>
                  </ScrollSpotlightCard>
                ))}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. COLLABORATION & RECRUITMENT BANNER SECTION                             */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 bg-[#F8F9FA] dark:bg-[#12151C] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <ScrollDatumDivider label="Graduate & Faculty Collaboration" />
          <BlueprintReveal>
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
