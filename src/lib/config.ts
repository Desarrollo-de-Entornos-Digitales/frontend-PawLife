/**
 * Configuración central del frontend.
 *
 * La URL del backend se lee de la variable de entorno NEXT_PUBLIC_API_URL.
 * El prefijo NEXT_PUBLIC_ es obligatorio en Next.js para que la variable
 * llegue al navegador; sin él solo existiría en el servidor.
 *
 * - Local:      NEXT_PUBLIC_API_URL=http://localhost:3000  (backend NestJS)
 * - Producción: NEXT_PUBLIC_API_URL=https://<app>.up.railway.app
 */

function readApiUrl(): string {
  const url = process.env.NEXT_PUBLIC_API_URL;

  if (!url || url.trim() === '') {
    // Si falta la variable preferimos fallar claro y temprano, en vez de
    // mandar las peticiones a un host vacío y recibir errores confusos.
    throw new Error(
      'Falta la variable NEXT_PUBLIC_API_URL. Copia .env.example a .env.local y ponle la URL del backend.',
    );
  }

  // Quitamos la barra final para no terminar armando URLs con doble barra
  // (p. ej. ".../api//pets").
  return url.replace(/\/+$/, '');
}

export const config = {
  /** URL base del backend, sin barra final. */
  apiUrl: readApiUrl(),
} as const;
