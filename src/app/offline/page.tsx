import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Sin conexión' };

export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl">Sin conexión</h1>
      <p className="text-text-muted">
        No pudimos cargar esta página. Revisa tu conexión y vuelve a intentarlo.
      </p>
    </main>
  );
}
