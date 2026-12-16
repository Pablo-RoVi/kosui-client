// @vitest-environment node
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { describe, expect, it } from 'vitest';
import { examples } from './registry.examples';
import { registry } from './registry';

/**
 * Centralización garantizada por CI (ADR 0021): ningún componente queda fuera
 * del catálogo y ninguna ficha apunta a un archivo que ya no existe.
 */
const ROOT = process.cwd();
const COMPONENTS_DIR = join(ROOT, 'src', 'components');
const IGNORED = /(\.test\.tsx?$|^registry(\.examples)?\.tsx?$)/;

function componentFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return componentFiles(full);
    return name.endsWith('.tsx') && !IGNORED.test(name) ? [relative(ROOT, full).split(sep).join('/')] : [];
  });
}

describe('registro de componentes', () => {
  const files = componentFiles(COMPONENTS_DIR);

  it('todo componente de src/components está registrado', () => {
    const registered = new Set(registry.map((entry) => entry.file));
    const missing = files.filter((file) => !registered.has(file));
    expect(missing, `Agrega estos archivos a src/components/registry.ts: ${missing.join(', ')}`).toEqual([]);
  });

  it.each(registry.map((entry) => [entry.name, entry] as const))(
    '%s apunta a un archivo que existe y lo identifica con data-component',
    (name, entry) => {
      const path = join(ROOT, entry.file);
      expect(existsSync(path), `${entry.file} no existe`).toBe(true);
      const source = readFileSync(path, 'utf8');
      expect(source).toContain(`export function ${name}`);
      expect(source).toContain(`data-component="${name}"`);
    },
  );

  it('los nombres son únicos', () => {
    const names = registry.map((entry) => entry.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('cada componente tiene al menos un ejemplo y no hay ejemplos huérfanos', () => {
    const names = registry.map((entry) => entry.name);
    expect(names.filter((name) => !examples[name]?.length)).toEqual([]);
    expect(Object.keys(examples).filter((name) => !names.includes(name))).toEqual([]);
  });

  it('los tokens citados existen en tokens.css', () => {
    const css = readFileSync(join(ROOT, 'src', 'styles', 'tokens.css'), 'utf8');
    const unknown = registry.flatMap((entry) => entry.tokens.filter((token) => !css.includes(`${token}:`)));
    expect(unknown).toEqual([]);
  });
});
