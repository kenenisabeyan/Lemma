import React, { useState, useEffect } from 'react';
import { Save, CheckCircle2, Globe, ShieldCheck, Search, Sparkles, Building2, Phone, Mail, MapPin, Lock, AlertCircle } from 'lucide-react';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { useFetch } from '../../hooks/useFetch';
import { useAuth } from '../../hooks/useAuth';
import { updateAdminEmail, updateAdminPassword } from '../../services/authApi';
import api from '../../services/api';

export const Settings = () => {
  const { data, setData } = useFetch('/settings');
  const { user, updateSession } = useAuth();

  const [formData, setFormData] = useState({
    engineerName: 'Lemma Amensisa & Brothers',
    title: '5th Year Civil Engineering | ASTU SoCEA Class of 2026',
    heroTagline: 'Engineering Ethiopia. Precision in Every Structure.',
    heroBio: '5th-year Civil Engineering team at ASTU SoCEA specializing in reinforced concrete design, ERA highway modeling, and expansive soil stabilization.',
    yearsExp: '5th Year',
    projectsCount: '25+',
    safetyRecord: '100% Defense Readiness',
    clientsCount: 'ASTU SoCEA',
    email: 'lemmayezedlij21@gmail.com',
    phone: '+251 934 830 919',
    officeAddress: 'Main Campus, SoCEA Building, Adama Science and Technology University, Adama, Ethiopia',
    metaTitle: 'Lemma Amensisa & Brothers | 5th Year Civil Engineering at ASTU',
    metaDescription: 'Academic capstone portfolio and technical dossier of 5th-year Civil Engineering students at Adama Science and Technology University (ASTU).'
  });

  useEffect(() => {
    if (data?.settings) {
      const s = data.settings;
      setFormData((prev) => ({
        engineerName: s.engineerName ?? prev.engineerName,
        title: s.title ?? prev.title,
        heroTagline: s.heroTagline ?? prev.heroTagline,
        heroBio: s.heroBio ?? prev.heroBio,
        yearsExp: s.yearsExp ?? prev.yearsExp,
        projectsCount: s.projectsCount ?? prev.projectsCount,
        safetyRecord: s.safetyRecord ?? prev.safetyRecord,
        clientsCount: s.clientsCount ?? prev.clientsCount,
        email: s.email ?? prev.email,
        phone: s.phone ?? prev.phone,
        officeAddress: s.officeAddress ?? prev.officeAddress,
        metaTitle: s.metaTitle ?? prev.metaTitle,
        metaDescription: s.metaDescription ?? prev.metaDescription
      }));
    }
  }, [data]);

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwStatus, setPwStatus] = useState(null);
  const [pwLoading, setPwLoading] = useState(false);

  const [emailForm, setEmailForm] = useState({ newEmail: user?.email || '', currentPassword: '' });
  const [emailStatus, setEmailStatus] = useState(null);
  const [emailLoading, setEmailLoading] = useState(false);

  useEffect(() => {
    if (user?.email) {
      setEmailForm((prev) => ({ ...prev, newEmail: prev.newEmail || user.email }));
    }
  }, [user?.email]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');

    try {
      const res = await api.put('/settings', formData);
      if (res.data.success) {
        setMsg('Site configurations and SEO metadata updated successfully!');
        setData({ ...data, settings: res.data.settings });
      }
    } catch (err) {
      alert('Failed to save settings: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPwStatus(null);
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwStatus({ type: 'error', text: 'New password and confirmation do not match.' });
      return;
    }
    setPwLoading(true);
    try {
      const res = await updateAdminPassword({
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword
      });
      if (res.success) {
        setPwStatus({ type: 'success', text: 'Admin password updated successfully!' });
        setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      }
    } catch (err) {
      setPwStatus({ type: 'error', text: err.response?.data?.message || 'Failed to update password.' });
    } finally {
      setPwLoading(false);
    }
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setEmailStatus(null);
    setEmailLoading(true);
    try {
      const res = await updateAdminEmail({
        newEmail: emailForm.newEmail.trim(),
        currentPassword: emailForm.currentPassword
      });
      if (res.success) {
        updateSession({ token: res.token, user: res.user });
        setEmailStatus({ type: 'success', text: `Login email updated to ${res.user.email}` });
        setEmailForm({ newEmail: res.user.email, currentPassword: '' });
      }
    } catch (err) {
      setEmailStatus({ type: 'error', text: err.response?.data?.message || 'Failed to update admin email.' });
    } finally {
      setEmailLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#12151C] text-[#F8F9FA]">
      <AdminSidebar />

      <main className="flex-1 pt-16 lg:pt-8 p-4 sm:p-8 overflow-y-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-[#26282D]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D3AE36]/40 bg-[#232936] px-3.5 py-1 text-xs font-mono text-[#D3AE36] mb-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#D3AE36] animate-pulse"></span>
              Global Configurations & SEO CMS
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F8F9FA] uppercase tracking-wider">
              Site Settings & SEO
            </h1>
            <p className="text-xs font-mono text-[#9CA3AF] mt-1">
              Configure engineer credentials, metric stats counters, office locations, and search engine metadata
            </p>
          </div>
        </div>

        {msg && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-400 text-xs font-mono font-bold flex items-center gap-2 shadow-lg">
            <CheckCircle2 size={18} /> {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-8 max-w-5xl mb-12">
          
          {/* Section 1: Professional Identity */}
          <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-6 sm:p-8 shadow-xl">
            <h3 className="text-sm font-mono font-bold uppercase text-[#D3AE36] tracking-wider mb-6 flex items-center gap-2">
              <Globe size={18} /> 1. Professional Identity & Hero Copy
            </h3>

            <div className="grid sm:grid-cols-2 gap-5 mb-5 font-mono text-xs">
              <div>
                <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                  Engineer Full Name
                </label>
                <input
                  type="text"
                  name="engineerName"
                  value={formData.engineerName}
                  onChange={handleChange}
                  className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors font-sans text-sm font-bold"
                />
              </div>
              <div>
                <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                  Title & Professional Licenses
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors font-sans text-sm"
                />
              </div>
            </div>

            <div className="mb-5 font-mono text-xs">
              <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                Hero Tagline
              </label>
              <input
                type="text"
                name="heroTagline"
                value={formData.heroTagline}
                onChange={handleChange}
                className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors font-sans text-sm"
              />
            </div>

            <div className="font-mono text-xs">
              <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                Hero Narrative Statement
              </label>
              <textarea
                rows="3"
                name="heroBio"
                value={formData.heroBio}
                onChange={handleChange}
                className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors font-sans leading-relaxed text-xs"
              ></textarea>
            </div>
          </div>

          {/* Section 2: Metric Stat Counters */}
          <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-6 sm:p-8 shadow-xl">
            <h3 className="text-sm font-mono font-bold uppercase text-[#D3AE36] tracking-wider mb-6 flex items-center gap-2">
              <Sparkles size={18} /> 2. Public Metric Stat Counters
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
              <div>
                <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                  Years of Experience
                </label>
                <input
                  type="text"
                  name="yearsExp"
                  value={formData.yearsExp}
                  onChange={handleChange}
                  placeholder="14+"
                  className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors font-bold text-center text-sm"
                />
              </div>
              <div>
                <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                  Projects Completed
                </label>
                <input
                  type="text"
                  name="projectsCount"
                  value={formData.projectsCount}
                  onChange={handleChange}
                  placeholder="180+"
                  className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors font-bold text-center text-sm"
                />
              </div>
              <div>
                <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                  Safety Margin
                </label>
                <input
                  type="text"
                  name="safetyRecord"
                  value={formData.safetyRecord}
                  onChange={handleChange}
                  placeholder="100%"
                  className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-emerald-400 focus:border-[#D3AE36] focus:outline-none transition-colors font-bold text-center text-sm"
                />
              </div>
              <div>
                <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                  Developer Clients
                </label>
                <input
                  type="text"
                  name="clientsCount"
                  value={formData.clientsCount}
                  onChange={handleChange}
                  placeholder="50+"
                  className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors font-bold text-center text-sm"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Contact & Office Coordinates */}
          <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-6 sm:p-8 shadow-xl">
            <h3 className="text-sm font-mono font-bold uppercase text-[#D3AE36] tracking-wider mb-6 flex items-center gap-2">
              <Building2 size={18} /> 3. Contact Coordinates & Office
            </h3>

            <div className="grid sm:grid-cols-2 gap-5 mb-5 font-mono text-xs">
              <div>
                <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold flex items-center gap-1.5">
                  <Mail size={12} className="text-[#D3AE36]" /> Official Consultation Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold flex items-center gap-1.5">
                  <Phone size={12} className="text-[#D3AE36]" /> Telephone / Office Direct
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="font-mono text-xs">
              <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold flex items-center gap-1.5">
                <MapPin size={12} className="text-[#D3AE36]" /> Physical Office Address
              </label>
              <input
                type="text"
                name="officeAddress"
                value={formData.officeAddress}
                onChange={handleChange}
                className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Section 4: SEO Metadata with Live Google Search Snippet Preview */}
          <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-6 sm:p-8 shadow-xl">
            <h3 className="text-sm font-mono font-bold uppercase text-[#D3AE36] tracking-wider mb-6 flex items-center gap-2">
              <Search size={18} /> 4. Global Search Engine Optimization (SEO)
            </h3>

            <div className="grid gap-5 font-mono text-xs mb-6">
              <div>
                <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                  SEO Meta Title Tag (60 chars max)
                </label>
                <input
                  type="text"
                  name="metaTitle"
                  value={formData.metaTitle}
                  onChange={handleChange}
                  className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors font-sans"
                />
              </div>

              <div>
                <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                  SEO Meta Description Tag (160 chars max)
                </label>
                <textarea
                  rows="2"
                  name="metaDescription"
                  value={formData.metaDescription}
                  onChange={handleChange}
                  className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors font-sans text-xs"
                ></textarea>
              </div>
            </div>

            {/* Live Search Engine Snippet Preview */}
            <div className="rounded-xl bg-[#12151C] border border-[#2D3137] p-5">
              <span className="text-[10px] font-mono text-[#D3AE36] uppercase tracking-wider block mb-2 font-bold">
                Live Google Search Result Preview
              </span>
              <div className="font-sans">
                <span className="text-[11px] text-[#9CA3AF] block mb-0.5">https://astu-civil.edu.et/lemma-amensisa</span>
                <h4 className="text-base text-[#8AB4F8] hover:underline cursor-pointer font-medium leading-snug">
                  {formData.metaTitle || 'Lemma Amensisa & Brothers | 5th Year Civil Engineering at ASTU'}
                </h4>
                <p className="text-xs text-[#BDC1C6] mt-1 line-clamp-2 leading-relaxed">
                  {formData.metaDescription || 'Academic capstone portfolio and technical dossier of 5th-year Civil Engineering students at Adama Science and Technology University (ASTU).'}
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-[#D3AE36] text-[#12151C] px-8 py-4 font-mono font-extrabold uppercase tracking-widest hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(211,174,54,0.25)] flex items-center gap-2 cursor-pointer"
            >
              <Save size={16} />
              {loading ? 'Saving Configurations...' : 'Save Site Settings & SEO'}
            </button>
          </div>

        </form>

        {/* Section 5: Security & Admin Login Email */}
        <form onSubmit={handleEmailSubmit} className="rounded-2xl bg-[#232936] border border-[#333]/80 p-6 sm:p-8 shadow-xl max-w-5xl mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="text-sm font-mono font-bold uppercase text-[#D3AE36] tracking-wider flex items-center gap-2">
              <Mail size={18} /> 5. Administrator Login Email
            </h3>
            {user?.email && (
              <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#12151C] border border-[#D3AE36]/30 text-[#D3AE36]">
                Active: {user.email}
              </span>
            )}
          </div>

          {emailStatus && (
            <div className={`mb-5 p-3.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2 ${
              emailStatus.type === 'success'
                ? 'bg-emerald-950/40 border border-emerald-500/50 text-emerald-300'
                : 'bg-red-950/40 border border-red-500/50 text-red-300'
            }`}>
              {emailStatus.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              {emailStatus.text}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4 font-mono text-xs mb-6">
            <div>
              <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                New Admin Login Email *
              </label>
              <input
                type="email"
                required
                value={emailForm.newEmail}
                onChange={(e) => setEmailForm({ ...emailForm, newEmail: e.target.value })}
                className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none"
              />
            </div>
            <div>
              <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                Confirm With Current Password *
              </label>
              <input
                type="password"
                required
                value={emailForm.currentPassword}
                onChange={(e) => setEmailForm({ ...emailForm, currentPassword: e.target.value })}
                className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={emailLoading}
            className="rounded-full bg-[#12151C] border border-[#D3AE36]/50 hover:bg-[#D3AE36] hover:text-[#12151C] text-[#D3AE36] px-7 py-3 text-xs font-mono font-extrabold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
          >
            <Mail size={15} />
            {emailLoading ? 'Updating Email...' : 'Update Admin Login Email'}
          </button>
        </form>

        {/* Section 6: Security & Admin Password */}
        <form onSubmit={handlePasswordSubmit} className="rounded-2xl bg-[#232936] border border-[#333]/80 p-6 sm:p-8 shadow-xl max-w-5xl mb-12">
          <h3 className="text-sm font-mono font-bold uppercase text-[#D3AE36] tracking-wider mb-6 flex items-center gap-2">
            <Lock size={18} /> 6. Administrator Security &amp; Password Update
          </h3>

          {pwStatus && (
            <div className={`mb-5 p-3.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2 ${
              pwStatus.type === 'success'
                ? 'bg-emerald-950/40 border border-emerald-500/50 text-emerald-300'
                : 'bg-red-950/40 border border-red-500/50 text-red-300'
            }`}>
              {pwStatus.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              {pwStatus.text}
            </div>
          )}

          <div className="grid sm:grid-cols-3 gap-4 font-mono text-xs mb-6">
            <div>
              <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                Current Password *
              </label>
              <input
                type="password"
                required
                value={pwForm.currentPassword}
                onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
                className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none"
              />
            </div>
            <div>
              <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                New Password (8+ chars) *
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={pwForm.newPassword}
                onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
                className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none"
              />
            </div>
            <div>
              <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                Confirm New Password *
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={pwForm.confirmPassword}
                onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })}
                className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={pwLoading}
            className="rounded-full bg-[#12151C] border border-[#D3AE36]/50 hover:bg-[#D3AE36] hover:text-[#12151C] text-[#D3AE36] px-7 py-3 text-xs font-mono font-extrabold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
          >
            <ShieldCheck size={15} />
            {pwLoading ? 'Updating Password...' : 'Update Admin Password'}
          </button>
        </form>

      </main>
    </div>
  );
};
