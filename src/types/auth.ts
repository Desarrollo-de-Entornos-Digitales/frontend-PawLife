/**
 * Tipos de autenticación y usuario.
 *
 * Basados en las entidades reales del backend (users, roles, permissions)
 * y en la respuesta de POST /auth/login que ya existe.
 */

/** Permiso individual, tal como lo guarda la tabla `permissions`. */
export interface Permission {
  id: number;
  name: string; // p. ej. 'READ_PET', 'CREATE_VETERINARIAN'
  description: string;
}

/** Roles del sistema. El seed define exactamente estos dos. */
export type RoleName = 'veterinarian' | 'owner';

/** Rol con su lista de permisos (como lo arma auth.service en el login). */
export interface Role {
  id: number;
  name: string;
  permissions: Permission[];
}

/** Usuario autenticado, sin el password (el backend nunca lo devuelve). */
export interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
}

/**
 * Respuesta de POST /auth/login (dentro de `data` del envelope).
 * access_token es el JWT que guardamos en localStorage.
 */
export interface AuthResponse {
  access_token: string;
  user: User;
}

/** Cuerpo que enviamos al hacer login. */
export interface LoginInput {
  email: string;
  password: string;
}

/**
 * Cuerpo del registro público.
 *
 * El endpoint POST /auth/register lo implementa Sofía en el backend:
 * es público y fuerza el rol 'owner', así que el frontend no manda el rol.
 */
export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

/**
 * Contenido del JWT (lo que firma el backend en el payload).
 * `permissions` es un arreglo de nombres de permiso, no objetos.
 * Lo usa permissions.ts para decidir qué puede hacer el usuario.
 */
export interface JwtPayload {
  sub: number; // id del usuario
  email: string;
  role: RoleName | string;
  permissions: string[];
  iat?: number;
  exp?: number;
}
