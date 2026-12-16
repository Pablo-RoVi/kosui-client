// @vitest-environment node
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { contrastRatio, parseTokens, wcagLevel } from './design-tokens';

const css = readFileSync(join(process.cwd(), 'src', 'styles', 'tokens.css'), 'utf8');
const tokens = parseTokens(css);
const get = (name: string) => tokens.find((t) => t.name === name)!;

describe('tokens de diseño', () => {
  it('resuelve var() y aplica el tema oscuro', () => {
    expect(get('--color-primary')).toMatchObject({ group: 'Color', light: '#A00038', dark: '#E8608C' });
    expect(get('--color-bg')).toMatchObject({ light: '#FAF7F5', dark: '#1F0016' });
    expect(get('--space-4').group).toBe('Espaciado');
  });

  it('mide los contrastes documentados en tokens.css', () => {
    expect(contrastRatio('#1A1923', '#FAF7F5')).toBe(16.3);
    expect(contrastRatio('#A00038', '#FAF7F5')).toBe(7.7);
    expect(contrastRatio('#E8608C', '#1F0016')).toBe(6.1);
    expect(contrastRatio('#DCBA80', '#FAF7F5')).toBeLessThan(3);
    expect(contrastRatio('rgb(0 0 0)', '#fff')).toBeNull();
  });

  it('el texto principal y secundario cumplen AA en ambos temas', () => {
    for (const theme of ['light', 'dark'] as const) {
      const bg = get('--color-bg')[theme];
      for (const name of ['--color-text', '--color-text-muted', '--color-primary']) {
        const ratio = contrastRatio(get(name)[theme], bg)!;
        expect(ratio, `${name} en ${theme}`).toBeGreaterThanOrEqual(4.5);
      }
    }
    expect(wcagLevel(7.7)).toBe('AAA');
    expect(wcagLevel(1.8)).toBe('No cumple');
  });
});
