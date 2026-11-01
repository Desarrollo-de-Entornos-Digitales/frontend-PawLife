/**
 * Manejo de la sesión en el navegador.
 *
 * Guardamos el JWT y el usuario en localStorage, como pide la guía del taller.
 * Todo está protegido para funcionar también en el servidor (SSR): en Next.js
 * el código corre primero en el servidor, donde `window` y `localStorage` no
 * existen, así que cada acceso va con guardas y try/catch.
 */

import type { AuthResponse, JwtPayload, User } from '@/types/auth';

const TOKEN_KEY = 'pawlife.token';
const USER_KEY = 'pawlife.user';

/** ¿Estamos en el navegador? En el servidor no hay localStorage. */
function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

/** Devuelve el JWT guardado, o null si no hay sesión. */
export function getToken(): string | null {
  if (!isBrowser()) return null;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    // localStorage puede lanzar en modo incógnito o con permisos bloqueados.
    return null;
  }
}

/** Devuelve el usuario guardado, o null si no hay. */
export function getUser(): User | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

/** Guarda token y usuario tras un login o registro exitoso. */
export function setSession(auth: AuthResponse): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(TOKEN_KEY, auth.access_token);
    window.localStorage.setItem(USER_KEY, JSON.stringify(auth.user));
  } catch {
    // Si no se puede escribir, no rompemos la app; la sesión no persiste.
  }
}

/** Borra la sesión (logout, o token inválido/vencido). */
export function clearSession(): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(USER_KEY);
  } catch {
    // Ignoramos: si no se pudo borrar, no hay nada más que hacer aquí.
  }
}

/**
 * Lee el contenido (payload) del JWT sin verificar la firma.
 * Sirve para leer permisos y la expiración en el cliente; la verificación
 * real la hace el backend. Devuelve null si el token no es válido.
 */
export function readTokenPayload(token = getToken()): JwtPayload | null {
  if (!token) return null;
  try {
    const payloadBase64 = token.split('.')[1];
    // base64url -> base64 estándar antes de decodificar.
    const normalized = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
    const json = atob(normalized);
    return JSON.parse(json) as JwtPayload;
  } catch {
    return null;
  }
}

/** ¿Hay un token y todavía no está vencido? */
export function isAuthenticated(): boolean {
  const payload = readTokenPayload();
  if (!payload) return false;
  // exp viene en segundos (estándar JWT); Date.now() en milisegundos.
  if (payload.exp && payload.exp * 1000 < Date.now()) return false;
  return true;
}
