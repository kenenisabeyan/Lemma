import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  Share2, 
  ChevronRight, 
  HardHat, 
  Bookmark, 
  CheckCircle2, 
  FileText, 
  ArrowUpRight,
  Copy,
  Download,
  ShieldCheck,
  Building2,
  Check
} from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { resolveMediaUrl } from '../../services/api';
import { usePageContent } from '../../context/PageContentContext';
import { handleCmsAction } from '../../utils/navAction';
import { formatDate } from '../../utils/formatDates';
import { BlueprintReveal } from '../../components/engineering/BlueprintReveal';
import {
  ScrollReveal,
  ScrollTextMask,
  ScrollSpotlightCard,
  ScrollParallax,
  ScrollTiltFrame,
  ScrollDatumDivider,
  MountReveal
} from '../../components/common/ScrollMotion';

export const InsightDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [copiedCitation, setCopiedCitation] = useState(false);
  const { section } = usePageContent('insights');
  const ctaCms = section('ctaBanner');

  const { data, loading, error } = useFetch(`/insights/${slug}`);
  const { data: allData } = useFetch('/insights');

  const fallbackArticles = [
    {
      id: '1',
      title: 'EBCS EN 1998 Seismic Design Provisions for Multi-Story RC Frames in Great Rift Valley',
      slug: 'ebcs-en-1998-seismic-design-rift-valley',
      category: 'Seismic & Structural',
      publishedAt: 'Oct 12, 2026',
      readTime: '7 min read',
      imageUrl: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80',
      excerpt: 'Evaluating dynamic response spectrum calculations, inter-story drift limits, and ductility detailing for reinforced concrete buildings in Ethiopia Seismic Zone 4.',
      content: `High-ductility reinforced concrete structures across Adama and the Ethiopian Great Rift Valley require rigorous dynamic evaluation per EBCS EN 1998:2015 Seismic Zone 4 specifications. Combining dual shear walls with moment-resisting frames maintains drift sensitivity ratios within strict damage-limitation bounds.

### 1. Modal Response Spectrum Calibration
Under Design Ground Acceleration ratios for Seismic Zone 4, torsionally stiff central core walls ensure fundamental periods match Type 1 elastic spectra without soft-story concentration at podium levels.

### 2. Confinement Detailing (DCH / DCM)
Critical beam-column joints require 135-degree seismic stirrup hooks anchored deeply into core concrete plus closely spaced hoop legs per EBCS EN 1992-1-1 and EBCS EN 1998 Section 5.4.`
    },
    {
      id: '2',
      title: 'Expansive Black Cotton Soil Stabilization with Hydrated Lime in Adama Subgrades',
      slug: 'expansive-black-cotton-soil-stabilization-adama',
      category: 'Geotechnical Engineering',
      publishedAt: 'Sep 28, 2026',
      readTime: '6 min read',
      imageUrl: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&q=80',
      excerpt: 'Experimental laboratory investigation of Atterberg limits, swell pressure reduction, and CBR improvement using 4% to 6% lime admixtures in East Shoa soils.',
      content: `Expansive black cotton clays across East Shoa exhibit high montmorillonite mineralogy and Free Swell Indices exceeding 80%, posing heave risks to lightly loaded shallow slabs and road subgrades.

### 1. Chemical Cation Exchange & Lime Admixture
Laboratory Atterberg limit and California Bearing Ratio (CBR) tests at ASTU demonstrate that 4% to 6% hydrated lime sharply decreases plasticity index and increases soaked bearing capacity.

### 2. Foundation Countermeasures
Coupling 1.5m compacted selected granular replacement beneath pad footings with stiffened grade tie beams effectively mitigates differential heave distortion.`
    },
    {
      id: '3',
      title: 'AutoCAD Civil 3D Highway Route Alignment & Mass-Haul Optimization per ERA Manuals',
      slug: 'autocad-civil-3d-highway-alignment-era',
      category: 'Highway & Transportation',
      publishedAt: 'Aug 15, 2026',
      readTime: '8 min read',
      imageUrl: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80',
      excerpt: 'Balancing cut and fill earthwork volumes while enforcing minimum stopping sight distances and transition curves on Ethiopian trunk corridors.',
      content: `Federal arterial corridor design in hilly Rift terrain requires balancing longitudinal grade alignment against minimum stopping sight distance (SSD) and super-elevation runoff rates mandated in ERA Geometric Design Manual 2024.

### 1. Clothoid Spiral Transition Geometry
Inserting spiral transition easements at horizontal circular curves ensures gradual centripetal force onset and smooth edge-of-pavement super-elevation rollover.

### 2. Mass-Haul Earthwork Balancing
Analyzing cumulative cut-fill volumes across chainages minimizes costly external borrow excavation and free-haul disposal distances.`
    }
  ];

  const isNotFound = error?.response?.status === 404;
  const matchedFallback = fallbackArticles.find(a => a.slug === slug);
  const article = data?.insight || matchedFallback || (!isNotFound && !loading ? fallbackArticles[0] : null);
  const related = (allData?.insights || fallbackArticles).filter(a => a.slug !== slug).slice(0, 2);

  if (!article) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#12151C] text-[#1E2025] dark:text-[#F8F9FA] flex items-center justify-center p-6">
        <div className="text-center">
          <p className="text-[#D3AE36] font-mono text-xs uppercase tracking-widest mb-2 font-bold">Publication Not Found</p>
          <h2 className="text-2xl font-bold mb-4">The requested engineering paper does not exist.</h2>
          <button onClick={() => navigate('/insights')} className="bg-[#D3AE36] text-[#12151C] px-6 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full shadow-md cursor-pointer">
            Return to Insights
          </button>
        </div>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-transparent text-inherit relative selection:bg-[#D3AE36] selection:text-white transition-colors duration-200">
      
      {/* ========================================================================= */}
      {/* 1. ARTICLE DETAIL & CITATION SECTION                                      */}
      {/* ========================================================================= */}
      <section className="relative pt-32 pb-20 bg-[#F8F9FA] dark:bg-[#12151C] transition-colors overflow-hidden">
        {/* Background Sheen & Ambient Aurora Lights */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/4 left-1/4 h-[55vh] w-[55vh] rounded-full bg-[#D3AE36]/8 dark:bg-[#D3AE36]/20 blur-[140px] pointer-events-none"></div>
          <div className="absolute bottom-0 right-1/4 h-[45vh] w-[45vh] rounded-full bg-[#D3AE36]/8 dark:bg-[#D3AE36]/15 blur-[120px] pointer-events-none"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumbs */}
          <MountReveal delay={0.03}>
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 uppercase tracking-wider mb-8">
              <Link to="/" className="hover:text-[#D3AE36] dark:hover:text-[#D3AE36] transition-colors">Home</Link>
              <ChevronRight size={14} className="text-zinc-400" />
              <Link to="/insights" className="hover:text-[#D3AE36] dark:hover:text-[#D3AE36] transition-colors">Insights</Link>
              <ChevronRight size={14} className="text-zinc-400" />
              <span className="text-[#D3AE36] font-bold line-clamp-1">{article.title}</span>
            </div>
          </MountReveal>

          {/* Back and Action Bar */}
          <MountReveal delay={0.08}>
            <div className="flex justify-between items-center pb-4 mb-8 border-b border-zinc-200/60 dark:border-[#31394D]/60">
              <Link to="/insights" className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:text-[#D3AE36] dark:hover:text-[#D3AE36] transition-colors">
                <ArrowLeft size={16} /> All Insights
              </Link>

              <button
                onClick={handleCopy}
                className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:text-[#D3AE36] flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Share2 size={13} className="text-[#D3AE36]" /> {copied ? 'Link Copied!' : 'Share Article'}
              </button>
            </div>
          </MountReveal>

          {/* Article Header */}
          <MountReveal delay={0.14} className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-[#D3AE36] text-xs font-mono font-bold uppercase tracking-wider">
                {article.category}
              </span>
              <span className="text-xs font-mono text-zinc-500 flex items-center gap-1.5">
                <Calendar size={12} className="text-[#D3AE36]" /> {formatDate(article.publishedAt)}
              </span>
              <span>·</span>
              <span className="text-xs font-mono text-zinc-500 flex items-center gap-1.5">
                <Clock size={12} className="text-[#D3AE36]" /> {article.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight leading-tight mb-6">
              <span className="text-[#D3AE36]">{article.title.split(' ')[0]}</span> {article.title.split(' ').slice(1).join(' ')}
            </h1>

            {/* Author Bento Badge */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04]">
              <div className="w-11 h-11 rounded-full text-[#D3AE36] bg-[#D3AE36]/10 border-2 border-[#D3AE36] flex items-center justify-center font-bold text-sm shrink-0">
                {ctaCms.authorInitials || 'LA'}
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-[#1E2025] dark:text-[#F8F9FA] flex items-center gap-1.5">
                  {ctaCms.authorName || 'Lemma Amensisa & Brothers'}
                  <span className="text-[10px] text-[#D3AE36] font-mono font-bold">{ctaCms.authorRoleBadge || '· ASTU SoCEA 5th Year'}</span>
                </h4>
                <p className="text-xs text-zinc-500 dark:text-[#F8F9FA]/60">{ctaCms.authorSub || '5th Year Civil Engineering Candidates · Class of 2026 · ASTU'}</p>
              </div>
            </div>
          </MountReveal>

          {/* Featured Image */}
          {article.imageUrl && (
            <ScrollParallax offsetPx={14} scaleRange={[0.985, 1.015]} className="mb-12">
            <ScrollTiltFrame maxTilt={4}>
              <div className="aspect-[16/9] rounded-3xl overflow-hidden relative shadow-md">
                <img src={resolveMediaUrl(article.imageUrl)} alt={article.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </ScrollTiltFrame>
            </ScrollParallax>
          )}

          {/* Article Body Content */}
          <div className="prose max-w-none text-base text-[#1E2025]/90 dark:text-[#F8F9FA]/90 leading-relaxed space-y-6 mb-16">
            {article.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <ScrollTextMask key={index} showRule ruleAlign="left" delay={0.04}>
                    <h3 className="text-xl sm:text-2xl font-black text-[#1E2025] dark:text-[#F8F9FA] text-left pt-6 pb-2 border-l-4 border-[#D3AE36] pl-4">
                      {paragraph.replace('### ', '')}
                    </h3>
                  </ScrollTextMask>
                );
              }
              if (paragraph.startsWith('- ')) {
                const bullets = paragraph.split('\n- ');
                return (
                  <ScrollReveal key={index} variant="rise" delay={0.05}>
                    <ul className="space-y-2 pl-4 list-disc text-sm sm:text-base text-[#1E2025]/90 dark:text-[#F8F9FA]/90">
                      {bullets.map((b, i) => (
                        <li key={i}>{b.replace(/^- /, '')}</li>
                      ))}
                    </ul>
                  </ScrollReveal>
                );
              }
              return (
                <ScrollReveal key={index} variant="rise" delay={0.04}>
                  <p className="text-[#1E2025]/90 dark:text-[#F8F9FA]/90 leading-relaxed text-sm sm:text-base">
                    {paragraph}
                  </p>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Academic & ASTU Formal Citation Box */}
          <BlueprintReveal>
          <div className="rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-black/5 dark:border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#D3AE36]">
                <ShieldCheck size={16} />
                <span className="font-bold uppercase tracking-wider">Formal Capstone &amp; Academic Reference</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-500 dark:text-[#F8F9FA]/60">ASTU SoCEA Reference Format</span>
            </div>

            <div className="p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] font-mono text-xs text-[#1E2025]/90 dark:text-[#F8F9FA]/90 leading-relaxed mb-5">
              {ctaCms.citationAuthorPrefix || 'Amensisa, L. & Brothers (2026)'}. "{article.title}". <em>School of Civil Engineering &amp; Architecture (SoCEA)</em>, Adama Science and Technology University (ASTU), Capstone Research Archive, Adama, Ethiopia.
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`${ctaCms.citationAuthorPrefix || 'Amensisa, L. & Brothers (2026)'}. "${article.title}". School of Civil Engineering & Architecture (SoCEA), Adama Science and Technology University (ASTU), Capstone Archive, Adama, Ethiopia.`);
                  setCopiedCitation(true);
                  setTimeout(() => setCopiedCitation(false), 2500);
                }}
                className="px-4 py-2 rounded-full bg-[#D3AE36]/15 text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36] hover:bg-[#D3AE36] hover:text-[#12151C] transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Copy size={13} /> {copiedCitation ? 'Citation Copied!' : 'Copy ASTU Citation'}
              </button>
              <button
                onClick={() => {
                  const text = `=====================================================\nASTU CIVIL ENGINEERING TECHNICAL NOTE\nTitle: ${article.title}\nAuthors: ${ctaCms.authorName || 'Lemma Amensisa & 5th Year Civil Engineering Brothers'}\nInstitution: Adama Science and Technology University (ASTU) - SoCEA\nDate: ${article.publishedAt}\nCategory: ${article.category}\n\nCONTENT:\n${article.content}\n=====================================================`;
                  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${article.slug || 'engineering-note'}.txt`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }}
                className="px-4 py-2 rounded-full bg-black/[0.05] dark:bg-white/[0.06] text-xs font-mono font-bold uppercase tracking-wider text-[#1E2025] dark:text-[#F8F9FA] hover:text-[#D3AE36] transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Download size={13} className="text-[#D3AE36]" /> Export Memo (TXT)
              </button>
            </div>
          </div>
          </BlueprintReveal>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. RELATED ARTICLES & CONSULTATION SECTION                                */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 bg-[#DFE2EB] dark:bg-[#1E2025] transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollDatumDivider label="Research Continuity & Collaboration" className="mb-10" />
          
          {/* Article Footer & Consultation Link */}
          <ScrollReveal variant="zoom">
          <div className="rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-8 mb-12 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="text-left max-w-xl">
              <h4 className="text-xl font-black text-[#1E2025] dark:text-[#F8F9FA] mb-1">
                {ctaCms.detailQuestionTitle || 'Have questions about this'} <span className="text-[#D3AE36]">{ctaCms.detailQuestionAccent || 'engineering methodology?'}</span>
              </h4>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-[#F8F9FA]/70 leading-relaxed">{ctaCms.detailQuestionSub || 'Directly discuss EBCS compliance, structural modeling, or capstone collaboration with our ASTU student team.'}</p>
            </div>
            <button
              onClick={() => handleCmsAction(navigate, ctaCms.ctaPath, '/contact#contact-form')}
              className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] text-[#12151C] px-7 py-3.5 text-xs font-mono font-extrabold uppercase tracking-wider transition-all shadow-[0_8px_20px_rgba(211,174,54,0.3)] shrink-0 flex items-center gap-2 cursor-pointer"
            >
              {ctaCms.ctaLabel || 'Connect With Brothers'} <ArrowUpRight size={14} />
            </button>
          </div>
          </ScrollReveal>

          {/* Related Articles */}
          {related.length > 0 && (
            <div>
              <ScrollTextMask showRule ruleAlign="left" className="mb-6">
                <h3 className="text-2xl font-black text-[#1E2025] dark:text-[#F8F9FA]">
                  More <span className="text-[#D3AE36]">Engineering Insights</span>
                </h3>
              </ScrollTextMask>
              <div className="grid sm:grid-cols-2 gap-6">
                {related.map((rel, idx) => (
                  <ScrollSpotlightCard
                    key={rel.id}
                    delay={idx * 0.08}
                    className="rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] p-6 sm:p-7 hover:bg-black/[0.05] dark:hover:bg-white/[0.06] transition-all group"
                  >
                  <Link
                    to={`/insights/${rel.slug}`}
                    className="flex flex-col justify-between h-full"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-[#D3AE36] uppercase tracking-wider block mb-2 font-bold">{rel.category}</span>
                      <h4 className="text-base font-bold text-[#1E2025] dark:text-[#F8F9FA] group-hover:text-[#D3AE36] dark:group-hover:text-[#D3AE36] transition-colors mb-2 leading-snug">{rel.title}</h4>
                    </div>
                    <span className="text-xs font-mono font-bold uppercase text-[#D3AE36] flex items-center gap-1.5 mt-4">
                      Read Article <ArrowUpRight size={13} />
                    </span>
                  </Link>
                  </ScrollSpotlightCard>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

    </div>
  );
};
