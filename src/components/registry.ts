/**
 * Registro único de componentes reutilizables (ADR 0021).
 *
 * Cada componente de `src/components/` debe aparecer aquí: un test falla si falta
 * uno o si una entrada apunta a un archivo que ya no existe. Registrar el componente
 * es parte de la Definition of Done de toda historia con UI.
 *
 * Las vistas previas (variantes y estados renderizados) están en `registry.examples.tsx`.
 */

export type ComponentCategory = 'Base' | 'Catálogo' | 'Precios' | 'Colección' | 'Admin';

export const CATEGORIES: ComponentCategory[] = ['Base', 'Catálogo', 'Precios', 'Colección', 'Admin'];

export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  description?: string;
}

export interface ComponentEntry {
  /** Igual al nombre del export y al valor de `data-component`. */
  name: string;
  category: ComponentCategory;
  description: string;
  /** Ruta desde la raíz del repo. */
  file: string;
  props: PropDoc[];
  /** Tokens de `tokens.css` que usa. */
  tokens: string[];
  /** Vistas o pantallas donde aparece. */
  usedIn: string[];
}

export const registry: ComponentEntry[] = [
  {
    name: 'Button',
    category: 'Base',
    description: 'Acción principal o secundaria. Todos los tamaños respetan el objetivo táctil de 44 px.',
    file: 'src/components/base/Button.tsx',
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'ghost' | 'danger'", default: "'primary'" },
      { name: 'size', type: "'md' | 'sm'", default: "'md'" },
      {
        name: 'loading',
        type: 'boolean',
        default: 'false',
        description: 'Indicador y bloqueo mientras termina',
      },
      { name: 'disabled', type: 'boolean', default: 'false' },
      { name: '…', type: 'ButtonHTMLAttributes', description: 'Resto de atributos de <button>' },
    ],
    tokens: [
      '--color-primary',
      '--color-primary-strong',
      '--color-on-primary',
      '--radius-pill',
      '--touch-min',
    ],
    usedIn: ['Inicio', 'Hoja de filtros', 'Formularios'],
  },
  {
    name: 'Chip',
    category: 'Base',
    description: 'Etiqueta compacta. Con onClick se vuelve un botón conmutable (aria-pressed).',
    file: 'src/components/base/Chip.tsx',
    props: [
      { name: 'label', type: 'string' },
      { name: 'onClick', type: '() => void', description: 'Si se entrega, el chip es un botón' },
      { name: 'selected', type: 'boolean', default: 'false' },
      { name: 'disabled', type: 'boolean', default: 'false' },
      { name: 'icon', type: 'ReactNode' },
    ],
    tokens: ['--color-border', '--color-primary', '--color-surface', '--radius-pill'],
    usedIn: ['Detalle de perfume (concentración, estaciones)', 'Selector de tema', 'Catálogo de componentes'],
  },
  {
    name: 'Switch',
    category: 'Base',
    description: 'Interruptor de encendido/apagado con etiqueta y descripción asociadas.',
    file: 'src/components/base/Switch.tsx',
    props: [
      { name: 'label', type: 'string' },
      { name: 'checked', type: 'boolean' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void' },
      { name: 'description', type: 'string' },
      { name: 'disabled', type: 'boolean', default: 'false' },
    ],
    tokens: ['--color-primary', '--color-border', '--color-surface', '--shadow-1', '--touch-min'],
    usedIn: ['Perfil (público/privado)', 'Notificaciones', 'Inspector del admin'],
  },
  {
    name: 'Card',
    category: 'Base',
    description: 'Superficie con borde y sombra suave para agrupar contenido.',
    file: 'src/components/base/Card.tsx',
    props: [
      { name: 'as', type: "'div' | 'article' | 'section'", default: "'div'" },
      { name: 'padding', type: "'none' | 'sm' | 'md'", default: "'sm'" },
    ],
    tokens: ['--color-surface', '--color-border', '--radius-md', '--shadow-1'],
    usedIn: ['Tarjeta de perfume', 'Inicio', 'Colección'],
  },
  {
    name: 'BottomSheet',
    category: 'Base',
    description:
      'Hoja inferior modal (en escritorio, centrada). Atrapa el foco y cierra con Escape o clic fuera.',
    file: 'src/components/base/BottomSheet.tsx',
    props: [
      { name: 'open', type: 'boolean' },
      { name: 'onClose', type: '() => void' },
      { name: 'title', type: 'string' },
      { name: 'children', type: 'ReactNode' },
    ],
    tokens: ['--color-surface', '--radius-lg', '--shadow-2', '--touch-min'],
    usedIn: ['Explorador (filtros en móvil)'],
  },
  {
    name: 'ThemeSelector',
    category: 'Base',
    description: 'Elige tema Sistema, Claro u Oscuro y lo recuerda en el navegador.',
    file: 'src/components/base/ThemeSelector.tsx',
    props: [],
    tokens: ['--color-primary', '--color-border'],
    usedIn: ['Inicio', 'Perfil y preferencias'],
  },
  {
    name: 'NoteFilterChip',
    category: 'Catálogo',
    description: 'Chip de nota con tres estados para el explorador: neutro, incluir, excluir.',
    file: 'src/components/catalog/NoteFilterChip.tsx',
    props: [
      { name: 'label', type: 'string' },
      { name: 'state', type: "'neutral' | 'include' | 'exclude'", default: "'neutral'" },
      { name: 'onChange', type: '(state) => void' },
      { name: 'disabled', type: 'boolean', default: 'false' },
    ],
    tokens: ['--color-primary', '--color-border', '--radius-pill', '--touch-min'],
    usedIn: ['Explorador (barra de filtros y hoja de notas)', 'Preferencias olfativas del perfil'],
  },
  {
    name: 'ImagePlaceholder',
    category: 'Catálogo',
    description: 'Placeholder 4:5 con iniciales, misma proporción que las fotos reales.',
    file: 'src/components/catalog/ImagePlaceholder.tsx',
    props: [{ name: 'name', type: 'string', description: 'Perfume o marca: iniciales y texto alternativo' }],
    tokens: ['--color-surface-muted', '--color-border', '--image-ratio-bottle', '--font-display'],
    usedIn: ['Tarjeta de perfume', 'Detalle de perfume', 'Colección'],
  },
];

export function findEntry(name: string): ComponentEntry | undefined {
  return registry.find((entry) => entry.name === name);
}

/** Ruta de la ficha de un componente en el panel. */
export function entryHref(name: string): string {
  return `/admin/componentes?c=${encodeURIComponent(name)}`;
}
