import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Calendar, 
  Building, 
  Layers, 
  CheckCircle2, 
  FileText, 
  ArrowLeft, 
  ExternalLink, 
  Download, 
  Share2, 
  ShieldCheck, 
  ArrowUpRight,
  ChevronRight,
  HardHat,
  Cpu,
  Layers3
} from 'lucide-react';
import { Modal } from '../../components/common/Modal';
import { useFetch } from '../../hooks/useFetch';
import { resolveMediaUrl } from '../../services/api';
import { usePageContent } from '../../context/PageContentContext';
import { handleCmsAction } from '../../utils/navAction';
import { BlueprintInspector } from '../../components/engineering/BlueprintInspector';
import { BlueprintReveal } from '../../components/engineering/BlueprintReveal';
import { Hero3DCanvas } from '../../components/engineering/Hero3DCanvas';
import {
  ScrollReveal,
  ScrollTextMask,
  ScrollSpotlightCard,
  ScrollParallax,
  ScrollTiltFrame,
  ScrollDatumDivider,
  ScrollScrubBeam,
  ScrollListGroup,
  ScrollListItem,
  MountReveal
} from '../../components/common/ScrollMotion';

const parseSoftwareList = (raw) => {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : raw.split(',').map(s => s.trim()).filter(Boolean);
    } catch {
      return raw.split(',').map(s => s.trim()).filter(Boolean);
    }
  }
  return [];
};

