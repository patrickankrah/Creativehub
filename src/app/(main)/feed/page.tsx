'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { useInfiniteScroll } from '@/lib/hooks';
import PostCard from '@/components/feed/PostCard';
import { Loader2, SlidersHorizontal, TrendingUp, Clock, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PostData } from '@/types';

const CATEGORIES = [
  { value: '', label: 'All' },
  { value: 'PHOTOGRAPHER', label: 'Photography' },
  { value: 'GRAPHIC_DESIGNER', label: 'Graphic Design' },
  { value: 'ILLUSTRATOR', label: 'Illustration' },
  { value: 'MOTION_DESIGNER', label: 'Motion' },
  { value: 'PAINTER', label: 'Painting' },
  { value: 'VIDEOGRAPHER', label: 'Video' },
  { value: 'FASHION_DESIGNER', label: 'Fashion' },
  { value: 'ANIMATOR', label: 'Animation' },
  { value: 'CONTENT_CREATOR', label: 'Content' },
];

const SORT_OPTIONS = [
  { value: 'latest', label: 'Latest', icon: Clock },
  { value: 'popular', label: 'Popular', icon: TrendingUp },
  { value: 'featured', label: 'Featured', icon: Star },
];

export default function FeedPage() {
  const searchParams = useSearchParams();
  const [posts, setPosts] = useState<PostData[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sort, setSort] = useState('latest');
  const [viewMode, setViewMode] = useState<'feed' | 'grid'>('feed');

  const fetchPosts = useCallback(async (pageNum: number, reset = false) => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ page: String(pageNum), pageSize: '12', sortBy: sort });
      if (category) params.set('category', category);

      const res = await fetch(`/api/feed?${params}`);
      const data = await res.json();

      if (data.success) {
        setPosts((prev) => (reset ? data.data.items : [...prev, ...data.data.items]));
        setHasMore(data.data.page < data.data.totalPages);
      }
    } catch (err) {
      console.error('Feed fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [category, sort]);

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
      {/* Filters bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors',
                category === cat.value
                  ? 'bg-brand-500 text-white'
                  : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sort and View */}
        <div className="flex items-center gap-2">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSort(opt.value)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                sort === opt.value
                  ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-900'
                  : 'text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800'
              )}
            >
              <opt.icon size={14} />
              <span className="hidden sm:inline">{opt.label}</span>
            </button>
          ))}
          <div className="w-px h-6 bg-stone-200 dark:bg-stone-700 mx-1" />
          <button
            onClick={() => setViewMode(viewMode === 'feed' ? 'grid' : 'feed')}
            className="p-2 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>
      </div>

      {/* Posts */}
      {posts.length === 0 && !loading ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-stone-100 dark:bg-stone-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="w-8 h-8 text-stone-400" />
          </div>
          <h3 className="text-lg font-semibold text-stone-900 dark:text-white mb-2">No posts yet</h3>
          <p className="text-stone-500">Be the first to share something amazing</p>
        </div>
      ) : (
        <div
          className={cn(
            viewMode === 'grid'
              ? 'columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4'
              : 'max-w-2xl mx-auto space-y-6'
          )}
        >
          {posts.map((post) => (
            <PostCard key={post.id} post={post} variant={viewMode === 'grid' ? 'grid' : 'feed'} />
          ))}
        </div>
      )}

      {/* Infinite scroll sentinel */}
      <div ref={sentinelRef} className="flex justify-center py-8">
        {loading && <Loader2 className="w-6 h-6 animate-spin text-brand-500" />}
      </div>
    </div>
  );
}
