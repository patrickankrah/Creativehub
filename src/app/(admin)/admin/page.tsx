'use client';

import { Users, Package, DollarSign, AlertTriangle, TrendingUp, Eye, ShoppingCart, Flag, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Users', value: '12,847', change: '+8.2%', up: true, icon: Users, color: 'bg-blue-500' },
    { label: 'Active Creatives', value: '3,421', change: '+12.5%', up: true, icon: Eye, color: 'bg-violet-500' },
    { label: 'Total Revenue', value: '$284,320', change: '+15.3%', up: true, icon: DollarSign, color: 'bg-green-500' },
    { label: 'Open Reports', value: '23', change: '-5.1%', up: false, icon: AlertTriangle, color: 'bg-red-500' },
  ];

  const recentUsers = [
    { name: 'Adwoa Mensah', email: 'adwoa@email.com', role: 'CREATIVE', joined: '2h ago', status: 'active' },
    { name: 'Kwesi Appiah', email: 'kwesi@email.com', role: 'USER', joined: '5h ago', status: 'active' },
    { name: 'Nana Ama', email: 'nana@email.com', role: 'CREATIVE', joined: '8h ago', status: 'pending' },
    { name: 'Yaw Darko', email: 'yaw@email.com', role: 'USER', joined: '12h ago', status: 'active' },
    { name: 'Efua Sarpong', email: 'efua@email.com', role: 'CREATIVE', joined: '1d ago', status: 'active' },
  ];

  const recentReports = [
    { type: 'Spam', target: 'Post by user_293', reporter: 'Ama K.', time: '1h ago', severity: 'low' },
    { type: 'Inappropriate', target: 'Profile: dark_designer', reporter: 'Kofi M.', time: '3h ago', severity: 'medium' },
    { type: 'Copyright', target: 'Product #1829', reporter: 'Auto-detect', time: '6h ago', severity: 'high' },
    { type: 'Harassment', target: 'Comment on post #442', reporter: 'Yaa A.', time: '8h ago', severity: 'high' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Admin Dashboard</h1>
          <p className="text-stone-400 text-sm mt-1">Platform overview and management</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="bg-stone-800 border border-stone-700 text-white text-sm rounded-lg px-3 py-2">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-white', stat.color)}>
                <stat.icon size={20} />
              </div>
              <span className={cn('text-xs font-medium flex items-center gap-0.5', stat.up ? 'text-green-400' : 'text-red-400')}>
                {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-sm text-stone-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue chart placeholder */}
        <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-6">
          <h3 className="font-semibold text-white mb-4">Revenue Trend</h3>
          <div className="h-48 flex items-end gap-2">
            {[40, 55, 45, 70, 65, 80, 75, 90, 85, 100, 70, 95].map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand-600 to-brand-400 hover:opacity-80 transition-opacity cursor-pointer" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-stone-500">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>

        {/* Platform metrics */}
        <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-6">
          <h3 className="font-semibold text-white mb-4">Platform Metrics</h3>
          <div className="space-y-4">
            {[
              { label: 'Total Posts', value: '45,230', pct: 78 },
              { label: 'Products Listed', value: '8,412', pct: 62 },
              { label: 'Orders Completed', value: '12,847', pct: 85 },
              { label: 'Active Conversations', value: '2,340', pct: 45 },
            ].map((metric) => (
              <div key={metric.label}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-stone-300">{metric.label}</span>
                  <span className="text-white font-medium">{metric.value}</span>
                </div>
                <div className="h-2 bg-stone-700 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-500 rounded-full transition-all" style={{ width: `${metric.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent users */}
        <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Recent Users</h3>
            <a href="/admin/users" className="text-xs text-brand-400 hover:text-brand-300">View All</a>
          </div>
          <div className="space-y-3">
            {recentUsers.map((user, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-stone-700 flex items-center justify-center text-xs font-bold text-stone-300">
                    {user.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{user.name}</div>
                    <div className="text-xs text-stone-500">{user.email}</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className={cn(
                    'inline-block px-2 py-0.5 rounded-full text-[10px] font-medium',
                    user.role === 'CREATIVE' ? 'bg-violet-500/20 text-violet-300' : 'bg-blue-500/20 text-blue-300'
                  )}>{user.role}</span>
                  <div className="text-[10px] text-stone-500 mt-0.5">{user.joined}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent reports */}
        <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Recent Reports</h3>
            <a href="/admin/reports" className="text-xs text-brand-400 hover:text-brand-300">View All</a>
          </div>
          <div className="space-y-3">
            {recentReports.map((report, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-stone-800/50">
                <div className="flex items-center gap-3">
                  <Flag size={16} className={cn(
                    report.severity === 'high' ? 'text-red-400' : report.severity === 'medium' ? 'text-amber-400' : 'text-stone-400'
                  )} />
                  <div>
                    <div className="text-sm font-medium text-white">{report.type}</div>
                    <div className="text-xs text-stone-500">{report.target}</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className={cn(
                    'inline-block px-2 py-0.5 rounded-full text-[10px] font-medium',
                    report.severity === 'high' ? 'bg-red-500/20 text-red-300' :
                    report.severity === 'medium' ? 'bg-amber-500/20 text-amber-300' : 'bg-stone-600/50 text-stone-300'
                  )}>{report.severity}</span>
                  <div className="text-[10px] text-stone-500 mt-0.5">{report.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
