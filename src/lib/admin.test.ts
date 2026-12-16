import { describe, expect, it } from 'vitest';
import { isAdminEnabled } from './admin';

describe('isAdminEnabled', () => {
  it('solo habilita el panel con ADMIN_COMPONENTS_ENABLED=true', () => {
    expect(isAdminEnabled({ ADMIN_COMPONENTS_ENABLED: 'true' })).toBe(true);
    expect(isAdminEnabled({ ADMIN_COMPONENTS_ENABLED: '1' })).toBe(false);
    expect(isAdminEnabled({})).toBe(false);
  });
});
