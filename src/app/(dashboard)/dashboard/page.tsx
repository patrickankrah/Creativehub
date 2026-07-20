'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import {
  Eye, Heart, Users, DollarSign, TrendingUp, TrendingDown,
  Package, ShoppingBag, Image, ArrowUpRight, Loader2,
} from 'lucide-react';
import { cn, formatNumber, formatCurrency } from '@/lib/utils';

interface StatCard {
  label: string;
  value: string;
  change: number;
  icon: typeof Eye;
  color: string;
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const stats: StatCard[] = [
    { label: 'Total Views', value: '12,849', change: 12.5, icon: Eye, color: 'bg-blue-500' },
    { label: 'Total Likes', value: '3,420', change: 8.2, icon: Heart, color: 'bg-coral-500' },
    { label: 'Followers', value: '1,247', change: 15.3, icon: Users, color: 'bg-violet-500' },
    { label: 'Revenue', value: '$4,820', change: -3.1, icon: DollarSign, color: 'bg-teal-500' },
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'Sarah M.', product: 'Brand Identity Kit', amount: 149.00, status: 'completed' },
    { id: '#ORD-002', customer: 'James K.', product: 'Social Media Pack', amount: 49.00, status: 'pending' },
    { id: '#ORD-003', customer: 'Ama O.', product: 'Logo Design', amount: 299.00, status: 'processing' },
    { id: '#ORD-004', customer: 'Kofi B.', product: 'UI Kit Bundle', amount: 79.00, status: 'completed' },
  ];

  const STATUS_STYLES: Record<string, string> = {
    completed: 'bg-green-100 text-green-700',
    pending: 'bg-amber-100 text-amber-700',
    processing: 'bg-blue-100 text-blue-700',
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white">
          Welcome back, {session?.user?.name?.split(' ')[0]}
        </h1>
        <p className="text-stone-500 mt-1">Here&apos;s what&apos;s happening with your creative business</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-white', stat.color)}>
                <stat.icon size={20} />
              </div>
              <div className={cn('flex items-center gap-1 text-xs font-medium', stat.change > 0 ? 'text-green-500' : 'text-red-500')}>
                {stat.change > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {Math.abs(stat.change)}%
              </div>
            </div>
            <div className="text-2xl font-bold text-stone-900 dark:text-white">{stat.value}</div>
            <div className="text-sm text-stone-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue chart placeholder */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-stone-900 dark:text-white">Revenue Overview</h3>
            <select className="text-sm bg-stone-100 dark:bg-stone-800 rounded-lg px-3 py-1.5 border-0">
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>This year</option>
            </select>
          </div>
          <div className="h-64 flex items-end gap-2">
            {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-brand-500/20 rounded-t-lg relative group cursor-pointer hover:bg-brand-500/30 transition-colors"
                  style={{ height: `${h}%` }}
                >
                  <div className="absolute inset-x-0 bottom-0 bg-brand-500 rounded-t-lg transition-all" style={{ height: `${h * 0.7}%` }} />
                </div>
                <span className="text-[10px] text-stone-400">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick stats */}
        <div className="card p-6">
          <h3 className="font-semibold text-stone-900 dark:text-white mb-4">Quick Stats</h3>
          <div className="space-y-4">
            {[
              { label: 'Portfolio Items', value: '24', icon: Image, color: 'text-brand-500' },
              { label: 'Products Listed', value: '8', icon: Package, color: 'text-teal-500' },
              { label: 'Active Orders', value: '3', icon: ShoppingBag, color: 'text-violet-500' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-3 rounded-xl bg-stone-50 dark:bg-stone-800/50">
                <div className="flex items-center gap-3">
                  <item.icon size={18} className={item.color} />
                  <span className="text-sm text-stone-600 dark:text-stone-400">{item.label}</span>
                </div>
                <span className="font-bold text-stone-900 dark:text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent orders */}
      <div className="card p-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-stone-900 dark:text-white">Recent Orders</h3>
          <button className="text-sm text-brand-500 hover:text-brand-600 font-medium flex items-center gap-1">View All <ArrowUpRight size={14} /></button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-stone-500 uppercase border-b border-stone-200 dark:border-stone-700">
                <th className="text-left py-3 px-4 font-medium">Order</th>
                <th className="text-left py-3 px-4 font-medium">Customer</th>
                <th className="text-left py-3 px-4 font-medium">Product</th>
                <th className="text-right py-3 px-4 font-medium">Amount</th>
                <th className="text-center py-3 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-stone-100 dark:border-stone-800 last:border-0">
                  <td className="py-3 px-4 text-sm font-medium">{order.id}</td>
                  <td className="py-3 px-4 text-sm text-stone-600 dark:text-stone-400">{order.customer}</td>
                  <td className="py-3 px-4 text-sm text-stone-600 dark:text-stone-400">{order.product}</td>
                  <td className="py-3 px-4 text-sm font-medium text-right">{formatCurrency(order.amount)}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={cn('px-2.5 py-1 rounded-full text-xs font-medium capitalize', STATUS_STYLES[order.status])}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
