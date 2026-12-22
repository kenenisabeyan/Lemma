import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Layers, 
  ShieldCheck, 
  Ruler, 
  CheckCircle2, 
  ArrowUpRight, 
  ArrowRight,
  Activity, 
  Cpu, 
  FileCheck2, 
  Compass, 
  Sparkles,
  Wind
} from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { usePageContent } from '../../context/PageContentContext';
import { resolveSectionMedia } from '../../utils/pageContentSchema';
import { handleCmsAction } from '../../utils/navAction';
import { TechMarquee } from '../../components/common/TechMarquee';
import { BlueprintReveal } from '../../components/engineering/BlueprintReveal';
import {
  ScrollReveal,
  ScrollTextMask,
  KineticWords,
  ScrollSpotlightCard,
  ScrollParallax,
  ScrollListGroup,
  ScrollListItem
} from '../../components/common/ScrollMotion';
import lemmaFour from '../../assets/lemma-four.jpg';

export const ServicesPage = () => {
  const navigate = useNavigate();
  const { data } = useFetch('/services');
  const [activeHeroTab, setActiveHeroTab] = useState(0);
  const { section } = usePageContent('services');
  const heroCms = section('hero');
  const modulesCms = section('modulesHeader');
  const ctaCms = section('ctaBanner');

  const servicesList = (data?.services && data.services.length > 0) ? data.services : [
    {
      id: '1',
      title: 'Structural RC & Multi-Story Framing Design',
      icon: 'Building2',
      summary: 'Advanced 3D linear and dynamic modeling for multi-story residential, commercial, and mixed-use structures.',
      description: 'Comprehensive analysis from architectural schematics through structural framing details in ETABS and SAP2000, ensuring seismic safety under EBCS EN 1998 (Zone 4) and EBCS EN 1992.',
      features: '["3D finite element structural analysis in ETABS & SAP2000","Reinforced concrete shear wall & moment frame detailing","Earthquake response spectrum analysis (EBCS EN 1998 Zone 4)","Complete structural drawing packages & bar bending schedules"]'
    },
    {
      id: '2',
      title: 'Highway Geometric & Pavement Engineering',
      icon: 'Layers',
      summary: 'Road alignment design, earthwork mass-haul balancing, and flexible pavement structure design in AutoCAD Civil 3D.',
      description: 'Field-tested geometric route design adhering to Ethiopian Roads Administration (ERA) manuals, optimizing cut-fill volumes and drainage cross-sections.',
      features: '["AutoCAD Civil 3D corridor modeling & digital terrain modeling","Horizontal & vertical curve optimization with super-elevation","Flexible & rigid pavement thickness design per ERA manuals","Culvert sizing, side drains, and hydrological runoff routing"]'
    },
    {
      id: '3',
      title: 'Geotechnical Soil Investigation & Foundations',
      icon: 'ShieldCheck',
      summary: 'Laboratory soil classification, consolidation testing, and deep/shallow foundation design on expansive soils.',
      description: 'Rigorous geotechnical characterization of Adama and Rift Valley black cotton soils, providing lime-stabilization schemes and safe mat/pile foundation solutions.',
      features: '["Atterberg limits, sieve analysis, and Proctor compaction testing","Direct shear, unconfined compression & consolidation testing","Bearing capacity calculations for isolated and mat footings","Expansive soil stabilization strategies per EBCS EN 1997"]'
    },
    {
      id: '4',
      title: 'Practical Site Supervision & Concrete QC',
      icon: 'Ruler',
      summary: 'On-site concrete slump testing, rebar spacing checks, Total Station setting out, and formwork inspections.',
      description: 'Hands-on construction site supervision gained through industrial internships at Oromia Construction Corporation (OCC) and ASTU surveying field camps. Ensuring drawings are translated into physical construction with strict safety.',
      features: '["Concrete batching oversight & slump cone workability testing","Pre-pour rebar placement, lap length, and cover block inspection","Total Station column grid setting out and elevation control","Quantity surveying, daily work logs, and material reconciliation"]'
    }
  ];

  const pillarIcons = [Building2, Layers, ShieldCheck, Ruler];
  const heroPillars = (heroCms.pillars || []).map((p, idx) => ({
    ...p,
    icon: pillarIcons[idx % pillarIcons.length]
  }));

  return (
    <div className="min-h-screen bg-transparent text-inherit relative selection:bg-[#D3AE36] selection:text-[#12151C] transition-colors duration-200">
      
      {/* ========================================================================= */}
      {/* CINEMATIC SERVICES HERO SECTION                                           */}
      {/* ========================================================================= */}
      <section className="relative min-h-[92vh] sm:min-h-[88vh] flex flex-col justify-center items-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#F8F9FA] dark:bg-[#12151C] transition-colors">
        
        {/* Subtle Ambient Studio Lights */}
        <div className="absolute -top-1/4 left-1/4 h-[55vh] w-[55vh] rounded-full bg-[#D3AE36]/[0.02] dark:bg-[#D3AE36]/10 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 h-[45vh] w-[45vh] rounded-full bg-[#D3AE36]/[0.02] dark:bg-[#D3AE36]/10 blur-[120px] pointer-events-none" />

        {/* Photographic Civil Engineering Site Background */}
        <div className="absolute inset-0 overflow-hidden select-none z-10 pointer-events-none">
          <motion.div
            initial={{ scale: 1.0 }}
            animate={{ scale: 1.06 }}
            transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center will-change-transform opacity-80 dark:opacity-70"
            style={{ backgroundImage: `url(${resolveSectionMedia(heroCms.heroBgImage, lemmaFour)})` }}
          />

          {/* Contrast Gradients for Perfect Readability */}
          <div className="absolute inset-0 bg-[#F8F9FA]/40 dark:bg-[#12151C]/70 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F9FA]/80 via-[#F8F9FA]/40 to-[#F8F9FA]/70 dark:from-[#12151C]/85 dark:via-transparent dark:to-[#12151C]/85 pointer-events-none" />

          {/* Precision Vignette Edge Fade */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F8F9FA] dark:from-[#12151C] to-transparent pointer-events-none" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Scope, Headline, Value Proposition */}
            <div className="lg:col-span-7 flex flex-col items-start text-left gap-4 sm:gap-5">
              
              {/* Headline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="space-y-1 sm:space-y-2"
              >
                <h1 className="font-extrabold text-2xl sm:text-3xl md:text-[2.2rem] xl:text-[2.45rem] tracking-tight leading-tight text-zinc-900 dark:text-zinc-100 select-text">
                  <span className="text-zinc-900 dark:text-zinc-100 block select-text">
                    {heroCms.headlineStart}
                  </span>
                  <span className="text-[#D3AE36] block select-text">
                    {heroCms.headlineAccent}
                  </span>
                </h1>
              </motion.div>

              {/* Narrative Content with Architectural DIV Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full space-y-3.5"
              >
                <div className="p-4 sm:p-5 rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] space-y-3 max-w-xl">
                  <div className="flex items-center justify-between pb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#1E2025]/70 dark:text-[#F8F9FA]/70 font-bold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D3AE36]"></span>
                      {heroCms.cardTitle}
                    </span>
                    <span className="text-[10px] font-mono text-[#D3AE36] font-bold bg-[#D3AE36]/10 px-2 py-0.5 rounded-full">
                      {heroCms.cardBadge}
                    </span>
                  </div>

                  <p className="text-[#1E2025] dark:text-[#F8F9FA] font-medium text-xs sm:text-sm leading-relaxed text-left">
                    {heroCms.summary}
                  </p>

                  <ScrollListGroup immediate stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5 font-mono text-xs">
                    <ScrollListItem className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.05]">
                      <span className="text-[#D3AE36] font-bold">✦</span>
                      <span className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 text-[11px] truncate">
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-bold">{heroCms.bullet1Title || 'EBCS EN:'}</strong> {heroCms.bullet1Text || 'RC & Seismic FEA'}
                      </span>
                    </ScrollListItem>
                    <ScrollListItem className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.05]">
                      <span className="text-[#D3AE36] font-bold">✦</span>
                      <span className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 text-[11px] truncate">
                        <strong className="text-[#1E2025] dark:text-[#F8F9FA] font-bold">{heroCms.bullet2Title || 'ERA 2024:'}</strong> {heroCms.bullet2Text || 'Geometry & Mass-Haul'}
                      </span>
                    </ScrollListItem>
                  </ScrollListGroup>
                </div>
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
                  onClick={() => handleCmsAction(navigate, heroCms.primaryCtaPath, '/contact#contact-form')}
                  className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-95 text-[#12151C] px-8 sm:px-9 py-3.5 sm:py-4 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-[0_10px_25px_rgba(211,174,54,0.35)] hover:shadow-[0_14px_32px_rgba(211,174,54,0.5)] flex items-center gap-2 group cursor-pointer"
                >
                  <span>{heroCms.primaryCta}</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Secondary Frosted Glass Pill Button */}
                <button
                  type="button"
                  onClick={() => handleCmsAction(navigate, heroCms.secondaryCtaPath, '#service-modules')}
                  className="rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-zinc-900 dark:text-zinc-100 hover:text-[#D3AE36] dark:hover:text-[#D3AE36] active:scale-95 px-7 sm:px-8 py-3.5 sm:py-4 font-bold text-xs sm:text-sm tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Layers size={15} className="text-[#D3AE36]" />
                  <span>{heroCms.secondaryCta}</span>
                </button>
              </motion.div>

              {/* Quick KPI Stats Row (Exact pattern from Home) */}
              <ScrollListGroup
                immediate
                stagger={0.09}
                delayChildren={0.35}
                className="grid grid-cols-3 gap-2.5 pt-1 w-max"
              >
                <ScrollListItem className="px-3.5 py-2 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-left">
                  <span className="block text-base sm:text-lg font-black text-zinc-900 dark:text-white font-mono">{heroCms.kpi1Value || '4'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi1Label || 'Core Disciplines'}</span>
                </ScrollListItem>
                <ScrollListItem className="px-3.5 py-2 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-left">
                  <span className="block text-base sm:text-lg font-black text-[#D3AE36] font-mono">{heroCms.kpi2Value || '5th'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi2Label || 'Academic Year'}</span>
                </ScrollListItem>
                <ScrollListItem className="px-3.5 py-2 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-left">
                  <span className="block text-base sm:text-lg font-black text-[#D3AE36] font-mono">{heroCms.kpi3Value || '100%'}</span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-medium">{heroCms.kpi3Label || 'Defense Readiness'}</span>
                </ScrollListItem>
              </ScrollListGroup>

            </div>

            {/* Right Column: Interactive 4-Pillar Capability Matrix */}
            <div className="lg:col-span-5">
            <ScrollParallax offsetPx={16} scaleRange={[0.985, 1.015]}>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col gap-3"
            >
              <div className="w-full">
                
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200/80 dark:border-white/10 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse"></span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">{heroCms.matrixTitle || 'Practice Pillars Matrix'}</span>
                  </div>
                  <span className="text-[10px] text-zinc-500 font-mono">{heroCms.matrixActionLabel || 'Select Module'}</span>
                </div>

                {/* Pillar Clickable Tiles */}
                <div className="grid grid-cols-1 gap-2.5">
                  {heroPillars.map((pillar, idx) => {
                    const Icon = pillar.icon;
                    const isActive = activeHeroTab === idx;

                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveHeroTab(idx)}
                        className={`text-left p-3.5 rounded-2xl transition-all flex items-start gap-3.5 cursor-pointer ${
                          isActive
                            ? 'bg-[#D3AE36] text-[#12151C] shadow-[0_6px_20px_rgba(211,174,54,0.35)] scale-[1.01]'
                            : 'bg-black/[0.04] dark:bg-white/[0.05] hover:bg-black/[0.07] dark:hover:bg-white/[0.08] text-[#1E2025] dark:text-[#F8F9FA]'
                        }`}
                      >
                        <div className={`p-2.5 rounded-xl shrink-0 ${
                          isActive
                            ? 'bg-zinc-950/15 text-[#12151C]'
                            : 'bg-black/[0.04] dark:bg-white/[0.05] text-[#D3AE36]'
                        }`}>
                          <Icon size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1 mb-0.5">
                            <span className="font-bold text-xs uppercase tracking-wide truncate">{pillar.title}</span>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0 font-bold ${
                              isActive
                                ? 'bg-[#12151C] text-[#F8F9FA]'
                                : 'bg-zinc-200/70 dark:bg-[#12151C] text-zinc-600 dark:text-[#F8F9FA]/80'
                            }`}>
                              {pillar.metric}
                            </span>
                          </div>
                          <p className={`text-[11px] leading-tight line-clamp-1 ${
                            isActive ? 'text-zinc-800 font-medium' : 'text-zinc-500 dark:text-[#F8F9FA]/70'
                          }`}>
                            {pillar.short}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Action below pillars */}
                <div className="mt-4 pt-3.5 border-t border-zinc-200/80 dark:border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500 text-[11px]">{heroCms.matrixCodesTag || 'EBCS EN 1992 · EBCS EN 1998 · ERA 2024'}</span>
                  <button
                    type="button"
                    onClick={() => handleCmsAction(navigate, heroCms.matrixLinkPath, '#service-modules')}
                    className="font-bold text-[#D3AE36] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {heroCms.matrixLinkLabel || 'View Full Specifications'} <ArrowRight size={12} />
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
      {/* 2. SERVICES LIST (BENTO CARD MODULES)                                     */}
      {/* ========================================================================= */}
      <section id="service-modules" className="py-20 sm:py-24 bg-[#DFE2EB] dark:bg-[#1E2025] transition-colors scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <ScrollReveal variant="fade">
              <div className="inline-flex items-center gap-2 rounded-full bg-black/[0.04] dark:bg-white/[0.06] px-4 py-1.5 text-xs font-mono text-[#D3AE36] mb-4 font-bold">
                <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse"></span>
                {modulesCms.badge}
              </div>
            </ScrollReveal>
            <ScrollTextMask showRule ruleAlign="center">
              <h2 className="text-3xl md:text-5xl font-black text-[#1E2025] dark:text-[#F8F9FA] tracking-tight mb-4">
                {modulesCms.titlePrefix} <span className="text-[#D3AE36]">{modulesCms.titleAccent}</span>
              </h2>
            </ScrollTextMask>
            <ScrollReveal variant="rise" delay={0.12}>
              <p className="text-[#1E2025]/85 dark:text-[#F8F9FA]/80 text-sm md:text-base leading-relaxed mt-3">
                <KineticWords text={modulesCms.subtitle} />
              </p>
            </ScrollReveal>
          </div>

          <div className="flex flex-col gap-6 sm:gap-8 mb-20">
            {servicesList.map((srv, index) => {
              const features = typeof srv.features === 'string'
                ? JSON.parse(srv.features || '[]')
                : (srv.features || []);

              const iconMap = {
                '0': Building2,
                '1': Layers,
                '2': ShieldCheck,
                '3': Ruler
              };
              const Icon = iconMap[index % 4] || Building2;

              return (
                <ScrollReveal
                  key={srv.id || index}
                  variant={index % 2 === 0 ? 'slideLeft' : 'slideRight'}
                  delay={index * 0.06}
                >
                <ScrollSpotlightCard
                  className="group rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-8 transition-all duration-300 relative"
                >
                  <div className="grid lg:grid-cols-12 gap-8 items-start">
                    
                    <div className="lg:col-span-4 flex items-start gap-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#D3AE36]/10 text-[#D3AE36] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-xs">
                        <Icon size={30} />
                      </div>
                      <div>
                        <span className="inline-block rounded-full bg-black/[0.04] dark:bg-white/[0.06] px-3 py-0.5 text-[10px] font-mono text-[#D3AE36] uppercase tracking-widest mb-2 font-extrabold">
                          Module 0{index + 1}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-black text-[#1E2025] dark:text-[#F8F9FA] group-hover:text-[#D3AE36] dark:group-hover:text-[#D3AE36] transition-colors leading-snug">
                          {srv.title}
                        </h3>
                      </div>
                    </div>

                    <div className="lg:col-span-8 flex flex-col gap-5">
                      <p className="text-[#1E2025]/85 dark:text-[#F8F9FA]/85 text-sm sm:text-base leading-relaxed">
                        {srv.description || srv.summary}
                      </p>

                      <ScrollListGroup stagger={0.055} className="grid sm:grid-cols-2 gap-3 pt-1">
                        {features.map((feat, i) => (
                          <ScrollListItem key={i} className="flex items-start gap-2.5 p-2 rounded-xl bg-black/[0.03] dark:bg-white/[0.04]">
                            <CheckCircle2 size={15} className="text-[#D3AE36] shrink-0 mt-0.5" />
                            <span className="text-xs text-[#1E2025]/85 dark:text-[#F8F9FA]/85 font-medium leading-snug">{feat}</span>
                          </ScrollListItem>
                        ))}
                      </ScrollListGroup>

                      <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-[#D3AE36]">
                        <span className="font-bold">{modulesCms.footerComplianceTag || '✦ EBCS & ERA Manuals Compliant'}</span>
                        <span className="text-[#1E2025]/60 dark:text-[#F8F9FA]/60">{modulesCms.footerVerifiedTag || 'ASTU SoCEA Verified'}</span>
                      </div>
                    </div>

                  </div>
                </ScrollSpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. CONSULTATION & CAPSTONE COLLABORATION SECTION                          */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 bg-[#F8F9FA] dark:bg-[#12151C] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Consultation Banner Architectural DIV Card */}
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
              className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-95 text-[#12151C] px-8 py-4 text-xs font-mono font-extrabold uppercase tracking-wider transition-all shadow-[0_10px_25px_rgba(211,174,54,0.35)] shrink-0 flex items-center gap-2 cursor-pointer"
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