// ==========================================
// 1. QUICK MODAL VIEW (FOR IN-PAGE PREVIEW)
// ==========================================
export const CaseStudyModal = ({ project, onClose }) => {
  const navigate = useNavigate();
  if (!project) return null;

  const softwareList = parseSoftwareList(project.softwareUsed);

  const openFullPage = () => {
    onClose();
    navigate(`/projects/${project.slug}`);
  };

  return (
    <Modal isOpen={!!project} onClose={onClose} title={`Case Study: ${project.title}`} maxWidth="max-w-4xl">
      <div className="flex flex-col gap-6 text-inherit">
        
        {/* Banner Header Image */}
        <div className="relative aspect-[16/9] rounded-2xl bg-[#12151C] border border-zinc-200 dark:border-[#31394D] overflow-hidden shadow-sm">
          <img src={resolveMediaUrl(project.imageUrl)} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12151C]/80 via-transparent to-transparent"></div>
          
          <div className="absolute top-4 left-4">
            <span className="rounded-full bg-white/95 dark:bg-[#232936]/90 backdrop-blur-md text-[#D3AE36] border border-[#D3AE36]/30 text-[10px] font-mono font-bold px-3 py-1 uppercase tracking-wider shadow-sm">
              {project.category}
            </span>
          </div>

          <button
            onClick={openFullPage}
            className="absolute top-4 right-4 rounded-full bg-white/95 dark:bg-[#232936]/90 backdrop-blur-md text-[#1E2025] dark:text-[#F8F9FA] hover:text-[#D3AE36] dark:hover:text-[#D3AE36] border border-zinc-200 dark:border-[#31394D] text-[10px] font-mono font-bold px-3.5 py-1.5 uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm"
          >
            Open Dedicated Page <ArrowUpRight size={12} />
          </button>
        </div>

        {/* Structural Metadata Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F8F9FA] dark:bg-[#232936]/80 p-4 rounded-2xl border border-zinc-200/80 dark:border-[#31394D] text-xs">
          <div className="p-2">
            <span className="text-zinc-500 dark:text-[#F8F9FA]/60 uppercase block text-[10px] font-mono mb-0.5">Location</span>
            <span className="text-[#1E2025] dark:text-[#F8F9FA] font-bold flex items-center gap-1"><MapPin size={12} className="text-[#D3AE36]"/> {project.location}</span>
          </div>
          <div className="p-2">
            <span className="text-zinc-500 dark:text-[#F8F9FA]/60 uppercase block text-[10px] font-mono mb-0.5">Year</span>
            <span className="text-[#1E2025] dark:text-[#F8F9FA] font-bold flex items-center gap-1"><Calendar size={12} className="text-[#D3AE36]"/> {project.year}</span>
          </div>
          <div className="p-2">
            <span className="text-zinc-500 dark:text-[#F8F9FA]/60 uppercase block text-[10px] font-mono mb-0.5">Role</span>
            <span className="text-[#1E2025] dark:text-[#F8F9FA] font-bold flex items-center gap-1"><ShieldCheck size={12} className="text-[#D3AE36]"/> {project.role || 'Lead Structural'}</span>
          </div>
          <div className="p-2">
            <span className="text-zinc-500 dark:text-[#F8F9FA]/60 uppercase block text-[10px] font-mono mb-0.5">Authority</span>
            <span className="text-[#1E2025] dark:text-[#F8F9FA] font-bold flex items-center gap-1"><Building size={12} className="text-[#D3AE36]"/> {project.client || 'Apex Global'}</span>
          </div>
        </div>

        {/* Narrative Accordion Sections */}
        <div className="flex flex-col gap-4 text-sm">
          
          {/* Overview */}
          <div className="bg-white/80 dark:bg-[#232936]/70 p-5 rounded-2xl border border-zinc-200/80 dark:border-[#31394D]">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36] mb-1">01 • Executive Overview</h4>
            <p className="text-[#1E2025] dark:text-[#F8F9FA]/90 leading-relaxed text-xs sm:text-sm">{project.description}</p>
          </div>

          {/* Challenge */}
          <div className="bg-[#232936]/40 dark:bg-[#232936]/50 p-5 rounded-2xl border border-amber-500/30 dark:border-[#D3AE36]/30">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36] mb-1">02 • Technical Challenge</h4>
            <p className="text-[#1E2025] dark:text-[#F8F9FA]/90 leading-relaxed text-xs sm:text-sm">{project.challenge}</p>
          </div>

          {/* Engineering Approach */}
          <div className="bg-white/80 dark:bg-[#232936]/70 p-5 rounded-2xl border border-zinc-200/80 dark:border-[#31394D]">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36] mb-1">03 • Computational Approach & FEA</h4>
            <p className="text-[#1E2025] dark:text-[#F8F9FA]/90 leading-relaxed text-xs sm:text-sm">{project.engineeringApproach}</p>
          </div>

          {/* Solution & Result */}
          <div className="bg-emerald-500/5 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/40">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">04 • Stamped Solution & Outcome</h4>
            <p className="text-[#1E2025] dark:text-[#F8F9FA]/90 leading-relaxed text-xs sm:text-sm mb-2">{project.solution}</p>
            <p className="text-emerald-700 dark:text-emerald-300 font-bold text-xs flex items-center gap-1.5">
              <CheckCircle2 size={14} /> Result: {project.result}
            </p>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-zinc-200/80 dark:border-[#31394D]">
          <div className="flex flex-wrap gap-1.5 items-center">
            {softwareList.map(soft => (
              <span key={soft} className="rounded-full bg-zinc-100 dark:bg-[#12151C] border border-zinc-200 dark:border-[#31394D] px-2.5 py-0.5 text-[10px] font-mono text-[#1E2025] dark:text-[#F8F9FA]/80">
                {soft}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={openFullPage}
              className="flex-1 sm:flex-none rounded-full bg-[#12151C] dark:bg-[#F8F9FA] text-[#F8F9FA] dark:text-[#12151C] hover:bg-[#D3AE36] dark:hover:bg-[#D3AE36] hover:text-[#12151C] px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider transition-all"
            >
              Full Case Study Page
            </button>
            <button
              onClick={() => { onClose(); navigate('/contact#contact-form'); }}
              className="flex-1 sm:flex-none rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] text-[#12151C] px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-md"
            >
              Consult On Scope
            </button>
          </div>
        </div>

      </div>
    </Modal>
  );
};

// ==========================================
// 2. DEDICATED FULL-PAGE CASE STUDY VIEW
// ==========================================
export const CaseStudyPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const phasesRef = useRef(null);
  const { section } = usePageContent('projects');
  const ctaCms = section('ctaBanner');

  const { data, loading, error } = useFetch(`/projects/${slug}`);
  const { data: allData } = useFetch('/projects');

  const fallbackProjects = [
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
      softwareUsed: JSON.stringify(['ETABS', 'SAP2000', 'AutoCAD', 'SAFE'])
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
      softwareUsed: JSON.stringify(['SAP2000', 'AutoCAD Civil 3D', 'Midas Civil'])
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
      softwareUsed: JSON.stringify(['SAFE', 'ETABS', 'AutoCAD', 'Geostudio'])
    }
  ];

  const isNotFound = error?.response?.status === 404;
  const matchedFallback = fallbackProjects.find(p => p.slug === slug);
  const project = data?.project || matchedFallback || (!isNotFound && !loading ? fallbackProjects[0] : null);
  const relatedProjects = (allData?.projects || fallbackProjects).filter(p => p.slug !== slug).slice(0, 2);

  const softwareList = parseSoftwareList(project?.softwareUsed);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-transparent text-inherit flex items-center justify-center p-6">
        <div className="text-center">
          <p className="text-[#D3AE36] font-mono text-xs uppercase tracking-widest mb-2 font-bold">Project Not Found</p>
          <h2 className="text-2xl font-bold mb-4">The requested structural case study does not exist.</h2>
          <button onClick={() => navigate('/projects')} className="bg-[#D3AE36] text-zinc-950 px-6 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full shadow-md">
            Return to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-inherit relative selection:bg-[#D3AE36] selection:text-[#12151C] transition-colors duration-200">
      
      {/* ========================================================================= */}
      {/* 1. CINEMATIC CASE STUDY HERO & BLUEPRINT FEATURE SECTION                  */}
      {/* ========================================================================= */}
      <section className="relative pt-32 pb-20 bg-[#F8F9FA] dark:bg-[#12151C] transition-colors overflow-hidden bg-cad-grid">
        {/* Subtle Ambient Studio Lights */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/4 left-1/4 h-[55vh] w-[55vh] rounded-full bg-[#D3AE36]/5 dark:bg-[#D3AE36]/10 blur-[140px] pointer-events-none"></div>
          <div className="absolute bottom-0 right-1/4 h-[45vh] w-[45vh] rounded-full bg-[#D3AE36]/6 dark:bg-[#D3AE36]/10 blur-[120px] pointer-events-none"></div>
        </div>

        {/* Architectural CAD Blueprint & 3D Three.js Civil Engineering Simulation */}
        <div className="absolute inset-0 overflow-hidden select-none z-0 pointer-events-none">
          <Hero3DCanvas />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F8F9FA] dark:from-[#12151C] to-transparent pointer-events-none"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb Navigation */}
          <MountReveal delay={0.03}>
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 uppercase tracking-wider mb-8">
              <Link to="/" className="hover:text-[#D3AE36] dark:hover:text-[#D3AE36] transition-colors">Home</Link>
              <ChevronRight size={14} className="text-zinc-400" />
              <Link to="/projects" className="hover:text-[#D3AE36] dark:hover:text-[#D3AE36] transition-colors">Projects</Link>
              <ChevronRight size={14} className="text-zinc-400" />
              <span className="text-[#D3AE36] font-bold">{project.title}</span>
            </div>
          </MountReveal>

          {/* Back Link & Action Bar */}
          <MountReveal delay={0.08}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-4 border-b border-zinc-200/60 dark:border-[#31394D]/60">
              <Link to="/projects" className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:text-[#D3AE36] dark:hover:text-[#D3AE36] transition-colors">
                <ArrowLeft size={16} /> Back to All Projects
              </Link>

              <div className="flex items-center gap-4">
                <button
                  onClick={handleCopyLink}
                  className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:text-[#D3AE36] flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Share2 size={14} className="text-[#D3AE36]" /> {copied ? 'Link Copied!' : 'Share Case Study'}
                </button>
                <button
                  onClick={() => navigate('/contact#contact-form')}
                  className="text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Consult On Scope</span>
                  <ArrowUpRight size={14} className="text-[#D3AE36]" />
                </button>
              </div>
            </div>
          </MountReveal>

          {/* Hero Header */}
          <MountReveal delay={0.14} className="mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D3AE36] mb-3 font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse"></span>
              Structural Case Study · {project.category}
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight mb-4">
              <span className="text-[#D3AE36]">{project.title.split(' ')[0]}</span> {project.title.split(' ').slice(1).join(' ')}
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg max-w-3xl leading-relaxed">
              {project.description}
            </p>
          </MountReveal>

          {/* Main Project Feature Image */}
          <ScrollParallax offsetPx={14} scaleRange={[0.985, 1.015]} className="mb-10">
          <ScrollTiltFrame maxTilt={4}>
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden group border border-zinc-200/80 dark:border-[#31394D] shadow-sm">
            <img
              src={resolveMediaUrl(project.imageUrl)}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
            
            {/* Engineering Blueprint Label */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center p-3 text-xs font-mono text-white">
              <span className="text-[#D3AE36] font-bold">PROJECT CODE: {project.slug?.toUpperCase()}</span>
              <span className="text-zinc-300 hidden sm:inline font-semibold">ASTU SoCEA VERIFIED • EBCS EN &amp; ERA COMPLIANT</span>
            </div>
          </div>
          </ScrollTiltFrame>
          </ScrollParallax>

          {/* Structural Metadata Bar (4 DIV Cards) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-2">
            <ScrollSpotlightCard delay={0.04} className="bg-black/[0.03] dark:bg-white/[0.04] rounded-2xl p-4">
              <span className="text-[10px] font-mono uppercase text-[#1E2025]/60 dark:text-[#F8F9FA]/60 block mb-1">Geographic Location</span>
              <span className="text-sm font-bold text-[#1E2025] dark:text-[#F8F9FA] flex items-center gap-1.5">
                <MapPin size={14} className="text-[#D3AE36]" /> {project.location}
              </span>
            </ScrollSpotlightCard>
            <ScrollSpotlightCard delay={0.09} className="bg-black/[0.03] dark:bg-white/[0.04] rounded-2xl p-4">
              <span className="text-[10px] font-mono uppercase text-[#1E2025]/60 dark:text-[#F8F9FA]/60 block mb-1">Completion Year</span>
              <span className="text-sm font-bold text-[#1E2025] dark:text-[#F8F9FA] flex items-center gap-1.5">
                <Calendar size={14} className="text-[#D3AE36]" /> {project.year}
              </span>
            </ScrollSpotlightCard>
            <ScrollSpotlightCard delay={0.14} className="bg-black/[0.03] dark:bg-white/[0.04] rounded-2xl p-4">
              <span className="text-[10px] font-mono uppercase text-[#1E2025]/60 dark:text-[#F8F9FA]/60 block mb-1">Structural Role</span>
              <span className="text-sm font-bold text-[#1E2025] dark:text-[#F8F9FA] flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#D3AE36]" /> {project.role || 'Lead Structural Engineer'}
              </span>
            </ScrollSpotlightCard>
            <ScrollSpotlightCard delay={0.19} className="bg-black/[0.03] dark:bg-white/[0.04] rounded-2xl p-4">
              <span className="text-[10px] font-mono uppercase text-[#1E2025]/60 dark:text-[#F8F9FA]/60 block mb-1">Client / Authority</span>
              <span className="text-sm font-bold text-[#1E2025] dark:text-[#F8F9FA] flex items-center gap-1.5 truncate">
                <Building size={14} className="text-[#D3AE36] shrink-0" /> {project.client || 'ASTU SoCEA'}
              </span>
            </ScrollSpotlightCard>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. 5-PHASE ENGINEERING DOSSIER & SPECIFICATIONS                           */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 bg-[#DFE2EB] dark:bg-[#1E2025] transition-colors relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* System & Material Specifications Grid (2 DIV Cards) */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <ScrollReveal variant="slideLeft">
            <ScrollSpotlightCard className="bg-black/[0.03] dark:bg-white/[0.04] rounded-3xl p-6 sm:p-7 h-full">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36] mb-3 flex items-center gap-2">
                <Layers size={16} /> Lateral &amp; Gravity Structural System
              </h3>
              <p className="text-sm text-[#1E2025]/85 dark:text-[#F8F9FA]/85 leading-relaxed">
                {project.structuralSystem}
              </p>
            </ScrollSpotlightCard>
            </ScrollReveal>

            <ScrollReveal variant="slideRight">
            <ScrollSpotlightCard className="bg-black/[0.03] dark:bg-white/[0.04] rounded-3xl p-6 sm:p-7 h-full">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36] mb-3 flex items-center gap-2">
                <Building size={16} /> Primary Materials Specified
              </h3>
              <p className="text-sm text-[#1E2025]/85 dark:text-[#F8F9FA]/85 leading-relaxed">
                {project.materials}
              </p>
            </ScrollSpotlightCard>
            </ScrollReveal>
          </div>

          {/* 5-STEP CASE STUDY NARRATIVE (Modern Clear DIV Cards + Scroll Scrub Spine) */}
          <div ref={phasesRef} className="relative pl-6 sm:pl-8 flex flex-col gap-6">
            <ScrollScrubBeam containerRef={phasesRef} className="left-0" />
            
            {/* Step 1: Overview */}
            <ScrollReveal variant="rise" delay={0.04}>
            <ScrollSpotlightCard className="rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-7 transition-all">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D3AE36]/10 text-[#D3AE36] font-mono text-[10px] font-bold uppercase tracking-wider mb-3">
                <span>✦</span> Phase 01 • Context &amp; Scope
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#1E2025] dark:text-[#F8F9FA] mb-3">1. Project Overview &amp; Architectural Vision</h2>
              <p className="text-sm sm:text-base text-[#1E2025]/85 dark:text-[#F8F9FA]/85 leading-relaxed">
                {project.description}
              </p>
            </ScrollSpotlightCard>
            </ScrollReveal>

            {/* Step 2: Challenge */}
            <ScrollReveal variant="rise" delay={0.06}>
            <ScrollSpotlightCard className="rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-7 transition-all">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D3AE36]/10 text-[#D3AE36] font-mono text-[10px] font-bold uppercase tracking-wider mb-3">
                <span>✦</span> Phase 02 • Technical Boundary
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#1E2025] dark:text-[#F8F9FA] mb-3">2. The Structural Engineering Challenge</h2>
              <p className="text-sm sm:text-base text-[#1E2025]/85 dark:text-[#F8F9FA]/85 leading-relaxed mb-3">
                {project.challenge}
              </p>
              <div className="p-3 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] font-mono text-xs text-[#D3AE36] font-semibold">
                EBCS EN 1998 Seismic Drift &amp; Local Geotechnical Settlement Mitigations Enforced
              </div>
            </ScrollSpotlightCard>
            </ScrollReveal>

            {/* Step 3: Engineering Approach */}
            <ScrollReveal variant="rise" delay={0.08}>
            <ScrollSpotlightCard className="rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-7 transition-all">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D3AE36]/10 text-[#D3AE36] font-mono text-[10px] font-bold uppercase tracking-wider mb-3">
                <span>✦</span> Phase 03 • Mechanics &amp; Simulation
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#1E2025] dark:text-[#F8F9FA] mb-3">3. Computational Approach &amp; FEA Modeling</h2>
              <p className="text-sm sm:text-base text-[#1E2025]/85 dark:text-[#F8F9FA]/85 leading-relaxed mb-4">
                {project.engineeringApproach}
              </p>
              <div className="p-3.5 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06] flex items-center gap-3 text-xs text-[#1E2025]/85 dark:text-[#F8F9FA]/85">
                <Cpu className="text-[#D3AE36] shrink-0" size={20} />
                <span>Full 3D dynamic response spectrum analysis, lateral stiffness checks, and seismic shear wall distribution validated against EBCS EN 1998 Zone 4 and EBCS EN 1992.</span>
              </div>
            </ScrollSpotlightCard>
            </ScrollReveal>

            {/* Step 4: Solution */}
            <ScrollReveal variant="rise" delay={0.1}>
            <ScrollSpotlightCard className="rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-7 transition-all">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D3AE36]/10 text-[#D3AE36] font-mono text-[10px] font-bold uppercase tracking-wider mb-3">
                <span>✦</span> Phase 04 • Implementation
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#1E2025] dark:text-[#F8F9FA] mb-3">4. Innovative Structural Solution Implemented</h2>
              <p className="text-sm sm:text-base text-[#1E2025]/85 dark:text-[#F8F9FA]/85 leading-relaxed">
                {project.solution}
              </p>
            </ScrollSpotlightCard>
            </ScrollReveal>

            {/* Step 5: Result */}
            <ScrollReveal variant="zoom" delay={0.12}>
            <ScrollSpotlightCard className="rounded-3xl bg-black/[0.04] dark:bg-white/[0.05] p-6 sm:p-7 transition-all">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D3AE36] text-[#12151C] font-mono text-[10px] font-black uppercase tracking-wider mb-3">
                <CheckCircle2 size={13} /> Phase 05 • Performance Verification
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#1E2025] dark:text-[#F8F9FA] mb-3">5. Quantified Performance Result</h2>
              <p className="text-base sm:text-lg text-[#1E2025] dark:text-[#F8F9FA] font-bold leading-relaxed">
                {project.result}
              </p>
            </ScrollSpotlightCard>
            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE DRAWING DOSSIER & CAD TELEMETRY BOARD                      */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 bg-[#F8F9FA] dark:bg-[#12151C] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollDatumDivider label="CAD Inspection & Layer Control" className="mb-10" />
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <ScrollReveal variant="fade">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#D3AE36] mb-2 uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse"></span>
                Multi-Layer CAD Telemetry Board
              </div>
            </ScrollReveal>
            <ScrollTextMask showRule ruleAlign="center">
              <h3 className="text-2xl lg:text-3xl font-black text-[#1E2025] dark:text-[#F8F9FA] tracking-tight mb-2">
                Interactive Drawing <span className="text-[#D3AE36]">Dossier &amp; FEA Inspector.</span>
              </h3>
            </ScrollTextMask>
            <ScrollReveal variant="rise" delay={0.1}>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mt-2">
                Examine the engineering layers for this structure: toggle between 3D non-linear stress wireframes, physical architectural finishes, and high-strength rebar / post-tensioning profiles.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="rise" delay={0.08}>
            <BlueprintInspector />
          </ScrollReveal>

          {/* Software Stack Used */}
          <div className="pt-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-t border-zinc-200/80 dark:border-[#31394D]/60 mt-12">
            <div>
              <span className="text-[10px] font-mono uppercase text-zinc-500 tracking-widest block mb-1">
                Finite Element &amp; BIM Software Tools Utilized
              </span>
              <h4 className="text-sm font-bold text-[#1E2025] dark:text-[#F8F9FA]">Computational Engineering Stack</h4>
            </div>

            <ScrollListGroup stagger={0.055} className="flex flex-wrap gap-2.5">
              {softwareList.map((soft) => (
                <ScrollListItem key={soft}>
                  <span className="inline-block px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-xs font-mono text-zinc-700 dark:text-zinc-300 font-bold">
                    • {soft}
                  </span>
                </ScrollListItem>
              ))}
            </ScrollListGroup>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. RELATED CASE STUDIES & CONSULTATION BANNER                             */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 bg-[#DFE2EB] dark:bg-[#1E2025] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Related Projects Section */}
          {relatedProjects.length > 0 && (
            <div className="mb-16">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black text-[#1E2025] dark:text-[#F8F9FA]">
                  Explore <span className="text-[#D3AE36]">Related Case Studies</span>
                </h3>
                <Link to="/projects" className="text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36] hover:underline flex items-center gap-1">
                  View All Portfolio <ArrowUpRight size={14} />
                </Link>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {relatedProjects.map((rel, idx) => (
                  <ScrollSpotlightCard
                    key={rel.id}
                    delay={idx * 0.09}
                    className="rounded-3xl bg-transparent sm:bg-black/[0.02] sm:dark:bg-white/[0.03] p-6 transition-all group"
                  >
                  <Link
                    to={`/projects/${rel.slug}`}
                    className="flex flex-col justify-between h-full"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-[#D3AE36] uppercase tracking-wider block mb-2 font-bold">{rel.category}</span>
                      <h4 className="text-lg font-bold text-[#1E2025] dark:text-[#F8F9FA] group-hover:text-[#D3AE36] dark:group-hover:text-[#D3AE36] transition-colors mb-2">{rel.title}</h4>
                      <p className="text-xs text-[#1E2025]/80 dark:text-[#F8F9FA]/75 line-clamp-2 mb-4 leading-relaxed">{rel.challenge || rel.description}</p>
                    </div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36] flex items-center gap-1">
                      Open Case Study <ArrowUpRight size={12} />
                    </span>
                  </Link>
                  </ScrollSpotlightCard>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Consultation CTA Architectural DIV Card */}
          <BlueprintReveal>
          <div className="p-8 sm:p-10 rounded-3xl bg-transparent sm:bg-black/[0.02] sm:dark:bg-white/[0.03] transition-all flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left max-w-2xl space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D3AE36] font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{ctaCms.badge || 'Available for Technical Consultations & Capstone Defense'}</span>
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
              <span>{ctaCms.ctaLabel || 'Connect With Our Team'}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
          </BlueprintReveal>

        </div>
      </section>

    </div>
  );
};
