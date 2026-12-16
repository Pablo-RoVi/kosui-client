import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 3100);

/** E2E de flujos críticos y accesibilidad (axe) en móvil y escritorio (Docs/10-testing.md). */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  // PW_CHANNEL=msedge permite usar el Edge instalado en Windows sin descargar navegadores.
  use: { baseURL: `http://localhost:${PORT}`, trace: 'off', channel: process.env.PW_CHANNEL },
  projects: [
    { name: 'movil', use: { ...devices['Pixel 7'], channel: process.env.PW_CHANNEL } },
    {
      name: 'escritorio',
      use: {
        ...devices['Desktop Chrome'],
        channel: process.env.PW_CHANNEL,
        viewport: { width: 1280, height: 800 },
      },
    },
  ],
  webServer: {
    command: `pnpm start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: { ADMIN_COMPONENTS_ENABLED: 'true' },
  },
});
