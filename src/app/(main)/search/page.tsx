'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import PostCard from '@/components/feed/PostCard';
import ProductCard from '@/components/product/ProductCard';
import { Search as SearchIcon, Loader2, Users, Image, Package, BadgeCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

type Tab = 'all' | 'creatives' | 'posts' | 'products';

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  const [query, setQuery] = useState(q);
  const [tab, setTab] = useState<Tab>('all');
  const [results, setResults] = useState<any>({ creatives: [], posts: [], products: [] });
  const [loading, setLoading] = useState(false);

  const doSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
      const data = await res.json();
      if (data.success) setResults(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (q) doSearch(q); }, [q]);

  const tabs = [
    { key: 'all', label: 'All', count: (results.creatives?.length || 0) + (results.posts?.length || 0) + (results.products?.length || 0) },
    { key: 'creatives', label: 'Creatives', icon: Users, count: results.creatives?.length || 0 },
    { key: 'posts', label: 'Posts', icon: Image, count: results.posts?.length || 0 },
    { key: 'products', label: 'Products', icon: Package, count: results.products?.length || 0 },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Search bar */}
      <div className="relative max-w-2xl mx-auto mb-8">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && doSearch(query)}
          placeholder="Search creatives, projects, products..."
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-sm focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
        />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-stone-200 dark:border-stone-800 mb-6">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as Tab)}
            className={cn('px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors', tab === t.key ? 'border-brand-500 text-brand-600' : 'border-transparent text-stone-500 hover:text-stone-700')}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>
      ) : (
        <div className="space-y-8">
          {/* Creatives */}
          {(tab === 'all' || tab === 'creatives') && results.creatives?.length > 0 && (
            <section>
              {tab === 'all' && <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Users size={18} /> Creatives</h3>}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.creatives.map((c: any) => (
                  <Link key={c.id} href={`/creative/${c.user?.slug || c.id}`} className="card p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 rounded-full bg-stone-200 overflow-hidden flex-shrink-0">
                      {c.user?.image ? <img src={c.user.image} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center font-bold text-stone-400">{c.user?.name?.[0]}</div>}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="font-medium text-sm truncate">{c.user?.name}</span>
                        {c.isVerified && <BadgeCheck size={14} className="text-brand-500 flex-shrink-0" />}
                      </div>
                      <div className="text-xs text-stone-500 truncate">{c.tagline || c.category?.replace('_', ' ')}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Posts */}
          {(tab === 'all' || tab === 'posts') && results.posts?.length > 0 && (
            <section>
              {tab === 'all' && <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Image size={18} /> Posts</h3>}
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
                {results.posts.map((post: any) => <PostCard key={post.id} post={post} variant="grid" />)}
              </div>
            </section>
          )}

          {/* Products */}
          {(tab === 'all' || tab === 'products') && results.products?.length > 0 && (
            <section>
              {tab === 'all' && <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Package size={18} /> Products</h3>}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.products.map((product: any) => <ProductCard key={product.id} product={product} />)}
              </div>
            </section>
          )}

          {!loading && !results.creatives?.length && !results.posts?.length && !results.products?.length && q && (
            <div className="text-center py-20">
              <SearchIcon className="w-16 h-16 text-stone-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No results found</h3>
              <p className="text-stone-500">Try different keywords or browse categories</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>}>
      <SearchContent />
    </Suspense>
  );
}
