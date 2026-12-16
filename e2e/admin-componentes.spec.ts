import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('catálogo de componentes (ADR 0021)', () => {
  test('muestra cada componente base en tema claro y oscuro', async ({ page }) => {
    await page.goto('/admin/componentes?c=NoteFilterChip');
    await expect(page.getByRole('heading', { level: 1, name: 'NoteFilterChip' })).toBeVisible();
    for (const theme of ['claro', 'oscuro']) {
      const frame = page.frameLocator(`iframe[title="NoteFilterChip, tema ${theme}, 360 px"]`);
      await expect(frame.getByRole('button', { name: 'Vainilla: incluida' })).toBeVisible();
    }
    await expect(page.locator('iframe[title*="tema oscuro"]')).toHaveCount(1);
  });

  test('cambia el ancho de la vista previa', async ({ page }) => {
    await page.goto('/admin/componentes?c=Button');
    await page.getByRole('button', { name: '768 px' }).click();
    await expect(page.locator('iframe[title="Button, tema claro, 768 px"]')).toHaveAttribute('width', '768');
  });

  test('la pestaña de tokens muestra el contraste medido', async ({ page }) => {
    await page.goto('/admin/componentes/tokens');
    const row = page.getByRole('row').filter({ hasText: '--color-primary' }).first();
    await expect(row).toContainText('#A00038');
    await expect(row).toContainText('7,7:1 · AAA');
  });

  test('el inspector identifica componentes al navegar el sitio', async ({ page, isMobile }) => {
    test.skip(isMobile, 'El inspector se usa con cursor');
    await page.goto('/admin/componentes');
    await page.getByRole('switch', { name: 'Inspector en el sitio' }).click();
    await page.goto('/');
    await page.getByRole('button', { name: 'Vainilla: incluida' }).hover();
    await expect(page.getByRole('link', { name: 'Abrir ficha' })).toBeVisible();
    await expect(page.locator('[data-inspector-overlay]')).toContainText('NoteFilterChip');
  });

  test('sin problemas de accesibilidad', async ({ page }) => {
    await page.goto('/admin/componentes');
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .exclude('iframe')
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
