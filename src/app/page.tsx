import { HomePreview } from './HomePreview';

export default function Home() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 p-4 md:p-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-display text-xl font-semibold tracking-[0.18em]" aria-label="Kousui">
          K<b className="font-semibold text-primary">Ō</b>SUI
        </p>
      </header>
      <section>
        <h1 className="text-3xl">Perfumes en Chile, con precios al día</h1>
        <p className="mt-2 text-text-muted">
          Esqueleto de la Fase 2: tokens de diseño, temas claro y oscuro, PWA y componentes base. El catálogo
          llega en las próximas fases.
        </p>
      </section>
      <HomePreview />
    </main>
  );
}
