import type { Metadata, Viewport } from 'next';
import { Montserrat, Playfair_Display } from 'next/font/google';
import { themeInitScript } from '@/lib/theme';
import { ServiceWorkerRegistration } from '@/lib/pwa/ServiceWorkerRegistration';
import { InspectorOverlay } from '@/lib/inspector/InspectorOverlay';
import { isAdminEnabled } from '@/lib/admin';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
});

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'Kousui', template: '%s · Kousui' },
  description: 'Perfumes en Chile: precios actualizados, historial, notas, dupes y tu colección.',
  applicationName: 'Kousui',
  icons: {
    icon: [{ url: '/icons/icon-32.png', sizes: '32x32', type: 'image/png' }],
    apple: [{ url: '/icons/icon-180.png', sizes: '180x180' }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF7F5' },
    { media: '(prefers-color-scheme: dark)', color: '#1F0016' },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // data-theme lo fija el script antes de hidratar: React no debe advertir la diferencia.
    <html lang="es-CL" className={`${playfair.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh bg-bg text-text antialiased">
        {children}
        <ServiceWorkerRegistration />
        {/* El inspector solo se incluye si el panel admin está habilitado (F2: variable local; F5: rol admin). */}
        {isAdminEnabled() && <InspectorOverlay />}
      </body>
    </html>
  );
}
