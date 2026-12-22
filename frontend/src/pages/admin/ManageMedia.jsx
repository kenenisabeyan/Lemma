import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Video, Upload, CheckCircle2, Sparkles, Film, FolderOpen, Trash2, Copy, Check, Image as ImageIcon } from 'lucide-react';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { useFetch } from '../../hooks/useFetch';
import api, { resolveMediaUrl } from '../../services/api';

export const ManageMedia = () => {
  const { data, setData } = useFetch('/settings');
  const settings = data?.settings || {};

  const [videoUrl, setVideoUrl] = useState('');
  const [videoFile, setVideoFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [uploadedAssets, setUploadedAssets] = useState([]);
  const [assetFilter, setAssetFilter] = useState('all');
  const [copiedUrl, setCopiedUrl] = useState(null);

  const objectPreviewUrl = useMemo(() => {
    if (!videoFile) return '';
    return URL.createObjectURL(videoFile);
  }, [videoFile]);

  useEffect(() => {
    return () => {
      if (objectPreviewUrl) URL.revokeObjectURL(objectPreviewUrl);
    };
  }, [objectPreviewUrl]);

  const loadAssets = useCallback(async () => {
    try {
      const res = await api.get('/page-contents/media');
      if (res.data?.success && Array.isArray(res.data.files)) {
        setUploadedAssets(res.data.files);
      }
    } catch {
      // Ignore quietly if offline
    }
  }, []);

  useEffect(() => {
    loadAssets();
  }, [loadAssets]);

  useEffect(() => {
    if (data?.settings?.introVideoUrl) {
      setVideoUrl(data.settings.introVideoUrl);
    }
  }, [data]);

  const presetReels = [
    {
      title: 'Adama Skyline B+G+10 Capstone Reel',
      url: 'https://assets.mixkit.co/videos/preview/mixkit-modern-city-skyscrapers-and-buildings-41551-large.mp4',
      badge: 'RC High-Rise'
    },
    {
      title: 'Awash River Highway Bridge Infrastructure Reel',
      url: 'https://assets.mixkit.co/videos/preview/mixkit-suspension-bridge-seen-from-below-43288-large.mp4',
      badge: 'Infrastructure'
    },
    {
      title: 'Architectural Blueprint & Construction Site',
      url: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-an-architect-working-on-a-blueprint-41566-large.mp4',
      badge: 'CAD / Design'
    }
  ];

  const handleUpdateVideo = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');

    const payload = new FormData();
    if (videoFile) {
      payload.append('video', videoFile);
    } else {
      payload.append('introVideoUrl', videoUrl);
    }

    try {
      const res = await api.put('/settings', payload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        setMsg('Hero introduction video updated successfully!');
        setData({ ...data, settings: res.data.settings });
        setVideoFile(null);
        loadAssets();
      }
    } catch (err) {
      alert('Error updating video: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleApplyPreset = (url) => {
    setVideoUrl(url);
    setVideoFile(null);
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
              Homepage Hero Introduction Reel CMS
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F8F9FA] uppercase tracking-wider">
              Hero Video Media
            </h1>
            <p className="text-xs font-mono text-[#9CA3AF] mt-1">
              Replace or stream the homepage introduction architectural video without touching code
            </p>
          </div>
        </div>

        {msg && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-400 text-xs font-mono font-bold flex items-center gap-2 shadow-lg">
            <CheckCircle2 size={18} /> {msg}
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-8 mb-12">
          
          {/* Form & Preset Controls (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Quick Preset Selector */}
            <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase font-bold text-[#D3AE36] tracking-wider flex items-center gap-2">
                  <Sparkles size={14} /> Curated Architectural Reels (1-Click Select)
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                {presetReels.map((preset, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleApplyPreset(preset.url)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      videoUrl === preset.url
                        ? 'bg-[#D3AE36]/15 border-[#D3AE36] text-[#D3AE36]'
                        : 'bg-[#12151C] border-[#333] text-[#9CA3AF] hover:text-[#F8F9FA] hover:border-[#D3AE36]/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Film size={16} className={videoUrl === preset.url ? 'text-[#D3AE36]' : 'text-[#666]'} />
                      <span className="text-xs font-mono font-semibold">{preset.title}</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#232936] border border-white/10 uppercase">
                      {preset.badge}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom URL or Upload Form */}
            <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-6 shadow-xl">
              <form onSubmit={handleUpdateVideo} className="flex flex-col gap-5 text-xs font-mono">
                <div>
                  <label className="block uppercase text-[#9CA3AF] text-[10px] tracking-wider mb-1.5 font-bold">
                    Custom Video Stream URL (.mp4 / .webm)
                  </label>
                  <input
                    type="url"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://assets.mixkit.co/videos/preview/..."
                    className="w-full bg-[#12151C] rounded-xl border border-[#333] p-3 text-[#F8F9FA] focus:border-[#D3AE36] focus:outline-none transition-colors"
                  />
                </div>

                <div className="rounded-2xl border border-dashed border-[#333] p-6 text-center bg-[#12151C]">
                  <Upload className="mx-auto text-[#D3AE36] w-8 h-8 mb-2" />
                  <p className="text-xs font-semibold text-[#F8F9FA] mb-1">
                    Or Upload MP4 / WEBM Direct Video File
                  </p>
                  <p className="text-[10px] text-[#9CA3AF] mb-4">
                    Max size 100MB • High resolution engineering or high-rise footage
                  </p>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setVideoFile(e.target.files[0])}
                    className="text-xs text-[#9CA3AF] file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-mono file:bg-[#232936] file:text-[#D3AE36]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-full bg-[#D3AE36] text-[#12151C] py-3.5 font-mono font-extrabold uppercase tracking-widest hover:bg-white hover:scale-[1.01] active:scale-95 transition-all shadow-[0_0_20px_rgba(211,174,54,0.25)] flex items-center justify-center gap-2"
                >
                  {loading ? 'Publishing Reel Video...' : 'Publish Hero Introduction Reel'} <Video size={16} />
                </button>
              </form>
            </div>

          </div>

          {/* Live Preview Monitor (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-6 shadow-xl sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase font-bold text-[#D3AE36] tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Live Homepage Video Monitor
                </span>
                <span className="text-[10px] font-mono text-[#9CA3AF]">Auto-Looping</span>
              </div>

              <div className="aspect-video bg-black rounded-xl border border-[#333] overflow-hidden shadow-2xl relative">
                {(() => {
                  const previewSrc = objectPreviewUrl
                    ? objectPreviewUrl
                    : resolveMediaUrl(videoUrl || settings.introVideoUrl || '');
                  const isDirectFile = !previewSrc || /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(previewSrc) || previewSrc.startsWith('blob:') || previewSrc.includes('/uploads/');
                  return isDirectFile ? (
                    <video
                      src={previewSrc}
                      autoPlay
                      loop
                      muted
                      controls
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <iframe
                      src={previewSrc}
                      title="Video Preview"
                      className="w-full h-full"
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                    />
                  );
                })()}
              </div>

              <div className="mt-4 pt-4 border-t border-[#26282D] text-xs font-mono text-[#9CA3AF] flex flex-col gap-2">
                <div className="flex justify-between">
                  <span>Playback Mode:</span>
                  <span className="text-[#F8F9FA]">Background Ambient Loop</span>
                </div>
                <div className="flex justify-between">
                  <span>Current Target:</span>
                  <span className="text-[#D3AE36] truncate max-w-[200px]">
                    {videoFile ? videoFile.name : (videoUrl || 'Standard Reel')}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Uploaded Server Media Vault */}
        <div className="rounded-2xl bg-[#232936] border border-[#333]/80 p-6 sm:p-8 shadow-xl mb-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 mb-6 border-b border-[#26282D]">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#D3AE36] font-bold mb-1">
                <FolderOpen size={13} /> Server Uploads Repository
              </div>
              <h2 className="text-lg font-extrabold text-[#F8F9FA] uppercase tracking-wider">
                Uploaded Images, Videos &amp; Documents ({uploadedAssets.length})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['all', 'image', 'video', 'file'].map((kindKey) => (
                <button
                  key={kindKey}
                  type="button"
                  onClick={() => setAssetFilter(kindKey)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase cursor-pointer border transition-colors ${
                    assetFilter === kindKey
                      ? 'bg-[#D3AE36] border-[#D3AE36] text-[#12151C]'
                      : 'bg-[#12151C] border-[#333] text-[#9CA3AF] hover:text-[#F8F9FA]'
                  }`}
                >
                  {kindKey === 'file' ? 'Docs' : kindKey === 'all' ? 'All' : `${kindKey}s`}
                </button>
              ))}
            </div>
          </div>

          {uploadedAssets.filter((a) => assetFilter === 'all' || a.kind === assetFilter).length === 0 ? (
            <p className="text-xs font-mono text-[#9CA3AF] py-6 text-center">
              No uploaded assets found in this category yet. Upload images in Pages CMS or videos above.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {uploadedAssets
                .filter((a) => assetFilter === 'all' || a.kind === assetFilter)
                .map((asset) => (
                  <div
                    key={asset.filename}
                    className="rounded-xl bg-[#12151C] border border-[#2D3137] overflow-hidden flex flex-col justify-between"
                  >
                    <div className="aspect-[4/3] bg-[#181C26] flex items-center justify-center overflow-hidden relative">
                      {asset.kind === 'image' ? (
                        <img
                          src={resolveMediaUrl(asset.url)}
                          alt={asset.filename}
                          className="w-full h-full object-cover"
                        />
                      ) : asset.kind === 'video' ? (
                        <Film size={28} className="text-[#D3AE36]" />
                      ) : (
                        <ImageIcon size={26} className="text-[#9CA3AF]" />
                      )}
                      <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[9px] font-mono text-[#D3AE36] font-bold">
                        {asset.ext || asset.kind.toUpperCase()}
                      </span>
                    </div>

                    <div className="p-3 space-y-2">
                      <p className="text-[11px] font-mono text-[#F8F9FA] truncate" title={asset.filename}>
                        {asset.filename}
                      </p>
                      <div className="flex items-center justify-between gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(asset.url);
                            setCopiedUrl(asset.url);
                            setTimeout(() => setCopiedUrl(null), 1600);
                          }}
                          className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1 rounded-lg bg-[#232936] hover:bg-[#D3AE36] hover:text-[#12151C] text-[10px] font-mono font-bold text-[#9CA3AF] transition-colors cursor-pointer"
                        >
                          {copiedUrl === asset.url ? <Check size={11} /> : <Copy size={11} />}
                          <span>{copiedUrl === asset.url ? 'Copied' : 'Copy URL'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            if (!window.confirm(`Delete "${asset.filename}" from server uploads?`)) return;
                            try {
                              await api.delete(`/page-contents/media/${encodeURIComponent(asset.filename)}`);
                              await loadAssets();
                            } catch (err) {
                              alert(err.response?.data?.message || 'Failed to delete file.');
                            }
                          }}
                          title={`Delete ${asset.filename}`}
                          className="p-1.5 rounded-lg bg-red-950/40 text-red-400 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

      </main>
    </div>
  );
};
