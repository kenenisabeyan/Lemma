import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Clock, 
  ArrowUpRight, 
  Calendar, 
  Search, 
  Sparkles, 
  BookOpen, 
  X, 
  Layers, 
  ShieldCheck, 
  ArrowRight
} from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { resolveMediaUrl } from '../../services/api';
import { usePageContent } from '../../context/PageContentContext';
import { handleCmsAction } from '../../utils/navAction';
import { formatDate } from '../../utils/formatDates';
import { Hero3DCanvas } from '../../components/engineering/Hero3DCanvas';
import { TechMarquee } from '../../components/common/TechMarquee';
import { BlueprintReveal } from '../../components/engineering/BlueprintReveal';
import {
  ScrollReveal,
  ScrollSpotlightCard,
  ScrollParallax,
  ScrollDatumDivider,
  ScrollListGroup,
  ScrollListItem,
  SlidingFilterTab
} from '../../components/common/ScrollMotion';

export const InsightsPage = () => {
  const navigate = useNavigate();
  const { data } = useFetch('/insights');
  const { section } = usePageContent('insights');
  const heroCms = section('hero');
  const ctaCms = section('ctaBanner');

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const defaultArticles = [
    {
      id: '1',
      title: 'EBCS EN 1998 Seismic Design Provisions for Multi-Story RC Frames in Great Rift Valley',
      slug: 'ebcs-en-1998-seismic-design-rift-valley',
      category: 'Seismic & Structural',
      excerpt: 'Evaluating dynamic response spectrum calculations, inter-story drift limits, and ductility detailing for reinforced concrete buildings in Ethiopia Seismic Zone 4.',
      readTime: '7 min read',
      publishedAt: 'Oct 12, 2026',
      imageUrl: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80'
    },
    {
      id: '2',
      title: 'Expansive Black Cotton Soil Stabilization with Hydrated Lime in Adama Subgrades',
      slug: 'expansive-black-cotton-soil-stabilization-adama',
      category: 'Geotechnical Engineering',
      excerpt: 'Experimental laboratory investigation of Atterberg limits, swell pressure reduction, and CBR improvement using 4% to 6% lime admixtures in East Shoa soils.',
      readTime: '6 min read',
      publishedAt: 'Sep 28, 2026',
      imageUrl: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&q=80'
    },
    {
      id: '3',
      title: 'AutoCAD Civil 3D Highway Route Alignment & Mass-Haul Optimization per ERA Manuals',
      slug: 'autocad-civil-3d-highway-alignment-era',
      category: 'Highway & Transportation',
      excerpt: 'Balancing cut and fill earthwork volumes while enforcing minimum stopping sight distances and transition curves on Ethiopian trunk corridors.',
      readTime: '8 min read',
      publishedAt: 'Aug 15, 2026',
      imageUrl: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80'
    }
  ];

  const articles = data?.insights?.length ? data.insights : defaultArticles;
  const categories = ['All', ...new Set(articles.map(a => a.category).filter(Boolean))];

  const filteredArticles = articles.filter(item => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featuredArticle = articles[0] || defaultArticles[0];

  return (
    <div className="min-h-screen bg-transparent text-inherit relative selection:bg-[#D3AE36] selection:text-white transition-colors duration-200">
      
      {/* ========================================================================= */}
      {/* 1. CINEMATIC INSIGHTS & WHITEPAPERS HERO SECTION                          */}
      {/* ========================================================================= */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#F8F9FA] dark:bg-[#12151C] transition-colors">
        
        {/* Ambient Glow */}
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
            
            {/* Left Column: Scope, Headline, Philosophy */}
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
                <div className="p-4 sm:p-5 rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] space-y-3.5 max-w-xl">
                  <div className="flex items-center justify-between pb-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#1E2025]/70 dark:text-[#F8F9FA]/70 font-bold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D3AE36]"></span>
                      {heroCms.cardTitle}
                    </span>
                    <span className="text-[10px] font-mono text-[#D3AE36] font-bold bg-[#D3AE36]/10 px-2.5 py-0.5 rounded-full">
                      {heroCms.cardBadge}
                    </span>
                  </div>

                  <p className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 text-xs sm:text-sm leading-relaxed text-left font-medium">
                    {heroCms.description}
                  </p>

                  {/* Micro-Bullet Highlights */}
                  <ScrollListGroup immediate stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5 font-mono text-xs">
                    <ScrollListItem className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.05]">
                      <span className="text-[#D3AE36] font-bold">✦</span>
                      <span className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 text-[11px] truncate">
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-bold">{heroCms.bullet1Title || 'Seismic:'}</strong> {heroCms.bullet1Text || 'EBCS EN 1998 Zone 4'}
                      </span>
                    </ScrollListItem>
                    <ScrollListItem className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.05]">
                      <span className="text-[#D3AE36] font-bold">✦</span>
                      <span className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 text-[11px] truncate">
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-bold">{heroCms.bullet2Title || 'Soils:'}</strong> {heroCms.bullet2Text || 'Lime Stabilization (CBR)'}
                      </span>
                    </ScrollListItem>
                  </ScrollListGroup>
                </div>

                {/* Authority Badges */}
                <ScrollListGroup immediate stagger={0.07} delayChildren={0.22} className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-xs">
                  <ScrollListItem className="flex items-center gap-2 text-[#1E2025]/80 dark:text-[#F8F9FA]/80">
                    <BookOpen size={15} className="text-[#D3AE36] shrink-0" />
                    <span className="font-semibold">{heroCms.auth1 || 'ASTU SoCEA Capstones'}</span>
                  </ScrollListItem>
                  <ScrollListItem className="flex items-center gap-2 text-[#1E2025]/80 dark:text-[#F8F9FA]/80">
                    <ShieldCheck size={15} className="text-[#D3AE36] shrink-0" />
                    <span className="font-semibold">{heroCms.auth2 || 'EBCS & ERA Commentary'}</span>
                  </ScrollListItem>
                  <ScrollListItem className="flex items-center gap-2 text-[#1E2025]/80 dark:text-[#F8F9FA]/80">
                    <Layers size={15} className="text-[#D3AE36] shrink-0" />
                    <span className="font-semibold">{heroCms.auth3 || 'Free Open Access'}</span>
                  </ScrollListItem>
                </ScrollListGroup>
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
                  onClick={() => handleCmsAction(navigate, heroCms.primaryCtaPath, '#articles-feed')}
                  className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-95 text-[#12151C] px-8 sm:px-9 py-3.5 sm:py-4 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-[0_10px_25px_rgba(211,174,54,0.35)] hover:shadow-[0_14px_32px_rgba(211,174,54,0.5)] flex items-center gap-2 cursor-pointer font-mono"
                >
                  <span>{heroCms.primaryCta}</span>
                  <ArrowRight size={15} />
                </button>
                <button
                  onClick={() => handleCmsAction(navigate, heroCms.secondaryCtaPath, '/resources')}
                  className="rounded-full text-[#1E2025] dark:text-[#F8F9FA] hover:text-[#D3AE36] dark:hover:text-[#D3AE36] active:scale-95 px-6 py-3.5 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer font-mono"
                >
                  <span>{heroCms.secondaryCta}</span>
                  <Sparkles size={14} className="text-[#D3AE36]" />
                </button>
              </motion.div>

              {/* Quick KPI Stats Row */}
              <ScrollListGroup immediate stagger={0.09} delayChildren={0.34} className="grid grid-cols-3 gap-2.5 pt-1 w-full max-w-lg">
                <ScrollListItem className="p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-left">
                  <span className="block text-xl sm:text-2xl font-black text-[#1E2025] dark:text-[#F8F9FA] font-mono">{heroCms.kpi1Value || '12+'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-[#1E2025]/60 dark:text-[#F8F9FA]/60 font-medium">{heroCms.kpi1Label || 'Research Papers'}</span>
                </ScrollListItem>
                <ScrollListItem className="p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-left">
                  <span className="block text-xl sm:text-2xl font-black text-[#D3AE36] font-mono">{heroCms.kpi2Value || '3'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-[#1E2025]/60 dark:text-[#F8F9FA]/60 font-medium">{heroCms.kpi2Label || 'Focus Disciplines'}</span>
                </ScrollListItem>
                <ScrollListItem className="p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-left">
                  <span className="block text-xl sm:text-2xl font-black text-[#D3AE36] font-mono">{heroCms.kpi3Value || 'Free'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-[#1E2025]/60 dark:text-[#F8F9FA]/60 font-medium">{heroCms.kpi3Label || 'Open Access'}</span>
                </ScrollListItem>
              </ScrollListGroup>

            </div>

            {/* Right Column: Featured Research Spotlight */}
            <div className="lg:col-span-5">
            <ScrollParallax offsetPx={16} scaleRange={[0.985, 1.015]}>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col gap-4"
            >
              <div className="relative w-full overflow-hidden group rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-5">
                
                <div className="flex items-center justify-between pb-3 mb-3 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse"></span>
                    <span className="font-bold text-[#1E2025] dark:text-[#F8F9FA] uppercase tracking-wider">{heroCms.spotlightHeader || 'Featured Whitepaper'}</span>
                  </div>
                  <span className="text-[10px] text-[#D3AE36] font-bold uppercase">
                    {featuredArticle.readTime}
                  </span>
                </div>

                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#12151C] mb-4">
                  <img
                    src={resolveMediaUrl(featuredArticle.imageUrl)}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                  <span className="absolute top-3 left-3 bg-black/65 backdrop-blur-md text-[#D3AE36] text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase shadow-xs">
                    {featuredArticle.category}
                  </span>

                  <div className="absolute bottom-3 left-3 right-3 text-[#F8F9FA]">
                    <span className="text-[10px] font-mono text-zinc-300 flex items-center gap-1 mb-1">
                      <Calendar size={11} className="text-[#D3AE36]" /> {formatDate(featuredArticle.publishedAt)}
                    </span>
                    <h3 className="font-extrabold text-base sm:text-lg leading-tight line-clamp-2">
                      {featuredArticle.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-[#1E2025]/80 dark:text-[#F8F9FA]/75 leading-relaxed mb-4 line-clamp-2">
                  {featuredArticle.excerpt}
                </p>

                <Link
                  to={`/insights/${featuredArticle.slug || 'innovations-high-strength-c80-concrete'}`}
                  className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-95 text-[#12151C] px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <span>{heroCms.spotlightBtnLabel || 'Read Complete Paper'}</span>
                  <ArrowRight size={13} className="text-[#12151C]" />
                </Link>

              </div>
            </motion.div>
            </ScrollParallax>
            </div>

          </div>
        </div>
      </section>

      {/* Infinite Marquee Ticker */}
      <TechMarquee />

      {/* ========================================================================= */}
      {/* 2. FILTER & SEARCH DOCK AND ARTICLES FEED                                 */}
      {/* ========================================================================= */}
      <section id="articles-feed" className="py-20 sm:py-24 bg-[#DFE2EB] dark:bg-[#1E2025] transition-colors scroll-mt-24 relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal variant="rise">
          <div className="py-4 mb-8 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
            
            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none items-center">
              {categories.map((cat) => {
                const count = cat === 'All'
                  ? articles.length
                  : articles.filter(a => a.category === cat).length;
                const isSelected = selectedCategory === cat;

                return (
                  <SlidingFilterTab
                    key={cat}
                    isActive={isSelected}
                    layoutGroup="insights-category-pill"
                    onClick={() => setSelectedCategory(cat)}
                  >
                    <span>{cat}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isSelected 
                        ? 'bg-[#12151C] text-[#F8F9FA] font-black' 
                        : 'bg-black/[0.05] dark:bg-white/[0.08] text-[#1E2025]/70 dark:text-[#F8F9FA]/70'
                    }`}>
                      {count}
                    </span>
                  </SlidingFilterTab>
                );
              })}
            </div>

            {/* Search Input with Reset */}
            <div className="relative min-w-[280px] sm:min-w-[320px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#D3AE36] w-4 h-4" />
              <input
                type="text"
                placeholder={heroCms.searchPlaceholder || 'Search research papers, EBCS codes, ERA manuals...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/[0.04] dark:bg-white/[0.06] rounded-full pl-10 pr-9 py-2.5 text-xs text-[#1E2025] dark:text-[#F8F9FA] placeholder:text-[#1E2025]/50 dark:placeholder:text-[#F8F9FA]/50 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#1E2025]/60 dark:text-[#F8F9FA]/60 hover:text-[#D3AE36] cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

          </div>
          </ScrollReveal>

          {/* Articles Grid */}
          <div>
            {filteredArticles.length === 0 ? (
              <div className="py-24 text-center mb-16">
                <BookOpen className="mx-auto w-12 h-12 text-[#D3AE36] mb-3 opacity-75" />
                <p className="text-[#1E2025] dark:text-[#F8F9FA] text-base font-bold mb-1">No technical publications match your query.</p>
                <p className="text-zinc-500 text-xs font-mono uppercase tracking-wider mb-4">Try clearing your filters or search keywords.</p>
                <button
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="rounded-full bg-[#D3AE36] text-[#12151C] px-5 py-2 text-xs font-mono uppercase font-bold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {filteredArticles.map((item, idx) => (
                  <ScrollSpotlightCard
                    key={item.id}
                    delay={Math.min(idx * 0.08, 0.32)}
                    className="rounded-3xl bg-transparent sm:bg-black/[0.02] sm:dark:bg-white/[0.03] p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
                  >
                  <Link
                    to={`/insights/${item.slug || 'ebcs-en-1998-seismic-design-rift-valley'}`}
                    className="flex flex-col justify-between h-full cursor-pointer"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-[#12151C] overflow-hidden relative rounded-2xl mb-4">
                        {item.imageUrl && (
                          <img 
                            src={resolveMediaUrl(item.imageUrl)} 
                            alt={item.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" 
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                        <span className="absolute top-3 left-3 rounded-full bg-black/65 backdrop-blur-md text-[#D3AE36] text-[10px] font-mono font-bold px-3 py-1 uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center gap-3 text-[10px] font-mono text-[#1E2025]/60 dark:text-[#F8F9FA]/60 mb-2 uppercase tracking-wider">
                          <span className="flex items-center gap-1"><Calendar size={12} className="text-[#D3AE36]" /> {formatDate(item.publishedAt)}</span>
                          <span>·</span>
                          <span className="flex items-center gap-1"><Clock size={12} className="text-[#D3AE36]" /> {item.readTime}</span>
                        </div>

                        <h3 className="text-lg font-bold text-[#1E2025] dark:text-[#F8F9FA] group-hover:text-[#D3AE36] dark:group-hover:text-[#D3AE36] transition-colors mb-2 leading-snug">
                          {item.title}
                        </h3>

                        <p className="text-xs text-[#1E2025]/80 dark:text-[#F8F9FA]/75 leading-relaxed line-clamp-3">
                          {item.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 flex items-center justify-between">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36] group-hover:text-[#C29F2F] transition-colors flex items-center gap-1.5">
                        Read Paper <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                      <span className="text-[10px] font-mono text-[#1E2025]/50 dark:text-[#F8F9FA]/50">
                        ASTU SoCEA
                      </span>
                    </div>
                  </Link>
                  </ScrollSpotlightCard>
                ))}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. TECHNICAL RESEARCH COLLABORATION & ADVISORY SECTION                    */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 bg-[#F8F9FA] dark:bg-[#12151C] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <ScrollDatumDivider label="Research Collaboration" />
          <BlueprintReveal>
          <div className="p-8 sm:p-10 rounded-3xl bg-transparent sm:bg-black/[0.02] sm:dark:bg-white/[0.03] transition-all flex flex-col sm:flex-row justify-between items-center gap-8">
            <div className="text-left max-w-2xl space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D3AE36] font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{ctaCms.badge}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#1E2025] dark:text-[#F8F9FA] tracking-tight leading-snug">
                {ctaCms.headline}
              </h3>
              <p className="text-xs sm:text-sm text-[#1E2025]/80 dark:text-[#F8F9FA]/80 leading-relaxed">
                {ctaCms.description}
              </p>
            </div>
            <button
              onClick={() => handleCmsAction(navigate, ctaCms.ctaPath, '/contact#contact-form')}
              className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] text-[#12151C] px-8 py-4 text-xs font-mono font-extrabold uppercase tracking-wider transition-all shadow-md shrink-0 flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span>{ctaCms.ctaLabel}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
          </BlueprintReveal>
        </div>
      </section>
    </div>
  );
};
