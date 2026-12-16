'use client';

import { useSyncExternalStore } from 'react';
import { Switch } from '@/components/base/Switch';
import {
  getInspectorEnabled,
  getInspectorServerSnapshot,
  setInspectorEnabled,
  subscribeInspector,
} from './store';

export function InspectorToggle() {
  const enabled = useSyncExternalStore(subscribeInspector, getInspectorEnabled, getInspectorServerSnapshot);
  return (
    <div className="rounded-md border border-border p-3">
      <Switch
        label="Inspector en el sitio"
        description="Al navegar Kousui, pasa el cursor sobre un elemento para ver qué componente es y abrir su ficha."
        checked={enabled}
        onCheckedChange={setInspectorEnabled}
      />
    </div>
  );
}
