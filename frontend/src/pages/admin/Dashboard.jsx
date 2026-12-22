import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FolderKanban, 
  Inbox, 
  Wrench, 
  FileText, 
  Video, 
  Plus,
  ShieldCheck,
  Download,
  HelpCircle,
  MessageSquareQuote,
  Activity,
  LayoutGrid,
  ArrowUpRight
} from 'lucide-react';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { useFetch } from '../../hooks/useFetch';
import api from '../../services/api';
import { PAGE_CMS_CONFIG } from '../../utils/pageContentSchema';
import { usePageContent } from '../../context/PageContentContext';

export const Dashboard = () => {
  const navigate = useNavigate();
  const { contents } = usePageContent();
  const { data: projectsData } = useFetch('/projects');
  const { data: inquiriesData } = useFetch('/contact');
  const { data: insightsData } = useFetch('/insights');
  const { data: servicesData } = useFetch('/services');
  const { data: resourcesData } = useFetch('/resources');
  const { data: faqsData } = useFetch('/faqs');
  const { data: testimonialsData } = useFetch('/testimonials');

  const [apiHealth, setApiHealth] = useState({ status: 'checking', latencyMs: null });

  useEffect(() => {
    let active = true;
    const t0 = performance.now();
    api.get('/health')
      .then((res) => {
        if (!active) return;
        const latencyMs = Math.max(1, Math.round(performance.now() - t0));
        setApiHealth({
          status: res.data?.status === 'online' ? 'online' : 'degraded',
          latencyMs
        });
      })
      .catch(() => {
        if (!active) return;
        setApiHealth({ status: 'offline', latencyMs: null });
      });
    return () => { active = false; };
  }, []);

  const projectsCount = projectsData?.projects?.length ?? 0;
  const inquiries = inquiriesData?.inquiries || [];
  const newInquiriesCount = inquiries.filter(i => i.status === 'NEW').length;
  const insightsCount = insightsData?.insights?.length ?? 0;
  const servicesCount = servicesData?.services?.length ?? 0;
  const resourcesCount = resourcesData?.resources?.length ?? 0;
  const faqsCount = faqsData?.faqs?.length ?? 0;
  const testimonialsCount = testimonialsData?.testimonials?.length ?? 0;

  return (
    <div className="flex min-h-screen bg-[#12151C] text-[#F8F9FA]">
      <AdminSidebar />

      <main className="flex-1 pt-16 lg:pt-8 p-4 sm:p-8 overflow-y-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-[#26282D]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D3AE36]/40 bg-[#232936] px-3.5 py-1 text-xs font-mono text-[#D3AE36] mb-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Admin Operation Center
            </div>
            <h1 className="text-2xl font-extrabold text-[#F8F9FA] uppercase tracking-wider">CMS Admin Dashboard</h1>
            <p className="text-xs font-mono text-[#9CA3AF] mt-1">Manage portfolio projects, consultation requests & site media</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate('/admin/pages')}
              className="rounded-full bg-[#D3AE36] text-[#12151C] px-5 py-2.5 text-xs font-mono font-extrabold uppercase tracking-wider hover:bg-white transition-all shadow-[0_0_15px_rgba(211,174,54,0.25)] flex items-center gap-1.5 active:scale-95"
            >
              <LayoutGrid size={14} /> Edit Page Sections
            </button>
            <button
              onClick={() => navigate('/admin/insights')}
              className="rounded-full bg-[#232936] text-[#F8F9FA] border border-[#333] hover:border-[#D3AE36] px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 active:scale-95"
            >
              <FileText size={14} /> News &amp; Blogs
            </button>
            <button
              onClick={() => navigate('/admin/projects')}
              className="rounded-full bg-[#232936] text-[#F8F9FA] border border-[#333] hover:border-[#D3AE36] px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 active:scale-95"
            >
              <Plus size={14} /> Add Project
            </button>
          </div>
        </div>

        {/* Metrics Grid (Bento cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          
          <button
            type="button"
            onClick={() => navigate('/admin/projects')}
            className="text-left rounded-2xl bg-[#232936] border border-[#333]/80 p-6 shadow-xl hover:border-[#D3AE36]/50 transition-all cursor-pointer"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] uppercase font-mono tracking-wider text-[#9CA3AF]">Total Projects</span>
              <div className="w-8 h-8 rounded-lg bg-[#12151C] border border-[#D3AE36]/30 flex items-center justify-center text-[#D3AE36]">
                <FolderKanban size={16} />
              </div>
            </div>
            <h3 className="text-3xl font-extrabold text-[#F8F9FA] font-mono">{projectsCount}</h3>
            <p className="text-[11px] text-[#9CA3AF] mt-1">Published case studies</p>
          </button>

          <button
            type="button"
            onClick={() => navigate('/admin/inquiries')}
            className="text-left rounded-2xl bg-[#232936] border border-[#333]/80 p-6 shadow-xl hover:border-emerald-500/50 transition-all cursor-pointer"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] uppercase font-mono tracking-wider text-[#9CA3AF]">New Inquiries</span>
              <div className="w-8 h-8 rounded-lg bg-[#12151C] border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Inbox size={16} />
              </div>
            </div>
            <h3 className="text-3xl font-extrabold text-emerald-400 font-mono">{newInquiriesCount}</h3>
            <p className="text-[11px] text-[#9CA3AF] mt-1">Pending consultation requests</p>
          </button>

          <button
            type="button"
            onClick={() => navigate('/admin/insights')}
            className="text-left rounded-2xl bg-[#232936] border border-[#333]/80 p-6 shadow-xl hover:border-[#D3AE36]/50 transition-all cursor-pointer"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] uppercase font-mono tracking-wider text-[#9CA3AF]">Articles & Notes</span>
              <div className="w-8 h-8 rounded-lg bg-[#12151C] border border-[#D3AE36]/30 flex items-center justify-center text-[#D3AE36]">
                <FileText size={16} />
              </div>
            </div>
            <h3 className="text-3xl font-extrabold text-[#F8F9FA] font-mono">{insightsCount}</h3>
            <p className="text-[11px] text-[#9CA3AF] mt-1">Technical publications</p>
          </button>

          <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-6 shadow-xl hover:border-emerald-500/50 transition-all">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] uppercase font-mono tracking-wider text-[#9CA3AF]">API &amp; Database</span>
              <div className="w-8 h-8 rounded-lg bg-[#12151C] border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Activity size={16} />
              </div>
            </div>
            <h3 className={`text-xl font-extrabold font-mono uppercase ${
              apiHealth.status === 'online'
                ? 'text-emerald-400'
                : apiHealth.status === 'checking'
                ? 'text-[#D3AE36]'
                : 'text-rose-400'
            }`}>
              {apiHealth.status === 'online'
                ? `ONLINE · ${apiHealth.latencyMs}ms`
                : apiHealth.status === 'checking'
                ? 'CHECKING...'
                : 'OFFLINE / RETRY'}
            </h3>
            <p className="text-[11px] text-[#9CA3AF] mt-1">Live /api/health &amp; Prisma DB</p>
          </div>

        </div>

        {/* Secondary CMS Modules Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Services', count: servicesCount, path: '/admin/services', Icon: Wrench },
            { label: 'Resources', count: resourcesCount, path: '/admin/resources', Icon: Download },
            { label: 'FAQs', count: faqsCount, path: '/admin/faqs', Icon: HelpCircle },
            { label: 'Endorsements', count: testimonialsCount, path: '/admin/testimonials', Icon: MessageSquareQuote }
          ].map(({ label, count, path, Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => navigate(path)}
              className="text-left rounded-2xl bg-[#232936]/75 border border-[#333]/70 hover:border-[#D3AE36]/50 px-5 py-4 transition-all cursor-pointer flex items-center justify-between"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] block">{label}</span>
                <span className="text-xl font-extrabold font-mono text-[#F8F9FA]">{count}</span>
              </div>
              <Icon size={17} className="text-[#D3AE36]" />
            </button>
          ))}
        </div>

        {/* Website Pages & Sections CMS Directory */}
        <div className="mb-10 rounded-2xl bg-[#232936]/75 border border-[#333]/80 p-6 sm:p-7 shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 mb-6 border-b border-[#26282D]">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#D3AE36] mb-1">
                <LayoutGrid size={13} /> Content Divided by Pages &amp; Sections
              </div>
              <h2 className="text-lg font-extrabold text-[#F8F9FA] uppercase tracking-wider">
                Edit All Site Pages, Sections, News &amp; Blogs
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/admin/pages')}
              className="rounded-full bg-[#D3AE36] hover:bg-white text-[#12151C] px-5 py-2 text-xs font-mono font-extrabold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Open Page CMS Studio</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {PAGE_CMS_CONFIG.map((pg) => {
              const customCount = pg.sections.filter((s) => Boolean(contents?.[pg.pageKey]?.[s.sectionKey])).length;
              return (
                <div
                  key={pg.pageKey}
                  onClick={() => navigate(`/admin/pages/${pg.pageKey}`)}
                  className="group rounded-xl bg-[#12151C] border border-[#2D3137] hover:border-[#D3AE36] p-4 transition-all cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-mono font-bold text-[#D3AE36]">
                        PAGE {pg.num}
                      </span>
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${
                        customCount > 0 ? 'bg-emerald-500/15 text-emerald-400' : 'bg-[#232936] text-[#9CA3AF]'
                      }`}>
                        {customCount}/{pg.sections.length} edited
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#F8F9FA] group-hover:text-[#D3AE36] transition-colors">
                      {pg.title}
                    </h3>
                    <div className="mt-2 space-y-1">
                      {pg.sections.slice(0, 3).map((sec) => (
                        <span key={sec.sectionKey} className="block text-[10px] font-mono text-[#9CA3AF] truncate">
                          • {sec.title}
                        </span>
                      ))}
                      {pg.sections.length > 3 && (
                        <span className="block text-[10px] font-mono text-[#D3AE36]">
                          +{pg.sections.length - 3} more section{pg.sections.length - 3 > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#26282D] flex items-center justify-between text-[10px] font-mono font-bold text-[#D3AE36]">
                    <span>Edit Sections</span>
                    <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Inquiries & Quick Management Table (Alazar Bento Containers) */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 rounded-2xl bg-[#232936] border border-[#333]/80 p-7 shadow-xl">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#26282D]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#F8F9FA] flex items-center gap-2">
                <Inbox size={16} className="text-[#D3AE36]" /> Recent Consultation Inquiries
              </h3>
              <button 
                onClick={() => navigate('/admin/inquiries')} 
                className="text-xs font-mono font-bold text-[#D3AE36] hover:underline flex items-center gap-1"
              >
                View All ({inquiries.length})
              </button>
            </div>

            {inquiries.length === 0 ? (
              <p className="text-xs font-mono text-[#9CA3AF] py-8 text-center">No consultation inquiries received yet.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {inquiries.slice(0, 4).map((inq) => (
                  <div key={inq.id} className="p-4 rounded-xl bg-[#12151C] border border-[#26282D] hover:border-[#D3AE36]/40 transition-colors flex justify-between items-center text-xs">
                    <div>
                      <h4 className="font-bold text-[#F8F9FA] text-sm mb-0.5">{inq.name}</h4>
                      <p className="text-[#9CA3AF] text-[11px] font-mono">{inq.projectType} • {inq.email}</p>
                    </div>
                    <span className={`px-3 py-1 text-[10px] font-mono font-bold uppercase rounded-full ${
                      inq.status === 'NEW' 
                        ? 'bg-emerald-950/50 text-emerald-400 border border-emerald-500/40 shadow-sm' 
                        : 'bg-[#232936] text-[#9CA3AF] border border-[#333]'
                    }`}>
                      {inq.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* CMS Shortcuts Bento Box */}
          <div className="lg:col-span-4 rounded-2xl bg-[#232936] border border-[#333]/80 p-7 flex flex-col gap-3.5 shadow-xl">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#F8F9FA] mb-2 border-b border-[#26282D] pb-4">
              CMS Quick Actions
            </h3>

            <button
              onClick={() => navigate('/admin/projects')}
              className="p-4 rounded-xl bg-[#12151C] border border-[#26282D] hover:border-[#D3AE36] text-left text-xs font-mono font-bold uppercase tracking-wider text-[#F8F9FA] hover:text-[#D3AE36] transition-all flex items-center justify-between group shadow-sm"
            >
              <span>Manage Projects</span>
              <FolderKanban size={16} className="text-[#D3AE36] group-hover:scale-110 transition-transform" />
            </button>

            <button
              onClick={() => navigate('/admin/media')}
              className="p-4 rounded-xl bg-[#12151C] border border-[#26282D] hover:border-[#D3AE36] text-left text-xs font-mono font-bold uppercase tracking-wider text-[#F8F9FA] hover:text-[#D3AE36] transition-all flex items-center justify-between group shadow-sm"
            >
              <span>Hero Intro Video</span>
              <Video size={16} className="text-[#D3AE36] group-hover:scale-110 transition-transform" />
            </button>

            <button
              onClick={() => navigate('/admin/settings')}
              className="p-4 rounded-xl bg-[#12151C] border border-[#26282D] hover:border-[#D3AE36] text-left text-xs font-mono font-bold uppercase tracking-wider text-[#F8F9FA] hover:text-[#D3AE36] transition-all flex items-center justify-between group shadow-sm"
            >
              <span>Site SEO & Bio</span>
              <Wrench size={16} className="text-[#D3AE36] group-hover:scale-110 transition-transform" />
            </button>
          </div>

        </div>

      </main>
    </div>
  );
};
