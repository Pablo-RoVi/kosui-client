'use client';

import { useState, type ReactNode } from 'react';
import { BottomSheet } from './base/BottomSheet';
import { Button } from './base/Button';
import { Card } from './base/Card';
import { Chip } from './base/Chip';
import { Switch } from './base/Switch';
import { ThemeSelector } from './base/ThemeSelector';
import { ImagePlaceholder } from './catalog/ImagePlaceholder';
import { NoteFilterChip, type NoteFilterState } from './catalog/NoteFilterChip';

/** Una variante o estado de ejemplo de un componente. */
export interface Example {
  label: string;
  render: () => ReactNode;
}

function StatefulNoteChip({ label, initial }: { label: string; initial: NoteFilterState }) {
  const [state, setState] = useState(initial);
  return <NoteFilterChip label={label} state={state} onChange={setState} />;
}

function StatefulSwitch(props: {
  label: string;
  initial: boolean;
  disabled?: boolean;
  description?: string;
}) {
  const [on, setOn] = useState(props.initial);
  return (
    <Switch
      label={props.label}
      description={props.description}
      checked={on}
      onCheckedChange={setOn}
      disabled={props.disabled}
    />
  );
}

function SheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Abrir hoja
      </Button>
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Filtros">
        <p className="text-sm text-text-muted">Contenido de ejemplo.</p>
      </BottomSheet>
    </>
  );
}

/** Ejemplos por componente: el test de registro exige que cada entrada tenga al menos uno. */
export const examples: Record<string, Example[]> = {
  Button: [
    { label: 'Primario', render: () => <Button>Guardar</Button> },
    { label: 'Secundario', render: () => <Button variant="secondary">Comparar</Button> },
    { label: 'Fantasma', render: () => <Button variant="ghost">Cancelar</Button> },
    { label: 'Peligro', render: () => <Button variant="danger">Eliminar</Button> },
    { label: 'Pequeño', render: () => <Button size="sm">Ver más</Button> },
    { label: 'Cargando', render: () => <Button loading>Guardando</Button> },
    { label: 'Deshabilitado', render: () => <Button disabled>No disponible</Button> },
  ],
  Chip: [
    { label: 'Etiqueta', render: () => <Chip label="EDP" /> },
    { label: 'Conmutable', render: () => <Chip label="Verano" onClick={() => {}} /> },
    { label: 'Seleccionado', render: () => <Chip label="Noche" selected onClick={() => {}} /> },
    { label: 'Deshabilitado', render: () => <Chip label="Invierno" disabled onClick={() => {}} /> },
  ],
  Switch: [
    { label: 'Apagado', render: () => <StatefulSwitch label="Perfil público" initial={false} /> },
    {
      label: 'Encendido con descripción',
      render: () => <StatefulSwitch label="Alertas de precio" description="Te avisamos por email." initial />,
    },
    { label: 'Deshabilitado', render: () => <StatefulSwitch label="Push" initial={false} disabled /> },
  ],
  Card: [
    { label: 'Contenido', render: () => <Card>Superficie con padding pequeño</Card> },
    {
      label: 'Padding mediano',
      render: () => (
        <Card padding="md" as="article">
          Artículo
        </Card>
      ),
    },
  ],
  BottomSheet: [{ label: 'Interactivo', render: () => <SheetDemo /> }],
  ThemeSelector: [{ label: 'Interactivo', render: () => <ThemeSelector /> }],
  NoteFilterChip: [
    { label: 'Neutro', render: () => <StatefulNoteChip label="Canela" initial="neutral" /> },
    { label: 'Incluir', render: () => <StatefulNoteChip label="Vainilla" initial="include" /> },
    { label: 'Excluir', render: () => <StatefulNoteChip label="Oud" initial="exclude" /> },
    {
      label: 'Deshabilitado',
      render: () => <NoteFilterChip label="Rosa" state="neutral" onChange={() => {}} disabled />,
    },
  ],
  ImagePlaceholder: [
    {
      label: 'Perfume',
      render: () => (
        <div className="w-32">
          <ImagePlaceholder name="Bleu de Chanel" />
        </div>
      ),
    },
    {
      label: 'Una palabra',
      render: () => (
        <div className="w-32">
          <ImagePlaceholder name="Sauvage" />
        </div>
      ),
    },
  ],
};
