import createClient from 'openapi-fetch';
import type { components, paths } from './schema';

/**
 * Cliente tipado de kosui-api, generado desde su OpenAPI (Docs/03-arquitectura.md §8).
 * Los tipos salen de `openapi/kosui-api.json` con `pnpm api:generate`; si la API cambia,
 * `pnpm api:sync` trae el contrato nuevo desde ../kosui-api.
 */
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export function createApiClient(baseUrl: string = API_URL, fetchImpl?: typeof fetch) {
  return createClient<paths>({ baseUrl, ...(fetchImpl ? { fetch: fetchImpl } : {}) });
}

export const api = createApiClient();

export type HealthReport = components['schemas']['HealthReportDto'];
