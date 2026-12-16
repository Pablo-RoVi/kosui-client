/**
 * Lee `tokens.css` para la pestaña de tokens del catálogo de componentes:
 * valores por tema, referencias var() resueltas y contraste WCAG medido.
 */
export type TokenGroup = 'Color' | 'Tipografía' | 'Espaciado' | 'Radio' | 'Sombra' | 'Otros';

export interface Token {
  name: string;
  group: TokenGroup;
  light: string;
  dark: string;
}

/** Declaraciones `--nombre: valor` de un bloque CSS. */
function declarations(block: string): Record<string, string> {
  const out: Record<string, string> = {};
  const clean = block.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const match of clean.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    out[match[1] as string] = (match[2] as string).trim();
  }
  return out;
}

/** Contenido del primer o último bloque con el selector dado (llaves balanceadas). En tokens.css el bloque
 * completo del tema oscuro va después de uno corto que solo fija color-scheme. */
function blockAfter(css: string, selector: string, which: 'first' | 'last'): string {
  const start = which === 'first' ? css.indexOf(selector) : css.lastIndexOf(selector);
  if (start === -1) return '';
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    if (css[i] === '}' && --depth === 0) return css.slice(open + 1, i);
  }
  return '';
}

function resolve(value: string, vars: Record<string, string>, depth = 0): string {
  if (depth > 10) return value;
  return value.replace(/var\((--[\w-]+)(?:\s*,[^)]*)?\)/g, (whole, name: string) =>
    vars[name] !== undefined ? resolve(vars[name] as string, vars, depth + 1) : whole,
  );
}

function groupOf(name: string): TokenGroup {
  if (name.startsWith('--color') || name.startsWith('--k-')) return 'Color';
  if (/^--(font|text|leading|tracking)/.test(name)) return 'Tipografía';
  if (name.startsWith('--space')) return 'Espaciado';
  if (name.startsWith('--radius')) return 'Radio';
  if (name.startsWith('--shadow')) return 'Sombra';
  return 'Otros';
}

export function parseTokens(css: string): Token[] {
  const light = declarations(blockAfter(css, ':root {', 'first'));
  const dark = { ...light, ...declarations(blockAfter(css, ":root[data-theme='dark'] {", 'last')) };
  return Object.keys(light).map((name) => ({
    name,
    group: groupOf(name),
    light: resolve(light[name] as string, light),
    dark: resolve(dark[name] as string, dark),
  }));
}

/** #RGB o #RRGGBB → [r, g, b] (0-255); null si no es un hex. */
export function hexToRgb(value: string): [number, number, number] | null {
  const hex = value.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];
  if (!hex) return null;
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as [number, number, number];
}

function luminance([r, g, b]: [number, number, number]): number {
  const [R, G, B] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

/** Contraste WCAG 2.x entre dos colores hex, redondeado a 1 decimal; null si alguno no es hex. */
export function contrastRatio(a: string, b: string): number | null {
  const ra = hexToRgb(a);
  const rb = hexToRgb(b);
  if (!ra || !rb) return null;
  const [hi, lo] = [luminance(ra), luminance(rb)].sort((x, y) => y - x) as [number, number];
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 10) / 10;
}

export function wcagLevel(ratio: number): 'AAA' | 'AA' | 'AA grande' | 'No cumple' {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA grande';
  return 'No cumple';
}
