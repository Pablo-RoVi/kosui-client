'use client';

import { useEffect, useRef } from 'react';
import { examples } from '@/components/registry.examples';

import { PREVIEW_HEIGHT_MESSAGE } from '@/lib/preview';

/** Renderiza las variantes de un componente con el tema forzado y avisa su alto al iframe padre. */
export function ExamplesView({ name, theme }: { name: string; theme: 'light' | 'dark' }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.parent === window) return;
    const report = () =>
      window.parent.postMessage(
        { type: PREVIEW_HEIGHT_MESSAGE, name, theme, height: el.scrollHeight },
        window.location.origin,
      );
    const observer = new ResizeObserver(report);
    observer.observe(el);
    report();
    return () => observer.disconnect();
  }, [name, theme]);

  return (
    <div ref={ref} data-theme={theme} className="theme-scope bg-bg p-4 text-text">
      <ul className="flex flex-col gap-4">
        {(examples[name] ?? []).map((example) => (
          <li key={example.label} className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wider text-text-muted uppercase">
              {example.label}
            </span>
            <div>{example.render()}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
