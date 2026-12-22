import React, { useState } from 'react';
import { 
  HelpCircle, 
  Plus, 
  Trash2, 
  Edit2, 
  CheckCircle2, 
  AlertCircle,
  MessageSquare,
  Search,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { Modal } from '../../components/common/Modal';
import { useFetch } from '../../hooks/useFetch';
import api from '../../services/api';

export const ManageFaqs = () => {
  const { data, refetch } = useFetch('/faqs');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const [formData, setFormData] = useState({
    question: '',
    answer: '',
    category: 'General',
    order: 0
  });
  const [editId, setEditId] = useState(null);
  const [statusMessage, setStatusMessage] = useState(null);

  const defaultFaqs = [
    {
      id: '1',
      question: 'What is the focus of your 5th-Year Capstone Project at ASTU?',
      answer: 'Our graduating capstone investigates the comprehensive structural analysis and seismic-resistant design of a B+G+10 reinforced concrete mixed-use building in Adama CBD. We model three-dimensional lateral load resistance using ETABS and SAFE in compliance with EBCS EN 1998:2015 (Seismic Zone 4).',
      category: 'Capstone'
    },
    {
      id: '2',
      question: 'Who are the student engineers behind this portfolio?',
      answer: 'We are a brotherhood of 5th-year graduating civil engineering candidates at Adama Science and Technology University (ASTU), School of Civil Engineering & Architecture (SoCEA), led by Lemma Amensisa (Class of 2026). We collaborate on structural, geotechnical, and highway engineering challenges.',
      category: 'Cohort'
    },
    {
      id: '3',
      question: 'Which design codes and engineering standards do you design with?',
      answer: 'All structural calculations strictly adhere to the Ethiopian Building Code Standards harmonized with Eurocodes (EBCS EN 1990 for basis of design, EBCS EN 1991 for loadings, EBCS EN 1992 for concrete structures, and EBCS EN 1998 for earthquake resistance). Highway models conform to the Ethiopian Roads Administration (ERA 2024) manuals.',
      category: 'Codes & Standards'
    },
    {
      id: '4',
      question: 'Are you available for graduate civil engineering roles or field internships?',
      answer: 'Yes! As graduating 5th-year seniors (Class of 2026), we are preparing for final academic defense and actively seeking full-time structural engineering, site supervision, highway modeling, and project management opportunities across Ethiopia and East Africa.',
      category: 'Career'
    },
    {
      id: '5',
      question: 'How do you handle expansive black cotton soils prevalent in Adama?',
      answer: 'Adama Rift Valley soils exhibit Free Swell Indices exceeding 80%. Our geotechnical mitigation strategy includes a 1.5m cut-and-replace using granular selected material, lime/cement stabilization, continuous perimeter apron drainage, and isolated footings interconnected by stiffened grade tie beams.',
      category: 'Geotechnical'
    }
  ];

  const faqs = data ? (data.faqs || []) : defaultFaqs;
  const baseCategories = ['General', 'Technical', 'Process', 'Consultation', 'Opportunities', 'Cost & Value'];
  const categories = ['All', ...new Set([...baseCategories, ...faqs.map(f => f.category).filter(Boolean)])];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCat = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      faq.question?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleOpenAdd = () => {
    setEditId(null);
    setFormData({
      question: '',
      answer: '',
      category: 'General',
      order: 0
    });
    setIsModalOpen(true);
  };

  const handleEdit = (faq) => {
    setEditId(faq.id);
    setFormData({
      question: faq.question,
      answer: faq.answer,
      category: faq.category || 'General',
      order: faq.order || 0
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this client FAQ question?')) return;
    try {
      await api.delete(`/faqs/${id}`);
      setStatusMessage({ type: 'success', text: 'FAQ deleted successfully.' });
      refetch();
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Failed to delete FAQ.' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/faqs/${editId}`, formData);
        setStatusMessage({ type: 'success', text: 'FAQ updated successfully!' });
      } else {
        await api.post('/faqs', formData);
        setStatusMessage({ type: 'success', text: 'New FAQ added successfully!' });
      }
      setIsModalOpen(false);
      setEditId(null);
      refetch();
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Error saving FAQ entry.' });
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
              Client Education & Knowledge Base CMS
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F8F9FA] uppercase tracking-wider">
              Client FAQs
            </h1>
            <p className="text-xs font-mono text-[#9CA3AF] mt-1">
              Curate frequently asked questions regarding structural peer review, permitting, and engineering rates
            </p>
          </div>

          <button
            onClick={handleOpenAdd}
            className="rounded-full bg-[#D3AE36] text-[#12151C] px-5 py-2.5 text-xs font-mono font-extrabold uppercase tracking-wider hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(211,174,54,0.25)] flex items-center gap-2 shrink-0"
          >
            <Plus size={16} /> Add FAQ Item
          </button>
        </div>

        {statusMessage && (
          <div className={`mb-6 p-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 ${
            statusMessage.type === 'success' 
              ? 'bg-emerald-950/40 border border-emerald-500/50 text-emerald-300' 
              : 'bg-red-950/40 border border-red-500/50 text-red-300'
          }`}>
            {statusMessage.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            {statusMessage.text}
          </div>
        )}

        {/* Metric Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-5 shadow-lg">
            <span className="text-[10px] font-mono uppercase text-[#9CA3AF] tracking-wider block mb-1">Total FAQ Items</span>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-mono font-extrabold text-[#F8F9FA]">{faqs.length}</span>
              <HelpCircle size={18} className="text-[#D3AE36]" />
            </div>
          </div>
          <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-5 shadow-lg">
            <span className="text-[10px] font-mono uppercase text-[#9CA3AF] tracking-wider block mb-1">Topic Categories</span>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-mono font-extrabold text-[#D3AE36]">
                {categories.length - 1}
              </span>
              <Sparkles size={18} className="text-[#D3AE36]" />
            </div>
          </div>
          <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-5 shadow-lg">
            <span className="text-[10px] font-mono uppercase text-[#9CA3AF] tracking-wider block mb-1">Live Status</span>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-mono font-extrabold text-emerald-400">Active</span>
              <span className="text-xs font-mono text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-950/40 border border-emerald-500/30">Public Accordion</span>
            </div>
          </div>
        </div>

        {/* Search & Category Filter Pills */}
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 mb-8 bg-[#232936] p-3 rounded-2xl border border-[#333]/80 shadow-xl">
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none items-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#D3AE36] text-[#12151C] shadow-[0_0_12px_rgba(211,174,54,0.35)]'
                    : 'bg-[#12151C] text-[#9CA3AF] border border-[#333] hover:text-[#F8F9FA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative min-w-[240px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
            <input
              type="text"
              placeholder="Search questions or answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#12151C] rounded-full border border-[#333] pl-10 pr-4 py-2 text-xs text-[#F8F9FA] placeholder:text-[#666] focus:border-[#D3AE36] focus:outline-none transition-colors font-mono"
            />
          </div>
        </div>

        {/* FAQs List */}
        {filteredFaqs.length === 0 ? (
          <div className="rounded-2xl bg-[#232936] border border-[#333] p-12 text-center mb-12">
            <HelpCircle className="mx-auto w-12 h-12 text-[#9CA3AF]/40 mb-3" />
            <h4 className="text-sm font-mono font-bold uppercase text-[#F8F9FA]">No FAQ items found</h4>
            <p className="text-xs text-[#9CA3AF] mt-1">Reset filters or add a new engineering FAQ entry.</p>
          </div>
        ) : (
        <div className="flex flex-col gap-4 mb-12">
          {filteredFaqs.map((faq, index) => (
            <div 
              key={faq.id} 
              className="group rounded-2xl bg-[#232936] border border-[#333]/80 p-6 flex flex-col justify-between hover:border-[#D3AE36]/50 transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="rounded-full bg-[#12151C] border border-[#D3AE36]/40 px-2.5 py-0.5 text-[10px] font-mono font-bold text-[#D3AE36] uppercase tracking-wider">
                    {faq.category || 'General'}
                  </span>
                  <span className="text-[10px] font-mono text-[#666]">
                    #{index + 1}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#F8F9FA] group-hover:text-[#D3AE36] transition-colors mb-2.5 leading-snug">
                  {faq.question}
                </h3>

                <p className="text-xs text-[#9CA3AF] leading-relaxed bg-[#12151C] p-4 rounded-xl border border-[#2D3137]">
                  {faq.answer}
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-[#26282D] pt-4 mt-4">
                <button
                  onClick={() => handleEdit(faq)}
                  className="rounded-xl p-2 bg-[#12151C] text-[#D3AE36] border border-[#333] hover:border-[#D3AE36] hover:scale-105 active:scale-95 transition-all shadow-sm"
                  title="Edit FAQ"
                >
                  <Edit2 size={13} />
                </button>
                <button
                  onClick={() => handleDelete(faq.id)}
                  className="rounded-xl p-2 bg-red-950/20 text-red-400 border border-red-500/30 hover:bg-red-600 hover:text-white hover:scale-105 active:scale-95 transition-all shadow-sm"
                  title="Delete FAQ"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
        )}

      </main>

      {/* FAQ Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editId ? 'Edit FAQ Item' : 'Add FAQ Item'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-xs font-mono">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="text-[10px] uppercase text-[#9CA3AF] tracking-wider mb-1.5 font-bold block">
                Question *
              </label>
              <input
                type="text"
                required
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                placeholder="e.g. When do I require a stamped PE/SE structural calculation package?"
                className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors font-sans text-sm"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase text-[#9CA3AF] tracking-wider mb-1.5 font-bold block">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors"
              >
                {[...new Set([...baseCategories, formData.category].filter(Boolean))].map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase text-[#9CA3AF] tracking-wider mb-1.5 font-bold block">
              Clear Structural Engineering Answer *
            </label>
            <textarea
              rows="5"
              required
              value={formData.answer}
              onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
              placeholder="Provide a concise, professional answer addressing permitting, calculations, code references, or safety requirements..."
              className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors font-sans leading-relaxed"
            ></textarea>
          </div>

          <button
            type="submit"
            className="rounded-full bg-[#D3AE36] text-[#12151C] py-3.5 font-mono font-extrabold uppercase tracking-widest hover:bg-white hover:scale-[1.01] active:scale-95 transition-all shadow-[0_0_20px_rgba(211,174,54,0.25)]"
          >
            {editId ? 'Update FAQ Item' : 'Publish FAQ Item'}
          </button>
        </form>
      </Modal>

    </div>
  );
};
