import { NextResponse, type NextRequest } from 'next/server';
import { isAdminEnabled } from './lib/admin';

/** Responde 404 en /admin si el panel no está habilitado (ver src/lib/admin.ts). */
export function proxy(request: NextRequest) {
  if (!isAdminEnabled()) {
    return new NextResponse('No encontrado', { status: 404 });
  }
  const response = NextResponse.next({ request });
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}

export const config = {
  matcher: ['/admin/:path*'],
};
