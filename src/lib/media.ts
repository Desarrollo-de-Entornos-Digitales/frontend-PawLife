/**
 * Utilidades para las fotos que sirve el backend.
 */

import { config } from './config';
import type { Photo } from '@/types/pet';

/** Formatos que acepta el backend; cualquier otro responde 400 Bad Request. */
export const ACCEPTED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

/**
 * El backend devuelve la ruta relativa de cada foto (/uploads/archivo.jpg).
 * Hay que anteponer la URL del backend: si no, el navegador la busca en el
 * dominio del frontend y recibe 404 Not Found.
 */
export function withMediaUrl(photo: Photo): Photo {
  return photo.url?.startsWith('/') ? { ...photo, url: `${config.apiUrl}${photo.url}` } : photo;
}
