import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ComponentCatalog } from './ComponentCatalog';

export const metadata: Metadata = { title: 'Componentes' };

/** Catálogo de componentes del panel admin (ADR 0021). */
export default function ComponentsPage() {
  return (
    <Suspense fallback={<p className="p-6 text-text-muted">Cargando catálogo…</p>}>
      <ComponentCatalog />
    </Suspense>
  );
}
