'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Plus, Upload, Grid3X3, List, MoreVertical, Eye, Edit, Trash2, Image as ImageIcon, X, Loader2 } from 'lucide-react';
import { cn, timeAgo } from '@/lib/utils';
import toast from 'react-hot-toast';

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  views: number;
  likes: number;
  createdAt: string;
  visibility: string;
}

const CATEGORY_OPTIONS = [
  { value: 'GRAPHIC_DESIGNER', label: 'Graphic Design' },
  { value: 'PHOTOGRAPHER', label: 'Photography' },
  { value: 'ILLUSTRATOR', label: 'Illustration' },
  { value: 'MOTION_DESIGNER', label: 'Motion Design' },
  { value: 'PAINTER', label: 'Painting' },
  { value: 'VIDEOGRAPHER', label: 'Videography' },
  { value: 'FASHION_DESIGNER', label: 'Fashion Design' },
  { value: 'ANIMATOR', label: 'Animation' },
  { value: 'DJ', label: 'DJ' },
  { value: 'MUSIC_PRODUCER', label: 'Music Production' },
  { value: 'CRAFTSMAN', label: 'Craftsman' },
  { value: 'EVENT_DECORATOR', label: 'Event Decoration' },
  { value: 'MAKEUP_ARTIST', label: 'Makeup Artist' },
  { value: 'CONTENT_CREATOR', label: 'Content Creator' },
  { value: 'OTHER', label: 'Other' },
];

const DEFAULT_FORM = { title: '', description: '', category: 'GRAPHIC_DESIGNER', visibility: 'PUBLIC', files: [] as File[] };

export default function PortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [showUpload, setShowUpload] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadForm, setUploadForm] = useState(DEFAULT_FORM);

  const onDrop = useCallback((accepted: File[]) => {
    setUploadForm((prev) => ({ ...prev, files: [...prev.files, ...accepted] }));
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [], 'video/*': [] },
    maxSize: 50 * 1024 * 1024,
  });

  const handleUpload = async () => {
    if (!uploadForm.title || uploadForm.files.length === 0) {
      toast.error('Please add a title and at least one file');
      return;
    }
    setUploading(true);
    try {
      // Upload files
      const mediaUrls: string[] = [];
      for (const file of uploadForm.files) {
        const formData = new FormData();
        formData.append('file', file);
        const res = await fetch('/api/upload', { method: 'POST', body: formData });
        const data = await res.json();
        if (data.success) mediaUrls.push(data.data.url);
      }

      // Create post
      const res = await fetch('/api/creatives/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: uploadForm.title,
          description: uploadForm.description,
          category: uploadForm.category,
          visibility: uploadForm.visibility,
          media: mediaUrls.map((url, i) => ({ url, type: 'IMAGE', order: i })),
        }),
      });

      if (res.ok) {
        toast.success('Work uploaded successfully!');
        setShowUpload(false);
        setUploadForm(DEFAULT_FORM);
      } else {
        const data = await res.json();
        toast.error(data.error || 'Upload failed');
      }
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white">Portfolio</h1>
          <p className="text-stone-500 text-sm mt-1">Manage and showcase your creative work</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-stone-100 dark:bg-stone-800 rounded-lg p-1">
            <button onClick={() => setView('grid')} className={cn('p-1.5 rounded', view === 'grid' ? 'bg-white dark:bg-stone-700 shadow-sm' : '')}><Grid3X3 size={16} /></button>
            <button onClick={() => setView('list')} className={cn('p-1.5 rounded', view === 'list' ? 'bg-white dark:bg-stone-700 shadow-sm' : '')}><List size={16} /></button>
          </div>
          <button onClick={() => setShowUpload(true)} className="btn-brand"><Plus size={18} /> Upload Work</button>
        </div>
      </div>

      {/* Upload modal */}
      {showUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowUpload(false)} />
          <div className="relative w-full max-w-lg bg-white dark:bg-stone-900 rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-display font-bold">Upload Work</h2>
              <button onClick={() => setShowUpload(false)} className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"><X size={20} /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Title *</label>
                <input type="text" value={uploadForm.title} onChange={(e) => setUploadForm((p) => ({ ...p, title: e.target.value }))} placeholder="Give your work a title" className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Description</label>
                <textarea value={uploadForm.description} onChange={(e) => setUploadForm((p) => ({ ...p, description: e.target.value }))} placeholder="Describe your work..." rows={3} className="input-field resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Category *</label>
                <select value={uploadForm.category} onChange={(e) => setUploadForm((p) => ({ ...p, category: e.target.value }))} className="input-field">
                  {CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Visibility</label>
                <select value={uploadForm.visibility} onChange={(e) => setUploadForm((p) => ({ ...p, visibility: e.target.value }))} className="input-field">
                  <option value="PUBLIC">Public</option>
                  <option value="PRIVATE">Private</option>
                  <option value="FOLLOWERS_ONLY">Followers Only</option>
                </select>
              </div>

              {/* Dropzone */}
              <div>
                <label className="block text-sm font-medium mb-1.5">Files *</label>
                <div
                  {...getRootProps()}
                  className={cn('border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors', isDragActive ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10' : 'border-stone-300 dark:border-stone-700 hover:border-brand-400')}
                >
                  <input {...getInputProps()} />
                  <Upload className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                  <p className="text-sm text-stone-500">{isDragActive ? 'Drop files here' : 'Drag & drop or click to upload'}</p>
                  <p className="text-xs text-stone-400 mt-1">Images and videos up to 50MB</p>
                </div>
                {uploadForm.files.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {uploadForm.files.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-stone-50 dark:bg-stone-800 text-sm">
                        <ImageIcon size={16} className="text-stone-400" />
                        <span className="truncate flex-1">{f.name}</span>
                        <button onClick={() => setUploadForm((p) => ({ ...p, files: p.files.filter((_, j) => j !== i) }))} className="text-stone-400 hover:text-red-500">
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button onClick={handleUpload} disabled={uploading} className="btn-brand w-full justify-center py-3">
                {uploading ? <><Loader2 size={18} className="animate-spin" /> Uploading...</> : 'Upload Work'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty state */}
      {items.length === 0 && (
        <div className="text-center py-20 card">
          <ImageIcon className="w-16 h-16 text-stone-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No work uploaded yet</h3>
          <p className="text-stone-500 mb-6">Start showcasing your creative work to the world</p>
          <button onClick={() => setShowUpload(true)} className="btn-brand mx-auto"><Plus size={18} /> Upload Your First Work</button>
        </div>
      )}
    </div>
  );
}