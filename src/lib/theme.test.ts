import { describe, expect, it } from 'vitest';
import { readPreference, resolveTheme, THEME_STORAGE_KEY } from './theme';

describe('tema', () => {
  it('sigue al sistema salvo que haya una preferencia', () => {
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
  });

  it('ignora valores guardados inválidos', () => {
    const storage = (value: string | null) => ({
      getItem: (k: string) => (k === THEME_STORAGE_KEY ? value : null),
    });
    expect(readPreference(storage('dark'))).toBe('dark');
    expect(readPreference(storage('morado'))).toBe('system');
    expect(readPreference(storage(null))).toBe('system');
    expect(readPreference(undefined)).toBe('system');
  });
});
