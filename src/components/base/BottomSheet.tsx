'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Hoja inferior modal (filtros en móvil). Usa <dialog> nativo: atrapa el foco,
 * cierra con Escape y devuelve el foco al elemento que la abrió.
 */
export function BottomSheet({ open, onClose, title, children, className }: BottomSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal?.();
    if (!open && dialog.open) dialog.close?.();
  }, [open]);

  return (
    <dialog
      ref={ref}
      data-component="BottomSheet"
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // Clic en el fondo (fuera del contenido) cierra la hoja.
        if (event.target === event.currentTarget) onClose();
      }}
      className={cn(
        'm-0 mt-auto w-full max-w-none rounded-t-lg border-t border-border bg-surface p-0 text-text shadow-2',
        'md:mx-auto md:mb-6 md:max-w-lg md:rounded-lg md:border',
        'backdrop:bg-black/40',
        className,
      )}
    >
      <div className="p-4">
        <div aria-hidden className="mx-auto mb-3 h-1 w-10 rounded-full bg-border" />
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id={titleId} className="text-xl">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="grid min-h-touch min-w-touch place-items-center rounded-pill border border-border hover:bg-surface-muted"
          >
            <span aria-hidden>✕</span>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
