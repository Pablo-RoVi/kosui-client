import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ChipProps {
  label: string;
  /** Si se entrega, el chip es un botón conmutable (aria-pressed). */
  onClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  className?: string;
}

export function Chip({ label, onClick, selected = false, disabled = false, icon, className }: ChipProps) {
  const classes = cn(
    'inline-flex min-h-9 items-center gap-1.5 rounded-pill border px-3 text-sm',
    selected ? 'border-primary text-primary font-semibold' : 'border-border text-text',
    'bg-surface',
    onClick && 'cursor-pointer hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50',
    className,
  );

  if (!onClick) {
    return (
      <span data-component="Chip" className={classes}>
        {icon}
        {label}
      </span>
    );
  }
  return (
    <button
      data-component="Chip"
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
      className={classes}
    >
      {icon}
      {label}
    </button>
  );
}
