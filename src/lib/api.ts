/**
 * Cliente HTTP central del frontend.
 *
 * Todas las llamadas al backend pasan por aquí. Este módulo:
 *  1. Arma la URL con la base de config.ts.
 *  2. Adjunta el token JWT como encabezado Authorization: Bearer <token>.
 *  3. Desenvuelve el envelope { status: 'ok', data } y devuelve solo `data`.
 *  4. Traduce los errores HTTP a una excepción ApiError fácil de manejar.
 *
 * Los services de cada feature (auth.service, pets.service, ...) se apoyan
 * en estas funciones y no vuelven a repetir esta lógica.
 */

import { config } from './config';
import type { ApiEnvelope } from '@/types/api';
import { useSessionStore } from '@/store/session.store';

/**
 * Error de una petición al backend.
 * `status` es el código HTTP; `message` es un texto legible para mostrar.
 */
export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, message: string, body?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

/**
 * Extrae un mensaje legible del cuerpo de error de NestJS.
 * NestJS suele responder { message, error, statusCode }, donde `message`
 * puede ser un texto o un arreglo de textos (validación con class-validator).
 */
function extractMessage(body: unknown, fallback: string): string {
  if (body && typeof body === 'object' && 'message' in body) {
    const msg = (body as { message: unknown }).message;
    if (Array.isArray(msg)) return msg.join(' ');
    if (typeof msg === 'string') return msg;
  }
  return fallback;
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  /** Cuerpo de la petición. Si es un objeto se envía como JSON. */
  body?: unknown;
  /** Parámetros de query (?clave=valor). Se omiten los undefined/null. */
  query?: Record<string, string | number | boolean | undefined | null>;
}

/** Arma la query string a partir de un objeto, saltando valores vacíos. */
function buildQuery(query?: RequestOptions['query']): string {
  if (!query) return '';
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, String(value));
    }
  }
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

/**
 * Hace una petición al backend y devuelve el contenido de `data`.
 * Lanza ApiError si la respuesta no es exitosa.
 */
export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, query, headers, ...rest } = options;

  const url = `${config.apiUrl}${path}${buildQuery(query)}`;
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  const finalHeaders = new Headers(headers);

  // El token va en todas las peticiones a rutas protegidas; si no hay, no pasa nada.
  // Se lee con getState() y no con el hook, porque este módulo no es un componente de React.
  const token = useSessionStore.getState().token;
  if (token) finalHeaders.set('Authorization', `Bearer ${token}`);

  // Para JSON fijamos el Content-Type; para FormData lo dejamos que el
  // navegador ponga el boundary correcto solo.
  let finalBody: BodyInit | undefined;
  if (isFormData) {
    finalBody = body as FormData;
  } else if (body !== undefined) {
    finalHeaders.set('Content-Type', 'application/json');
    finalBody = JSON.stringify(body);
  }

  let response: Response;
  try {
    response = await fetch(url, { ...rest, headers: finalHeaders, body: finalBody });
  } catch {
    // Falla de red o CORS: nunca llegamos a tener un código HTTP.
    throw new ApiError(0, 'No se pudo conectar con el servidor. Revisa tu conexión o que el backend esté arriba.');
  }

  // 204 No Content: operación exitosa sin cuerpo (p. ej. algunos DELETE).
  if (response.status === 204) {
    return undefined as T;
  }

  // Intentamos parsear el cuerpo como JSON; si no lo es, queda en null.
  const raw: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    // Casos que nos interesan nombrar:
    //  401 Unauthorized  -> no hay sesión o el token venció: la limpiamos.
    //  403 Forbidden     -> hay sesión pero sin permiso para esa acción.
    //  404 Not Found     -> el recurso no existe.
    //  409 Conflict      -> p. ej. email ya registrado.
    //  400 Bad Request   -> validación fallida (class-validator en NestJS).
    if (response.status === 401) {
      useSessionStore.getState().clearSession();
    }
    throw new ApiError(
      response.status,
      extractMessage(raw, `Error ${response.status} en la petición.`),
      raw,
    );
  }

  // Respuesta exitosa: desenvolvemos el envelope { status: 'ok', data }.
  const envelope = raw as ApiEnvelope<T> | null;
  if (envelope && typeof envelope === 'object' && 'data' in envelope) {
    return envelope.data;
  }

  // Si por alguna razón no vino envuelto, devolvemos el cuerpo tal cual.
  return raw as T;
}

/** Atajos por verbo HTTP, para que los services queden cortos. */
export const api = {
  get: <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { ...options, method: 'GET' }),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { ...options, method: 'POST', body }),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { ...options, method: 'PATCH', body }),
  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { ...options, method: 'DELETE' }),
};