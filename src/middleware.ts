import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const token = req.nextauth.token;

    // Admin routes
    if (pathname.startsWith('/admin') && token?.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/', req.url));
    }

    // Dashboard routes — creative only
    if (pathname.startsWith('/dashboard') && token?.role === 'CONSUMER') {
      return NextResponse.redirect(new URL('/feed', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        // Public routes
        const publicPaths = ['/', '/feed', '/explore', '/categories', '/search', '/creative', '/product'];
        if (publicPaths.some((p) => pathname === p || pathname.startsWith(p + '/'))) {
          return true;
        }

        // Auth pages — always accessible
        if (pathname.startsWith('/login') || pathname.startsWith('/register') || pathname.startsWith('/verify')) {
          return true;
        }

        // API routes that are public
        if (pathname.startsWith('/api/feed') || pathname.startsWith('/api/search') || pathname.startsWith('/api/products')) {
          return true;
        }

        // Everything else requires auth
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/messages/:path*',
    '/bookings/:path*',
    '/saved/:path*',
    '/notifications/:path*',
    '/api/orders/:path*',
    '/api/messages/:path*',
    '/api/notifications/:path*',
    '/api/admin/:path*',
    '/api/creatives/:path*',
    '/api/upload/:path*',
  ],
};
