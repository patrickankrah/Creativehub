'use client';

import { useState } from 'react';
import { Calendar, Clock, MapPin, DollarSign, ChevronRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-amber-100 text-amber-700',
  CONFIRMED: 'bg-green-100 text-green-700',
  COMPLETED: 'bg-blue-100 text-blue-700',
  CANCELLED: 'bg-red-100 text-red-700',
};

export default function BookingsPage() {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white mb-6">Bookings</h1>

      <div className="flex items-center gap-1 border-b border-stone-200 dark:border-stone-800 mb-6">
        {['upcoming', 'past'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t as 'upcoming' | 'past')}
            className={cn('px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors capitalize', tab === t ? 'border-brand-500 text-brand-600' : 'border-transparent text-stone-500 hover:text-stone-700')}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="text-center py-20">
        <Calendar className="w-16 h-16 text-stone-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No {tab} bookings</h3>
        <p className="text-stone-500">Your service bookings will appear here</p>
      </div>
    </div>
  );
}
