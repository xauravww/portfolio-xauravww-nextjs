import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const CANONICAL_HOST = 'bysaurav.com';
const WWW_HOST = 'www.bysaurav.com';

export function middleware(request: NextRequest) {
  const hostHeader = request.headers.get('host') || request.nextUrl.host;
  const hostname = hostHeader.split(':')[0].toLowerCase();

  // Enforce one canonical origin for the public site: https://bysaurav.com
  // This complements Cloudflare's "Always Use HTTPS" + www redirect rules.
  if (hostname === CANONICAL_HOST || hostname === WWW_HOST) {
    const forwardedProto = request.headers.get('x-forwarded-proto');
    const protocol = (forwardedProto || request.nextUrl.protocol)
      .split(',')[0]
      .replace(':', '')
      .trim()
      .toLowerCase();

    if (hostname === WWW_HOST || protocol === 'http') {
      const url = new URL(
        request.nextUrl.pathname + request.nextUrl.search,
        `https://${CANONICAL_HOST}`
      );
      return NextResponse.redirect(url, 301);
    }
  }

  // Check if the request is for an admin route
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Skip authentication for login page
    if (request.nextUrl.pathname === '/admin/login') {
      return NextResponse.next();
    }

    // Check for admin token in cookies
    const token = request.cookies.get('admin-token');

    // If no token, redirect to login
    if (!token) {
      const url = request.nextUrl.clone();
      url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/|favicon.ico|icon.svg|assets/|images/).*)'],
};
