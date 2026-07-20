'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import PostCard from '@/components/feed/PostCard';
import ProductCard from '@/components/product/ProductCard';
import {
  MapPin, LinkIcon, Calendar, Users, Image as ImageIcon,
  Package, Star, MessageSquare, UserPlus, UserCheck, Loader2,
  ExternalLink, BadgeCheck,
} from 'lucide-react';
import { cn, formatNumber, timeAgo } from '@/lib/utils';
import toast from 'react-hot-toast';
import type { PostData, ProductData } from '@/types';

type Tab = 'work' | 'products' | 'about';

interface ProfileData {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  createdAt: string;
  isFollowing?: boolean;
  _count: { followers: number; following: number; posts: number; };
  creativeProfile?: {
    bio: string;
    tagline: string;
    category: string;
    location: string;
    website: string;
    isVerified: boolean;
    socialLinks: Record<string, string>;
    skills: string[];
    posts: PostData[];
    products: ProductData[];
    _count: { reviews: number; };
    averageRating: number;
  };
}

export default function CreativeProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: session } = useSession();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>('work');
  const [followLoading, setFollowLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/users?slug=${slug}`);
        const data = await res.json();
        if (data.success) setProfile(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

  const handleFollow = async () => {
    if (!session || !profile) return;
    setFollowLoading(true);
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetUserId: profile.id }),
      });
      const data = await res.json();
      if (data.success) {
        setProfile((prev) =>
          prev ? {
            ...prev,
            isFollowing: data.data.action === 'followed',
            _count: {
              ...prev._count,
              followers: prev._count.followers + (data.data.action === 'followed' ? 1 : -1),
            },
          } : null
        );
        toast.success(data.data.action === 'followed' ? 'Following!' : 'Unfollowed');
      }
    } catch {
      toast.error('Failed');
    } finally {
      setFollowLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-2">Creative not found</h2>
        <p className="text-stone-500">This profile doesn&apos;t exist or has been removed.</p>
      </div>
    );
  }

  const cp = profile.creativeProfile;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden">
        {/* Banner */}
        <div className="h-40 sm:h-52 bg-gradient-to-br from-brand-500 via-brand-400 to-coral-400" />

        <div className="px-6 pb-6 -mt-16 sm:-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-6">
            {/* Avatar */}
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl border-4 border-white dark:border-stone-900 bg-stone-200 dark:bg-stone-700 overflow-hidden flex-shrink-0">
              {profile.image ? (
                <img src={profile.image} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-stone-400">
                  {profile.name[0]}
                </div>
              )}
            </div>

            <div className="flex-1 sm:mb-2">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white">{profile.name}</h1>
                {cp?.isVerified && <BadgeCheck className="w-6 h-6 text-brand-500" />}
              </div>
              {cp?.tagline && <p className="text-stone-500 text-sm">{cp.tagline}</p>}
              <div className="flex items-center gap-4 mt-2 text-sm text-stone-500">
                {cp?.location && (
                  <span className="flex items-center gap-1"><MapPin size={14} />{cp.location}</span>
                )}
                <span className="flex items-center gap-1"><Calendar size={14} />Joined {timeAgo(profile.createdAt)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              {session?.user?.id !== profile.id && (
                <>
                  <button onClick={handleFollow} disabled={followLoading} className={cn('btn-brand', profile.isFollowing && '!bg-stone-200 !text-stone-700 dark:!bg-stone-700 dark:!text-stone-200')}>
                    {followLoading ? <Loader2 size={16} className="animate-spin" /> : profile.isFollowing ? <><UserCheck size={16} /> Following</> : <><UserPlus size={16} /> Follow</>}
                  </button>
                  <button className="btn-outline">
                    <MessageSquare size={16} /> Message
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 text-sm">
            <div><span className="font-bold text-stone-900 dark:text-white">{formatNumber(profile._count.followers)}</span> <span className="text-stone-500">followers</span></div>
            <div><span className="font-bold text-stone-900 dark:text-white">{formatNumber(profile._count.following)}</span> <span className="text-stone-500">following</span></div>
            <div><span className="font-bold text-stone-900 dark:text-white">{formatNumber(profile._count.posts)}</span> <span className="text-stone-500">works</span></div>
            {cp && cp._count.reviews > 0 && (
              <div className="flex items-center gap-1">
                <Star size={14} className="text-gold-500 fill-gold-500" />
                <span className="font-bold text-stone-900 dark:text-white">{cp.averageRating?.toFixed(1)}</span>
                <span className="text-stone-500">({cp._count.reviews})</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mt-6 border-b border-stone-200 dark:border-stone-800">
        {[
          { key: 'work', label: 'Work', icon: ImageIcon },
          { key: 'products', label: 'Products', icon: Package },
          { key: 'about', label: 'About', icon: Star },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as Tab)}
            className={cn(
              'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors',
              tab === t.key
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-stone-500 hover:text-stone-700'
            )}
          >
            <t.icon size={16} />
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="mt-6">
        {tab === 'work' && (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {(cp?.posts || []).map((post: PostData) => (
              <PostCard key={post.id} post={post} variant="grid" />
            ))}
            {(!cp?.posts || cp.posts.length === 0) && (
              <p className="text-stone-500 text-center py-12 col-span-full">No work posted yet</p>
            )}
          </div>
        )}

        {tab === 'products' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(cp?.products || []).map((product: ProductData) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {(!cp?.products || cp.products.length === 0) && (
              <p className="text-stone-500 text-center py-12 col-span-full">No products listed yet</p>
            )}
          </div>
        )}

        {tab === 'about' && cp && (
          <div className="max-w-2xl space-y-6">
            {cp.bio && (
              <div>
                <h3 className="font-semibold mb-2 text-stone-900 dark:text-white">About</h3>
                <p className="text-stone-600 dark:text-stone-400 whitespace-pre-wrap">{cp.bio}</p>
              </div>
            )}
            {cp.skills?.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2 text-stone-900 dark:text-white">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {cp.skills.map((skill: string) => (
                    <span key={skill} className="px-3 py-1.5 rounded-full text-xs font-medium bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {cp.website && (
              <a href={cp.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-brand-500 hover:text-brand-600 text-sm">
                <LinkIcon size={14} />
                {cp.website.replace(/^https?:\/\//, '')}
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
