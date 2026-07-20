'use client';

import { DollarSign, TrendingUp, ArrowUpRight, CreditCard, Wallet, Building } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

export default function EarningsPage() {
  const earnings = { total: 4820, pending: 340, withdrawn: 4480, thisMonth: 890 };

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white mb-2">Earnings</h1>
      <p className="text-stone-500 text-sm mb-6">Track your revenue and manage payouts</p>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Earnings', value: earnings.total, icon: DollarSign, color: 'bg-teal-500' },
          { label: 'This Month', value: earnings.thisMonth, icon: TrendingUp, color: 'bg-brand-500' },
          { label: 'Pending', value: earnings.pending, icon: Wallet, color: 'bg-amber-500' },
          { label: 'Withdrawn', value: earnings.withdrawn, icon: ArrowUpRight, color: 'bg-green-500' },
        ].map((stat) => (
          <div key={stat.label} className="card p-5">
            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-white mb-3', stat.color)}>
              <stat.icon size={20} />
            </div>
            <div className="text-2xl font-bold text-stone-900 dark:text-white">{formatCurrency(stat.value)}</div>
            <div className="text-sm text-stone-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Payout methods */}
      <div className="card p-6 mb-6">
        <h3 className="font-semibold text-stone-900 dark:text-white mb-4">Payout Methods</h3>
        <div className="space-y-3">
          {[
            { label: 'Bank Account', detail: 'Add your bank account details', icon: Building, connected: false },
            { label: 'Mobile Money', detail: 'MTN MoMo, Telecel Cash, AirtelTigo', icon: CreditCard, connected: false },
            { label: 'Paystack', detail: 'Connect your Paystack account', icon: Wallet, connected: false },
          ].map((method) => (
            <div key={method.label} className="flex items-center justify-between p-4 rounded-xl border border-stone-200 dark:border-stone-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                  <method.icon size={20} className="text-stone-500" />
                </div>
                <div>
                  <div className="font-medium text-sm">{method.label}</div>
                  <div className="text-xs text-stone-500">{method.detail}</div>
                </div>
              </div>
              <button className="btn-outline text-sm py-1.5">{method.connected ? 'Manage' : 'Connect'}</button>
            </div>
          ))}
        </div>
      </div>

      {/* Withdraw */}
      <div className="card p-6">
        <h3 className="font-semibold text-stone-900 dark:text-white mb-4">Withdraw Funds</h3>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1.5">Amount</label>
            <input type="number" placeholder="0.00" className="input-field" />
          </div>
          <button className="btn-brand mt-6">Withdraw</button>
        </div>
        <p className="text-xs text-stone-400 mt-2">Minimum withdrawal: $10.00 • Processing time: 2-3 business days</p>
      </div>
    </div>
  );
}
