/**
 * Lectura de la sesión. El token y el usuario viven en useSessionStore.
 * La decodificación del JWT NO verifica la firma: el backend es quien valida.
 */

import { useSessionStore } from '@/store/session.store';
import type { JwtPayload } from '@/types/auth';

export function getToken(): string | null {
  return useSessionStore.getState().token;
}

export function clearSession(): void {
  useSessionStore.getState().clearSession();
}

export function readTokenPayload(token: string | null = getToken()): JwtPayload | null {
  if (!token) return null;
  try {
    const payloadBase64 = token.split('.')[1];
    const normalized = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(normalized)) as JwtPayload;
  } catch {
    return null;
  }
}

export function isTokenValid(token: string | null): boolean {
  const payload = readTokenPayload(token);
  if (!payload) return false;
  if (payload.exp && payload.exp * 1000 < Date.now()) return false;
  return true;
}

export function isAuthenticated(): boolean {
  return isTokenValid(getToken());
}

