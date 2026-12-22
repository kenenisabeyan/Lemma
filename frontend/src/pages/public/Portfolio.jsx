import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  HardHat, 
  ArrowUpRight, 
  ArrowRight,
  Building2, 
  Layers, 
  ShieldCheck, 
  Sparkles, 
  Compass, 
  CheckCircle2, 
  MapPin,
  X,
  ExternalLink
} from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { resolveMediaUrl } from '../../services/api';
import { usePageContent } from '../../context/PageContentContext';
import { handleCmsAction } from '../../utils/navAction';
import { ProjectCard } from '../../components/engineering/ProjectCard';
import { BlueprintInspector } from '../../components/engineering/BlueprintInspector';
import { CaseStudyModal } from './CaseStudy';
import { PROJECT_CATEGORIES } from '../../utils/constants';
import { Hero3DCanvas } from '../../components/engineering/Hero3DCanvas';
import { TechMarquee } from '../../components/common/TechMarquee';
import { BlueprintReveal } from '../../components/engineering/BlueprintReveal';
import {
  ScrollReveal,
  ScrollTextMask,
  KineticWords,
  ScrollParallax,
  ScrollTiltFrame,
  ScrollListGroup,
  ScrollListItem,
  SlidingFilterTab,
  ScrollDatumDivider
} from '../../components/common/ScrollMotion';

