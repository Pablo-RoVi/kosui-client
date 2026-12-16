import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';
import { Card } from './Card';
import { Chip } from './Chip';
import { Switch } from './Switch';

describe('Button', () => {
  it('se identifica para el inspector y llama a onClick', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Guardar</Button>);
    const button = screen.getByRole('button', { name: 'Guardar' });
    expect(button).toHaveAttribute('data-component', 'Button');
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('mientras carga queda deshabilitado y anuncia aria-busy', async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Guardar
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Guardar' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe('Chip', () => {
  it('sin onClick es solo una etiqueta', () => {
    render(<Chip label="EDP" />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('EDP')).toHaveAttribute('data-component', 'Chip');
  });

  it('con onClick es un botón conmutable', () => {
    render(<Chip label="Verano" selected onClick={() => {}} />);
    expect(screen.getByRole('button', { name: 'Verano' })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('Switch', () => {
  function Controlled() {
    const [on, setOn] = useState(false);
    return <Switch label="Perfil público" checked={on} onCheckedChange={setOn} />;
  }

  it('cambia con clic y con teclado, y se asocia a su etiqueta', async () => {
    render(<Controlled />);
    const sw = screen.getByRole('switch', { name: 'Perfil público' });
    expect(sw).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'true');
    sw.focus();
    await userEvent.keyboard(' ');
    expect(sw).toHaveAttribute('aria-checked', 'false');
  });
});

describe('Card', () => {
  it('permite elegir el elemento semántico', () => {
    render(<Card as="article">Contenido</Card>);
    expect(screen.getByRole('article')).toHaveAttribute('data-component', 'Card');
  });
});
