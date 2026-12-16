'use client';

import Link from 'next/link';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { entryHref, findEntry } from '@/components/registry';
import {
  getInspectorEnabled,
  getInspectorServerSnapshot,
  setInspectorEnabled,
  subscribeInspector,
} from './store';

interface Target {
  name: string;
  rect: { top: number; left: number; width: number; height: number };
}

const OVERLAY_ATTR = 'data-inspector-overlay';

/**
 * Inspector en el sitio (ADR 0021): resalta el componente bajo el cursor con su
 * nombre y enlaza a su ficha. Solo se monta cuando el panel admin está habilitado.
 */
export function InspectorOverlay() {
  const enabled = useSyncExternalStore(subscribeInspector, getInspectorEnabled, getInspectorServerSnapshot);
  const [target, setTarget] = useState<Target | null>(null);

  useEffect(() => {
    if (!enabled) return;
    function onMove(event: PointerEvent) {
      const el = event.target as Element | null;
      if (!el || el.closest(`[${OVERLAY_ATTR}]`)) return;
      const host = el.closest<HTMLElement>('[data-component]');
      if (!host) return setTarget(null);
      const r = host.getBoundingClientRect();
      setTarget({
        name: host.dataset.component ?? '?',
        rect: { top: r.top, left: r.left, width: r.width, height: r.height },
      });
    }
    function onScroll() {
      setTarget(null);
    }
    document.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      document.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [enabled]);

  if (!enabled) return null;
  const known = target ? findEntry(target.name) : undefined;

  return (
    <div {...{ [OVERLAY_ATTR]: '' }}>
      {target && (
        <>
          <div
            aria-hidden
            className="pointer-events-none fixed z-[9998] rounded-sm outline-2 outline-offset-2 outline-primary outline-dashed"
            style={target.rect}
          />
          <div
            className="fixed z-[9999] flex items-center gap-2 rounded-sm bg-primary px-2 py-1 text-xs font-semibold text-on-primary shadow-2"
            style={{ top: Math.max(4, target.rect.top - 30), left: Math.max(4, target.rect.left) }}
          >
            {target.name}
            {known ? (
              <Link href={entryHref(target.name)} className="underline">
                Abrir ficha
              </Link>
            ) : (
              <span>(sin registrar)</span>
            )}
          </div>
        </>
      )}
      <div className="fixed right-3 bottom-3 z-[9999] flex items-center gap-2 rounded-pill border border-border bg-surface py-1 pr-1 pl-3 text-xs shadow-2">
        Inspector activo
        <button
          type="button"
          onClick={() => setInspectorEnabled(false)}
          className="min-h-touch rounded-pill px-3 font-semibold text-primary hover:bg-surface-muted"
        >
          Apagar
        </button>
      </div>
    </div>
  );
}
