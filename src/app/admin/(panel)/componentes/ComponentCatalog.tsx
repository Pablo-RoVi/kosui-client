'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/base/Button';
import { Chip } from '@/components/base/Chip';
import { examples } from '@/components/registry.examples';
import {
  CATEGORIES,
  entryHref,
  registry,
  type ComponentCategory,
  type ComponentEntry,
} from '@/components/registry';
import { cn } from '@/lib/cn';
import { PREVIEW_HEIGHT_MESSAGE } from '@/lib/preview';

const WIDTHS = [360, 768, 1024] as const;
type Width = (typeof WIDTHS)[number];

export function ComponentCatalog() {
  const params = useSearchParams();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ComponentCategory | 'Todos'>('Todos');

  const selected = registry.find((e) => e.name === params.get('c')) ?? registry[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return registry.filter(
      (e) =>
        (category === 'Todos' || e.category === category) &&
        (!q || e.name.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)),
    );
  }, [query, category]);

  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr]">
      <section
        aria-label="Lista de componentes"
        className="border-b border-border p-4 lg:border-r lg:border-b-0"
      >
        <label htmlFor="buscar-componente" className="sr-only">
          Buscar componente
        </label>
        <input
          id="buscar-componente"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar componente"
          className="min-h-touch w-full rounded-pill border border-border bg-surface px-4 text-sm"
        />
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Categoría">
          {(['Todos', ...CATEGORIES] as const).map((c) => (
            <Chip key={c} label={c} selected={category === c} onClick={() => setCategory(c)} />
          ))}
        </div>
        <ComponentList entries={filtered} selected={selected?.name} />
      </section>
      {selected ? (
        <ComponentDetail entry={selected} />
      ) : (
        <p className="p-6 text-text-muted">No hay componentes registrados.</p>
      )}
    </div>
  );
}

function ComponentList({ entries, selected }: { entries: ComponentEntry[]; selected?: string }) {
  if (!entries.length) return <p className="mt-4 text-sm text-text-muted">Sin resultados.</p>;
  return (
    <nav aria-label="Componentes" className="mt-2">
      {CATEGORIES.map((category) => {
        const items = entries.filter((e) => e.category === category);
        if (!items.length) return null;
        return (
          <div key={category}>
            <h2 className="mt-4 mb-1 font-sans text-xs font-semibold tracking-[0.12em] text-text-muted uppercase">
              {category}
            </h2>
            <ul>
              {items.map((e) => (
                <li key={e.name}>
                  <Link
                    href={entryHref(e.name)}
                    aria-current={e.name === selected ? 'page' : undefined}
                    className={cn(
                      'flex min-h-touch items-center justify-between rounded-sm px-2 text-sm hover:bg-surface-muted',
                      e.name === selected && 'bg-surface-muted font-semibold text-primary',
                    )}
                  >
                    <span>{e.name}</span>
                    <span className="text-xs text-text-muted">{examples[e.name]?.length ?? 0}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

function ComponentDetail({ entry }: { entry: ComponentEntry }) {
  const [width, setWidth] = useState<Width>(360);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  async function copyPath() {
    await navigator.clipboard.writeText(`kosui-client/${entry.file}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <article className="min-w-0 p-4 lg:p-6" aria-labelledby="ficha">
      <p className="text-sm text-text-muted">{entry.category}</p>
      <h1 id="ficha" className="mt-1 text-2xl">
        {entry.name}
      </h1>
      <p className="mt-1 text-text-muted">{entry.description}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <code className="rounded-sm bg-surface-muted px-2 py-1 text-xs">kosui-client/{entry.file}</code>
        <Button size="sm" variant="ghost" onClick={copyPath}>
          {copied ? 'Ruta copiada' : 'Copiar ruta'}
        </Button>
        <span aria-live="polite" className="sr-only">
          {copied ? 'Ruta copiada' : ''}
        </span>
      </div>

      <div
        className="mt-5 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Ancho de la vista previa"
      >
        {WIDTHS.map((w) => (
          <Chip key={w} label={`${w} px`} selected={width === w} onClick={() => setWidth(w)} />
        ))}
        <Button size="sm" variant="ghost" onClick={() => router.push(`${pathname}/tokens`)}>
          Ver tokens
        </Button>
      </div>

      {/* Región desplazable: enfocable con teclado para recorrer las vistas anchas (WCAG 2.1.1). */}
      <div
        role="region"
        aria-label="Vistas previas"
        tabIndex={0}
        className="mt-3 flex gap-4 overflow-x-auto pb-2"
      >
        {(['light', 'dark'] as const).map((theme) => (
          <Preview key={`${entry.name}-${theme}`} name={entry.name} theme={theme} width={width} />
        ))}
      </div>

      <h2 className="mt-6 mb-2 font-sans text-xs font-semibold tracking-[0.12em] text-text-muted uppercase">
        Propiedades
      </h2>
      {entry.props.length ? (
        <div role="region" aria-label="Propiedades" tabIndex={0} className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-text-muted">
                <th className="py-2 pr-4 font-semibold">Prop</th>
                <th className="py-2 pr-4 font-semibold">Tipo</th>
                <th className="py-2 pr-4 font-semibold">Por defecto</th>
                <th className="py-2 font-semibold">Descripción</th>
              </tr>
            </thead>
            <tbody>
              {entry.props.map((p) => (
                <tr key={p.name} className="border-b border-border align-top">
                  <td className="py-2 pr-4 font-mono text-xs">{p.name}</td>
                  <td className="py-2 pr-4 font-mono text-xs">{p.type}</td>
                  <td className="py-2 pr-4 font-mono text-xs">{p.default ?? '—'}</td>
                  <td className="py-2">{p.description ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-sm text-text-muted">Sin propiedades.</p>
      )}

      <h2 className="mt-6 mb-2 font-sans text-xs font-semibold tracking-[0.12em] text-text-muted uppercase">
        Tokens
      </h2>
      <div className="flex flex-wrap gap-2">
        {entry.tokens.map((t) => (
          <Chip key={t} label={t} />
        ))}
      </div>

      <h2 className="mt-6 mb-2 font-sans text-xs font-semibold tracking-[0.12em] text-text-muted uppercase">
        Se usa en
      </h2>
      <p className="text-sm text-text-muted">{entry.usedIn.join(' · ')}</p>
    </article>
  );
}

function Preview({ name, theme, width }: { name: string; theme: 'light' | 'dark'; width: Width }) {
  const [height, setHeight] = useState(240);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return;
      const data = event.data as { type?: string; name?: string; theme?: string; height?: number };
      if (data.type === PREVIEW_HEIGHT_MESSAGE && data.name === name && data.theme === theme && data.height) {
        setHeight(Math.min(Math.max(data.height, 120), 1600));
      }
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [name, theme]);

  const label = theme === 'light' ? 'Tema claro' : 'Tema oscuro';
  return (
    <figure className="m-0 shrink-0">
      <figcaption className="mb-1 text-xs font-semibold text-text-muted">
        {label} · {width} px
      </figcaption>
      <iframe
        title={`${name}, ${label.toLowerCase()}, ${width} px`}
        src={`/admin/componentes/vista/${encodeURIComponent(name)}/${theme}`}
        width={width}
        height={height}
        className="rounded-md border border-border"
      />
    </figure>
  );
}
