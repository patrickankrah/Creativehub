'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useClickOutside, useDebouncedValue } from '@/lib/hooks';
import { useUIStore, useNotificationStore, useCartStore } from '@/lib/store';
import { cn, getInitials, stringToColor } from '@/lib/utils';
import ThemeToggle from '@/components/ui/ThemeToggle';
import {
  Search, Bell, MessageCircle, ShoppingBag, Plus, Menu, X,
  User, Settings, LogOut, LayoutDashboard, Heart, Bookmark, ChevronDown,
} from 'lucide-react';

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const debouncedSearch = useDebouncedValue(searchQuery, 300);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const { unreadCount: notifCount } = useNotificationStore();
  const cartItemCount = useCartStore((s) => s.itemCount());

  useClickOutside(userMenuRef, () => setShowUserMenu(false));

  const user = session?.user;
  const isCreative = user?.role === 'CREATIVE';
  const isAdmin = user?.role === 'ADMIN';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setShowSearch(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-surface-200/60">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600
                            flex items-center justify-center shadow-lg shadow-brand-500/20
                            group-hover:shadow-brand-500/40 transition-shadow">
              <span className="text-white font-display font-bold text-sm">CH</span>
            </div>
            <span className="font-display font-bold text-xl text-surface-900 hidden sm:block">
              Creative<span className="text-brand-500">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { href: '/feed', label: 'Feed' },
              { href: '/explore', label: 'Explore' },
              { href: '/marketplace', label: 'Marketplace' },
              { href: '/categories', label: 'Categories' },
            ].map((link) => (
              <Link key={link.href} href={link.href}
                className="px-3 py-2 text-sm font-medium text-surface-600 hover:text-surface-900
                           rounded-lg hover:bg-surface-100 transition-all">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search creatives, products, ideas..."
                className="w-full pl-10 pr-4 py-2.5 bg-surface-100 border-0 rounded-xl text-sm
                           placeholder:text-surface-400 focus:outline-none focus:ring-2
                           focus:ring-brand-500/20 focus:bg-white transition-all"
              />
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-1">
            {/* Mobile Search */}
            <button onClick={() => setShowSearch(!showSearch)}
              className="lg:hidden btn-ghost p-2.5 rounded-xl">
              <Search className="w-5 h-5" />
            </button>

            {/* Theme toggle */}
            <ThemeToggle />

            {user ? (
              <>
                {/* Create Button */}
                {isCreative && (
                  <Link href="/dashboard/portfolio" className="btn-brand py-2 px-4 text-sm hidden sm:flex">
                    <Plus className="w-4 h-4" /> Create
                  </Link>
                )}

                {/* Notifications */}
                <Link href="/notifications" className="btn-ghost p-2.5 rounded-xl relative">
                  <Bell className="w-5 h-5" />
                  {notifCount > 0 && (
                    <span className="absolute top-1 right-1 w-4.5 h-4.5 bg-accent-coral text-white
                                     text-[10px] font-bold rounded-full flex items-center justify-center">
                      {notifCount > 9 ? '9+' : notifCount}
                    </span>
                  )}
                </Link>

                {/* Messages */}
                <Link href="/messages" className="btn-ghost p-2.5 rounded-xl hidden sm:flex">
                  <MessageCircle className="w-5 h-5" />
                </Link>

                {/* Cart */}
                <Link href="/marketplace" className="btn-ghost p-2.5 rounded-xl relative">
                  <ShoppingBag className="w-5 h-5" />
                  {cartItemCount > 0 && (
                    <span className="absolute top-1 right-1 w-4.5 h-4.5 bg-brand-500 text-white
                                     text-[10px] font-bold rounded-full flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </Link>

                {/* User Menu */}
                <div className="relative" ref={userMenuRef}>
                  <button onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-xl
                               hover:bg-surface-100 transition-all">
                    {user.image ? (
                      <Image src={user.image} alt="" width={32} height={32} className="avatar w-8 h-8" />
                    ) : (
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: stringToColor(user.name || user.email || '') }}>
                        {getInitials(user.name)}
                      </div>
                    )}
                    <ChevronDown className={cn('w-3.5 h-3.5 text-surface-400 transition-transform',
                      showUserMenu && 'rotate-180')} />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl
                                    shadow-surface-200/50 border border-surface-200/60 py-2 animate-slide-down">
                      <div className="px-4 py-3 border-b border-surface-100">
                        <p className="font-medium text-sm text-surface-900">{user.name}</p>
                        <p className="text-xs text-surface-500 truncate">{user.email}</p>
                      </div>
                      <div className="py-1">
                        {isCreative && (
                          <Link href="/dashboard" onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-700
                                       hover:bg-surface-50 transition-colors">
                            <LayoutDashboard className="w-4 h-4" /> Dashboard
                          </Link>
                        )}
                        {isAdmin && (
                          <Link href="/admin" onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-700
                                       hover:bg-surface-50 transition-colors">
                            <LayoutDashboard className="w-4 h-4" /> Admin Panel
                          </Link>
                        )}
                        <Link href="/saved" onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-700
                                     hover:bg-surface-50 transition-colors">
                          <Bookmark className="w-4 h-4" /> Saved
                        </Link>
                        <Link href="/dashboard/settings" onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-700
                                     hover:bg-surface-50 transition-colors">
                          <Settings className="w-4 h-4" /> Settings
                        </Link>
                      </div>
                      <div className="border-t border-surface-100 pt-1">
                        <button onClick={() => signOut({ callbackUrl: '/' })}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600
                                     hover:bg-red-50 w-full transition-colors">
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" className="btn-ghost text-sm">Sign In</Link>
                <Link href="/register" className="btn-brand py-2 px-5 text-sm">Join Free</Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="md:hidden btn-ghost p-2.5 rounded-xl">
              {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {showSearch && (
        <div className="lg:hidden border-t border-surface-200 bg-white p-4 animate-slide-down">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..." autoFocus
              className="input-field pl-10" />
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="md:hidden border-t border-surface-200 bg-white animate-slide-down">
          <div className="px-4 py-3 space-y-1">
            {[
              { href: '/feed', label: 'Feed' },
              { href: '/explore', label: 'Explore' },
              { href: '/marketplace', label: 'Marketplace' },
              { href: '/categories', label: 'Categories' },
              { href: '/messages', label: 'Messages' },
            ].map((link) => (
              <Link key={link.href} href={link.href}
                onClick={() => setShowMobileMenu(false)}
                className="block px-3 py-2.5 text-sm font-medium text-surface-700 rounded-lg hover:bg-surface-50">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}