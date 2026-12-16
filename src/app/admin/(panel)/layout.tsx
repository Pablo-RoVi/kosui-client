import type { Metadata } from 'next';
import Link from 'next/link';
import { InspectorToggle } from '@/lib/inspector/InspectorToggle';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

const NAV = [
  { href: '/admin/componentes', label: 'Componentes' },
  { href: '/admin/componentes/tokens', label: 'Tokens de diseño' },
];

export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[220px_1fr]">
      <aside className="flex flex-col gap-4 border-b border-border bg-surface p-4 md:border-r md:border-b-0">
        <p className="font-display text-lg font-semibold tracking-[0.18em]">
          K<b className="font-semibold text-primary">Ō</b>SUI{' '}
          <span className="font-sans text-sm tracking-normal text-text-muted">admin</span>
        </p>
        <nav aria-label="Panel de administración" className="flex flex-wrap gap-1 md:flex-col">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-touch items-center rounded-sm px-3 text-sm hover:bg-surface-muted"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <InspectorToggle />
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
