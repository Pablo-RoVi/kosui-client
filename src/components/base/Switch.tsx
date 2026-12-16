'use client';

import { useId } from 'react';
import { cn } from '@/lib/cn';

export interface SwitchProps {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function Switch({
  label,
  checked,
  onCheckedChange,
  description,
  disabled = false,
  className,
}: SwitchProps) {
  const id = useId();
  return (
    <div data-component="Switch" className={cn('flex items-center justify-between gap-3', className)}>
      <div className="min-w-0">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
        </label>
        {description && (
          <p id={`${id}-desc`} className="mt-1 text-xs text-text-muted">
            {description}
          </p>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={description ? `${id}-desc` : undefined}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        // Área táctil de 44 px alrededor de un riel de 48 × 28.
        className="flex min-h-touch min-w-touch shrink-0 items-center justify-center disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span
          aria-hidden
          className={cn(
            'relative h-7 w-12 rounded-full transition-colors duration-(--duration-base)',
            checked ? 'bg-primary' : 'bg-border',
          )}
        >
          <span
            className={cn(
              'absolute top-[3px] size-[22px] rounded-full bg-surface shadow-1 transition-[left] duration-(--duration-base)',
              checked ? 'left-[23px]' : 'left-[3px]',
            )}
          />
        </span>
      </button>
    </div>
  );
}
