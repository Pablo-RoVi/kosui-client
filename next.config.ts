import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async headers() {
    return [
      // Nadie puede incrustar Kousui en un iframe, salvo las vistas previas del catálogo
      // de componentes, que el propio panel admin incrusta (mismo origen).
      {
        source: '/((?!admin/componentes/vista).*)',
        headers: [...securityHeaders, { key: 'X-Frame-Options', value: 'DENY' }],
      },
      {
        source: '/admin/componentes/vista/:path*',
        headers: [...securityHeaders, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }],
      },
      {
        // El service worker nunca se cachea: así cada visita recibe la versión nueva.
        source: '/sw.js',
        headers: [
          { key: 'Content-Type', value: 'application/javascript; charset=utf-8' },
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Content-Security-Policy', value: "default-src 'self'; script-src 'self'" },
        ],
      },
    ];
  },
};

export default nextConfig;