export const Portfolio = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const { section } = usePageContent('projects');
  const heroCms = section('hero');
  const cadCms = section('cadInspector');
  const ctaCms = section('ctaBanner');

  const { data, loading } = useFetch('/projects');

  const allProjects = (data?.projects && data.projects.length > 0) ? data.projects : [
    {
      id: '1',
      title: 'ASTU Central Multipurpose Complex & Auditorium',
      slug: 'astu-central-multipurpose-complex',
      category: 'Structural & Buildings',
      location: 'ASTU Main Campus, Adama, Ethiopia',
      year: '2025 - 2026',
      client: 'ASTU School of Civil Engineering & Architecture (SoCEA)',
      role: 'Lead Student Structural Engineer & Capstone Group Lead',
      structuralSystem: 'Dual Reinforced Concrete Shear Wall & Moment Resisting Frame',
      materials: 'C30/37 Reinforced Concrete, Grade 500 High-Yield Ribbed Rebar',
      description: 'A 5-story multipurpose academic auditorium and library complex designed as the final year graduation capstone project at ASTU.',
      challenge: 'Addressing high seismic response factors in the Great East African Rift Valley corridor and optimizing long-span column-free seating areas.',
      engineeringApproach: 'Conducted 3D finite element modeling in ETABS, non-linear dynamic spectrum analysis, and foundation soil-structure interaction over Adama volcanic tuff.',
      solution: 'Engineered a dual RC shear wall core coupled with post-tensioned beam-slab systems conforming strictly to EBCS EN 1992 & EBCS EN 1998.',
      result: 'Received highest capstone evaluation honor from the ASTU civil engineering faculty and external industry evaluators.',
      imageUrl: 'https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&q=80',
      softwareUsed: '["ETABS","SAP2000","AutoCAD","SAFE"]'
    },
    {
      id: '2',
      title: 'Awash River Highway Link Bridge',
      slug: 'awash-river-highway-link-bridge',
      category: 'Highway & Transportation',
      location: 'Awash Basin Transit Corridor, Oromia, Ethiopia',
      year: '2024 - 2025',
      client: 'Ethiopian Roads Administration (ERA) Academic Case Study',
      role: 'Student Bridge Design Engineer & Team Modeler',
      structuralSystem: 'Prestressed Concrete Box Girder with Reinforced Concrete Piers',
      materials: 'Post-Tensioned C40 Concrete, High-Strength Strands, Reinforced Abutments',
      description: 'A 180-meter continuous prestressed concrete highway bridge designed to handle heavy freight transit across the Awash river basin.',
      challenge: 'Severe seasonal river flood scouring, expansive riverbank clay deposits, and high vehicular dynamic axle loads.',
      engineeringApproach: 'Utilized SAP2000 and Midas Civil for moving vehicle live-load analysis in accordance with ERA Bridge Design Manual and AASHTO LRFD specifications.',
      solution: 'Implemented deep driven bored pile foundations anchored into competent bedrock and elastomeric bearing pads to dissipate thermal expansion.',
      result: 'Engineered a resilient 100-year design life structure reducing freight detour times by 45 minutes.',
      imageUrl: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&q=80',
      softwareUsed: '["SAP2000","AutoCAD Civil 3D","Midas Civil"]'
    },
    {
      id: '3',
      title: 'Adama Smart Mixed-Use Commercial Plaza',
      slug: 'adama-smart-commercial-plaza',
      category: 'Geotechnical & Foundation',
      location: 'Adama Commercial Corridor, Ethiopia',
      year: '2025',
      client: 'Adama Urban Development & Infrastructure Syndicate',
      role: 'Senior Design Team Member',
      structuralSystem: 'Special RC Moment Resisting Frame on Compensated Raft Foundation',
      materials: 'High-Strength Concrete, Geosynthetic Reinforcement, ASTM A615 Steel',
      description: 'A 7-story commercial plaza engineered with sustainable thermal mass and underground parking in downtown Adama.',
      challenge: 'Challenging geotechnical conditions characterized by expansive black cotton soil with high swelling pressure and seasonal moisture fluctuations.',
      engineeringApproach: 'Conducted laboratory consolidation and direct shear testing at the ASTU Geotechnical Lab; modeled foundation settlement using SAFE.',
      solution: 'Designed a compensated reinforced concrete mat foundation combined with a 1.5m replacement layer of compacted granular sub-base.',
      result: 'Prevented differential settlement cracking and achieved full compliance with Ethiopian Building Code Standard (EBCS 7).',
      imageUrl: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&q=80',
      softwareUsed: '["SAFE","ETABS","AutoCAD","Geostudio"]'
    }
  ];

  const categories = ['All', ...new Set([
    ...allProjects.map((p) => p.category).filter(Boolean),
    ...PROJECT_CATEGORIES.filter((c) => c !== 'All')
  ])].filter((cat) => cat === 'All' || allProjects.some((p) => p.category === cat));

  const filteredProjects = allProjects.filter((proj) => {
    const matchesCategory = selectedCategory === 'All' || proj.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (proj.structuralSystem && proj.structuralSystem.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (proj.materials && proj.materials.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const spotlightProject = allProjects[spotlightIndex % allProjects.length];

  return (
    <div className="min-h-screen bg-transparent text-inherit relative selection:bg-[#D3AE36] selection:text-[#12151C] transition-colors duration-200">
      
      {/* ========================================================================= */}
      {/* CINEMATIC PORTFOLIO HERO SECTION                                          */}
      {/* ========================================================================= */}
      <section className="relative min-h-[92vh] sm:min-h-[88vh] flex flex-col justify-center items-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#F8F9FA] dark:bg-[#12151C] transition-colors">
        
        {/* Subtle Ambient Studio Lights (Wine & Gold) */}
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
            
            {/* Left Hero Column: Headline, Mission, Badges */}
            <div className="lg:col-span-7 flex flex-col items-start text-left gap-4 sm:gap-5">
              {heroCms.badge && (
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
              )}

              {/* Main Headline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="space-y-1 sm:space-y-2"
              >
                <h1 className="font-extrabold text-2xl sm:text-3xl md:text-[2.2rem] xl:text-[2.45rem] tracking-tight leading-tight text-zinc-900 dark:text-zinc-100 select-text">
                  {heroCms.headlineStart}{' '}
                  <span className="text-[#D3AE36] drop-shadow-[0_4px_20px_rgba(211,174,54,0.3)] select-text">
                    {heroCms.headlineAccent}
                  </span>
                  <br />
                  <span className="text-[#D3AE36] opacity-95 inline-block select-text">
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
                      {heroCms.archiveBadge}
                    </span>
                    <span className="text-[10px] font-mono text-[#D3AE36] font-bold bg-[#D3AE36]/10 px-2.5 py-0.5 rounded-full">
                      {heroCms.archiveCount}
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
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-bold">{heroCms.bullet1Title || 'RC Towers:'}</strong> {heroCms.bullet1Text || 'B+G+10 ETABS'}
                      </span>
                    </ScrollListItem>
                    <ScrollListItem className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.05]">
                      <span className="text-[#D3AE36] font-bold">✦</span>
                      <span className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 text-[11px] truncate">
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-bold">{heroCms.bullet2Title || 'Highways:'}</strong> {heroCms.bullet2Text || 'Civil 3D & ERA'}
                      </span>
                    </ScrollListItem>
                  </ScrollListGroup>
                </div>

                {/* Live Engineering KPI Badges */}
                <ScrollListGroup immediate stagger={0.08} delayChildren={0.28} className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 font-mono">
                  <ScrollListItem className="px-3.5 py-2.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-left">
                    <span className="block text-base sm:text-lg font-black text-[#D3AE36] font-mono">{heroCms.kpi1Value || '5th'}</span>
                    <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-[#1E2025]/60 dark:text-[#F8F9FA]/60 font-medium">{heroCms.kpi1Label || 'Academic Year'}</span>
                  </ScrollListItem>
                  <ScrollListItem className="px-3.5 py-2.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-left">
                    <span className="block text-base sm:text-lg font-black text-[#1E2025] dark:text-[#F8F9FA] font-mono">{heroCms.kpi2Value || '25+'}</span>
                    <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-[#1E2025]/60 dark:text-[#F8F9FA]/60 font-medium">{heroCms.kpi2Label || 'Capstones'}</span>
                  </ScrollListItem>
                  <ScrollListItem className="px-3.5 py-2.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-left">
                    <span className="block text-base sm:text-lg font-black text-[#D3AE36] font-mono">{heroCms.kpi3Value || '100%'}</span>
                    <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-[#1E2025]/60 dark:text-[#F8F9FA]/60 font-medium">{heroCms.kpi3Label || 'Defense Ready'}</span>
                  </ScrollListItem>
                  <ScrollListItem className="px-3.5 py-2.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-left">
                    <span className="block text-base sm:text-lg font-black text-[#D3AE36] font-mono">{heroCms.kpi4Value || 'ASTU'}</span>
                    <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-[#1E2025]/60 dark:text-[#F8F9FA]/60 font-medium">{heroCms.kpi4Label || 'SoCEA Brotherhood'}</span>
                  </ScrollListItem>
                </ScrollListGroup>
              </motion.div>

              {/* Signature Action Buttons (Exact Match to Home) */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap items-center justify-start gap-4 pt-1"
              >
                {/* Primary Filled Pill Button */}
                <button
                  type="button"
                  onClick={() => handleCmsAction(navigate, heroCms.primaryCtaPath, '#project-grid')}
                  className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-95 text-[#12151C] px-8 sm:px-9 py-3.5 sm:py-4 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-[0_10px_25px_rgba(211,174,54,0.35)] hover:shadow-[0_14px_32px_rgba(211,174,54,0.5)] flex items-center gap-2 group cursor-pointer"
                >
                  <Filter size={15} />
                  <span>{heroCms.primaryCta}</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Secondary Pill Button */}
                <button
                  type="button"
                  onClick={() => handleCmsAction(navigate, heroCms.secondaryCtaPath, '#cad-inspector')}
                  className="rounded-full text-[#1E2025] dark:text-[#F8F9FA] hover:text-[#D3AE36] dark:hover:text-[#D3AE36] active:scale-95 px-6 py-3.5 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Compass size={15} className="text-[#D3AE36]" />
                  <span>{heroCms.secondaryCta}</span>
                </button>
              </motion.div>

            </div>

            {/* Right Hero Column: Interactive Landmark Spotlight */}
            <div className="lg:col-span-5">
            <ScrollParallax offsetPx={16} scaleRange={[0.985, 1.015]}>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col gap-4"
            >
              <div className="relative w-full overflow-hidden group">
                
                {/* Header ribbon */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-black/5 dark:border-white/5 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse"></span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">{heroCms.spotlightTitle || 'Landmark Spotlight'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {allProjects.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSpotlightIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          spotlightIndex === idx 
                            ? 'w-6 bg-[#D3AE36]' 
                            : 'bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400'
                        }`}
                        title={`Select spotlight ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Spotlight Image & Badge */}
                <ScrollTiltFrame maxTilt={4}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={spotlightProject.id || spotlightIndex}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#12151C] shadow-inner">
                      <img
                        src={resolveMediaUrl(spotlightProject.imageUrl)}
                        alt={spotlightProject.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                      
                      <div className="absolute top-3 left-3 bg-white/90 dark:bg-[#12151C]/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono font-bold text-[#1E2025] dark:text-[#F8F9FA] uppercase">
                        {spotlightProject.category}
                      </div>

                      <div className="absolute top-3 right-3 bg-[#D3AE36] text-[#12151C] px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold uppercase shadow-sm">
                        {spotlightProject.year}
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 text-[#F8F9FA]">
                        <h3 className="font-extrabold text-lg sm:text-xl drop-shadow-md leading-tight mb-1">
                          {spotlightProject.title}
                        </h3>
                        <p className="text-zinc-300 text-xs font-mono flex items-center gap-1">
                          <MapPin size={12} className="text-[#D3AE36]" />
                          {spotlightProject.location}
                        </p>
                      </div>
                    </div>

                    {/* Structural Overview */}
                    <div className="pt-4 flex flex-col gap-3">
                      <div className="flex items-start justify-between gap-2 text-xs">
                        <div>
                          <span className="text-[10px] text-zinc-500 uppercase font-mono block">Structural System</span>
                          <span className="font-bold text-[#1E2025] dark:text-[#F8F9FA] line-clamp-1">{spotlightProject.structuralSystem}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
                </ScrollTiltFrame>

                <div className="flex items-center gap-2 pt-3">
                    <button
                      onClick={() => setSelectedProject(spotlightProject)}
                      className="flex-1 rounded-xl bg-[#D3AE36] hover:bg-[#C29F2F] text-[#12151C] px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(211,174,54,0.3)] cursor-pointer"
                    >
                      <span>{heroCms.inspectBtnLabel || 'Inspect Case Study'}</span>
                      <ArrowUpRight size={13} />
                    </button>
                    <button
                      onClick={() => setSpotlightIndex((prev) => (prev + 1) % allProjects.length)}
                      className="rounded-xl bg-black/[0.04] dark:bg-white/[0.05] hover:bg-[#D3AE36]/20 p-2.5 text-zinc-600 dark:text-[#F8F9FA]/80 hover:text-zinc-900 dark:hover:text-[#D3AE36] transition-all cursor-pointer"
                      title="Next Landmark"
                    >
                      <Sparkles size={16} className="text-[#D3AE36]" />
                    </button>
                  </div>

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
      {/* 2. FILTER & SEARCH TELEMETRY DOCK & PROJECT GRID                          */}
      {/* ========================================================================= */}
      <section id="project-grid" className="py-20 sm:py-24 bg-[#DFE2EB] dark:bg-[#1E2025] transition-colors scroll-mt-24 relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal variant="rise">
          <div className="py-4 mb-8 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 border-b border-black/5 dark:border-white/5">
            
            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none items-center">
              {categories.map((cat) => {
                const count = cat === 'All' 
                  ? allProjects.length 
                  : allProjects.filter(p => p.category === cat).length;
                const isSelected = selectedCategory === cat;

                return (
                  <SlidingFilterTab
                    key={cat}
                    isActive={isSelected}
                    layoutGroup="portfolio-category-pill"
                    onClick={() => setSelectedCategory(cat)}
                  >
                    <span>{cat}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isSelected 
                        ? 'bg-[#12151C] text-[#F8F9FA] font-black' 
                        : 'bg-[#12151C]/10 dark:bg-[#12151C] text-[#1E2025]/70 dark:text-[#F8F9FA]/70'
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
                placeholder={heroCms.searchPlaceholder || 'Search capstone, RC frame, highway, soil...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/[0.04] dark:bg-white/[0.05] rounded-full focus:ring-1 focus:ring-[#D3AE36] pl-10 pr-9 py-2.5 text-xs text-[#1E2025] dark:text-[#F8F9FA] placeholder:text-[#1E2025]/50 dark:placeholder:text-[#F8F9FA]/50 focus:outline-none transition-colors"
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

          {/* Project Grid */}
          <div>
            {filteredProjects.length === 0 ? (
              <div className="py-24 text-center">
                <HardHat className="w-12 h-12 text-[#D3AE36] mx-auto mb-4 opacity-75" />
                <p className="text-[#1E2025] dark:text-[#F8F9FA] text-base font-bold mb-1">No capstone projects match your search.</p>
                <p className="text-zinc-500 text-xs font-mono uppercase tracking-wider mb-4">Try clearing your filters or search keywords.</p>
                <button
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="rounded-full bg-[#D3AE36] text-[#12151C] px-5 py-2 text-xs font-mono uppercase font-bold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onClick={(p) => setSelectedProject(p)}
                  />
                ))}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE DRAWING DOSSIER & CAD INSPECTOR SECTION                    */}
      {/* ========================================================================= */}
      <section id="cad-inspector" className="py-20 sm:py-24 bg-[#F8F9FA] dark:bg-[#12151C] transition-colors scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollDatumDivider label="CAD Layer Telemetry" className="mb-10" />
          
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <ScrollReveal variant="fade">
              <div className="inline-flex items-center gap-2 rounded-full bg-black/[0.04] dark:bg-white/[0.06] px-4 py-1.5 text-xs font-mono text-[#D3AE36] mb-4 font-bold">
                <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse"></span>
                {cadCms.badge}
              </div>
            </ScrollReveal>
            <ScrollTextMask showRule ruleAlign="center">
              <h2 className="text-3xl md:text-5xl font-black text-[#1E2025] dark:text-[#F8F9FA] tracking-tight mb-4">
                {cadCms.titlePrefix} <span className="text-[#D3AE36]">{cadCms.titleAccent}</span>
              </h2>
            </ScrollTextMask>
            <ScrollReveal variant="rise" delay={0.12}>
              <p className="text-[#1E2025]/85 dark:text-[#F8F9FA]/80 text-sm md:text-base leading-relaxed mt-3">
                <KineticWords text={cadCms.subtitle} />
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="rise" delay={0.08}>
            <BlueprintInspector />
          </ScrollReveal>

          {/* High-Stakes Consultation Banner */}
          <BlueprintReveal className="mt-16">
          <div className="p-8 sm:p-10 rounded-3xl bg-transparent sm:bg-black/[0.02] sm:dark:bg-white/[0.03] transition-all flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left max-w-2xl space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D3AE36] font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{ctaCms.badge}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-[#1E2025] dark:text-[#F8F9FA] tracking-tight leading-snug">
                {ctaCms.headline}
              </h3>
              <p className="text-xs sm:text-sm text-[#1E2025]/80 dark:text-[#F8F9FA]/80 leading-relaxed">
                {ctaCms.description}
              </p>
            </div>
            <button
              onClick={() => handleCmsAction(navigate, ctaCms.ctaPath, '/contact#contact-form')}
              className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-95 text-[#12151C] px-8 py-4 text-xs font-mono font-extrabold uppercase tracking-wider transition-all shadow-[0_10px_25px_rgba(211,174,54,0.35)] shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <span>{ctaCms.ctaLabel}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
          </BlueprintReveal>

        </div>
      </section>

      {/* Case Study Modal */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
};
