import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Check, 
  Compass,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  Sparkles,
  ArrowDown
} from 'lucide-react';
import api from '../../services/api';
import { usePageContent } from '../../context/PageContentContext';
import { resolveSectionMedia } from '../../utils/pageContentSchema';
import { StructuralScopeEstimator } from '../../components/engineering/StructuralScopeEstimator';
import {
  ScrollReveal,
  ScrollTextMask,
  ScrollParallax,
  ScrollDatumDivider,
  ScrollListGroup,
  ScrollListItem,
  MountReveal
} from '../../components/common/ScrollMotion';
import lemmaFour from '../../assets/lemma-four.jpg';

export const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    projectType: 'Reinforced Concrete Structure',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [scopeAppliedMsg, setScopeAppliedMsg] = useState('');
  const location = useLocation();
  const [showEstimator, setShowEstimator] = useState(false);
  const { section } = usePageContent('contact');
  const heroCms = section('hero');
  const channelsCms = section('channels');
  const formCms = section('formHeader');

  const scrollToForm = () => {
    const el = document.getElementById('contact-form') || formRef.current;
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const targetHash = location.hash || window.location.hash;
    if (targetHash === '#contact-form' || targetHash === '#contact-channels-and-form' || targetHash === '#inquiry-form' || targetHash === '#contact') {
      const timer = setTimeout(scrollToForm, 70);
      const specOptions = String(formCms.specializationOptions || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [val, label] = line.split('|').map((s) => s.trim());
      return { value: val, label: label || val };
    });

  return () => clearTimeout(timer);
    }
  }, [location.hash]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await api.post('/contact', formData);
      if (res.data.success) {
        setSuccessMsg(res.data.message || 'Thank you! Your message has been sent successfully. Our team will respond within 24 hours.');
        setScopeAppliedMsg('');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          projectType: 'Reinforced Concrete Structure',
          message: ''
        });
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to submit inquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleApplyEstimatorScope = (scopeData) => {
    setFormData((prev) => ({
      ...prev,
      projectType: scopeData.projectType,
      subject: scopeData.subject || prev.subject,
      message: `[Estimated Scope: ${scopeData.projectType}]\n${scopeData.message}`
    }));
    setScopeAppliedMsg(scopeData.subject || scopeData.projectType);
    scrollToForm();
  };

  const specOptions = String(formCms.specializationOptions || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [val, label] = line.split('|').map((s) => s.trim());
      return { value: val, label: label || val };
    });

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#12151C] text-[#1E2025] dark:text-[#F8F9FA] transition-colors duration-200">
      
      {/* ========================================================================= */}
      {/* 1. CINEMATIC CONTACT HERO INTRO BANNER                                    */}
      {/* ========================================================================= */}
      <section id="contact-hero" className="relative pt-28 sm:pt-32 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#F8F9FA] dark:bg-[#12151C] backdrop-blur-3xl bg-cad-grid transition-colors">
        {/* Photographic Civil Engineering Site Background */}
        <div className="absolute inset-0 overflow-hidden select-none z-0 pointer-events-none">
          <motion.div
            initial={{ scale: 1.0 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center will-change-transform opacity-30 dark:opacity-20"
            style={{ backgroundImage: `url(${resolveSectionMedia(heroCms.heroBgImage, lemmaFour)})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F8F9FA]/85 via-[#F8F9FA]/95 to-[#F8F9FA] dark:from-[#12151C]/90 dark:via-[#12151C]/95 dark:to-[#12151C] pointer-events-none" />
          <div className="absolute inset-0 bg-cad-grid opacity-20 dark:opacity-10 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
            
            {/* Title & Badges */}
            <div className="space-y-3 max-w-2xl text-left">
              <MountReveal delay={0.04}>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] backdrop-blur-xl">
                  <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse" />
                  <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                    {heroCms.badge}
                  </span>
                </div>
              </MountReveal>

              <MountReveal delay={0.12}>
                <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight text-zinc-900 dark:text-zinc-100">
                  {heroCms.headlineStart}{' '}
                  <span className="text-[#D3AE36] drop-shadow-[0_4px_20px_rgba(211,174,54,0.3)]">
                    {heroCms.headlineAccent1}
                  </span>{' '}
                  <span className="text-[#D3AE36] opacity-95">
                    {heroCms.headlineEnd}
                  </span>
                </h1>
              </MountReveal>

              <MountReveal delay={0.2}>
                <p className="text-zinc-600 dark:text-[#F8F9FA]/75 font-medium text-xs sm:text-sm leading-relaxed max-w-xl">
                  {heroCms.subtitle}
                </p>
              </MountReveal>
            </div>

            {/* Quick KPI Badges */}
            <ScrollListGroup immediate stagger={0.09} delayChildren={0.22} className="flex items-center gap-3 sm:gap-4 shrink-0 font-mono text-xs">
              <ScrollListItem className="px-4 py-2.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-center">
                <span className="block text-base sm:text-lg font-black text-[#D3AE36]">{heroCms.kpi1Value || '5th Year'}</span>
                <span className="text-[10px] text-zinc-500 uppercase">{heroCms.kpi1Label || 'ASTU SoCEA'}</span>
              </ScrollListItem>
              <ScrollListItem className="px-4 py-2.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-center">
                <span className="block text-base sm:text-lg font-black text-emerald-500">{heroCms.kpi2Value || '24h Direct'}</span>
                <span className="text-[10px] text-zinc-500 uppercase">{heroCms.kpi2Label || 'Response'}</span>
              </ScrollListItem>
              <ScrollListItem className="px-4 py-2.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-center">
                <span className="block text-base sm:text-lg font-black text-[#D3AE36]">{heroCms.kpi3Value || 'EBCS EN'}</span>
                <span className="text-[10px] text-zinc-500 uppercase">{heroCms.kpi3Label || 'Codes'}</span>
              </ScrollListItem>
            </ScrollListGroup>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. DIRECT CHANNELS & CONSULTATION INQUIRY (FULL-WIDTH SECTION)             */}
      {/* ========================================================================= */}
      <section id="contact-form" className="py-12 sm:py-16 bg-[#DFE2EB] dark:bg-[#1E2025] transition-colors relative z-20 scroll-mt-20">
        <span id="contact-channels-and-form" className="scroll-mt-24" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Split Grid: Left (Direct Contact Hub & Map) and Right (Inquiry Form) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* ----------------------------------------------------------------------- */}
            {/* LEFT COLUMN: DIRECT CONTACT DOSSIER & CAMPUS MAP                       */}
            {/* ----------------------------------------------------------------------- */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Personal Engineering Contact Card */}
              <ScrollReveal variant="slideLeft">
              <div className="bg-transparent sm:bg-black/[0.02] sm:dark:bg-white/[0.03] rounded-3xl p-7 space-y-6">
                <div className="flex items-center justify-between pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#D3AE36] uppercase tracking-wider font-bold block mb-0.5">
                      {channelsCms.hubLabel}
                    </span>
                    <h3 className="text-xl font-black text-[#1E2025] dark:text-[#F8F9FA] tracking-tight">
                      {channelsCms.engineerName}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    {channelsCms.statusLabel}
                  </span>
                </div>

                <ScrollListGroup stagger={0.07} className="space-y-3.5">
                  {/* Phone & Telegram */}
                  <ScrollListItem direction="left">
                  <a
                    href={`tel:${channelsCms.phoneHref || '+251934830919'}`}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] transition-all group cursor-pointer"
                  >
                    <div className="p-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#D3AE36] group-hover:scale-105 transition-transform shrink-0">
                      <Phone size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className="text-[10px] font-mono uppercase font-bold text-zinc-500 dark:text-[#F8F9FA]/60">{channelsCms.phoneLabel || 'Direct Phone & Telegram'}</span>
                        <span className="text-[9px] font-mono font-bold text-[#D3AE36]">{channelsCms.phoneSub || 'Direct Voice'}</span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-[#1E2025] dark:text-[#F8F9FA] font-mono">
                        {channelsCms.phoneDisplay}
                      </p>
                    </div>
                  </a>
                  </ScrollListItem>

                  {/* Email */}
                  <ScrollListItem direction="left">
                  <a
                    href={`mailto:${channelsCms.emailDisplay || 'lemmayezedlij21@gmail.com'}`}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] transition-all group cursor-pointer"
                  >
                    <div className="p-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#D3AE36] group-hover:scale-105 transition-transform shrink-0">
                      <Mail size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className="text-[10px] font-mono uppercase font-bold text-zinc-500 dark:text-[#F8F9FA]/60">{channelsCms.emailLabel || 'Email Inquiries'}</span>
                        <span className="text-[9px] font-mono font-bold text-[#D3AE36]">{channelsCms.emailSub || '24h Response'}</span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-[#1E2025] dark:text-[#F8F9FA] font-mono truncate">
                        {channelsCms.emailDisplay}
                      </p>
                    </div>
                  </a>
                  </ScrollListItem>

                  {/* Academic Base */}
                  <ScrollListItem direction="left">
                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04]">
                    <div className="p-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#D3AE36] shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-mono uppercase font-bold text-zinc-500 dark:text-[#F8F9FA]/60 block mb-0.5">
                        {channelsCms.campusLabel || 'Academic Department'}
                      </span>
                      <p className="text-xs sm:text-sm font-bold text-[#1E2025] dark:text-[#F8F9FA]">
                        {channelsCms.campusTitle}
                      </p>
                      <p className="text-[11px] text-zinc-500 dark:text-[#F8F9FA]/70 mt-0.5">
                        {channelsCms.campusSubtitle}
                      </p>
                    </div>
                  </div>
                  </ScrollListItem>

                  {/* Consultation Hours */}
                  <ScrollListItem direction="left">
                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04]">
                    <div className="p-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#D3AE36] shrink-0">
                      <Clock size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-mono uppercase font-bold text-zinc-500 dark:text-[#F8F9FA]/60 block mb-0.5">
                        {channelsCms.hoursLabel || 'Consultation Hours'}
                      </span>
                      <p className="text-xs sm:text-sm font-bold text-[#1E2025] dark:text-[#F8F9FA] font-mono">
                        {channelsCms.hours}
                      </p>
                      <p className="text-[11px] text-zinc-500 dark:text-[#F8F9FA]/70 mt-0.5">
                        {channelsCms.hoursNote}
                      </p>
                    </div>
                  </div>
                  </ScrollListItem>
                </ScrollListGroup>

                {/* Professional Links */}
                <div className="pt-2 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500 dark:text-[#F8F9FA]/60 font-medium">{channelsCms.connectLabel || 'Connect Online:'}</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={channelsCms.linkedinUrl || 'https://linkedin.com'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-[#F8F9FA] hover:text-[#D3AE36] dark:hover:text-[#D3AE36] transition-colors font-bold"
                    >
                      <Linkedin size={14} className="text-[#D3AE36]" /> LinkedIn
                    </a>
                    <span className="text-zinc-300 dark:text-zinc-700">·</span>
                    <a
                      href={channelsCms.telegramUrl || 'https://t.me/lemmaamensisa'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-[#F8F9FA] hover:text-[#D3AE36] dark:hover:text-[#D3AE36] transition-colors font-bold"
                    >
                      <Send size={14} className="text-[#D3AE36]" /> Telegram
                    </a>
                  </div>
                </div>
              </div>
              </ScrollReveal>

              {/* Google Map Embed Card */}
            <ScrollParallax offsetPx={10} scaleRange={[0.99, 1.01]}>
            <div className="bg-black/[0.03] dark:bg-white/[0.04] rounded-2xl overflow-hidden relative">
              
              {/* "Open in Maps" Link Overlay in Top-Left */}
              <div className="absolute top-3 left-3 z-10">
                <a
                  href={channelsCms.mapExternalUrl || 'https://maps.google.com/?q=Adama+Science+and+Technology+University'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md text-white text-xs font-bold hover:text-[#D3AE36] shadow-sm transition-colors"
                >
                  <span>{channelsCms.mapButtonLabel || 'Open in Maps'}</span>
                  <ExternalLink size={12} />
                </a>
              </div>

              {/* Map View */}
              <div className="w-full h-64 sm:h-72">
                <iframe
                  title="ASTU Location Map"
                  src={channelsCms.mapEmbedUrl || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15777.632483839818!2d39.2783852!3d8.5568582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b1fe3c9e67cf5%3A0xe9f7cf918342b47f!2sAdama%20Science%20and%20Technology%20University!5e0!3m2!1sen!2set!4v1716382000000!5m2!1sen!2set'}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale-[15%] contrast-[1.05]"
                />
              </div>
            </div>
            </ScrollParallax>

          </div>

          {/* ----------------------------------------------------------------------- */}
          {/* RIGHT COLUMN: "WE'D LOVE TO HEAR FROM YOU" CONTACT FORM                 */}
          {/* ----------------------------------------------------------------------- */}
          <div ref={formRef} className="lg:col-span-7">
            <ScrollReveal variant="slideRight" delay={0.08}>
            <div className="bg-transparent sm:bg-black/[0.02] sm:dark:bg-white/[0.03] rounded-2xl p-8 sm:p-10">
              
              {/* Form Heading & Subtitle */}
              <ScrollTextMask showRule ruleAlign="left">
              <h2 className="text-2xl sm:text-3xl font-black text-[#1E2025] dark:text-[#F8F9FA] tracking-tight">
                {formCms.heading}
              </h2>
              </ScrollTextMask>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-[#F8F9FA]/70 mt-2 mb-8">
                {formCms.subtitle}
              </p>

              {/* Status Alert Feedback */}
              {successMsg && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 size={18} /> {successMsg}
                </div>
              )}

              {errorMsg && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-700/60 text-red-800 dark:text-red-300 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle size={18} /> {errorMsg}
                </div>
              )}

              {scopeAppliedMsg && (
                <div className="mb-6 p-4 rounded-xl bg-[#D3AE36]/15 border border-[#D3AE36]/40 text-[#1E2025] dark:text-[#F8F9FA] text-xs font-mono flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <Sparkles size={15} className="text-[#D3AE36] shrink-0" />
                    <span>Estimator scope attached: <strong>{scopeAppliedMsg}</strong></span>
                  </span>
                </div>
              )}

              {/* The Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                
                {/* Full Name */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-700 dark:text-[#F8F9FA]/90 mb-1.5 font-bold">
                    {formCms.nameLabel || 'FULL NAME *'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={formCms.namePlaceholder || 'e.g. Abebe Kebede'}
                    className="w-full bg-black/[0.04] dark:bg-white/[0.05] rounded-xl text-[#1E2025] dark:text-[#F8F9FA] px-4 py-3 text-xs sm:text-sm focus:ring-1 focus:ring-[#D3AE36] focus:outline-none transition-all placeholder:text-zinc-400"
                  />
                </div>

                {/* Email & Phone 2-Col Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-zinc-700 dark:text-[#F8F9FA]/90 mb-1.5 font-bold">
                      {formCms.emailLabel || 'EMAIL *'}
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={formCms.emailPlaceholder || 'abebe@example.com'}
                      className="w-full bg-black/[0.04] dark:bg-white/[0.05] rounded-xl text-[#1E2025] dark:text-[#F8F9FA] px-4 py-3 text-xs sm:text-sm focus:ring-1 focus:ring-[#D3AE36] focus:outline-none transition-all placeholder:text-zinc-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-zinc-700 dark:text-[#F8F9FA]/90 mb-1.5 font-bold">
                      {formCms.phoneLabel || 'PHONE *'}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={formCms.phonePlaceholder || '09XXXXXXXX'}
                      className="w-full bg-black/[0.04] dark:bg-white/[0.05] rounded-xl text-[#1E2025] dark:text-[#F8F9FA] px-4 py-3 text-xs sm:text-sm focus:ring-1 focus:ring-[#D3AE36] focus:outline-none transition-all placeholder:text-zinc-400"
                    />
                  </div>
                </div>

                {/* Project Specialization Selector */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-700 dark:text-[#F8F9FA]/90 mb-1.5 font-bold">
                    {formCms.specializationLabel || 'ENGINEERING SPECIALIZATION *'}
                  </label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-black/[0.04] dark:bg-white/[0.05] rounded-xl text-[#1E2025] dark:text-[#F8F9FA] px-4 py-3 text-xs sm:text-sm focus:ring-1 focus:ring-[#D3AE36] focus:outline-none transition-all"
                  >
                    {specOptions.length > 0 ? specOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    )) : (
                      <>
                        <option value="Reinforced Concrete Structure">Reinforced Concrete Structure (EBCS EN 1992)</option>
                        <option value="Infrastructure & Bridges">Bridge &amp; River Crossing Infrastructure (ERA)</option>
                        <option value="Highway & Transportation">Highway &amp; Transportation Corridor (ERA 2024)</option>
                        <option value="Geotechnical & Soil Mechanics">Geotechnical &amp; Expansive Soil Mechanics</option>
                        <option value="Hydraulic & Water Resources">Hydraulic &amp; Water Resources Modeling</option>
                        <option value="Graduate Recruitment">ASTU Graduate Recruitment &amp; Interview</option>
                        <option value="General Consultation">General Engineering Consultation</option>
                      </>
                    )}
                  </select>
                </div>

                {/* Message Textarea */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-700 dark:text-[#F8F9FA]/90 mb-1.5 font-bold">
                    {formCms.messageLabel || 'MESSAGE *'}
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={formCms.messagePlaceholder || 'Tell us how we can help you with structural calculations, site supervision, or capstone collaboration...'}
                    className="w-full bg-black/[0.04] dark:bg-white/[0.05] rounded-xl text-[#1E2025] dark:text-[#F8F9FA] p-4 text-xs sm:text-sm focus:ring-1 focus:ring-[#D3AE36] focus:outline-none transition-all placeholder:text-zinc-400 resize-none"
                  ></textarea>
                </div>

                {/* Submit Button (Luxury Architectural Gold) */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-[0.99] text-[#12151C] py-3.5 px-6 rounded-xl font-black text-sm tracking-wide transition-all shadow-lg shadow-[#D3AE36]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
                >
                  <span>{loading ? 'Sending Message...' : formCms.submitLabel}</span>
                  <Send size={15} className="text-[#12151C]" />
                </button>

              </form>

            </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>

      {/* ========================================================================= */}
      {/* 3. EXPANDABLE STRUCTURAL SCOPE ESTIMATOR (FULL-WIDTH SECTION)              */}
      {/* ========================================================================= */}
      <section id="scope-estimator" className="py-20 sm:py-24 bg-[#F8F9FA] dark:bg-[#12151C] transition-colors scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollDatumDivider label="Interactive Project Estimator" className="mb-8" />
          <div className="flex flex-col items-center">
            <button
              onClick={() => setShowEstimator(!showEstimator)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-xs font-mono font-bold text-[#1E2025] dark:text-[#F8F9FA] hover:text-[#D3AE36] dark:hover:text-[#D3AE36] transition-all cursor-pointer"
            >
              <Compass size={14} className="text-[#D3AE36]" />
              <span>{showEstimator ? formCms.estimatorOpenLabel : formCms.estimatorClosedLabel}</span>
            </button>

            <AnimatePresence>
            {showEstimator && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="w-full mt-8 overflow-hidden"
              >
                <StructuralScopeEstimator onApplyScope={handleApplyEstimatorScope} />
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        </div>
      </section>

    </div>
  );
};
