'use client';

import { useState } from 'react';
import { BottomSheet } from '@/components/base/BottomSheet';
import { Button } from '@/components/base/Button';
import { Card } from '@/components/base/Card';
import { Switch } from '@/components/base/Switch';
import { ThemeSelector } from '@/components/base/ThemeSelector';
import { ImagePlaceholder } from '@/components/catalog/ImagePlaceholder';
import { NoteFilterChip, type NoteFilterState } from '@/components/catalog/NoteFilterChip';

const NOTES = ['Canela', 'Vainilla', 'Oud', 'Bergamota'];

/** Vista previa interactiva de los componentes base en la página de inicio (F2). */
export function HomePreview() {
  const [filters, setFilters] = useState<Record<string, NoteFilterState>>({
    Vainilla: 'include',
    Oud: 'exclude',
  });
  const [sheetOpen, setSheetOpen] = useState(false);
  const [alerts, setAlerts] = useState(true);

  return (
    <>
      <Card padding="md" as="section" aria-labelledby="tema">
        <h2 id="tema" className="mb-3 text-xl">
          Tema
        </h2>
        <ThemeSelector />
      </Card>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {['Bleu de Chanel', 'Sauvage', 'Aventus', 'Libre'].map((name) => (
          <Card key={name} as="article">
            <ImagePlaceholder name={name} />
            <p className="mt-2 text-xs tracking-wider text-text-muted uppercase">Marca</p>
            <h3 className="font-sans text-sm font-semibold">{name}</h3>
          </Card>
        ))}
      </div>

      <Card padding="md" as="section" aria-labelledby="filtros">
        <h2 id="filtros" className="mb-3 text-xl">
          Filtros de notas
        </h2>
        <div className="flex flex-wrap gap-2">
          {NOTES.map((note) => (
            <NoteFilterChip
              key={note}
              label={note}
              state={filters[note] ?? 'neutral'}
              onChange={(state) => setFilters((prev) => ({ ...prev, [note]: state }))}
            />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button onClick={() => setSheetOpen(true)}>Más filtros</Button>
          <Button variant="secondary">Comparar</Button>
        </div>
      </Card>

      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Filtros">
        <Switch
          label="Avisarme si baja de precio"
          description="Ejemplo de interruptor dentro de la hoja inferior."
          checked={alerts}
          onCheckedChange={setAlerts}
        />
        <Button className="mt-4 w-full" onClick={() => setSheetOpen(false)}>
          Aplicar
        </Button>
      </BottomSheet>
    </>
  );
}
