'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { User, Camera, Globe, Bell, Lock, Palette, Save, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

type Tab = 'profile' | 'account' | 'notifications' | 'privacy';

export default function SettingsPage() {
  const { data: session } = useSession();
  const [tab, setTab] = useState<Tab>('profile');
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({
    name: session?.user?.name || '',
    bio: '',
    tagline: '',
    location: '',
    website: '',
    skills: '',
  });

  const handleSave = async () => {
    setSaving(true);
    try {
      // Save profile API call
      await new Promise((r) => setTimeout(r, 1000));
      toast.success('Settings saved');
    } catch {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'account', label: 'Account', icon: Lock },
    { key: 'notifications', label: 'Notifications', icon: Bell },
    { key: 'privacy', label: 'Privacy', icon: Globe },
  ];

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white mb-6">Settings</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar tabs */}
        <div className="lg:w-56 flex lg:flex-col gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key as Tab)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
                tab === t.key ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/10' : 'text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800'
              )}
            >
              <t.icon size={18} />
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 card p-6">
          {tab === 'profile' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Profile Information</h3>
                {/* Avatar */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-stone-200 dark:bg-stone-700 overflow-hidden relative group">
                    {session?.user?.image ? (
                      <img src={session.user.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-stone-400">
                        {session?.user?.name?.[0]}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                      <Camera size={20} className="text-white" />
                    </div>
                  </div>
                  <div>
                    <button className="btn-outline text-sm">Change Photo</button>
                    <p className="text-xs text-stone-400 mt-1">JPG, PNG. Max 5MB.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Display Name</label>
                    <input type="text" value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Tagline</label>
                    <input type="text" value={profile.tagline} onChange={(e) => setProfile((p) => ({ ...p, tagline: e.target.value }))} placeholder="A short description of what you do" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Bio</label>
                    <textarea value={profile.bio} onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))} rows={4} placeholder="Tell the world about yourself..." className="input-field resize-none" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Location</label>
                      <input type="text" value={profile.location} onChange={(e) => setProfile((p) => ({ ...p, location: e.target.value }))} placeholder="Accra, Ghana" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Website</label>
                      <input type="url" value={profile.website} onChange={(e) => setProfile((p) => ({ ...p, website: e.target.value }))} placeholder="https://yoursite.com" className="input-field" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Skills (comma-separated)</label>
                    <input type="text" value={profile.skills} onChange={(e) => setProfile((p) => ({ ...p, skills: e.target.value }))} placeholder="UI Design, Branding, Illustration" className="input-field" />
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-stone-200 dark:border-stone-700">
                <button onClick={handleSave} disabled={saving} className="btn-brand">
                  {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {tab === 'account' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Account Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Email</label>
                  <input type="email" value={session?.user?.email || ''} readOnly className="input-field bg-stone-50 dark:bg-stone-800" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">New Password</label>
                  <input type="password" placeholder="••••••••" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Confirm Password</label>
                  <input type="password" placeholder="••••••••" className="input-field" />
                </div>
              </div>
              <div className="pt-4 border-t border-stone-200 dark:border-stone-700">
                <button className="btn-brand"><Save size={18} /> Update Password</button>
              </div>
              <div className="pt-6 border-t border-red-200 dark:border-red-900">
                <h4 className="font-medium text-red-600 mb-2">Danger Zone</h4>
                <p className="text-sm text-stone-500 mb-3">Once you delete your account, there is no going back.</p>
                <button className="px-4 py-2 rounded-lg border border-red-300 text-red-600 text-sm font-medium hover:bg-red-50 transition-colors">Delete Account</button>
              </div>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Notification Preferences</h3>
              {[
                { label: 'New followers', desc: 'When someone follows your profile' },
                { label: 'Likes on your work', desc: 'When someone likes your posts' },
                { label: 'Comments', desc: 'When someone comments on your work' },
                { label: 'New orders', desc: 'When you receive a new order' },
                { label: 'Messages', desc: 'When you receive a direct message' },
                { label: 'Marketing emails', desc: 'News, features, and product updates' },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center justify-between py-3 border-b border-stone-100 dark:border-stone-800 last:border-0">
                  <div>
                    <div className="font-medium text-sm">{pref.label}</div>
                    <div className="text-xs text-stone-500">{pref.desc}</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-stone-200 peer-focus:ring-2 peer-focus:ring-brand-500/30 rounded-full peer peer-checked:bg-brand-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {tab === 'privacy' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Privacy Settings</h3>
              {[
                { label: 'Public profile', desc: 'Allow anyone to view your profile' },
                { label: 'Show in search', desc: 'Allow your profile to appear in search results' },
                { label: 'Show activity status', desc: 'Let others see when you are online' },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center justify-between py-3 border-b border-stone-100 dark:border-stone-800 last:border-0">
                  <div>
                    <div className="font-medium text-sm">{pref.label}</div>
                    <div className="text-xs text-stone-500">{pref.desc}</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-stone-200 peer-focus:ring-2 peer-focus:ring-brand-500/30 rounded-full peer peer-checked:bg-brand-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
