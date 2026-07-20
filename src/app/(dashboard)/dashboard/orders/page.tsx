'use client';

import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Filter, Loader2, ChevronRight, Eye } from 'lucide-react';
import { cn, formatCurrency, timeAgo } from '@/lib/utils';

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-amber-100 text-amber-700',
  PROCESSING: 'bg-blue-100 text-blue-700',
  COMPLETED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
  REFUNDED: 'bg-stone-100 text-stone-600',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/orders');
        const data = await res.json();
        if (data.success) setOrders(data.data.items);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-[40vh]"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white">Orders</h1>
          <p className="text-stone-500 text-sm mt-1">Track and manage customer orders</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto">
        {['all', 'PENDING', 'PROCESSING', 'COMPLETED', 'CANCELLED'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn('px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors', filter === f ? 'bg-brand-500 text-white' : 'bg-white dark:bg-stone-800 text-stone-600 border border-stone-200 dark:border-stone-700')}
          >
            {f === 'all' ? 'All Orders' : f.charAt(0) + f.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 card">
          <ShoppingBag className="w-16 h-16 text-stone-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No orders yet</h3>
          <p className="text-stone-500">Orders from customers will appear here</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-stone-500 uppercase bg-stone-50 dark:bg-stone-800">
                <th className="text-left py-3 px-4 font-medium">Order</th>
                <th className="text-left py-3 px-4 font-medium">Customer</th>
                <th className="text-left py-3 px-4 font-medium">Items</th>
                <th className="text-right py-3 px-4 font-medium">Total</th>
                <th className="text-center py-3 px-4 font-medium">Status</th>
                <th className="text-right py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-stone-100 dark:border-stone-800 last:border-0 hover:bg-stone-50 dark:hover:bg-stone-800/50">
                  <td className="py-3 px-4 text-sm font-medium">{order.orderNumber}</td>
                  <td className="py-3 px-4 text-sm text-stone-600">{order.user?.name}</td>
                  <td className="py-3 px-4 text-sm text-stone-500">{order.items?.length || 0} items</td>
                  <td className="py-3 px-4 text-sm font-medium text-right">{formatCurrency(order.total)}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={cn('px-2.5 py-1 rounded-full text-xs font-medium', STATUS_STYLES[order.status] || STATUS_STYLES.PENDING)}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-stone-500 text-right">{timeAgo(order.createdAt)}</td>
                  <td className="py-3 px-4"><button className="p-1 hover:bg-stone-100 rounded"><Eye size={16} className="text-stone-400" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
