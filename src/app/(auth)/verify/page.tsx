'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle, XCircle, Loader2, Mail } from 'lucide-react';
import Link from 'next/link';

export default function VerifyPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState<'loading' | 'success' | 'error' | 'no-token'>(
    token ? 'loading' : 'no-token'
  );

  useEffect(() => {
    if (!token) return;

    const verify = async () => {
      try {
        const res = await fetch(`/api/auth/verify?token=${token}`);
        if (res.ok) {
          setStatus('success');
        } else {
          setStatus('error');
        }
      } catch {
        setStatus('error');
      }
    };

    verify();
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        {status === 'loading' && (
          <div className="card p-8">
            <Loader2 size={48} className="mx-auto mb-4 text-brand-500 animate-spin" />
            <h2 className="text-xl font-display font-bold text-stone-900 dark:text-white mb-2">
              Verifying your email...
            </h2>
            <p className="text-stone-500 text-sm">Please wait while we confirm your email address.</p>
          </div>
        )}

        {status === 'success' && (
          <div className="card p-8">
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-500/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-green-500" />
            </div>
            <h2 className="text-xl font-display font-bold text-stone-900 dark:text-white mb-2">
              Email Verified!
            </h2>
            <p className="text-stone-500 text-sm mb-6">
              Your email has been successfully verified. You can now access all features.
            </p>
            <Link href="/feed" className="btn-brand inline-flex">
              Go to Feed
            </Link>
          </div>
        )}

        {status === 'error' && (
          <div className="card p-8">
            <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-500/20 flex items-center justify-center mx-auto mb-4">
              <XCircle size={32} className="text-red-500" />
            </div>
            <h2 className="text-xl font-display font-bold text-stone-900 dark:text-white mb-2">
              Verification Failed
            </h2>
            <p className="text-stone-500 text-sm mb-6">
              The verification link is invalid or has expired. Please request a new one.
            </p>
            <button className="btn-brand">Resend Verification Email</button>
          </div>
        )}

        {status === 'no-token' && (
          <div className="card p-8">
            <div className="w-16 h-16 rounded-full bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center mx-auto mb-4">
              <Mail size={32} className="text-brand-500" />
            </div>
            <h2 className="text-xl font-display font-bold text-stone-900 dark:text-white mb-2">
              Check Your Email
            </h2>
            <p className="text-stone-500 text-sm mb-6">
              We have sent a verification link to your email address. Click the link to verify your account.
            </p>
            <button className="btn-brand">Resend Email</button>
            <p className="text-xs text-stone-400 mt-4">
              Did not receive the email? Check your spam folder or{' '}
              <button className="text-brand-500 hover:underline">contact support</button>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
