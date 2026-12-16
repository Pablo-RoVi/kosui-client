import { notFound } from 'next/navigation';
import { findEntry, registry } from '@/components/registry';
import { ExamplesView } from './ExamplesView';

const THEMES = ['light', 'dark'] as const;

/** Vista previa aislada que el catálogo incrusta en un iframe del ancho elegido (360/768/1024). */
export function generateStaticParams() {
  return registry.flatMap((entry) => THEMES.map((theme) => ({ name: entry.name, theme })));
}

export default async function PreviewPage({ params }: PageProps<'/admin/componentes/vista/[name]/[theme]'>) {
  const { name, theme } = await params;
  const entry = findEntry(decodeURIComponent(name));
  if (!entry || !THEMES.includes(theme as (typeof THEMES)[number])) notFound();
  return <ExamplesView name={entry.name} theme={theme as (typeof THEMES)[number]} />;
}
