'use client';

import { useEffect } from 'react';

/**
 * Registra `public/sw.js` solo en producción: en desarrollo un service worker
 * cachearía archivos que cambian en cada guardado.
 */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }).catch(() => {
      // Sin service worker la app sigue funcionando; solo pierde la página sin conexión.
    });
  }, []);
  return null;
}
