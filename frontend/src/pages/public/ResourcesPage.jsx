import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Download, 
  FileCode, 
  ShieldCheck, 
  Search, 
  Filter, 
  CheckCircle2, 
  Calculator, 
  Activity, 
  Sparkles, 
  Layers, 
  ArrowUpRight,
  X,
  ArrowRight,
  Wind,
  Award,
  TrendingDown,
  Compass
} from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { getApiBaseUrl } from '../../services/api';
import { usePageContent } from '../../context/PageContentContext';
import { handleCmsAction } from '../../utils/navAction';
import { BeamShearMomentSolver } from '../../components/engineering/BeamShearMomentSolver';
import { CodeComplianceMatrix } from '../../components/engineering/CodeComplianceMatrix';
import { EngineeringPrinciplesMatrix } from '../../components/engineering/EngineeringPrinciplesMatrix';
import { ValueEngineeringCalculator } from '../../components/engineering/ValueEngineeringCalculator';
import { PEVerificationPortal } from '../../components/engineering/PEVerificationPortal';
import { WindTunnelSimulator } from '../../components/engineering/WindTunnelSimulator';
import { ErrorBoundary } from '../../components/common/ErrorBoundary';
import { Hero3DCanvas } from '../../components/engineering/Hero3DCanvas';
import { TechMarquee } from '../../components/common/TechMarquee';
import { BlueprintReveal } from '../../components/engineering/BlueprintReveal';
import {
  ScrollReveal,
  ScrollTextMask,
  KineticWords,
  ScrollSpotlightCard,
  ScrollDatumDivider,
  ScrollListGroup,
  ScrollListItem,
  SlidingFilterTab
} from '../../components/common/ScrollMotion';

