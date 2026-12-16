import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { contrastRatio, parseTokens, wcagLevel, type Token, type TokenGroup } from '@/lib/design-tokens';

export const metadata: Metadata = { title: 'Tokens de diseño' };

const GROUPS: TokenGroup[] = ['Color', 'Tipografía', 'Espaciado', 'Radio', 'Sombra', 'Otros'];

/** Lectura cacheada: el archivo solo cambia con un nuevo build. */
async function loadTokens(): Promise<Token[]> {
  'use cache';
  const css = await readFile(join(process.cwd(), 'src', 'styles', 'tokens.css'), 'utf8');
  return parseTokens(css);
}

/** Pestaña Tokens de diseño (ADR 0021): lee src/styles/tokens.css al compilar. */
export default async function TokensPage() {
  const tokens = await loadTokens();
  const bg = tokens.find((t) => t.name === '--color-bg');

  return (
    <div className="p-4 lg:p-6">
      <h1 className="text-2xl">Tokens de diseño</h1>
      <p className="mt-1 text-text-muted">
        Fuente: <code className="text-xs">src/styles/tokens.css</code>. El contraste se mide contra el fondo
        de cada tema (WCAG 2.x: AA ≥ 4,5 para texto, AAA ≥ 7).
      </p>
      {GROUPS.map((group) => {
        const items = tokens.filter((t) => t.group === group);
        if (!items.length) return null;
        return (
          <section key={group} aria-labelledby={`g-${group}`} className="mt-6">
            <h2 id={`g-${group}`} className="mb-2 text-xl">
              {group}
            </h2>
            <div role="region" aria-label={`Tokens: ${group}`} tabIndex={0} className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-text-muted">
                    <th className="py-2 pr-4 font-semibold">Token</th>
                    <th className="py-2 pr-4 font-semibold">Claro</th>
                    <th className="py-2 font-semibold">Oscuro</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((token) => (
                    <tr key={token.name} className="border-b border-border align-middle">
                      <td className="py-2 pr-4 font-mono text-xs">{token.name}</td>
                      <td className="py-2 pr-4">
                        <TokenValue token={token} theme="light" background={bg?.light} />
                      </td>
                      <td className="py-2">
                        <TokenValue token={token} theme="dark" background={bg?.dark} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}

function TokenValue({
  token,
  theme,
  background,
}: {
  token: Token;
  theme: 'light' | 'dark';
  background?: string;
}) {
  const value = token[theme];
  const ratio = token.group === 'Color' && background ? contrastRatio(value, background) : null;
  return (
    <span className="flex flex-wrap items-center gap-2">
      {token.group === 'Color' && (
        <span
          aria-hidden
          className="inline-block size-6 shrink-0 rounded-sm border border-border"
          style={{ background: value }}
        />
      )}
      {token.group === 'Radio' && (
        <span
          aria-hidden
          className="inline-block size-6 border border-text-muted"
          style={{ borderRadius: value }}
        />
      )}
      {token.group === 'Sombra' && (
        <span
          aria-hidden
          className="inline-block size-6 rounded-sm bg-surface"
          style={{ boxShadow: value }}
        />
      )}
      <code className="text-xs">{value}</code>
      {ratio !== null && (
        <span className="text-xs text-text-muted">
          {ratio.toLocaleString('es-CL')}:1 · {wcagLevel(ratio)}
        </span>
      )}
    </span>
  );
}
