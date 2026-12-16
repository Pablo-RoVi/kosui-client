# kosui-client

Cliente web de Kousui: Next.js 16 (App Router) como PWA, con Tailwind 4 y los tokens de diseño de `Docs/diseno/tokens.css`.

## Arranque local (3 comandos)

Requiere Node 26 y pnpm 10. Para ver datos reales, levanta antes la API (`kosui-api`, `docker compose up -d --build`).

```bash
git clone https://github.com/Pablo-RoVi/kosui-client.git && cd kosui-client
pnpm install
pnpm dev
```

Abre http://localhost:3000.

## Scripts

| Script                    | Qué hace                                                     |
| ------------------------- | ------------------------------------------------------------ |
| `pnpm dev` / `pnpm build` | Desarrollo y build de producción                             |
| `pnpm test`               | Pruebas unitarias de componentes (Vitest + Testing Library)  |
| `pnpm test:e2e`           | E2E y accesibilidad (Playwright + axe) en móvil y escritorio |
| `pnpm typecheck`          | Tipos de rutas de Next y TypeScript estricto                 |
| `pnpm lint` / `format`    | ESLint y Prettier (ordena las clases de Tailwind)            |

Para correr los E2E en Windows sin descargar navegadores: `$env:PW_CHANNEL='msedge'; pnpm test:e2e`.

## Diseño

- `src/styles/tokens.css` es la fuente de verdad (copia de `Docs/diseno/tokens.css`). Tailwind expone los tokens
  semánticos como utilidades: `bg-surface`, `text-primary`, `border-border`, `rounded-pill`, `min-h-touch`, etc.
- Tema claro y oscuro ("ciruela"): sigue al sistema; la elección se guarda en el navegador y se aplica como
  `data-theme` en `<html>` antes de pintar.
- Tipografías: Playfair Display (títulos) y Montserrat (texto), servidas por `next/font`.
- Cada componente reutilizable vive en `src/components/<categoría>/` y marca su raíz con `data-component="Nombre"`.

## PWA

`src/app/manifest.ts` publica el manifest y `public/sw.js` es el service worker (solo en producción): página sin
conexión y caché de archivos estáticos.