export const ResourcesPage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadNotification, setDownloadNotification] = useState(null);
  const [activeStudioLab, setActiveStudioLab] = useState('beam');
  const { section } = usePageContent('resources');
  const { section: contactSection } = usePageContent('contact');
  const { section: globalSection } = usePageContent('global');
  const channelsCms = contactSection('channels');
  const footerCms = globalSection('footer');
  const heroCms = section('hero');
  const studioCms = section('studioHeader');

  const { data } = useFetch('/resources');

  const defaultResources = [
    {
      id: '1',
      title: 'ASTU B+G+10 Capstone RC Design Checklist (EBCS EN 1992 & 1998)',
      category: 'Design Guides',
      format: 'PDF',
      fileSize: '2.4 MB',
      description: 'Comprehensive structural audit sheet covering lateral drift limits, ductility class medium (DCM) shear walls, and Great Rift Valley seismic spectrum.'
    },
    {
      id: '2',
      title: 'Rift Valley Expansive Black Cotton Soil Foundation Guide',
      category: 'Technical Specifications',
      format: 'PDF',
      fileSize: '3.8 MB',
      description: 'ASTU geotechnical lab procedures for free swell index, lime/cement stabilization, and isolated footing vs. strap beam design.'
    },
    {
      id: '3',
      title: 'ERA Highway Geometric & Cross-Section CAD/BIM Detail Sheets',
      category: 'CAD / BIM Templates',
      format: 'PDF / DWG',
      fileSize: '9.2 MB',
      description: 'AutoCAD Civil 3D templates for Ethiopian Roads Administration DC6 standard, super-elevation transitions, and standard box culverts.'
    },
    {
      id: '4',
      title: 'Reinforced Concrete Beam & Column Bar Bending Schedule (BBS) Calculator',
      category: 'Engineering Calculations',
      format: 'PDF / XLS',
      fileSize: '1.4 MB',
      description: 'Automated Excel formulation for rebar cutting lengths, lap lengths per EBCS EN 1992-1-1, and steel tonnage estimation.'
    }
  ];

  const resources = (data?.resources && data.resources.length > 0) ? data.resources : defaultResources;
  const categories = ['All', ...new Set(resources.map(r => r.category).filter(Boolean))];

  const filteredResources = resources.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDownload = async (item) => {
    const isLiveResource = Boolean(data?.resources?.some(r => r.id === item.id));
    if (isLiveResource) {
      try {
        const response = await fetch(`${getApiBaseUrl()}/resources/${encodeURIComponent(item.id)}/download`);
        if (response.ok) {
          const blob = await response.blob();
          const disposition = response.headers.get('content-disposition') || '';
          const match = disposition.match(/filename="?([^"]+)"?/i);
          const filename = match?.[1] || `${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
          setDownloadNotification(`Downloaded: ${item.title}`);
          setTimeout(() => setDownloadNotification(null), 3500);
          return;
        }
      } catch {
        // Fallback to local technical brief download if API download is unavailable
      }
    }

    const authorLabel = footerCms.name || 'Lemma Amensisa & 5th Year Civil Engineering Brothers';
    const campusLabel = `${channelsCms.campusTitle || 'ASTU'} · ${channelsCms.campusSubtitle || 'Adama, Ethiopia'}`;
    const contactEmail = channelsCms.emailDisplay || footerCms.copyEmail || 'lemmayezedlij21@gmail.com';
    const contactPhone = channelsCms.phoneDisplay || footerCms.phoneHref || '+251 934 830 919';

    const content = `=====================================================
ASTU CIVIL ENGINEERING TECHNICAL RESOURCE
Title: ${item.title}
Category: ${item.category}
Standard: EBCS EN 1990 / 1991 / 1992 / 1998 & ERA Standards 2024
Authors: ${authorLabel}
Institution: Adama Science and Technology University (ASTU) · SoCEA
Academic Year: 5th Year Graduating Candidates · Class of 2026
=====================================================

DESCRIPTION:
${item.description}

CORE TECHNICAL GUIDANCE (ETHIOPIAN PRACTICE):
1. Verify Rift Valley seismic zone design acceleration (Zone 4) per EBCS EN 1998-1:2015.
2. Ensure minimum ductile rebar elongation limits and confinement links per EBCS EN 1992-1-1.
3. Test expansive black cotton soil active clay swell index before final foundation footing sizing.
4. Highway horizontal and vertical curves must strictly satisfy ERA Geometric Design Manual 2024 specifications.

For academic consultation or capstone collaboration:
Email: ${contactEmail}
Campus: ${campusLabel}
Phone: ${contactPhone}
=====================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadNotification(`Downloaded: ${item.title}`);
    setTimeout(() => setDownloadNotification(null), 3500);
  };

  return (
    <div className="min-h-screen bg-transparent text-inherit relative selection:bg-[#D3AE36] selection:text-white transition-colors duration-200">
      
      {/* ========================================================================= */}
      {/* 1. CINEMATIC RESOURCES & TOOLKIT HERO SECTION                             */}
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
            
            {/* Left Column: Scope, Headline, Bio */}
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
                  <span className="text-[#D3AE36]">
                    {heroCms.headlineAccent}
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
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-semibold">{heroCms.bullet1Title || 'EBCS EN & ERA:'}</strong> {heroCms.bullet1Text || 'Full Code Compliance'}
                      </span>
                    </ScrollListItem>
                    <ScrollListItem className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.05]">
                      <span className="text-[#D3AE36] font-bold">✦</span>
                      <span className="text-[#1E2025]/85 dark:text-[#F8F9FA]/85 text-[11px] truncate">
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-semibold">{heroCms.bullet2Title || 'Live Solvers:'}</strong> {heroCms.bullet2Text || 'Shear, Moment & BBS'}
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
                  onClick={() => handleCmsAction(navigate, heroCms.primaryCtaPath, '#resources-feed')}
                  className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-95 text-[#12151C] px-8 sm:px-9 py-3.5 sm:py-4 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-[0_10px_25px_rgba(211,174,54,0.35)] hover:shadow-[0_14px_32px_rgba(211,174,54,0.5)] flex items-center gap-2 cursor-pointer"
                >
                  <span>{heroCms.primaryCta || 'Download Resources'}</span>
                  <FileText size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleCmsAction(navigate, heroCms.secondaryCtaPath, '#beam-solver')}
                  className="rounded-full text-zinc-800 dark:text-zinc-200 hover:text-[#D3AE36] dark:hover:text-[#D3AE36] active:scale-95 px-6 py-3.5 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>{heroCms.secondaryCta || 'Launch Beam Solver'}</span>
                  <Calculator size={14} className="text-[#D3AE36]" />
                </button>
              </motion.div>

              {/* Quick KPI Stats Row */}
              <ScrollListGroup immediate stagger={0.09} delayChildren={0.32} className="grid grid-cols-3 gap-2.5 pt-1 w-full max-w-lg">
                <ScrollListItem className="py-2 text-left">
                  <span className="block text-xl sm:text-2xl font-black text-zinc-900 dark:text-white font-mono">{heroCms.kpi1Value || '5th'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi1Label || 'Academic Year'}</span>
                </ScrollListItem>
                <ScrollListItem className="py-2 text-left">
                  <span className="block text-xl sm:text-2xl font-black text-[#D3AE36] font-mono">{heroCms.kpi2Value || '6'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi2Label || 'Studio Modules'}</span>
                </ScrollListItem>
                <ScrollListItem className="py-2 text-left">
                  <span className="block text-xl sm:text-2xl font-black text-[#D3AE36] font-mono">{heroCms.kpi3Value || 'EBCS'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi3Label || 'EN Code Verified'}</span>
                </ScrollListItem>
              </ScrollListGroup>

            </div>

            {/* Right Column: Interactive Toolkit Launchpad */}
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
                    <span className="font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">{heroCms.launchpadTitle || 'Interactive Tools Launchpad'}</span>
                  </div>
                  <span className="text-[10px] text-zinc-500 font-mono">{heroCms.launchpadSub || 'Live Solvers'}</span>
                </div>

                <ScrollListGroup immediate stagger={0.09} delayChildren={0.25} className="flex flex-col gap-3">
                  {/* Tool 1 */}
                  <ScrollListItem direction="right">
                  <a
                    href="#beam-solver"
                    className="p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] transition-all flex items-start gap-3.5 group shadow-xs"
                  >
                    <div className="p-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#D3AE36] group-hover:scale-105 transition-transform shrink-0">
                      <Calculator size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className="font-bold text-xs uppercase text-[#1E2025] dark:text-[#F8F9FA]">{heroCms.launchpadItems?.[0]?.title || 'Beam Shear & Moment Solver'}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">{heroCms.launchpadItems?.[0]?.badge || 'FEA Live'}</span>
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-[#F8F9FA]/70 line-clamp-1">
                        {heroCms.launchpadItems?.[0]?.desc || 'Calculate shear force envelopes, moment diagrams & elastic deflections.'}
                      </p>
                    </div>
                  </a>
                  </ScrollListItem>

                  {/* Tool 2 */}
                  <ScrollListItem direction="right">
                  <button
                    onClick={() => handleDownload(resources.find(r => r.category === 'Engineering Calculations') || resources[resources.length - 1] || defaultResources[3])}
                    className="w-full p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] transition-all flex items-start gap-3.5 text-left group shadow-xs cursor-pointer"
                  >
                    <div className="p-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#D3AE36] group-hover:scale-105 transition-transform shrink-0">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className="font-bold text-xs uppercase text-[#1E2025] dark:text-[#F8F9FA]">{heroCms.launchpadItems?.[1]?.title || 'RC Bar Bending Schedule (BBS)'}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#D3AE36]/20 text-[#D3AE36] font-bold">{heroCms.launchpadItems?.[1]?.badge || 'XLSX / BBS'}</span>
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-[#F8F9FA]/70 line-clamp-1">
                        {heroCms.launchpadItems?.[1]?.desc || 'Practical on-site bar cutting lengths, lap lengths & steel tonnage sheet.'}
                      </p>
                    </div>
                  </button>
                  </ScrollListItem>

                  {/* Tool 3 */}
                  <ScrollListItem direction="right">
                  <button
                    onClick={() => handleDownload(resources.find(r => r.category === 'Design Guides') || resources[0] || defaultResources[0])}
                    className="w-full p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] transition-all flex items-start gap-3.5 text-left group shadow-xs cursor-pointer"
                  >
                    <div className="p-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#D3AE36] group-hover:scale-105 transition-transform shrink-0">
                      <Download size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className="font-bold text-xs uppercase text-[#1E2025] dark:text-[#F8F9FA]">{heroCms.launchpadItems?.[2]?.title || 'EBCS EN Capstone Audit Checklist'}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-zinc-700 dark:text-[#F8F9FA]/80 font-bold">{heroCms.launchpadItems?.[2]?.badge || 'PDF / 2.4 MB'}</span>
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-[#F8F9FA]/70 line-clamp-1">
                        {heroCms.launchpadItems?.[2]?.desc || 'One-click direct download of the official ASTU 5th-year structural design checklist.'}
                      </p>
                    </div>
                  </button>
                  </ScrollListItem>
                </ScrollListGroup>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Infinite Marquee Ticker */}
      <TechMarquee />

      {/* ========================================================================= */}
      {/* 2. FILTER & SEARCH DOCK AND RESOURCE CARDS REPOSITORY                     */}
      {/* ========================================================================= */}
      <section id="resources-feed" className="py-20 sm:py-24 bg-[#DFE2EB] dark:bg-[#1E2025] transition-colors scroll-mt-24 relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal variant="rise">
          <div className="py-4 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 pb-6 mb-6">
            
            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none items-center">
              {categories.map((cat) => {
                const count = cat === 'All'
                  ? resources.length
                  : resources.filter(r => r.category === cat).length;
                const isSelected = selectedCategory === cat;

                return (
                  <SlidingFilterTab
                    key={cat}
                    isActive={isSelected}
                    layoutGroup="resources-category-pill"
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
                placeholder={heroCms.searchPlaceholder || 'Search guides, specs, calculations...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/[0.04] dark:bg-white/[0.06] rounded-full pl-10 pr-9 py-2.5 text-xs text-[#1E2025] dark:text-[#F8F9FA] placeholder:text-zinc-400 dark:placeholder:text-[#F8F9FA]/40 focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  <X size={14} />
                </button>
              )}
            </div>

          </div>
          </ScrollReveal>

          {/* Download Notification Toast */}
          {downloadNotification && (
            <div className="mb-6">
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0" /> 
                <span>{downloadNotification}</span>
              </div>
            </div>
          )}

          {/* Resource Cards Grid */}
          {filteredResources.length === 0 ? (
            <div className="py-20 text-center rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-8">
              <FileText className="mx-auto w-12 h-12 text-[#D3AE36] mb-3 opacity-75" />
              <p className="text-[#1E2025] dark:text-[#F8F9FA] text-base font-bold mb-1">No technical resources match your search.</p>
              <p className="text-zinc-500 dark:text-[#F8F9FA]/60 text-xs font-mono uppercase tracking-wider mb-4">Try clearing your category filter or search query.</p>
              <button
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] text-[#12151C] px-6 py-2.5 text-xs font-mono uppercase font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-8">
              {filteredResources.map((item, idx) => (
              <ScrollSpotlightCard 
                key={item.id}
                delay={Math.min(idx * 0.08, 0.32)}
                className="group rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-5">
                    <div className="p-3 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06] text-[#D3AE36] group-hover:scale-105 transition-transform">
                      <FileText size={24} />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#D3AE36]/10 text-[#D3AE36] font-mono font-bold text-xs uppercase tracking-wider">
                      {item.format} • {item.fileSize || '1.8 MB'}
                    </span>
                  </div>

                  <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 dark:text-[#F8F9FA]/60 font-bold px-2.5 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.06] inline-block mb-3">
                    {item.category}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-black text-[#1E2025] dark:text-[#F8F9FA] group-hover:text-[#D3AE36] dark:group-hover:text-[#D3AE36] transition-colors mb-3 leading-snug">
                    {item.title}
                  </h3>

                  <div className="p-4 sm:p-5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] mb-5">
                    <p className="text-xs sm:text-sm text-[#1E2025]/90 dark:text-[#F8F9FA]/90 leading-relaxed">
                      <strong className="text-[#D3AE36] font-semibold">✦ Technical Scope &amp; Contents: </strong>
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6 text-[10px] font-mono font-bold text-zinc-500 dark:text-[#F8F9FA]/60">
                    <span className="px-2.5 py-1 rounded-lg bg-black/[0.03] dark:bg-white/[0.04]">✦ EBCS / ERA Standard</span>
                    <span className="px-2.5 py-1 rounded-lg bg-black/[0.03] dark:bg-white/[0.04]">✦ Instant Download</span>
                  </div>
                </div>

                <button
                  onClick={() => handleDownload(item)}
                  className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] text-[#12151C] active:scale-95 transition-all py-3.5 px-7 text-xs font-mono font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer w-full sm:w-max shadow-[0_8px_20px_rgba(211,174,54,0.3)]"
                >
                  <span>{heroCms.downloadBtnLabel || 'Download Document'}</span>
                  <Download size={14} className="text-[#12151C]" />
                </button>
              </ScrollSpotlightCard>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. COMPUTATIONAL ENGINEERING STUDIO (6 INTERACTIVE LABS)                  */}
      {/* ========================================================================= */}
      <section id="beam-solver" className="py-20 sm:py-24 bg-[#F8F9FA] dark:bg-[#12151C] transition-colors scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollDatumDivider label="Interactive Computational Studio" className="mb-10" />
          
          <div className="mb-8 text-center max-w-3xl mx-auto">
            <ScrollReveal variant="fade">
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-mono text-[#D3AE36] mb-4 font-bold bg-black/[0.04] dark:bg-white/[0.06]">
                <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse"></span>
                {studioCms.badge}
              </div>
            </ScrollReveal>
            <ScrollTextMask showRule ruleAlign="center">
              <h2 className="text-3xl md:text-5xl font-black text-[#1E2025] dark:text-[#F8F9FA] tracking-tight mb-4">
                <span className="text-[#D3AE36]">{studioCms.titleAccent}</span> {studioCms.titleEnd}
              </h2>
            </ScrollTextMask>
            <ScrollReveal variant="rise" delay={0.12}>
              <p className="text-zinc-600 dark:text-[#F8F9FA]/70 text-sm md:text-base leading-relaxed mt-3">
                <KineticWords text={studioCms.subtitle} />
              </p>
            </ScrollReveal>
          </div>

          {/* Interactive Lab Switcher */}
          <ScrollReveal variant="fade" delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {[
              { id: 'beam', label: studioCms.tabBeam || 'Beam V / M / Δ Solver', Icon: Calculator },
              { id: 'compliance', label: studioCms.tabCompliance || 'EBCS & Code Matrix', Icon: ShieldCheck },
              { id: 'principles', label: studioCms.tabPrinciples || 'First-Principles Lab', Icon: Compass },
              { id: 'value', label: studioCms.tabValue || 'Value Engineering & CO2', Icon: TrendingDown },
              { id: 'wind', label: studioCms.tabWind || 'BLWT Wind Tunnel', Icon: Wind },
              { id: 'verify', label: studioCms.tabVerify || 'Capstone QA Seal', Icon: Award }
            ].map(({ id, label, Icon }) => {
              const active = activeStudioLab === id;
              return (
                <SlidingFilterTab
                  key={id}
                  isActive={active}
                  layoutGroup="resources-studio-tab"
                  onClick={() => setActiveStudioLab(id)}
                  className="py-2.5"
                >
                  <Icon size={14} />
                  <span>{label}</span>
                </SlidingFilterTab>
              );
            })}
          </div>
          </ScrollReveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStudioLab}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
            >
              <ErrorBoundary key={activeStudioLab} label="Computational Studio Module">
                {activeStudioLab === 'beam' && <BeamShearMomentSolver />}
                {activeStudioLab === 'compliance' && <CodeComplianceMatrix />}
                {activeStudioLab === 'principles' && <EngineeringPrinciplesMatrix />}
                {activeStudioLab === 'value' && <ValueEngineeringCalculator />}
                {activeStudioLab === 'wind' && <WindTunnelSimulator />}
                {activeStudioLab === 'verify' && <PEVerificationPortal />}
              </ErrorBoundary>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Custom Specifications Banner */}
          <BlueprintReveal className="mt-16">
          <div className="rounded-3xl bg-transparent sm:bg-black/[0.02] sm:dark:bg-white/[0.03] p-8 sm:p-10 flex flex-col sm:flex-row justify-between items-center gap-8">
            <div className="text-left max-w-2xl">
              <span className="text-[10px] font-mono uppercase text-[#D3AE36] tracking-wider block mb-1 font-bold">{studioCms.ctaEyebrow}</span>
              <h4 className="text-2xl sm:text-3xl font-black text-[#1E2025] dark:text-[#F8F9FA] mb-2">
                {studioCms.ctaHeadline}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-[#F8F9FA]/70 leading-relaxed">
                {studioCms.ctaDescription}
              </p>
            </div>
            <button
              onClick={() => handleCmsAction(navigate, studioCms.ctaPath, '/contact#contact-form')}
              className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-95 text-[#12151C] px-8 py-4 text-xs font-mono font-extrabold uppercase tracking-wider transition-all shadow-[0_10px_25px_rgba(211,174,54,0.35)] shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <span>{studioCms.ctaButton || 'Connect With Brothers'}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
          </BlueprintReveal>

        </div>
      </section>
    </div>
  );
};
