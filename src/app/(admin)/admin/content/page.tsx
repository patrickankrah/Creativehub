'use client';

import { useState } from 'react';
import { Search, Eye, Trash2, CheckCircle, XCircle, Image, Film, FileText, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn, timeAgo } from '@/lib/utils';

type ContentType = 'all' | 'post' | 'product' | 'comment';
type ModerationStatus = 'all' | 'pending' | 'approved' | 'rejected';

interface ContentItem {
  id: string;
  type: 'post' | 'product' | 'comment';
  title: string;
  author: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  mediaType?: 'image' | 'video' | 'text';
  flagged: boolean;
  reason?: string;
}

export default function AdminContentPage() {
  const [typeFilter, setTypeFilter] = useState<ContentType>('all');
  const [statusFilter, setStatusFilter] = useState<ModerationStatus>('pending');
  const [search, setSearch] = useState('');

  const content: ContentItem[] = [
    { id: '1', type: 'post', title: 'Abstract Neon Art Collection', author: 'Adwoa Mensah', status: 'pending', createdAt: '2h ago', mediaType: 'image', flagged: false },
    { id: '2', type: 'product', title: 'Premium Icon Pack - 500 Icons', author: 'Kwesi Appiah', status: 'pending', createdAt: '3h ago', mediaType: 'image', flagged: true, reason: 'Possible copyright violation' },
    { id: '3', type: 'comment', title: 'This is spam content selling...', author: 'Anonymous123', status: 'pending', createdAt: '4h ago', mediaType: 'text', flagged: true, reason: 'Reported as spam' },
    { id: '4', type: 'post', title: 'Ghana Fashion Week Highlights', author: 'Efua Sarpong', status: 'approved', createdAt: '6h ago', mediaType: 'video', flagged: false },
    { id: '5', type: 'product', title: 'UI Kit for Mobile Apps', author: 'Kofi Agyeman', status: 'approved', createdAt: '8h ago', mediaType: 'image', flagged: false },
    { id: '6', type: 'post', title: 'Offensive content detected', author: 'user_suspicious', status: 'rejected', createdAt: '1d ago', mediaType: 'image', flagged: true, reason: 'Inappropriate content' },
    { id: '7', type: 'comment', title: 'Buy followers cheap at...', author: 'spammer_92', status: 'pending', createdAt: '1d ago', mediaType: 'text', flagged: true, reason: 'Auto-flagged: spam keywords' },
    { id: '8', type: 'product', title: 'Handmade Kente Patterns Pack', author: 'Nana Ama', status: 'pending', createdAt: '1d ago', mediaType: 'image', flagged: false },
  ];

  const filtered = content.filter((c) => {
    if (typeFilter !== 'all' && c.type !== typeFilter) return false;
    if (statusFilter !== 'all' && c.status !== statusFilter) return false;
    if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const typeIcon = (type: string) => {
    switch (type) {
      case 'post': return <Image size={14} />;
      case 'product': return <FileText size={14} />;
      case 'comment': return <FileText size={14} />;
      default: return <FileText size={14} />;
    }
  };

  const statusColors: Record<string, string> = {
    pending: 'bg-amber-500/20 text-amber-300',
    approved: 'bg-green-500/20 text-green-300',
    rejected: 'bg-red-500/20 text-red-300',
  };

  const pendingCount = content.filter((c) => c.status === 'pending').length;
  const flaggedCount = content.filter((c) => c.flagged).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Content Moderation</h1>
          <p className="text-stone-400 text-sm mt-1">{pendingCount} pending review &bull; {flaggedCount} flagged</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-lg bg-green-500/20 text-green-300 text-sm hover:bg-green-500/30 transition-colors flex items-center gap-1.5">
            <CheckCircle size={14} /> Approve All Safe
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search content..."
              className="w-full bg-stone-900 border border-stone-700 text-white rounded-lg pl-9 pr-4 py-2 text-sm placeholder:text-stone-500 focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as ContentType)} className="bg-stone-900 border border-stone-700 text-white rounded-lg px-3 py-2 text-sm">
            <option value="all">All Types</option>
            <option value="post">Posts</option>
            <option value="product">Products</option>
            <option value="comment">Comments</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as ModerationStatus)} className="bg-stone-900 border border-stone-700 text-white rounded-lg px-3 py-2 text-sm">
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Content grid */}
      <div className="space-y-3">
        {filtered.map((item) => (
          <div key={item.id} className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Preview */}
            <div className="w-16 h-16 rounded-lg bg-stone-700 flex items-center justify-center flex-shrink-0">
              {item.mediaType === 'video' ? <Film size={24} className="text-stone-400" /> : <Image size={24} className="text-stone-400" />}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-stone-500 flex items-center gap-1">{typeIcon(item.type)} {item.type}</span>
                <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-medium capitalize', statusColors[item.status])}>{item.status}</span>
                {item.flagged && <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-red-500/20 text-red-300">Flagged</span>}
              </div>
              <h4 className="text-sm font-medium text-white truncate">{item.title}</h4>
              <div className="text-xs text-stone-500 mt-0.5">by {item.author} &bull; {item.createdAt}</div>
              {item.reason && <div className="text-xs text-amber-400 mt-1">⚠ {item.reason}</div>}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button className="p-2 rounded-lg hover:bg-stone-700 transition-colors text-stone-400 hover:text-white" title="Preview">
                <Eye size={16} />
              </button>
              {item.status === 'pending' && (
                <>
                  <button className="p-2 rounded-lg hover:bg-green-500/20 transition-colors text-green-400" title="Approve">
                    <CheckCircle size={16} />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-red-500/20 transition-colors text-red-400" title="Reject">
                    <XCircle size={16} />
                  </button>
                </>
              )}
              <button className="p-2 rounded-lg hover:bg-red-500/20 transition-colors text-red-400" title="Delete">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-stone-500">
          <CheckCircle size={48} className="mx-auto mb-3 text-green-500/50" />
          <p className="text-sm">No content matching your filters</p>
        </div>
      )}
    </div>
  );
}
