/** Estado del inspector de componentes (ADR 0021): se guarda en este navegador. */
export const INSPECTOR_KEY = 'kosui-inspector';
const CHANGE_EVENT = 'kosui-inspector-change';

export function subscribeInspector(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export const getInspectorEnabled = () => window.localStorage.getItem(INSPECTOR_KEY) === '1';
export const getInspectorServerSnapshot = () => false;

export function setInspectorEnabled(enabled: boolean) {
  if (enabled) window.localStorage.setItem(INSPECTOR_KEY, '1');
  else window.localStorage.removeItem(INSPECTOR_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
