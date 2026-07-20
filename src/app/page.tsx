'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useSession } from 'next-auth/react';
import { CATEGORY_LABELS, CATEGORY_ICONS } from '@/types';
import {
  ArrowRight, Sparkles, TrendingUp, Shield, Globe2, Palette,
  Camera, Music, Scissors, Play, Zap, Star,
} from 'lucide-react';

export default function LandingPage() {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen">
      {/* ─── Nav ─────────────────────────────────────── */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/60 backdrop-blur-2xl border-b border-surface-200/40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <span className="text-white font-display font-bold text-sm">CH</span>
            </div>
            <span className="font-display font-bold text-xl">Creative<span className="text-brand-500">Hub</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/explore" className="text-sm font-medium text-surface-600 hover:text-surface-900 transition-colors">Explore</Link>
            <Link href="/marketplace" className="text-sm font-medium text-surface-600 hover:text-surface-900 transition-colors">Marketplace</Link>
            <Link href="/categories" className="text-sm font-medium text-surface-600 hover:text-surface-900 transition-colors">Categories</Link>
          </div>
          <div className="flex items-center gap-3">
            {session ? (
               <Link href="/feed" className="btn-brand py-2.5 px-5 text-sm">Go to Feed</Link>
            ) : (
              <>
                <Link href="/login" className="btn-ghost text-sm">Sign In</Link>
                <Link href="/register" className="btn-brand py-2.5 px-5 text-sm">Get Started</Link>
              </>
          )}
          </div>
        </div>
      </nav>

      {/* ─── Hero ────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover -z-10"
        >
         <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-white/30 dark:bg-stone-950/30 -z-10" />
        {/* Decorative elements */}
        <div className="absolute top-20 right-[15%] w-72 h-72 bg-brand-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 left-[10%] w-56 h-56 bg-accent-teal/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-40 left-[20%] w-40 h-40 bg-accent-violet/8 rounded-full blur-2xl animate-float" style={{ animationDelay: '1.5s' }} />

        <div className="max-w-7xl mx-auto relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-50 border border-brand-200 rounded-full mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4 text-brand-500" />
              <span className="text-sm font-medium text-brand-700">The creative economy starts here</span>
            </div>

            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-surface-900 leading-[1.08] animate-fade-in">
              Where Creativity
              <br />
              Meets{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-accent-coral to-accent-violet">
                  Opportunity
                </span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 8C50 2 120 2 150 6C180 10 250 4 298 8" stroke="#e85d2f" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.4" />
                </svg>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-surface-600 mt-6 leading-relaxed max-w-2xl animate-fade-in animate-stagger-1">
              Showcase your portfolio. Sell digital products. Book clients. Build your creative
              brand — all in one beautifully designed platform built for creators, by creators.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8 animate-fade-in animate-stagger-2">
              <Link href="/register" className="btn-brand py-3.5 px-8 text-base shadow-lg shadow-brand-500/25 hover:shadow-xl hover:shadow-brand-500/30">
                Join as a Creative <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/explore" className="btn-outline py-3.5 px-8 text-base">
                Explore Work
              </Link>
            </div>

            <div className="flex items-center gap-6 mt-10 animate-fade-in animate-stagger-3">
              <div className="flex -space-x-2">
                {['#e85d2f', '#2EC4B6', '#7C3AED', '#FFD166', '#38BDF8'].map((color, i) => (
                  <div key={i} className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: color, zIndex: 5 - i }}>
                    {['JD', 'AK', 'MR', 'LS', 'TC'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-accent-gold fill-accent-gold" />)}
                </div>
                <p className="text-sm text-surface-500 mt-0.5">Loved by <strong className="text-surface-700">10,000+</strong> creatives</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Categories Carousel ─────────────────────── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-surface-900">Every Kind of Creative</h2>
            <p className="text-surface-600 mt-3 max-w-xl mx-auto">From photographers to animators, fashion designers to DJs — find your tribe.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-4">
            {(Object.entries(CATEGORY_LABELS) as [string, string][]).slice(0, 10).map(([key, label]) => (
              <Link key={key} href={`/categories?c=${key}`}
                className="group flex flex-col items-center gap-3 p-6 rounded-2xl border border-surface-200
                           hover:border-brand-300 hover:bg-brand-50/50 transition-all duration-300 hover:-translate-y-1">
                <span className="text-3xl">{(CATEGORY_ICONS as any)[key]}</span>
                <span className="text-sm font-medium text-surface-700 group-hover:text-brand-700 text-center">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features Grid ───────────────────────────── */}
      <section className="py-20 px-6 gradient-mesh">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-surface-900">Everything You Need to Thrive</h2>
            <p className="text-surface-600 mt-3 max-w-xl mx-auto">Tools built for the modern creative economy.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Palette, title: 'Stunning Portfolios', desc: 'Beautiful, customizable profiles that showcase your best work with masonry layouts and rich media support.', color: 'from-brand-500 to-brand-600' },
              { icon: TrendingUp, title: 'Built-in Marketplace', desc: 'Sell digital assets, physical products, and book services directly. Accept payments from Stripe, Paystack, and Mobile Money.', color: 'from-accent-teal to-emerald-500' },
              { icon: Globe2, title: 'Global Reach', desc: 'Get discovered by clients worldwide. Smart search, categories, and curated feeds put your work in front of the right audience.', color: 'from-accent-violet to-purple-600' },
              { icon: Zap, title: 'Real-time Messaging', desc: 'Connect instantly with clients and collaborators. Negotiate, share files, and finalize projects — all in one place.', color: 'from-accent-gold to-amber-500' },
              { icon: Shield, title: 'Secure Payments', desc: 'Multiple payment gateways including MTN MoMo, Telecel Cash, and AirtelTigo Cash for the African market.', color: 'from-accent-sky to-blue-500' },
              { icon: Play, title: 'Analytics Dashboard', desc: 'Track views, engagement, earnings, and growth. Make data-driven decisions to grow your creative business.', color: 'from-accent-coral to-rose-500' },
            ].map((feature, i) => (
              <div key={i} className="card-elevated p-8 group">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color}
                                flex items-center justify-center shadow-lg mb-5
                                group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-semibold text-lg text-surface-900">{feature.title}</h3>
                <p className="text-surface-600 text-sm mt-2 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─────────────────────────────── */}
      <section className="py-24 px-6 bg-surface-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-20 w-40 h-40 bg-brand-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-20 w-60 h-60 bg-accent-violet rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
            Ready to Share Your Craft with the World?
          </h2>
          <p className="text-surface-400 text-lg mt-5 leading-relaxed">
            Join thousands of creatives who are building their brand, growing their audience,
            and earning from their passion on CreativeHub.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link href="/register" className="btn-brand py-3.5 px-10 text-base bg-white text-surface-900 hover:bg-surface-100">
              Start Free Today <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/explore" className="btn-outline py-3.5 px-10 text-base border-surface-600 text-surface-300 hover:border-white hover:text-white hover:bg-white/5">
              Browse Creatives
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Footer ──────────────────────────────────── */}
      <footer className="bg-surface-950 text-surface-400 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
                  <span className="text-white font-display font-bold text-xs">CH</span>
                </div>
                <span className="font-display font-bold text-lg text-white">CreativeHub</span>
              </div>
              <p className="text-sm leading-relaxed">Where creativity meets opportunity. Built for creators, by creators.</p>
            </div>
            {[
              { title: 'Platform', links: ['Explore', 'Marketplace', 'Categories', 'Pricing'] },
              { title: 'Creatives', links: ['Join as Creative', 'Sell Products', 'Portfolio', 'Analytics'] },
              { title: 'Company', links: ['About', 'Blog', 'Support', 'Terms', 'Privacy'] },
            ].map((section) => (
              <div key={section.title}>
                <h4 className="font-display font-semibold text-white text-sm mb-4">{section.title}</h4>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-sm hover:text-white transition-colors">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-14 pt-8 border-t border-surface-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm">&copy; {new Date().getFullYear()} CreativeHub. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-sm hover:text-white transition-colors">Twitter</Link>
              <Link href="#" className="text-sm hover:text-white transition-colors">Instagram</Link>
              <Link href="#" className="text-sm hover:text-white transition-colors">LinkedIn</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
