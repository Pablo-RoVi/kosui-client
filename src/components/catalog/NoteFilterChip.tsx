'use client';

import { cn } from '@/lib/cn';

export type NoteFilterState = 'neutral' | 'include' | 'exclude';

export interface NoteFilterChipProps {
  label: string;
  state: NoteFilterState;
  onChange: (state: NoteFilterState) => void;
  disabled?: boolean;
}

/** Orden del ciclo al tocar: neutro → incluir → excluir → neutro. */
export function nextNoteFilterState(state: NoteFilterState): NoteFilterState {
  return state === 'neutral' ? 'include' : state === 'include' ? 'exclude' : 'neutral';
}

const STATE_LABEL: Record<NoteFilterState, string> = {
  neutral: 'sin filtrar',
  include: 'incluida',
  exclude: 'excluida',
};

/**
 * Chip de nota con tres estados para el explorador. El estado no depende solo
 * del color: lleva ícono (✓ / ✕), estilo de borde y texto para lectores de pantalla.
 */
export function NoteFilterChip({ label, state, onChange, disabled = false }: NoteFilterChipProps) {
  return (
    <button
      data-component="NoteFilterChip"
      type="button"
      disabled={disabled}
      onClick={() => onChange(nextNoteFilterState(state))}
      aria-label={`${label}: ${STATE_LABEL[state]}`}
      data-state={state}
      className={cn(
        'inline-flex min-h-9 items-center gap-1.5 rounded-pill border bg-surface px-3 text-sm',
        'cursor-pointer disabled:cursor-not-allowed disabled:opacity-50',
        state === 'neutral' && 'border-border text-text',
        state === 'include' && 'border-primary font-semibold text-primary',
        state === 'exclude' && 'border-dashed border-border text-text-muted line-through',
      )}
    >
      {state === 'include' && <span aria-hidden>✓</span>}
      {state === 'exclude' && <span aria-hidden>✕</span>}
      {label}
    </button>
  );
}
