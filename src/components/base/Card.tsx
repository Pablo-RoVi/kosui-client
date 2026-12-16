import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** `article` para contenido autónomo (tarjeta de perfume), `div` para agrupar. */
  as?: 'div' | 'article' | 'section';
  padding?: 'none' | 'sm' | 'md';
}

const PADDING = { none: '', sm: 'p-3', md: 'p-4' } as const;

export function Card({ as: Tag = 'div', padding = 'sm', className, ...rest }: CardProps) {
  return (
    <Tag
      data-component="Card"
      className={cn('rounded-md border border-border bg-surface shadow-1', PADDING[padding], className)}
      {...rest}
    />
  );
}
