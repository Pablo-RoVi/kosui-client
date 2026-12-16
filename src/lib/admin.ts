/**
 * Panel admin provisional (F2): solo existe si ADMIN_COMPONENTS_ENABLED=true en el entorno local.
 * En F5 se reemplaza por sesión con rol admin + 2FA (ADR 0021).
 * Ojo: con Cache Components el layout se prerenderiza, así que cambiar la variable requiere
 * reiniciar `pnpm dev` o volver a hacer build.
 */
export function isAdminEnabled(env: Record<string, string | undefined> = process.env): boolean {
  return env.ADMIN_COMPONENTS_ENABLED === 'true';
}
