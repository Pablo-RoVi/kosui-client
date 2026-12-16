'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { readPreference, resolveTheme, THEME_STORAGE_KEY, type ThemePreference } from '@/lib/theme';
import { Chip } from './Chip';

const OPTIONS: Array<{ value: ThemePreference; label: string }> = [
  { value: 'system', label: 'Sistema' },
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
];

const CHANGE_EVENT = 'kosui-theme-change';

function apply(preference: ThemePreference) {
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = resolveTheme(preference, dark);
}

// La preferencia vive en localStorage: se lee como un store externo (sin setState en efectos).
function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}
const getSnapshot = () => readPreference(window.localStorage);
const getServerSnapshot = (): ThemePreference => 'system';

/** Selector de tema: sigue al sistema o fija claro/oscuro, y lo recuerda en este navegador. */
export function ThemeSelector() {
  const preference = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Si se sigue al sistema, el tema cambia cuando cambia el del sistema operativo.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (getSnapshot() === 'system') apply('system');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  function choose(value: ThemePreference) {
    if (value === 'system') window.localStorage.removeItem(THEME_STORAGE_KEY);
    else window.localStorage.setItem(THEME_STORAGE_KEY, value);
    apply(value);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return (
    <div data-component="ThemeSelector" role="group" aria-label="Tema" className="flex flex-wrap gap-2">
      {OPTIONS.map((option) => (
        <Chip
          key={option.value}
          label={option.label}
          selected={preference === option.value}
          onClick={() => choose(option.value)}
        />
      ))}
    </div>
  );
}
