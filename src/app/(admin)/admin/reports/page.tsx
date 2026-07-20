'use client';

import { useState } from 'react';
import { Flag, Search, Eye, CheckCircle, XCircle, AlertTriangle, MessageSquare, User, Image, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

type Severity = 'all' | 'low' | 'medium' | 'high' | 'critical';
type ReportStatus = 'all' | 'open' | 'investigating' | 'resolved' | 'dismissed';

interface Report {
  id: string;
  type: string;
  targetType: 'post' | 'profile' | 'product' | 'comment' | 'message';
  target: string;
  reporter: string;
  reason: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'investigating' | 'resolved' | 'dismissed';
  createdAt: string;
  details: string;
}

export default function AdminReportsPage() {
  const [severityFilter, setSeverityFilter] = useState<Severity>('all');
  const [statusFilter, setStatusFilter] = useState<ReportStatus>('open');
  const [expanded, setExpanded] = useState<string | null>(null);

  const reports: Report[] = [
    { id: '1', type: 'Harassment', targetType: 'comment', target: 'Comment on "Urban Art Gallery"', reporter: 'Ama Kyei', reason: 'Abusive language toward creator', severity: 'high', status: 'open', createdAt: '1h ago', details: 'The comment contains derogatory language targeting the creator\'s identity. Multiple users have also flagged this content.' },
    { id: '2', type: 'Copyright', targetType: 'product', target: 'Product: "Premium Photo Pack"', reporter: 'Auto-detect', reason: 'Possible stolen imagery', severity: 'critical', status: 'investigating', createdAt: '3h ago', details: 'Our content matching system detected 85% similarity with existing stock photos from an external library.' },
    { id: '3', type: 'Spam', targetType: 'profile', target: 'Profile: quick_money_gh', reporter: 'Kofi Mensah', reason: 'Account posting spam links', severity: 'medium', status: 'open', createdAt: '5h ago', details: 'User has posted 20+ comments in the last hour with external links to a suspicious website.' },
    { id: '4', type: 'Inappropriate', targetType: 'post', target: 'Post: "Late Night Vibes"', reporter: 'Yaa Asante', reason: 'Explicit content without marking', severity: 'medium', status: 'open', createdAt: '8h ago', details: 'Post contains mature content that was not marked as NSFW.' },
    { id: '5', type: 'Impersonation', targetType: 'profile', target: 'Profile: official_designer_gh', reporter: 'Nana Addo', reason: 'Impersonating known creative', severity: 'high', status: 'open', createdAt: '12h ago', details: 'This profile is using stolen portfolio work and claiming to be a verified creative.' },
    { id: '6', type: 'Fraud', targetType: 'product', target: 'Product: "AI Art Bundle"', reporter: 'Efua K.', reason: 'Fake product, no delivery', severity: 'high', status: 'resolved', createdAt: '1d ago', details: 'Multiple buyers reported never receiving their downloads after payment.' },
    { id: '7', type: 'Spam', targetType: 'message', target: 'DM from crypto_promo', reporter: 'Akua M.', reason: 'Unsolicited promotional messages', severity: 'low', status: 'dismissed', createdAt: '2d ago', details: 'User sending mass DMs about cryptocurrency investments.' },
  ];

  const filtered = reports.filter((r) => {
    if (severityFilter !== 'all' && r.severity !== severityFilter) return false;
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    return true;
  });

  const severityColors: Record<string, string> = {
    low: 'bg-stone-600/50 text-stone-300',
    medium: 'bg-amber-500/20 text-amber-300',
    high: 'bg-orange-500/20 text-orange-300',
    critical: 'bg-red-500/20 text-red-300',
  };

  const statusColors: Record<string, string> = {
    open: 'bg-blue-500/20 text-blue-300',
    investigating: 'bg-violet-500/20 text-violet-300',
    resolved: 'bg-green-500/20 text-green-300',
    dismissed: 'bg-stone-600/50 text-stone-400',
  };

  const targetIcons: Record<string, React.ReactNode> = {
    post: <Image size={14} />,
    profile: <User size={14} />,
    product: <Image size={14} />,
    comment: <MessageSquare size={14} />,
    message: <MessageSquare size={14} />,
  };

  const openCount = reports.filter((r) => r.status === 'open').length;
  const criticalCount = reports.filter((r) => r.severity === 'critical' || r.severity === 'high').length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Reports</h1>
          <p className="text-stone-400 text-sm mt-1">{openCount} open &bull; {criticalCount} high/critical priority</p>
        </div>
      </div>

      {/* Severity summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Critical', count: reports.filter((r) => r.severity === 'critical').length, color: 'border-red-500/50 bg-red-500/10' },
          { label: 'High', count: reports.filter((r) => r.severity === 'high').length, color: 'border-orange-500/50 bg-orange-500/10' },
          { label: 'Medium', count: reports.filter((r) => r.severity === 'medium').length, color: 'border-amber-500/50 bg-amber-500/10' },
          { label: 'Low', count: reports.filter((r) => r.severity === 'low').length, color: 'border-stone-600/50 bg-stone-800/50' },
        ].map((s) => (
          <div key={s.label} className={cn('rounded-xl border p-4 text-center', s.color)}>
            <div className="text-2xl font-bold text-white">{s.count}</div>
            <div className="text-xs text-stone-400">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value as Severity)} className="bg-stone-800 border border-stone-700 text-white rounded-lg px-3 py-2 text-sm">
          <option value="all">All Severity</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as ReportStatus)} className="bg-stone-800 border border-stone-700 text-white rounded-lg px-3 py-2 text-sm">
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="investigating">Investigating</option>
          <option value="resolved">Resolved</option>
          <option value="dismissed">Dismissed</option>
        </select>
      </div>

      {/* Reports list */}
      <div className="space-y-3">
        {filtered.map((report) => (
          <div key={report.id} className="bg-stone-800/50 border border-stone-700/50 rounded-xl overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === report.id ? null : report.id)}
              className="w-full flex items-center gap-4 p-4 text-left hover:bg-stone-800/30 transition-colors"
            >
              <Flag size={18} className={cn(
                report.severity === 'critical' ? 'text-red-400' :
                report.severity === 'high' ? 'text-orange-400' :
                report.severity === 'medium' ? 'text-amber-400' : 'text-stone-400'
              )} />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-white">{report.type}</span>
                  <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-medium', severityColors[report.severity])}>{report.severity}</span>
                  <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-medium capitalize', statusColors[report.status])}>{report.status}</span>
                </div>
                <div className="text-xs text-stone-400 flex items-center gap-1.5">
                  {targetIcons[report.targetType]}
                  <span>{report.target}</span>
                  <span>&bull;</span>
                  <span>Reported by {report.reporter}</span>
                  <span>&bull;</span>
                  <span>{report.createdAt}</span>
                </div>
              </div>
              <ChevronDown size={16} className={cn('text-stone-400 transition-transform', expanded === report.id && 'rotate-180')} />
            </button>

            {expanded === report.id && (
              <div className="px-4 pb-4 border-t border-stone-700/50 pt-3">
                <div className="mb-3">
                  <div className="text-xs font-medium text-stone-400 mb-1">Reason</div>
                  <p className="text-sm text-stone-300">{report.reason}</p>
                </div>
                <div className="mb-4">
                  <div className="text-xs font-medium text-stone-400 mb-1">Details</div>
                  <p className="text-sm text-stone-300">{report.details}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 rounded-lg bg-violet-500/20 text-violet-300 text-sm hover:bg-violet-500/30 transition-colors flex items-center gap-1.5">
                    <Eye size={14} /> Investigate
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-green-500/20 text-green-300 text-sm hover:bg-green-500/30 transition-colors flex items-center gap-1.5">
                    <CheckCircle size={14} /> Resolve
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-stone-600/50 text-stone-300 text-sm hover:bg-stone-600/70 transition-colors flex items-center gap-1.5">
                    <XCircle size={14} /> Dismiss
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-stone-500">
          <CheckCircle size={48} className="mx-auto mb-3 text-green-500/50" />
          <p className="text-sm">No reports matching your filters</p>
        </div>
      )}
    </div>
  );
}
