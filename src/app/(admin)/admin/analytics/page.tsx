'use client';

import { Users, TrendingUp, DollarSign, ShoppingCart, Eye, Heart, MessageSquare, ArrowUpRight, Globe, Smartphone, Monitor, Tablet } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminAnalyticsPage() {
  const metrics = [
    { label: 'Daily Active Users', value: '4,230', change: '+5.2%', icon: Users },
    { label: 'Page Views', value: '128,400', change: '+12.8%', icon: Eye },
    { label: 'Transactions', value: '842', change: '+9.1%', icon: ShoppingCart },
    { label: 'Revenue (MTD)', value: '$34,820', change: '+18.4%', icon: DollarSign },
  ];

  const categoryData = [
    { name: 'Graphic Design', users: 890, posts: 4200, revenue: 42800, pct: 28 },
    { name: 'Photography', users: 720, posts: 3800, revenue: 38200, pct: 23 },
    { name: 'Illustration', users: 540, posts: 2900, revenue: 24100, pct: 17 },
    { name: 'Fashion Design', users: 420, posts: 1800, revenue: 19500, pct: 13 },
    { name: 'Videography', users: 310, posts: 1200, revenue: 15800, pct: 10 },
    { name: 'Others', users: 541, posts: 2100, revenue: 14200, pct: 9 },
  ];

  const topCreatives = [
    { name: 'Adwoa Mensah', category: 'Graphic Designer', followers: 12400, revenue: 8420, growth: '+24%' },
    { name: 'Kwame Frimpong', category: 'Photographer', followers: 9800, revenue: 6320, growth: '+18%' },
    { name: 'Efua Sarpong', category: 'Fashion Designer', followers: 8200, revenue: 5890, growth: '+32%' },
    { name: 'Kofi Agyeman', category: 'Illustrator', followers: 7100, revenue: 4210, growth: '+15%' },
    { name: 'Nana Ama Darko', category: 'Motion Designer', followers: 5800, revenue: 3940, growth: '+22%' },
  ];

  const devices = [
    { device: 'Mobile', icon: Smartphone, pct: 62, sessions: '79,608' },
    { device: 'Desktop', icon: Monitor, pct: 30, sessions: '38,520' },
    { device: 'Tablet', icon: Tablet, pct: 8, sessions: '10,272' },
  ];

  const geoData = [
    { country: 'Ghana', users: 4520, pct: 35, revenue: '$98,520' },
    { country: 'Nigeria', users: 2840, pct: 22, revenue: '$62,350' },
    { country: 'United States', users: 1930, pct: 15, revenue: '$48,180' },
    { country: 'United Kingdom', users: 1540, pct: 12, revenue: '$34,100' },
    { country: 'South Africa', users: 1030, pct: 8, revenue: '$22,870' },
    { country: 'Others', users: 987, pct: 8, revenue: '$18,300' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Platform Analytics</h1>
          <p className="text-stone-400 text-sm mt-1">Comprehensive platform performance metrics</p>
        </div>
        <select className="bg-stone-800 border border-stone-700 text-white text-sm rounded-lg px-3 py-2">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>Last year</option>
        </select>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m) => (
          <div key={m.label} className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <m.icon size={18} className="text-stone-400" />
              <span className="text-xs font-medium text-green-400 flex items-center gap-0.5">
                <ArrowUpRight size={12} />{m.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-white">{m.value}</div>
            <div className="text-xs text-stone-400 mt-1">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* User growth chart */}
        <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-6">
          <h3 className="font-semibold text-white mb-4">User Growth</h3>
          <div className="h-48 flex items-end gap-1">
            {[20, 28, 32, 38, 42, 48, 45, 55, 58, 62, 70, 78, 82, 90, 85, 92, 88, 95, 100, 97].map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-blue-400 hover:opacity-80 transition-opacity cursor-pointer" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        {/* Category breakdown */}
        <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-6">
          <h3 className="font-semibold text-white mb-4">Category Breakdown</h3>
          <div className="space-y-3">
            {categoryData.map((cat) => (
              <div key={cat.name}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-stone-300">{cat.name}</span>
                  <span className="text-stone-400 text-xs">{cat.users.toLocaleString()} creatives &bull; ${(cat.revenue / 1000).toFixed(1)}k</span>
                </div>
                <div className="h-2 bg-stone-700 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-500 rounded-full" style={{ width: `${cat.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top creatives */}
        <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-6">
          <h3 className="font-semibold text-white mb-4">Top Creatives</h3>
          <div className="space-y-3">
            {topCreatives.map((creative, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-stone-800/50">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-stone-500 w-5">{i + 1}</span>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold">
                    {creative.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{creative.name}</div>
                    <div className="text-[10px] text-stone-500">{creative.category} &bull; {creative.followers.toLocaleString()} followers</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-white">${creative.revenue.toLocaleString()}</div>
                  <div className="text-[10px] text-green-400">{creative.growth}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Device & Geo */}
        <div className="space-y-6">
          {/* Devices */}
          <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-4">Device Distribution</h3>
            <div className="space-y-3">
              {devices.map((d) => (
                <div key={d.device} className="flex items-center gap-3">
                  <d.icon size={16} className="text-stone-400 flex-shrink-0" />
                  <span className="text-sm text-stone-300 w-16">{d.device}</span>
                  <div className="flex-1 h-3 bg-stone-700 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-500 rounded-full" style={{ width: `${d.pct}%` }} />
                  </div>
                  <span className="text-xs text-stone-400 w-10 text-right">{d.pct}%</span>
                  <span className="text-xs text-stone-500 w-16 text-right">{d.sessions}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Geography */}
          <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-4">Top Regions</h3>
            <div className="space-y-2">
              {geoData.map((g) => (
                <div key={g.country} className="flex items-center justify-between text-sm py-1.5">
                  <div className="flex items-center gap-2">
                    <Globe size={12} className="text-stone-500" />
                    <span className="text-stone-300">{g.country}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-stone-500">{g.users.toLocaleString()} users</span>
                    <span className="text-xs text-stone-400 w-16 text-right">{g.revenue}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
