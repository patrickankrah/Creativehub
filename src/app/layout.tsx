import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import AuthProvider from '@/components/auth/AuthProvider';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'CreativeHub — Where Creativity Meets Opportunity', template: '%s | CreativeHub' },
  description: 'Discover, showcase, and sell creative work. A platform for photographers, designers, artists, and all creatives.',
  keywords: ['creative platform', 'portfolio', 'marketplace', 'design', 'photography', 'art'],
  openGraph: {
    title: 'CreativeHub',
    description: 'Where Creativity Meets Opportunity',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: { borderRadius: '12px', padding: '14px 18px', fontFamily: 'Satoshi, sans-serif', fontSize: '14px' },
              success: { iconTheme: { primary: '#2EC4B6', secondary: '#fff' } },
              error: { iconTheme: { primary: '#FF6B6B', secondary: '#fff' } },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
