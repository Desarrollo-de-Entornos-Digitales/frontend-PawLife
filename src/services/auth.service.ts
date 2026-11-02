import { api } from '@/lib/api';
import type { AuthResponse, LoginInput, RegisterInput } from '@/types/auth';

/**
 * Llamadas de autenticación al backend.
 * Devuelven ya el contenido de data porque api.ts desenvuelve el envelope.
 */
export const authService = {
  /** POST /auth/login  { access_token, user } */
    login: (input: LoginInput) => api.post<AuthResponse>('/auth/login', input),

    /**
   * POST /auth/register  { access_token, user }
   * Es público y el backend fuerza el rol `owner`, por eso no mandamos rol.
   */
    register: (input: RegisterInput) => api.post<AuthResponse>('/auth/register', input),
};
