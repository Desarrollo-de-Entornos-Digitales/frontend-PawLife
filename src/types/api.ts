/**
 * Tipos del "contrato" con el backend: la forma en la que responde la API.
 *
 * Regla del backend (ver PLAN_IMPLEMENTACION.md del repo de NestJS):
 * toda respuesta exitosa viene envuelta como { status: 'ok', data: ... }.
 * El servicio devuelve los datos dentro de `data`; nunca el recurso "pelado".
 */

/** Respuesta exitosa estándar del backend. */
export interface ApiEnvelope<T> {
  status: 'ok';
  data: T;
}

/**
 * Metadatos de paginación.
 *
 * Contrato acordado para GET /pets (lo implementa Juliana en el backend).
 * Mientras no exista, GET /pets todavía devuelve un arreglo plano; ver
 * el service de pets para la adaptación temporal.
 */
export interface PageMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/** Lista paginada: los elementos más sus metadatos. */
export interface Paginated<T> {
  items: T[];
  meta: PageMeta;
}

/** Parámetros de paginación que enviamos como query (?page=&limit=). */
export interface PageParams {
  page?: number;
  limit?: number;
}
