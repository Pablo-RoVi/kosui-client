import { cn } from '@/lib/cn';

export interface ImagePlaceholderProps {
  /** Nombre del perfume o marca: se usan sus iniciales y como texto alternativo. */
  name: string;
  className?: string;
}

/** Iniciales de hasta dos palabras significativas: "Bleu de Chanel" → "BC". */
export function initials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 2 || /^[A-ZÁÉÍÓÚÑ0-9]/.test(w));
  const picked = (words.length ? words : [name.trim()]).slice(0, 2);
  return picked.map((w) => w.charAt(0).toUpperCase()).join('') || '?';
}

/**
 * Placeholder de imagen del MVP con la misma proporción 4:5 que tendrán las fotos
 * reales, para no rehacer el diseño cuando lleguen.
 */
export function ImagePlaceholder({ name, className }: ImagePlaceholderProps) {
  return (
    <div
      data-component="ImagePlaceholder"
      role="img"
      aria-label={`Imagen no disponible de ${name}`}
      className={cn(
        'grid aspect-(--image-ratio-bottle) w-full place-items-center rounded-sm border border-dashed border-border bg-surface-muted text-text-muted',
        'font-display text-2xl',
        className,
      )}
    >
      <span aria-hidden>{initials(name)}</span>
    </div>
  );
}
