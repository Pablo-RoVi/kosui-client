# kosui-client

Cliente web de Kousui: Next.js 16 (App Router) como PWA, con Tailwind 4 y los tokens de diseño de `Docs/diseno/tokens.css`.

## Arranque local (3 comandos)

Requiere Node 26 y pnpm 10. Para ver datos reales, levanta antes la API (`kosui-api`, `docker compose up -d --build`).

```bash
git clone https://github.com/Pablo-RoVi/kosui-client.git && cd kosui-client
pnpm install
pnpm dev
```

Abre http://localhost:3000. Para habilitar el panel de componentes, copia `.env.example` a `.env.local` antes de
`pnpm dev`.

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

## Catálogo de componentes (ADR 0021)

- `/admin/componentes`: cada componente con sus variantes en tema claro y oscuro lado a lado, a 360, 768 o 1024 px,
  con propiedades, tokens, "se usa en" y botón para copiar la ruta del archivo.
- `/admin/componentes/tokens`: todos los tokens de `tokens.css` por tema, con el contraste WCAG medido.
- **Inspector**: interruptor en el panel; al navegar el sitio resalta el componente bajo el cursor y enlaza a su ficha.
- Hasta F5 el panel solo existe con `ADMIN_COMPONENTS_ENABLED=true` (si no, `/admin` responde 404).

**Al crear un componente** en `src/components/`: márcalo con `data-component="Nombre"`, agrégalo a
`src/components/registry.ts` y sus ejemplos a `registry.examples.tsx`. `src/components/registry.test.ts` falla si
falta alguno de estos pasos.

## PWA

`src/app/manifest.ts` publica el manifest y `public/sw.js` es el service worker (solo en producción): página sin
conexión y caché de archivos estáticos.
