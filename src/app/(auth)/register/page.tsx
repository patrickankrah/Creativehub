'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Mail, Lock, User, Loader2, Palette, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const CATEGORIES = [
  'PHOTOGRAPHER', 'DJ', 'GRAPHIC_DESIGNER', 'MOTION_DESIGNER', 'PAINTER',
  'VIDEOGRAPHER', 'ILLUSTRATOR', 'MUSIC_PRODUCER', 'FASHION_DESIGNER',
  'ANIMATOR', 'CRAFTSMAN', 'EVENT_DECORATOR', 'MAKEUP_ARTIST', 'CONTENT_CREATOR', 'OTHER',
] as const;

const CATEGORY_LABELS: Record<string, string> = {
  PHOTOGRAPHER: 'Photographer', DJ: 'DJ', GRAPHIC_DESIGNER: 'Graphic Designer',
  MOTION_DESIGNER: 'Motion Designer', PAINTER: 'Painter', VIDEOGRAPHER: 'Videographer',
  ILLUSTRATOR: 'Illustrator', MUSIC_PRODUCER: 'Music Producer',
  FASHION_DESIGNER: 'Fashion Designer', ANIMATOR: 'Animator', CRAFTSMAN: 'Craftsman',
  EVENT_DECORATOR: 'Event Decorator', MAKEUP_ARTIST: 'Makeup Artist',
  CONTENT_CREATOR: 'Content Creator', OTHER: 'Other',
};

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<'CONSUMER' | 'CREATIVE'>('CONSUMER');
  const [category, setCategory] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    if (role === 'CREATIVE' && step === 2) {
      setStep(3);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role, category: role === 'CREATIVE' ? category : undefined }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Registration failed');
        return;
      }

      toast.success('Account created!');
      const result = await signIn('credentials', { email, password, redirect: false });
      if (result?.ok) {
        router.push(role === 'CREATIVE' ? '/dashboard' : '/feed');
      }
    } catch {
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="lg:hidden text-center mb-8">
        <h1 className="text-2xl font-display font-bold text-brand-600">CreativeHub</h1>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].slice(0, role === 'CREATIVE' ? 3 : 2).map((s) => (
          <div key={s} className={cn('h-1 rounded-full flex-1 transition-colors', step >= s ? 'bg-brand-500' : 'bg-stone-200 dark:bg-stone-700')} />
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Role selection */}
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-display font-bold text-stone-900 dark:text-white mb-2">Join CreativeHub</h2>
            <p className="text-stone-500 mb-6">How do you want to use CreativeHub?</p>

            <div className="space-y-3 mb-6">
              <button
                type="button"
                onClick={() => setRole('CONSUMER')}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  role === 'CONSUMER'
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10'
                    : 'border-stone-200 dark:border-stone-700 hover:border-stone-300'
                )}
              >
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', role === 'CONSUMER' ? 'bg-brand-100 text-brand-600' : 'bg-stone-100 text-stone-500')}>
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <div className="font-semibold">I&apos;m a Consumer</div>
                  <div className="text-sm text-stone-500">Discover, purchase, and connect with creatives</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRole('CREATIVE')}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  role === 'CREATIVE'
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10'
                    : 'border-stone-200 dark:border-stone-700 hover:border-stone-300'
                )}
              >
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', role === 'CREATIVE' ? 'bg-brand-100 text-brand-600' : 'bg-stone-100 text-stone-500')}>
                  <Palette size={24} />
                </div>
                <div>
                  <div className="font-semibold">I&apos;m a Creative</div>
                  <div className="text-sm text-stone-500">Showcase work, sell products, and build your brand</div>
                </div>
              </button>
            </div>

            <button type="submit" className="btn-brand w-full justify-center py-3">Continue</button>
          </div>
        )}

        {/* Step 2: Account details */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-display font-bold text-stone-900 dark:text-white mb-2">Create your account</h2>
            <p className="text-stone-500 mb-6">Enter your details to get started</p>

            <button
              type="button"
              onClick={() => signIn('google', { callbackUrl: role === 'CREATIVE' ? '/dashboard' : '/feed' })}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-stone-300 dark:border-stone-700 rounded-xl text-sm font-medium hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors mb-6"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </button>

            <div className="my-6 flex items-center gap-4">
              <div className="flex-1 h-px bg-stone-200 dark:bg-stone-800" />
              <span className="text-xs text-stone-400 uppercase">or</span>
              <div className="flex-1 h-px bg-stone-200 dark:bg-stone-800" />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required className="input-field pl-10" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="input-field pl-10" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 8 characters" required minLength={8} className="input-field pl-10 pr-10" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1 justify-center py-3">Back</button>
              <button type="submit" className="btn-brand flex-1 justify-center py-3">
                {role === 'CREATIVE' ? 'Next' : loading ? <Loader2 className="animate-spin" size={20} /> : 'Create Account'}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Creative category */}
        {step === 3 && (
          <div>
            <h2 className="text-2xl font-display font-bold text-stone-900 dark:text-white mb-2">What do you create?</h2>
            <p className="text-stone-500 mb-6">Select your primary creative category</p>

            <div className="grid grid-cols-2 gap-2 max-h-[400px] overflow-y-auto pr-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'px-3 py-2.5 rounded-lg border text-sm font-medium transition-all text-left',
                    category === cat
                      ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400'
                      : 'border-stone-200 dark:border-stone-700 hover:border-stone-300 text-stone-600 dark:text-stone-400'
                  )}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setStep(2)} className="btn-outline flex-1 justify-center py-3">Back</button>
              <button type="submit" disabled={!category || loading} className="btn-brand flex-1 justify-center py-3 disabled:opacity-50">
                {loading ? <Loader2 className="animate-spin" size={20} /> : 'Create Account'}
              </button>
            </div>
          </div>
        )}
      </form>

      <p className="text-center text-sm text-stone-500 mt-6">
        Already have an account?{' '}
        <Link href="/login" className="text-brand-500 font-medium hover:text-brand-600">Sign in</Link>
      </p>
    </div>
  );
}
