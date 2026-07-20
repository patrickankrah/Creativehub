'use client';

import Link from 'next/link';
import {
  Camera, Music, Palette, Film, Brush, Video, PenTool,
  Headphones, Shirt, Clapperboard, Hammer, PartyPopper,
  Sparkles, Users, MoreHorizontal,
} from 'lucide-react';

const CATEGORIES = [
  { slug: 'PHOTOGRAPHER', label: 'Photography', icon: Camera, color: 'from-blue-500 to-blue-600', count: '2.4K' },
  { slug: 'DJ', label: 'DJs & Music', icon: Music, color: 'from-purple-500 to-purple-600', count: '890' },
  { slug: 'GRAPHIC_DESIGNER', label: 'Graphic Design', icon: Palette, color: 'from-brand-500 to-brand-600', count: '3.1K' },
  { slug: 'MOTION_DESIGNER', label: 'Motion Design', icon: Film, color: 'from-pink-500 to-pink-600', count: '1.2K' },
  { slug: 'PAINTER', label: 'Painting', icon: Brush, color: 'from-amber-500 to-amber-600', count: '1.8K' },
  { slug: 'VIDEOGRAPHER', label: 'Videography', icon: Video, color: 'from-red-500 to-red-600', count: '1.5K' },
  { slug: 'ILLUSTRATOR', label: 'Illustration', icon: PenTool, color: 'from-teal-500 to-teal-600', count: '2.7K' },
  { slug: 'MUSIC_PRODUCER', label: 'Music Production', icon: Headphones, color: 'from-indigo-500 to-indigo-600', count: '670' },
  { slug: 'FASHION_DESIGNER', label: 'Fashion Design', icon: Shirt, color: 'from-rose-500 to-rose-600', count: '980' },
  { slug: 'ANIMATOR', label: 'Animation', icon: Clapperboard, color: 'from-cyan-500 to-cyan-600', count: '1.1K' },
  { slug: 'CRAFTSMAN', label: 'Craftsmanship', icon: Hammer, color: 'from-stone-500 to-stone-600', count: '540' },
  { slug: 'EVENT_DECORATOR', label: 'Event Decoration', icon: PartyPopper, color: 'from-emerald-500 to-emerald-600', count: '420' },
  { slug: 'MAKEUP_ARTIST', label: 'Makeup Artistry', icon: Sparkles, color: 'from-fuchsia-500 to-fuchsia-600', count: '760' },
  { slug: 'CONTENT_CREATOR', label: 'Content Creation', icon: Users, color: 'from-orange-500 to-orange-600', count: '2.0K' },
  { slug: 'OTHER', label: 'Other', icon: MoreHorizontal, color: 'from-stone-400 to-stone-500', count: '310' },
];

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display font-bold text-stone-900 dark:text-white mb-3">Browse Categories</h1>
        <p className="text-lg text-stone-500 max-w-2xl mx-auto">
          Discover talented creatives across 15 categories
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/feed?category=${cat.slug}`}
            className="group relative overflow-hidden rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 hover:shadow-lg transition-all hover:-translate-y-0.5"
          >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <cat.icon className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-stone-900 dark:text-white mb-1">{cat.label}</h3>
            <p className="text-sm text-stone-500">{cat.count} creatives</p>
            <div className="absolute top-4 right-4 text-xs font-medium text-stone-400 group-hover:text-brand-500 transition-colors">
              Explore →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
