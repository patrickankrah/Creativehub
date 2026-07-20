'use client';

import { useState } from 'react';
import { Bookmark, Image, Package, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SavedPage() {
  const [tab, setTab] = useState<'posts' | 'products'>('posts');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white mb-6">Saved</h1>

      <div className="flex items-center gap-1 border-b border-stone-200 dark:border-stone-800 mb-6">
        {[
          { key: 'posts', label: 'Posts', icon: Image },
          { key: 'products', label: 'Products', icon: Package },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as 'posts' | 'products')}
            className={cn('flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors', tab === t.key ? 'border-brand-500 text-brand-600' : 'border-transparent text-stone-500 hover:text-stone-700')}
          >
            <t.icon size={16} />
            {t.label}
          </button>
        ))}
      </div>

      <div className="text-center py-20">
        <Bookmark className="w-16 h-16 text-stone-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No saved items</h3>
        <p className="text-stone-500">Items you save will appear here</p>
      </div>
    </div>
  );
}
