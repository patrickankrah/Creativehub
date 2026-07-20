'use client';

import { useState, useEffect, useCallback } from 'react';
import ProductCard from '@/components/product/ProductCard';
import { useCartStore } from '@/lib/store';
import {
  Search, SlidersHorizontal, X, ShoppingCart, Loader2, Package,
  ChevronDown,
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import type { ProductData } from '@/types';
import Link from 'next/link';

const TYPES = [
  { value: '', label: 'All Types' },
  { value: 'DIGITAL', label: 'Digital' },
  { value: 'PHYSICAL', label: 'Physical' },
  { value: 'SERVICE', label: 'Services' },
];

const SORT_OPTIONS = [
  { value: 'latest', label: 'Newest' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
];

export default function MarketplacePage() {
  const [products, setProducts] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [type, setType] = useState('');
  const [sort, setSort] = useState('latest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const cart = useCartStore();

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '12', sort });
      if (query) params.set('query', query);
      if (type) params.set('type', type);
      const res = await fetch(`/api/products?${params}`);
      const data = await res.json();
      if (data.success) {
        setProducts(data.data.items);
        setTotalPages(data.data.totalPages);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, sort, query, type]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-stone-900 dark:text-white">Marketplace</h1>
          <p className="text-stone-500 text-sm mt-1">Discover digital products, physical goods, and creative services</p>
        </div>
        <button onClick={() => setShowCart(true)} className="btn-outline relative">
          <ShoppingCart size={18} />
          Cart
          {cart.items.length > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-brand-500 text-white text-xs rounded-full flex items-center justify-center">
              {cart.items.length}
            </span>
          )}
        </button>
      </div>

      {/* Search and filters */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Search products..."
            className="input-field pl-10"
          />
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className={cn('btn-outline', showFilters && 'bg-stone-100 dark:bg-stone-800')}>
          <SlidersHorizontal size={18} />
          <span className="hidden sm:inline">Filters</span>
        </button>
      </div>

      {/* Filter bar */}
      {showFilters && (
        <div className="flex flex-wrap gap-3 mb-6 p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-stone-500 uppercase">Type:</span>
            {TYPES.map((t) => (
              <button key={t.value} onClick={() => { setType(t.value); setPage(1); }} className={cn('px-3 py-1.5 rounded-full text-xs font-medium transition-colors', type === t.value ? 'bg-brand-500 text-white' : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400')}>
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs font-medium text-stone-500 uppercase">Sort:</span>
            <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} className="text-sm bg-stone-100 dark:bg-stone-800 rounded-lg px-3 py-1.5 border-0 focus:ring-2 focus:ring-brand-500/30">
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
      )}

      {/* Products grid */}
      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <Package className="w-16 h-16 text-stone-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No products found</h3>
          <p className="text-stone-500">Try adjusting your filters or search term</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, i) => i + 1).slice(Math.max(0, page - 3), page + 2).map((p) => (
            <button key={p} onClick={() => setPage(p)} className={cn('w-10 h-10 rounded-lg text-sm font-medium transition-colors', p === page ? 'bg-brand-500 text-white' : 'bg-white dark:bg-stone-800 text-stone-600 hover:bg-stone-100')}>
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Cart sidebar */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowCart(false)} />
          <div className="relative w-full max-w-md bg-white dark:bg-stone-900 h-full overflow-y-auto animate-slide-up">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display font-bold">Cart ({cart.items.length})</h2>
                <button onClick={() => setShowCart(false)} className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"><X size={20} /></button>
              </div>

              {cart.items.length === 0 ? (
                <div className="text-center py-12"><ShoppingCart className="w-12 h-12 text-stone-300 mx-auto mb-3" /><p className="text-stone-500">Your cart is empty</p></div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.items.map((item) => (
                      <div key={item.productId} className="flex gap-3 p-3 rounded-xl bg-stone-50 dark:bg-stone-800">
                        <div className="w-16 h-16 rounded-lg bg-stone-200 overflow-hidden flex-shrink-0">
                          {item.image && <img src={item.image} alt="" className="w-full h-full object-cover" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm truncate">{item.title}</div>
                          <div className="text-xs text-stone-500">{item.creativeName}</div>
                          <div className="flex items-center justify-between mt-1">
                            <span className="font-semibold text-sm">{formatCurrency(item.price * item.quantity)}</span>
                            <button onClick={() => cart.removeItem(item.productId)} className="text-xs text-red-500 hover:text-red-600">Remove</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-stone-200 dark:border-stone-700 pt-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-medium">Total</span>
                      <span className="text-xl font-bold">{formatCurrency(cart.total())}</span>
                    </div>
                    <Link href="/checkout" onClick={() => setShowCart(false)} className="btn-brand w-full justify-center py-3">Checkout</Link>
                    <button onClick={() => cart.clearCart()} className="w-full text-sm text-stone-500 hover:text-red-500 mt-3 text-center">Clear Cart</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
