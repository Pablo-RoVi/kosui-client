import { describe, expect, it, vi } from 'vitest';
import { createApiClient, type HealthReport } from './client';

describe('cliente de la API (contrato OpenAPI)', () => {
  it('consulta /health con tipos generados', async () => {
    const body: HealthReport = {
      status: 'ok',
      checks: { api: 'up', database: 'up', queue: 'up' },
      uptimeSeconds: 3,
    };
    const fetchMock = vi.fn<(req: Request) => Promise<Response>>(async () => Response.json(body));
    const client = createApiClient('http://api.test', fetchMock as unknown as typeof fetch);

    const { data, error } = await client.GET('/health');

    expect(error).toBeUndefined();
    expect(data?.checks.database).toBe('up');
    const request = fetchMock.mock.calls[0]?.[0] as Request;
    expect(request.url).toBe('http://api.test/health');
  });
});
