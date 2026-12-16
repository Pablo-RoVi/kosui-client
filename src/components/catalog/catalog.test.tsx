import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ImagePlaceholder, initials } from './ImagePlaceholder';
import { NoteFilterChip, nextNoteFilterState } from './NoteFilterChip';

describe('NoteFilterChip', () => {
  it('cicla neutro → incluir → excluir → neutro', () => {
    expect(nextNoteFilterState('neutral')).toBe('include');
    expect(nextNoteFilterState('include')).toBe('exclude');
    expect(nextNoteFilterState('exclude')).toBe('neutral');
  });

  it('anuncia el estado en texto, no solo con color', async () => {
    const onChange = vi.fn();
    render(<NoteFilterChip label="Vainilla" state="include" onChange={onChange} />);
    const chip = screen.getByRole('button', { name: 'Vainilla: incluida' });
    await userEvent.click(chip);
    expect(onChange).toHaveBeenCalledWith('exclude');
  });
});

describe('ImagePlaceholder', () => {
  it('usa iniciales de las palabras significativas', () => {
    expect(initials('Bleu de Chanel')).toBe('BC');
    expect(initials('Sauvage')).toBe('S');
    expect(initials('  ')).toBe('?');
  });

  it('expone un texto alternativo', () => {
    render(<ImagePlaceholder name="Aventus" />);
    expect(screen.getByRole('img', { name: 'Imagen no disponible de Aventus' })).toBeInTheDocument();
  });
});
