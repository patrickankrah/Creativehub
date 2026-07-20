'use client';
import { useState, useEffect, useCallback } from 'react';
import { useInfiniteScroll } from '@/lib/hooks';
import PostCard from '@/components/feed/PostCard';
import { Loader2, Search, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PostData } from '@/types';

const TRENDING = ['Photography', 'UI Design', 'Illustration', '3D Art', 'Animation', 'Branding'];

export default function ExplorePage() {
  const [posts, setPosts] = useState<PostData[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchPosts = useCallback(async (pageNum: number, reset = false) => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ page: String(pageNum), pageSize: '20', sortBy: 'popular' });
      if (search) params.set('q', search);
      const res = await fetch(`/api/feed?${params}`);
      const data = await res.json();
      if (data.success) {
        setPosts((prev) => (reset ? data.data.items : [...prev, ...data.data.items]));
        setHasMore(data.data.page < data.data.totalPages);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    setPage(1);
    fetchPosts(1, true);
  }, [fetchPosts]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      const next = page + 1;
      setPage(next);
      fetchPosts(next);
    }
  }, [loading, hasMore, page, fetchPosts]);

  const sentinelRef = useInfiniteScroll(loadMore, hasMore);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Search header */}
      <div className="mb-8">
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search creatives, projects, products..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
          />
        </div>
        {/* Trending tags */}
        <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
          <TrendingUp className="w-4 h-4 text-stone-400" />
          {TRENDING.map((tag) => (
            <button
              key={tag}
              onClick={() => setSearch(tag)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
                search === tag
                  ? 'bg-brand-500 text-white'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-brand-50 hover:text-brand-600'
              )}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
      {/* Masonry grid */}
      <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} variant="masonry" />
        ))}
      </div>
      <div ref={sentinelRef} className="flex justify-center py-8">
        {loading && <Loader2 className="w-6 h-6 animate-spin text-brand-500" />}
      </div>
    </div>
  );
}