'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { PostData } from '@/types';
import { cn, timeAgo, formatNumber, getInitials, stringToColor } from '@/lib/utils';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Eye, BadgeCheck } from 'lucide-react';
import toast from 'react-hot-toast';

interface PostCardProps {
  post: PostData;
  variant?: 'feed' | 'grid' | 'masonry';
  onUpdate?: (id: string, data: Partial<PostData>) => void;
}

export default function PostCard({ post, variant = 'feed', onUpdate }: PostCardProps) {
  const { data: session } = useSession();
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [isSaved, setIsSaved] = useState(post.isSaved || false);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [imageLoaded, setImageLoaded] = useState(false);

  const primaryMedia = post.media[0];
  const user = post.user;
  const profile = user.creativeProfile;

  const handleLike = async () => {
    if (!session?.user) return toast.error('Sign in to like posts');
    const newLiked = !isLiked;
    setIsLiked(newLiked);
    setLikeCount((c) => c + (newLiked ? 1 : -1));

    try {
      await fetch('/api/feed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'like', postId: post.id }),
      });
    } catch {
      setIsLiked(!newLiked);
      setLikeCount((c) => c + (newLiked ? -1 : 1));
    }
  };

  const handleSave = async () => {
    if (!session?.user) return toast.error('Sign in to save posts');
    setIsSaved(!isSaved);
    try {
      await fetch('/api/feed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'save', postId: post.id }),
      });
      toast.success(isSaved ? 'Removed from saved' : 'Saved!');
    } catch {
      setIsSaved(isSaved);
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(`${window.location.origin}/post/${post.slug}`);
    toast.success('Link copied!');
  };

  if (variant === 'masonry' || variant === 'grid') {
    return (
      <div className="group relative card overflow-hidden animate-masonry-in">
        {/* Image */}
        <Link href={`/creative/${profile?.slug || user.id}`} className="block relative overflow-hidden">
          {primaryMedia && (
            <div className="relative aspect-auto">
              <Image
                src={primaryMedia.url}
                alt={post.title}
                width={primaryMedia.width || 600}
                height={primaryMedia.height || 400}
                className={cn('w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105',
                  !imageLoaded && 'blur-sm')}
                onLoad={() => setImageLoaded(true)}
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0
                              opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-display font-semibold text-sm line-clamp-2">{post.title}</h3>
                  <div className="flex items-center gap-3 mt-2 text-white/80 text-xs">
                    <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" />{formatNumber(likeCount)}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{formatNumber(post.viewCount)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Link>

        {/* Footer */}
        <div className="p-3 flex items-center justify-between">
          <Link href={`/creative/${profile?.slug || user.id}`} className="flex items-center gap-2">
            {user.image ? (
              <Image src={user.image} alt="" width={24} height={24} className="rounded-full w-6 h-6" />
            ) : (
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
                style={{ backgroundColor: stringToColor(user.name || '') }}>
                {getInitials(user.name)}
              </div>
            )}
            <span className="text-xs font-medium text-surface-700 truncate max-w-[120px]">
              {profile?.displayName || user.name}
            </span>
            {profile?.isVerified && <BadgeCheck className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />}
          </Link>
          <div className="flex items-center gap-1">
            <button onClick={handleLike} className={cn('p-1.5 rounded-lg transition-colors',
              isLiked ? 'text-accent-coral' : 'text-surface-400 hover:text-accent-coral')}>
              <Heart className={cn('w-4 h-4', isLiked && 'fill-current')} />
            </button>
            <button onClick={handleSave} className={cn('p-1.5 rounded-lg transition-colors',
              isSaved ? 'text-brand-500' : 'text-surface-400 hover:text-brand-500')}>
              <Bookmark className={cn('w-4 h-4', isSaved && 'fill-current')} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Feed variant (full-width card)
  return (
    <article className="card overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between">
        <Link href={`/creative/${profile?.slug || user.id}`} className="flex items-center gap-3">
          {user.image ? (
            <Image src={user.image} alt="" width={40} height={40} className="avatar w-10 h-10" />
          ) : (
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ backgroundColor: stringToColor(user.name || '') }}>
              {getInitials(user.name)}
            </div>
          )}
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-medium text-sm text-surface-900">
                {profile?.displayName || user.name}
              </span>
              {profile?.isVerified && <BadgeCheck className="w-4 h-4 text-brand-500" />}
            </div>
            <p className="text-xs text-surface-500">{timeAgo(post.createdAt)}</p>
          </div>
        </Link>
        <button className="btn-ghost p-2 rounded-lg"><MoreHorizontal className="w-4 h-4" /></button>
      </div>

      {/* Media */}
      {primaryMedia && (
        <div className="relative bg-surface-100">
          <Image
            src={primaryMedia.url}
            alt={post.title}
            width={primaryMedia.width || 800}
            height={primaryMedia.height || 600}
            className="w-full h-auto max-h-[600px] object-contain"
          />
          {post.media.length > 1 && (
            <div className="absolute top-3 right-3 badge bg-black/60 text-white text-[11px]">
              1/{post.media.length}
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button onClick={handleLike}
              className={cn('flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isLiked ? 'text-accent-coral' : 'text-surface-600 hover:bg-surface-50')}>
              <Heart className={cn('w-5 h-5', isLiked && 'fill-current')} />
              {formatNumber(likeCount)}
            </button>
            <Link href={`/post/${post.slug}`}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium
                         text-surface-600 hover:bg-surface-50 transition-colors">
              <MessageCircle className="w-5 h-5" /> {formatNumber(post.commentCount)}
            </Link>
            <button onClick={handleShare}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium
                         text-surface-600 hover:bg-surface-50 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
          <button onClick={handleSave}
            className={cn('p-2 rounded-lg transition-colors',
              isSaved ? 'text-brand-500' : 'text-surface-400 hover:text-brand-500')}>
            <Bookmark className={cn('w-5 h-5', isSaved && 'fill-current')} />
          </button>
        </div>

        {/* Title & Description */}
        <h3 className="font-display font-semibold text-surface-900 mt-2">{post.title}</h3>
        {post.description && (
          <p className="text-sm text-surface-600 mt-1 line-clamp-2">{post.description}</p>
        )}

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {post.tags.slice(0, 5).map((tag) => (
              <Link key={tag} href={`/search?q=${tag}`}
                className="text-xs text-brand-600 hover:text-brand-700 font-medium">
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
