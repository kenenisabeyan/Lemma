import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  Layers,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Upload,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ArrowDown,
  FileText,
  Sparkles,
  LayoutGrid,
  Search,
  Download,
  FileUp,
  Code2,
  X,
  FolderOpen,
  Monitor,
  Tablet,
  Smartphone,
  RefreshCw,
  Eye
} from 'lucide-react';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { PAGE_CMS_CONFIG, resolveSectionMedia } from '../../utils/pageContentSchema';
import { usePageContent } from '../../context/PageContentContext';
import api from '../../services/api';

const BUILTIN_IMAGE_PRESETS = [
  { value: 'asset:lemma', label: 'Photo 1' },
  { value: 'asset:lemma-two', label: 'Photo 2' },
  { value: 'asset:lemma-three', label: 'Photo 3' },
  { value: 'asset:lemma-four', label: 'Site Photo 4' }
];

const formatBytesShort = (bytes) => {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const ImageFieldControl = ({
  value,
  onChange,
  alt,
  isUploading,
  onFileSelect,
  uploadedMedia = [],
  onDeleteMedia,
  compact = false
}) => {
  const [libraryOpen, setLibraryOpen] = useState(false);
  const resolvedSrc = value ? resolveSectionMedia(value, '') : '';
  const imageAssets = uploadedMedia.filter((m) => m.kind === 'image');

  return (
    <div
      className={
        compact
          ? 'space-y-2.5 p-2.5 rounded-xl bg-[#12151C]/70 border border-[#2D3137]'
          : 'space-y-3 p-3.5 rounded-xl bg-[#12151C] border border-[#333]'
      }
    >
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        {resolvedSrc ? (
          <img
            src={resolvedSrc}
            alt={alt}
            className={
              compact
                ? 'w-12 h-12 rounded-xl object-cover border border-[#333] shrink-0 bg-[#181C26]'
                : 'w-14 h-14 rounded-xl object-cover border border-[#333] shrink-0 bg-[#181C26]'
            }
          />
        ) : (
          <div
            className={
              compact
                ? 'w-12 h-12 rounded-xl border border-dashed border-[#333] shrink-0 bg-[#181C26] flex items-center justify-center text-[9px] font-mono text-[#6C757D]'
                : 'w-14 h-14 rounded-xl border border-dashed border-[#333] shrink-0 bg-[#181C26] flex items-center justify-center text-[10px] font-mono text-[#6C757D]'
            }
          >
            IMG
          </div>
        )}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/... or https://... or asset:lemma"
          className="flex-1 w-full bg-[#181C26] border border-[#333] focus:border-[#D3AE36] rounded-xl px-3.5 py-2.5 text-xs font-mono text-[#F8F9FA] focus:outline-none"
        />
        <label
          className={
            compact
              ? 'px-3 py-2 rounded-xl bg-[#232936] border border-[#D3AE36]/40 hover:bg-[#D3AE36] hover:text-[#12151C] text-[#D3AE36] text-[11px] font-mono font-bold uppercase cursor-pointer inline-flex items-center gap-1.5 shrink-0 transition-colors'
              : 'px-4 py-2.5 rounded-xl bg-[#D3AE36]/15 border border-[#D3AE36]/40 hover:bg-[#D3AE36] text-[#D3AE36] hover:text-[#12151C] text-xs font-mono font-bold uppercase cursor-pointer inline-flex items-center gap-1.5 shrink-0 transition-colors'
          }
        >
          <Upload size={compact ? 12 : 13} />
          <span>{isUploading ? 'Uploading...' : compact ? 'Upload' : 'Upload Image'}</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = '';
              if (f) onFileSelect(f);
            }}
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#6C757D] mr-1">
          Presets:
        </span>
        {BUILTIN_IMAGE_PRESETS.map((preset) => {
          const isSelected = value === preset.value;
          return (
            <button
              key={preset.value}
              type="button"
              onClick={() => onChange(preset.value)}
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg border text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#D3AE36]/20 border-[#D3AE36] text-[#D3AE36]'
                  : 'bg-[#181C26] border-[#2D3137] text-[#9CA3AF] hover:border-[#D3AE36]/50 hover:text-[#F8F9FA]'
              }`}
            >
              <img
                src={resolveSectionMedia(preset.value, '')}
                alt={preset.label}
                className="w-3.5 h-3.5 rounded object-cover"
              />
              <span>{preset.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setLibraryOpen((o) => !o)}
          className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg border text-[10px] font-mono font-bold transition-colors cursor-pointer ${
            libraryOpen
              ? 'bg-[#D3AE36]/20 border-[#D3AE36] text-[#D3AE36]'
              : 'bg-[#181C26] border-[#2D3137] text-[#9CA3AF] hover:border-[#D3AE36]/50 hover:text-[#F8F9FA]'
          }`}
        >
          <FolderOpen size={11} />
          <span>Library ({imageAssets.length})</span>
        </button>

        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="ml-auto px-2 py-1 rounded-lg bg-[#181C26] border border-[#2D3137] hover:border-red-500/40 text-[10px] font-mono text-[#9CA3AF] hover:text-red-400 transition-colors cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {libraryOpen && (
        <div className="pt-2.5 border-t border-[#26282D] space-y-2">
          {imageAssets.length === 0 ? (
            <p className="text-[11px] font-mono text-[#6C757D]">
              No uploaded images in server library yet. Upload an image above to reuse it across any section.
            </p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-44 overflow-y-auto pr-1">
              {imageAssets.map((asset) => {
                const isSelected = value === asset.url;
                return (
                  <div
                    key={asset.filename}
                    className={`group relative rounded-lg border overflow-hidden bg-[#181C26] ${
                      isSelected ? 'border-[#D3AE36] ring-1 ring-[#D3AE36]' : 'border-[#2D3137] hover:border-[#D3AE36]/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onChange(asset.url);
                        setLibraryOpen(false);
                      }}
                      className="w-full block text-left cursor-pointer"
                      title={asset.filename}
                    >
                      <img
                        src={resolveSectionMedia(asset.url, '')}
                        alt={asset.filename}
                        className="w-full h-14 object-cover"
                      />
                      <span className="block px-1.5 py-0.5 text-[9px] font-mono text-[#9CA3AF] truncate">
                        {formatBytesShort(asset.sizeBytes)}
                      </span>
                    </button>
                    {onDeleteMedia && (
                      <button
                        type="button"
                        onClick={() => onDeleteMedia(asset.filename, asset.url)}
                        title={`Delete ${asset.filename}`}
                        className="opacity-0 group-hover:opacity-100 absolute top-1 right-1 p-1 rounded bg-black/75 text-red-400 hover:bg-red-600 hover:text-white transition-all cursor-pointer"
                      >
                        <Trash2 size={10} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const ManagePageContents = () => {
  const { pageKey: routePageKey } = useParams();
  const navigate = useNavigate();
  const { contents, setSectionOverride, clearSectionOverride, refreshPageContents } = usePageContent();

  const activePage = PAGE_CMS_CONFIG.find((p) => p.pageKey === routePageKey) || PAGE_CMS_CONFIG[0];
  const [activeSectionKey, setActiveSectionKey] = useState(activePage.sections[0].sectionKey);
  const [formState, setFormState] = useState({});
  const [expandedArrayIndex, setExpandedArrayIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState(null);
  const [statusBanner, setStatusBanner] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showJsonInspector, setShowJsonInspector] = useState(false);
  const [importingJson, setImportingJson] = useState(false);
  const [uploadedMedia, setUploadedMedia] = useState([]);
  const [showLivePreview, setShowLivePreview] = useState(false);
  const [previewViewport, setPreviewViewport] = useState('desktop');
  const [previewVersion, setPreviewVersion] = useState(1);

  const loadUploadedMedia = useCallback(async () => {
    try {
      const res = await api.get('/page-contents/media');
      if (res.data?.success && Array.isArray(res.data.files)) {
        setUploadedMedia(res.data.files);
      }
    } catch {
      // Optional media gallery silently ignores offline state
    }
  }, []);

  useEffect(() => {
    loadUploadedMedia();
  }, [loadUploadedMedia]);

  const activeSection =
    activePage.sections.find((s) => s.sectionKey === activeSectionKey) || activePage.sections[0];

  const mergedBaseline = useMemo(() => {
    const dbOverride = contents?.[activePage.pageKey]?.[activeSection.sectionKey];
    return {
      ...activeSection.defaults,
      ...(dbOverride && typeof dbOverride === 'object' ? dbOverride : {})
    };
  }, [contents, activePage.pageKey, activeSection]);

  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(formState) !== JSON.stringify(mergedBaseline),
    [formState, mergedBaseline]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPages = useMemo(() => {
    if (!normalizedQuery) return PAGE_CMS_CONFIG;
    return PAGE_CMS_CONFIG.filter(
      (pg) =>
        pg.title.toLowerCase().includes(normalizedQuery) ||
        pg.summary.toLowerCase().includes(normalizedQuery) ||
        pg.sections.some(
          (sec) =>
            sec.title.toLowerCase().includes(normalizedQuery) ||
            sec.description.toLowerCase().includes(normalizedQuery) ||
            sec.sectionKey.toLowerCase().includes(normalizedQuery)
        )
    );
  }, [normalizedQuery]);

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) return activePage.sections;
    const matched = activePage.sections.filter(
      (sec) =>
        sec.title.toLowerCase().includes(normalizedQuery) ||
        sec.description.toLowerCase().includes(normalizedQuery) ||
        sec.sectionKey.toLowerCase().includes(normalizedQuery)
    );
    return matched.length > 0 ? matched : activePage.sections;
  }, [activePage, normalizedQuery]);

  const totalCustomizedCount = useMemo(
    () =>
      PAGE_CMS_CONFIG.reduce(
        (acc, pg) =>
          acc + pg.sections.filter((sec) => Boolean(contents?.[pg.pageKey]?.[sec.sectionKey])).length,
        0
      ),
    [contents]
  );

  // Ensure valid section is selected when page changes
  useEffect(() => {
    if (!activePage.sections.some((s) => s.sectionKey === activeSectionKey)) {
      setActiveSectionKey(activePage.sections[0].sectionKey);
    }
  }, [activePage, activeSectionKey]);

  // Load merged defaults + persisted DB overrides into editor form
  useEffect(() => {
    const dbOverride = contents?.[activePage.pageKey]?.[activeSection.sectionKey];
    const merged = {
      ...activeSection.defaults,
      ...(dbOverride && typeof dbOverride === 'object' ? dbOverride : {})
    };
    setFormState(JSON.parse(JSON.stringify(merged)));
    setExpandedArrayIndex(0);
    setStatusBanner(null);
  }, [activePage.pageKey, activeSection.sectionKey, contents]);

  const handleSelectPage = (key) => {
    navigate(`/admin/pages/${key}`);
    setStatusBanner(null);
  };

  const handleFieldChange = (fieldName, value) => {
    setFormState((prev) => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const handleArrayItemChange = (arrayField, index, subfieldName, value) => {
    setFormState((prev) => {
      const list = Array.isArray(prev[arrayField]) ? [...prev[arrayField]] : [];
      list[index] = { ...(list[index] || {}), [subfieldName]: value };
      return { ...prev, [arrayField]: list };
    });
  };

  const handleAddArrayItem = (field) => {
    setFormState((prev) => {
      const list = Array.isArray(prev[field.name]) ? [...prev[field.name]] : [];
      const nextIdx = list.length;
      list.push({ ...(field.newItem || {}), id: `item-${Date.now()}` });
      setExpandedArrayIndex(nextIdx);
      return { ...prev, [field.name]: list };
    });
  };

  const handleRemoveArrayItem = (fieldName, index) => {
    setFormState((prev) => {
      const list = Array.isArray(prev[fieldName]) ? [...prev[fieldName]] : [];
      list.splice(index, 1);
      return { ...prev, [fieldName]: list };
    });
  };

  const handleMoveArrayItem = (fieldName, index, direction) => {
    const targetIdx = index + direction;
    setFormState((prev) => {
      const list = Array.isArray(prev[fieldName]) ? [...prev[fieldName]] : [];
      if (targetIdx < 0 || targetIdx >= list.length) return prev;
      const temp = list[index];
      list[index] = list[targetIdx];
      list[targetIdx] = temp;
      setExpandedArrayIndex(targetIdx);
      return { ...prev, [fieldName]: list };
    });
  };

  const handleImageUpload = async (file, onSuccess) => {
    if (!file) return;
    try {
      const payload = new FormData();
      payload.append('image', file);
      const res = await api.post('/page-contents/upload-image', payload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data?.imageUrl) {
        onSuccess(res.data.imageUrl);
        loadUploadedMedia();
        setStatusBanner({ type: 'success', text: 'Image uploaded. Click Save Section Changes to publish it.' });
      }
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: err.response?.data?.message || 'Image upload failed.'
      });
    } finally {
      setUploadingField(null);
    }
  };

  const handleDeleteUploadedMedia = async (filename) => {
    if (!window.confirm(`Delete "${filename}" from server uploads folder? Any section using it will fall back cleanly.`)) {
      return;
    }
    try {
      await api.delete(`/page-contents/media/${encodeURIComponent(filename)}`);
      await loadUploadedMedia();
      setStatusBanner({ type: 'success', text: `Deleted "${filename}" from server media library.` });
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: err.response?.data?.message || 'Failed to delete media file.'
      });
    }
  };

  const saveCurrentSection = useCallback(async () => {
    setSaving(true);
    setStatusBanner(null);
    try {
      const res = await api.put(
        `/page-contents/${activePage.pageKey}/${activeSection.sectionKey}`,
        { data: formState }
      );
      if (res.data?.success) {
        setSectionOverride(activePage.pageKey, activeSection.sectionKey, res.data.data);
        await refreshPageContents();
        setPreviewVersion((v) => v + 1);
        setStatusBanner({
          type: 'success',
          text: `"${activeSection.title}" updated successfully and synced live on ${activePage.title}!`
        });
      }
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: err.response?.data?.message || 'Failed to save section changes.'
      });
    } finally {
      setSaving(false);
    }
  }, [activePage.pageKey, activePage.title, activeSection.sectionKey, activeSection.title, formState, refreshPageContents, setSectionOverride]);

  const handleSaveSection = async (e) => {
    e.preventDefault();
    await saveCurrentSection();
  };

  // Support Ctrl+S / Cmd+S quick save & Escape to close inspector
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (!saving) saveCurrentSection();
      } else if (e.key === 'Escape' && showJsonInspector) {
        setShowJsonInspector(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [saveCurrentSection, saving, showJsonInspector]);

  const handleResetSection = async () => {
    if (!window.confirm(`Reset "${activeSection.title}" back to its default ASTU copy?`)) return;
    setSaving(true);
    setStatusBanner(null);
    try {
      await api.delete(`/page-contents/${activePage.pageKey}/${activeSection.sectionKey}`);
      clearSectionOverride(activePage.pageKey, activeSection.sectionKey);
      setFormState(JSON.parse(JSON.stringify(activeSection.defaults)));
      await refreshPageContents();
      setPreviewVersion((v) => v + 1);
      setStatusBanner({
        type: 'success',
        text: `"${activeSection.title}" restored to factory ASTU defaults.`
      });
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: err.response?.data?.message || 'Failed to reset section.'
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetWholePage = async () => {
    const customizedSections = activePage.sections.filter((s) =>
      Boolean(contents?.[activePage.pageKey]?.[s.sectionKey])
    );
    if (customizedSections.length === 0) return;
    if (
      !window.confirm(
        `Reset ALL ${customizedSections.length} customized sections in "${activePage.title}" back to defaults?`
      )
    ) {
      return;
    }
    setSaving(true);
    setStatusBanner(null);
    try {
      await Promise.all(
        customizedSections.map((sec) =>
          api.delete(`/page-contents/${activePage.pageKey}/${sec.sectionKey}`)
        )
      );
      customizedSections.forEach((sec) =>
        clearSectionOverride(activePage.pageKey, sec.sectionKey)
      );
      setFormState(JSON.parse(JSON.stringify(activeSection.defaults)));
      await refreshPageContents();
      setPreviewVersion((v) => v + 1);
      setStatusBanner({
        type: 'success',
        text: `Restored all ${customizedSections.length} sections of "${activePage.title}" to defaults.`
      });
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: err.response?.data?.message || 'Failed to reset page sections.'
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDiscardLocalEdits = () => {
    setFormState(JSON.parse(JSON.stringify(mergedBaseline)));
    setStatusBanner({
      type: 'success',
      text: `Reverted unsaved draft edits on "${activeSection.title}".`
    });
  };

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      cmsSchemaVersion: '2.0',
      overrides: contents || {}
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lema-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusBanner({
      type: 'success',
      text: `Exported CMS backup (${totalCustomizedCount} custom section overrides).`
    });
  };

  const handleImportBackup = async (file) => {
    if (!file) return;
    setImportingJson(true);
    setStatusBanner(null);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const rawOverrides = parsed?.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : parsed;
      if (!rawOverrides || typeof rawOverrides !== 'object') {
        throw new Error('Invalid JSON backup structure.');
      }

      const validMap = new Map(
        PAGE_CMS_CONFIG.map((pg) => [pg.pageKey, new Set(pg.sections.map((s) => s.sectionKey))])
      );

      let importedCount = 0;
      for (const [pageKey, sectionGroup] of Object.entries(rawOverrides)) {
        const allowedSections = validMap.get(pageKey);
        if (!allowedSections || !sectionGroup || typeof sectionGroup !== 'object') continue;
        for (const [sectionKey, sectionData] of Object.entries(sectionGroup)) {
          if (!allowedSections.has(sectionKey) || !sectionData || typeof sectionData !== 'object') continue;
          await api.put(`/page-contents/${pageKey}/${sectionKey}`, { data: sectionData });
          setSectionOverride(pageKey, sectionKey, sectionData);
          importedCount += 1;
        }
      }

      await refreshPageContents();
      setPreviewVersion((v) => v + 1);
      setStatusBanner({
        type: 'success',
        text: `Imported and published ${importedCount} section overrides from JSON backup.`
      });
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: err.response?.data?.message || err.message || 'Failed to import CMS JSON backup.'
      });
    } finally {
      setImportingJson(false);
    }
  };

  const isSectionCustomized = (pKey, sKey) => Boolean(contents?.[pKey]?.[sKey]);

  return (
    <div className="flex min-h-screen bg-[#12151C] text-[#F8F9FA]">
      <AdminSidebar />

      <main className="flex-1 pt-16 lg:pt-8 p-4 sm:p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 pb-6 border-b border-[#26282D]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D3AE36]/40 bg-[#232936] px-3.5 py-1 text-xs font-mono text-[#D3AE36] mb-2">
              <LayoutGrid size={13} /> Page-by-Page Content Studio
            </div>
            <h1 className="text-2xl font-extrabold text-[#F8F9FA] uppercase tracking-wider">
              Website Pages &amp; Section Editor
            </h1>
            <p className="text-xs font-mono text-[#9CA3AF] mt-1">
              Select any website page below, choose a section underneath it, and update live headlines, descriptions, badges, buttons &amp; cards.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setShowLivePreview((v) => !v)}
              className={`rounded-full border px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                showLivePreview
                  ? 'bg-[#D3AE36] border-[#D3AE36] text-[#12151C] shadow-[0_0_16px_rgba(211,174,54,0.28)]'
                  : 'bg-[#232936] border-[#333] hover:border-[#D3AE36] text-[#F8F9FA] hover:text-[#D3AE36]'
              }`}
            >
              <Eye size={13} />
              <span>{showLivePreview ? 'Close Split Preview' : 'Split Live Preview'}</span>
            </button>

            <button
              type="button"
              onClick={handleExportBackup}
              className="rounded-full bg-[#232936] border border-[#333] hover:border-[#D3AE36] text-[#F8F9FA] hover:text-[#D3AE36] px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Download size={13} />
              <span>Export JSON</span>
            </button>

            <label className="rounded-full bg-[#232936] border border-[#333] hover:border-[#D3AE36] text-[#F8F9FA] hover:text-[#D3AE36] px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer">
              <FileUp size={13} />
              <span>{importingJson ? 'Importing...' : 'Import JSON'}</span>
              <input
                type="file"
                accept="application/json,.json"
                className="hidden"
                disabled={importingJson}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (file) handleImportBackup(file);
                }}
              />
            </label>

            {activePage.relatedAdminPath && (
              <Link
                to={activePage.relatedAdminPath}
                className="rounded-full bg-[#D3AE36]/15 border border-[#D3AE36]/40 hover:bg-[#D3AE36] text-[#D3AE36] hover:text-[#12151C] px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
              >
                <FileText size={14} /> {activePage.relatedAdminLabel}
              </Link>
            )}
            <a
              href={activePage.route}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#232936] border border-[#333] hover:border-[#D3AE36] text-[#F8F9FA] hover:text-[#D3AE36] px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
            >
              <span>Preview Live {activePage.title}</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {/* Search + Global CMS Override Status */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter pages or sections (e.g. header, news, stats)..."
              className="w-full bg-[#181C26] border border-[#2D3137] focus:border-[#D3AE36] rounded-xl pl-9 pr-9 py-2.5 text-xs font-mono text-[#F8F9FA] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#F8F9FA] cursor-pointer"
                aria-label="Clear filter"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="px-3 py-1.5 rounded-full bg-[#181C26] border border-[#2D3137] text-[#9CA3AF]">
              Pages: <strong className="text-[#F8F9FA]">{filteredPages.length}/{PAGE_CMS_CONFIG.length}</strong>
            </span>
            <span className="px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300">
              Live Custom Overrides: <strong>{totalCustomizedCount}</strong>
            </span>
          </div>
        </div>

        {/* Page Selector Strip Divided by Site Pages */}
        <div className="mb-8">
          <span className="block text-[10px] font-mono uppercase tracking-widest text-[#9CA3AF] mb-2.5 font-bold">
            Step 1 · Select Site Page (00–11)
          </span>
          <div className="flex flex-wrap gap-2">
            {filteredPages.length === 0 ? (
              <div className="w-full p-4 rounded-xl bg-[#181C26] border border-[#2D3137] flex items-center justify-between text-xs font-mono text-[#9CA3AF]">
                <span>No pages or sections match "{searchQuery}".</span>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[#D3AE36] font-bold hover:underline cursor-pointer"
                >
                  Clear Filter
                </button>
              </div>
            ) : filteredPages.map((pg) => {
              const selected = pg.pageKey === activePage.pageKey;
              const customizedCount = pg.sections.filter((s) => isSectionCustomized(pg.pageKey, s.sectionKey)).length;
              return (
                <button
                  key={pg.pageKey}
                  type="button"
                  onClick={() => handleSelectPage(pg.pageKey)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer border ${
                    selected
                      ? 'bg-[#D3AE36] text-[#12151C] border-[#D3AE36] shadow-[0_4px_16px_rgba(211,174,54,0.28)] font-extrabold'
                      : 'bg-[#232936] text-[#9CA3AF] border-[#333] hover:border-[#D3AE36]/50 hover:text-[#F8F9FA]'
                  }`}
                >
                  <span className="opacity-70">{pg.num}</span>
                  <span>{pg.title}</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                      selected
                        ? 'bg-[#12151C] text-[#D3AE36]'
                        : customizedCount > 0
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-[#12151C] text-[#9CA3AF]'
                    }`}
                  >
                    {pg.sections.length}s
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#9CA3AF] mt-2.5 font-mono">
            Active Page <strong className="text-[#D3AE36]">{activePage.num} {activePage.title}</strong> ({activePage.route}) — {activePage.summary}
          </p>
        </div>

        {/* Main 12-Col Workspace: Sections List (Left) + Form Editor (Center) + Optional Split Live Preview (Right) */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Sections Under Selected Page */}
          <div className={`${showLivePreview ? 'lg:col-span-4 xl:col-span-3' : 'lg:col-span-4'} space-y-3`}>
            <div className="flex items-center justify-between gap-2">
              <span className="block text-[10px] font-mono uppercase tracking-widest text-[#9CA3AF] font-bold">
                Step 2 · Sections Under {activePage.title}
              </span>
              {activePage.sections.some((s) => isSectionCustomized(activePage.pageKey, s.sectionKey)) && (
                <button
                  type="button"
                  onClick={handleResetWholePage}
                  disabled={saving}
                  className="text-[10px] font-mono uppercase font-bold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  Reset Full Page
                </button>
              )}
            </div>

            {filteredSections.map((sec) => {
              const secOrder = activePage.sections.findIndex((s) => s.sectionKey === sec.sectionKey);
              const isSelected = sec.sectionKey === activeSection.sectionKey;
              const customized = isSectionCustomized(activePage.pageKey, sec.sectionKey);
              return (
                <button
                  key={sec.sectionKey}
                  type="button"
                  onClick={() => setActiveSectionKey(sec.sectionKey)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#232936] border-[#D3AE36] shadow-lg'
                      : 'bg-[#181C26] border-[#26282D] hover:border-[#D3AE36]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-mono text-[#D3AE36] uppercase font-bold">
                      Section {String(secOrder + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`text-[9px] font-mono px-2 py-0.5 rounded-full uppercase font-bold ${
                        customized
                          ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/40'
                          : 'bg-[#12151C] text-[#9CA3AF] border border-[#333]'
                      }`}
                    >
                      {customized ? 'Custom Live' : 'Default'}
                    </span>
                  </div>
                  <h3 className={`text-sm font-bold leading-snug ${isSelected ? 'text-[#F8F9FA]' : 'text-[#D6DBE4]'}`}>
                    {sec.title}
                  </h3>
                  <p className="text-[11px] text-[#9CA3AF] mt-1 line-clamp-2 leading-relaxed">
                    {sec.description}
                  </p>
                </button>
              );
            })}

            {activePage.relatedAdminPath && (
              <div className="mt-4 p-4 rounded-2xl bg-[#232936]/70 border border-[#D3AE36]/30 space-y-2">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase font-bold text-[#D3AE36]">
                  <Sparkles size={12} /> Dynamic Item Database
                </div>
                <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
                  Add, edit, or delete individual entries stored in Prisma for this page:
                </p>
                <Link
                  to={activePage.relatedAdminPath}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#D3AE36] hover:underline"
                >
                  {activePage.relatedAdminLabel} →
                </Link>
              </div>
            )}
          </div>

          {/* Right Column: Live Field Editor for Selected Section */}
          <div className={`${showLivePreview ? 'lg:col-span-8 xl:col-span-5' : 'lg:col-span-8'} rounded-2xl bg-[#232936] border border-[#333] p-6 sm:p-8 shadow-xl`}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 mb-6 border-b border-[#2D3137]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D3AE36] font-bold">
                    Step 3 · Edit Content Inside "{activeSection.title}"
                  </span>
                  {hasUnsavedChanges && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 px-2.5 py-0.5 text-[10px] font-mono font-bold text-amber-300 uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      Unsaved Edits
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-extrabold text-[#F8F9FA] mt-0.5">
                  {activePage.num} {activePage.title} → {activeSection.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {hasUnsavedChanges && (
                  <button
                    type="button"
                    onClick={handleDiscardLocalEdits}
                    disabled={saving}
                    className="rounded-xl bg-[#12151C] border border-amber-500/40 hover:bg-amber-500/10 text-amber-300 px-3 py-2 text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <X size={13} /> Discard Draft
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowJsonInspector((v) => !v)}
                  className={`rounded-xl border px-3 py-2 text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                    showJsonInspector
                      ? 'bg-[#D3AE36]/15 border-[#D3AE36]/50 text-[#D3AE36]'
                      : 'bg-[#12151C] border-[#333] hover:border-[#D3AE36]/40 text-[#9CA3AF] hover:text-[#F8F9FA]'
                  }`}
                >
                  <Code2 size={13} /> {showJsonInspector ? 'Hide JSON' : 'JSON Payload'}
                </button>

                <button
                  type="button"
                  onClick={handleResetSection}
                  disabled={saving}
                  className="rounded-xl bg-[#12151C] border border-[#333] hover:border-amber-500/60 text-[#9CA3AF] hover:text-amber-300 px-3.5 py-2 text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <RotateCcw size={13} /> Reset to Default
                </button>
              </div>
            </div>

            {showJsonInspector && (
              <div className="mb-6 rounded-2xl bg-[#12151C] border border-[#2D3137] p-4 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                  <span>Live Section JSON Payload ({activePage.pageKey}.{activeSection.sectionKey})</span>
                  <span className="text-[#D3AE36]">
                    {isSectionCustomized(activePage.pageKey, activeSection.sectionKey)
                      ? 'Source: Prisma SQLite Override'
                      : 'Source: ASTU Factory Default'}
                  </span>
                </div>
                <pre className="text-[11px] font-mono text-emerald-300/90 overflow-x-auto max-h-60 leading-relaxed">
                  {JSON.stringify(formState, null, 2)}
                </pre>
              </div>
            )}

            {statusBanner && (
              <div
                className={`mb-6 p-4 rounded-xl text-xs font-mono flex items-center gap-2 border ${
                  statusBanner.type === 'success'
                    ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
                    : 'bg-red-950/50 border-red-500/40 text-red-300'
                }`}
              >
                {statusBanner.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                <span>{statusBanner.text}</span>
              </div>
            )}

            <form onSubmit={handleSaveSection} className="space-y-5">
              {activeSection.fields.map((field) => {
                if (field.type === 'array') {
                  const list = Array.isArray(formState[field.name]) ? formState[field.name] : [];
                  return (
                    <div key={field.name} className="pt-4 border-t border-[#2D3137] space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-mono font-bold uppercase tracking-wider text-[#D3AE36]">
                          {field.label} ({list.length})
                        </label>
                        <button
                          type="button"
                          onClick={() => handleAddArrayItem(field)}
                          className="rounded-full bg-[#D3AE36]/15 hover:bg-[#D3AE36] text-[#D3AE36] hover:text-[#12151C] px-3.5 py-1.5 text-[11px] font-mono font-bold uppercase flex items-center gap-1 transition-all cursor-pointer"
                        >
                          <Plus size={13} /> Add {field.itemLabel}
                        </button>
                      </div>

                      <div className="space-y-3">
                        {list.map((item, idx) => {
                          const isExpanded = expandedArrayIndex === idx;
                          const itemHeading =
                            item.title || item.name || item.role || `${field.itemLabel} #${idx + 1}`;
                          return (
                            <div
                              key={item.id || idx}
                              className="rounded-2xl bg-[#12151C] border border-[#2D3137] overflow-hidden"
                            >
                              <div
                                onClick={() => setExpandedArrayIndex(isExpanded ? -1 : idx)}
                                className="px-4 py-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#1A1F29] transition-colors"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#232936] text-[#D3AE36]">
                                    0{idx + 1}
                                  </span>
                                  <span className="text-xs font-bold text-[#F8F9FA] truncate">
                                    {itemHeading}
                                  </span>
                                </div>

                                <div
                                  className="flex items-center gap-1.5 shrink-0"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <button
                                    type="button"
                                    onClick={() => handleMoveArrayItem(field.name, idx, -1)}
                                    disabled={idx === 0}
                                    className="p-1.5 rounded-lg bg-[#232936] text-[#9CA3AF] hover:text-[#D3AE36] disabled:opacity-30 cursor-pointer"
                                    title="Move up"
                                  >
                                    <ArrowUp size={12} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleMoveArrayItem(field.name, idx, 1)}
                                    disabled={idx === list.length - 1}
                                    className="p-1.5 rounded-lg bg-[#232936] text-[#9CA3AF] hover:text-[#D3AE36] disabled:opacity-30 cursor-pointer"
                                    title="Move down"
                                  >
                                    <ArrowDown size={12} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveArrayItem(field.name, idx)}
                                    className="p-1.5 rounded-lg bg-red-950/30 text-red-400 hover:bg-red-600 hover:text-white cursor-pointer"
                                    title={`Delete ${field.itemLabel}`}
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setExpandedArrayIndex(isExpanded ? -1 : idx)}
                                    className="p-1.5 text-[#D3AE36] cursor-pointer"
                                  >
                                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                  </button>
                                </div>
                              </div>

                              {isExpanded && (
                                <div className="p-4 pt-2 border-t border-[#26282D] grid sm:grid-cols-2 gap-3.5">
                                  {field.subfields.map((sub) => {
                                    const subVal = item[sub.name] ?? '';
                                    const isWide = sub.type === 'textarea' || sub.type === 'image';
                                    return (
                                      <div key={sub.name} className={isWide ? 'sm:col-span-2' : ''}>
                                        <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-1 font-bold">
                                          {sub.label}
                                        </label>

                                        {sub.type === 'textarea' ? (
                                          <textarea
                                            rows={3}
                                            value={subVal}
                                            onChange={(e) =>
                                              handleArrayItemChange(field.name, idx, sub.name, e.target.value)
                                            }
                                            className="w-full bg-[#181C26] border border-[#333] focus:border-[#D3AE36] rounded-xl px-3.5 py-2.5 text-xs text-[#F8F9FA] focus:outline-none"
                                          />
                                        ) : sub.type === 'image' ? (
                                          <ImageFieldControl
                                            value={subVal}
                                            onChange={(val) =>
                                              handleArrayItemChange(field.name, idx, sub.name, val)
                                            }
                                            alt={itemHeading}
                                            isUploading={uploadingField === `${field.name}-${idx}-${sub.name}`}
                                            onFileSelect={(f) => {
                                              setUploadingField(`${field.name}-${idx}-${sub.name}`);
                                              handleImageUpload(f, (url) =>
                                                handleArrayItemChange(field.name, idx, sub.name, url)
                                              );
                                            }}
                                            uploadedMedia={uploadedMedia}
                                            onDeleteMedia={handleDeleteUploadedMedia}
                                            compact
                                          />
                                        ) : (
                                          <input
                                            type="text"
                                            value={subVal}
                                            onChange={(e) =>
                                              handleArrayItemChange(field.name, idx, sub.name, e.target.value)
                                            }
                                            className="w-full bg-[#181C26] border border-[#333] focus:border-[#D3AE36] rounded-xl px-3.5 py-2 text-xs text-[#F8F9FA] focus:outline-none"
                                          />
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                if (field.type === 'image') {
                  const val = formState[field.name] ?? '';
                  return (
                    <div key={field.name}>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-1.5 font-bold">
                        {field.label}
                      </label>
                      <ImageFieldControl
                        value={val}
                        onChange={(nextVal) => handleFieldChange(field.name, nextVal)}
                        alt={field.label}
                        isUploading={uploadingField === field.name}
                        onFileSelect={(f) => {
                          setUploadingField(field.name);
                          handleImageUpload(f, (url) => handleFieldChange(field.name, url));
                        }}
                        uploadedMedia={uploadedMedia}
                        onDeleteMedia={handleDeleteUploadedMedia}
                      />
                    </div>
                  );
                }

                if (field.type === 'textarea') {
                  return (
                    <div key={field.name}>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-1.5 font-bold">
                        {field.label}
                      </label>
                      <textarea
                        rows={3}
                        value={formState[field.name] ?? ''}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        className="w-full bg-[#12151C] border border-[#333] focus:border-[#D3AE36] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#F8F9FA] focus:outline-none transition-colors"
                      />
                    </div>
                  );
                }

                return (
                  <div key={field.name}>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-1.5 font-bold">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      value={formState[field.name] ?? ''}
                      onChange={(e) => handleFieldChange(field.name, e.target.value)}
                      className="w-full bg-[#12151C] border border-[#333] focus:border-[#D3AE36] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#F8F9FA] focus:outline-none transition-colors"
                    />
                  </div>
                );
              })}

              <div className="pt-4 border-t border-[#2D3137] flex flex-wrap items-center justify-between gap-4">
                <span className="text-[11px] font-mono text-[#9CA3AF]">
                  Saves to SQLite (<code className="text-[#D3AE36]">Ctrl+S</code>) → <code className="text-[#D3AE36]">/api/page-contents/{activePage.pageKey}/{activeSection.sectionKey}</code>
                </span>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#D3AE36] hover:bg-white text-[#12151C] px-7 py-3 text-xs font-mono font-extrabold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(211,174,54,0.28)] flex items-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
                >
                  <Save size={15} />
                  <span>{saving ? 'Saving Section...' : 'Save Section Changes'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Interactive Split-Screen Route Preview */}
          {showLivePreview && (
            <div className="lg:col-span-12 xl:col-span-4 rounded-2xl bg-[#232936] border border-[#D3AE36]/40 p-4 shadow-xl sticky top-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#2D3137]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="text-[11px] font-mono font-bold uppercase text-[#D3AE36] truncate">
                    Live Preview · {activePage.route}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  {[
                    { id: 'desktop', Icon: Monitor, title: 'Desktop Width' },
                    { id: 'tablet', Icon: Tablet, title: 'Tablet Width (768px)' },
                    { id: 'mobile', Icon: Smartphone, title: 'Mobile Width (390px)' }
                  ].map(({ id, Icon, title }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPreviewViewport(id)}
                      title={title}
                      className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        previewViewport === id
                          ? 'bg-[#D3AE36] border-[#D3AE36] text-[#12151C]'
                          : 'bg-[#12151C] border-[#333] text-[#9CA3AF] hover:text-[#F8F9FA]'
                      }`}
                    >
                      <Icon size={12} />
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setPreviewVersion((v) => v + 1)}
                    title="Reload Preview Frame"
                    className="p-1.5 rounded-lg bg-[#12151C] border border-[#333] text-[#9CA3AF] hover:text-[#D3AE36] transition-colors cursor-pointer"
                  >
                    <RefreshCw size={12} />
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-[#12151C] border border-[#2D3137] p-2 overflow-x-auto">
                <iframe
                  key={`${activePage.route}-${previewVersion}`}
                  src={activePage.route}
                  title={`Live Preview of ${activePage.title}`}
                  className={`mx-auto rounded-lg bg-white h-[640px] border-0 transition-all duration-300 ${
                    previewViewport === 'mobile'
                      ? 'w-[390px]'
                      : previewViewport === 'tablet'
                      ? 'w-[768px]'
                      : 'w-full'
                  }`}
                />
              </div>

              <p className="mt-2.5 text-[10px] font-mono text-[#9CA3AF]">
                Auto-refreshes each time you save or reset a section so you can verify live changes without leaving the studio.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
