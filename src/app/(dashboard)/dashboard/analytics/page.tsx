'use client';

import { BarChart3, Eye, Heart, Users, TrendingUp, ArrowUpRight, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AnalyticsPage() {
  const topPosts = [
    { title: 'Brand Identity – Coffee Shop', views: 2340, likes: 189, engagement: '8.1%' },
    { title: 'Mobile App UI Kit', views: 1870, likes: 142, engagement: '7.6%' },
    { title: 'Abstract Poster Series', views: 1560, likes: 98, engagement: '6.3%' },
    { title: 'E-commerce Landing Page', views: 1290, likes: 87, engagement: '6.7%' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white mb-2">Analytics</h1>
      <p className="text-stone-500 text-sm mb-6">Understand your audience and track growth</p>

      {/* Overview cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Profile Views', value: '8,420', change: '+12%', icon: Eye },
          { label: 'Post Impressions', value: '34,100', change: '+8%', icon: BarChart3 },
          { label: 'Engagement Rate', value: '6.8%', change: '+1.2%', icon: Heart },
          { label: 'New Followers', value: '142', change: '+23%', icon: Users },
        ].map((stat) => (
          <div key={stat.label} className="card p-4">
            <div className="flex items-center justify-between mb-2">
              <stat.icon size={18} className="text-stone-400" />
              <span className="text-xs font-medium text-green-500 flex items-center gap-0.5"><TrendingUp size={12} />{stat.change}</span>
            </div>
            <div className="text-xl font-bold text-stone-900 dark:text-white">{stat.value}</div>
            <div className="text-xs text-stone-500 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Views chart */}
        <div className="card p-6">
          <h3 className="font-semibold text-stone-900 dark:text-white mb-4">Views Over Time</h3>
          <div className="h-48 flex items-end gap-1">
            {[30, 45, 35, 60, 55, 70, 65, 80, 75, 90, 85, 100, 70, 95].map((h, i) => (
              <div key={i} className="flex-1 bg-brand-500/20 rounded-t hover:bg-brand-500/30 transition-colors cursor-pointer" style={{ height: `${h}%` }}>
                <div className="w-full bg-brand-500 rounded-t" style={{ height: `${h * 0.6}%`, marginTop: 'auto' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Top performing posts */}
        <div className="card p-6">
          <h3 className="font-semibold text-stone-900 dark:text-white mb-4">Top Performing Posts</h3>
          <div className="space-y-3">
            {topPosts.map((post, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-stone-50 dark:bg-stone-800/50">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-sm font-bold text-stone-400 w-5">{i + 1}</span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{post.title}</div>
                    <div className="text-xs text-stone-500">{post.views.toLocaleString()} views • {post.likes} likes</div>
                  </div>
                </div>
                <span className="text-xs font-medium text-green-500 whitespace-nowrap">{post.engagement}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Audience demographics */}
        <div className="card p-6">
          <h3 className="font-semibold text-stone-900 dark:text-white mb-4">Top Locations</h3>
          <div className="space-y-3">
            {[
              { country: 'Ghana', pct: 35 }, { country: 'Nigeria', pct: 22 },
              { country: 'United States', pct: 15 }, { country: 'United Kingdom', pct: 12 },
              { country: 'South Africa', pct: 8 },
            ].map((loc) => (
              <div key={loc.country} className="flex items-center gap-3">
                <Globe size={14} className="text-stone-400 flex-shrink-0" />
                <span className="text-sm min-w-[120px]">{loc.country}</span>
                <div className="flex-1 h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-500 rounded-full" style={{ width: `${loc.pct}%` }} />
                </div>
                <span className="text-xs font-medium text-stone-500 w-8 text-right">{loc.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic sources */}
        <div className="card p-6">
          <h3 className="font-semibold text-stone-900 dark:text-white mb-4">Traffic Sources</h3>
          <div className="space-y-3">
            {[
              { source: 'Direct', pct: 40, color: 'bg-brand-500' },
              { source: 'Social Media', pct: 28, color: 'bg-violet-500' },
              { source: 'Search', pct: 18, color: 'bg-teal-500' },
              { source: 'Referral', pct: 14, color: 'bg-coral-500' },
            ].map((src) => (
              <div key={src.source} className="flex items-center gap-3">
                <div className={cn('w-3 h-3 rounded-full', src.color)} />
                <span className="text-sm min-w-[100px]">{src.source}</span>
                <div className="flex-1 h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
                  <div className={cn('h-full rounded-full', src.color)} style={{ width: `${src.pct}%` }} />
                </div>
                <span className="text-xs font-medium text-stone-500 w-8 text-right">{src.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
