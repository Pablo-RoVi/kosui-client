/**
 * Tema claro/oscuro ("ciruela"). Por defecto sigue al sistema; si la persona
 * elige uno, se guarda en localStorage y se aplica como `data-theme` en <html>.
 */
export type ThemePreference = 'light' | 'dark' | 'system';
export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'kosui-theme';

export function resolveTheme(preference: ThemePreference, systemPrefersDark: boolean): Theme {
  if (preference === 'system') return systemPrefersDark ? 'dark' : 'light';
  return preference;
}

export function readPreference(storage: Pick<Storage, 'getItem'> | undefined): ThemePreference {
  const value = storage?.getItem(THEME_STORAGE_KEY);
  return value === 'light' || value === 'dark' ? value : 'system';
}

/**
 * Script en línea que corre antes de pintar la página para evitar el destello
 * del tema equivocado. Debe ser autocontenido (no puede importar nada).
 */
export const themeInitScript = `(function(){try{var p=localStorage.getItem('${THEME_STORAGE_KEY}');var d=p==='dark'||(p!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';}catch(e){}})();`;
